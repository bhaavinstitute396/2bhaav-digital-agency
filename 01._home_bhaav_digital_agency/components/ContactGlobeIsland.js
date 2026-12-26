import React, { useEffect, useRef, useState, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import htm from 'htm';
import * as d3 from 'd3';
import { feature } from 'topojson-client';

const html = htm.bind(React.createElement);

const CITY_COORDINATES = {
  'new delhi': [28.6139, 77.209],
  'san francisco': [37.7749, -122.4194],
  'new york': [40.7128, -74.006],
  london: [51.5074, -0.1278],
  tokyo: [35.6762, 139.6503],
  paris: [48.8566, 2.3522],
  dubai: [25.2048, 55.2708],
  singapore: [1.3521, 103.8198],
  sydney: [-33.8688, 151.2093],
  mumbai: [19.076, 72.8777],
};

function orthographicRaw(x, y) {
  const cosy = Math.cos(y);
  return [cosy * Math.sin(x), Math.sin(y)];
}

function equirectangularRaw(lambda, phi) {
  return [lambda, phi];
}

function interpolateProjection(raw0, raw1) {
  let t = 0;
  const createRawProjection = (alpha) => (lambda, phi) => {
    const [x0, y0] = raw0(lambda, phi);
    const [x1, y1] = raw1(lambda, phi);
    return [x0 + alpha * (x1 - x0), y0 + alpha * (y1 - y0)];
  };

  const projection = d3.geoProjection(createRawProjection(t));

  const alphaMethod = (value) => {
    if (value !== undefined) {
      t = +value;
      const next = d3.geoProjection(createRawProjection(t));
      if (projection.scale()) next.scale(projection.scale());
      if (projection.translate()) next.translate(projection.translate());
      if (projection.rotate()) next.rotate(projection.rotate());
      if (projection.precision()) next.precision(projection.precision());
      next.alpha = alphaMethod;
      return next;
    }
    return t;
  };

  projection.alpha = alphaMethod;
  return projection;
}

export function GlobeWireframe({
  width,
  height,
  className = 'aspect-square w-full max-w-full',
  strokeColor = '#0047B8',
  strokeWidth = 0.75,
  graticuleColor = '#087FE5',
  graticuleOpacity = 0.16,
  sphereOutlineColor = '#080B63',
  sphereOutlineWidth = 1.4,
  autoRotate = true,
  autoRotateSpeed = 0.38,
  rotateToLocation,
  rotateCities = [],
  rotationSpeed = 3000,
  initialRotation = [-77.2, -22],
  enableInteraction = true,
  showGraticule = true,
  startAsGlobe = true,
  countryFillColor,
  countryHoverColor,
  variant = 'wireframesolid',
  scale = 1,
  backgroundColor,
}) {
  const svgRef = useRef(null);
  const containerRef = useRef(null);
  const [progress] = useState(startAsGlobe ? 0 : 100);
  const [worldData, setWorldData] = useState([]);
  const [rotation, setRotation] = useState(initialRotation);
  const [isDragging, setIsDragging] = useState(false);
  const [lastPointer, setLastPointer] = useState([0, 0]);
  const [isVisible, setIsVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const rotationInterval = useRef(null);
  const rotationAnimFrame = useRef(null);
  const rotationStartTime = useRef(null);
  const rotationFrom = useRef([0, 0]);
  const rotationTo = useRef([0, 0]);
  const animationFrame = useRef(null);
  const [currentCityIndex, setCurrentCityIndex] = useState(0);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const resizeObserver = useRef(null);
  const rotationRef = useRef(rotation);

  useEffect(() => {
    rotationRef.current = rotation;
  }, [rotation]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const useResponsive = !width && !height;
  const finalWidth = useResponsive ? dimensions.width : width || 520;
  const finalHeight = useResponsive ? dimensions.height : height || 520;

  const defaultCountryFillColor =
    countryFillColor || (variant === 'solid' ? strokeColor : 'none');
  const defaultBackgroundColor = backgroundColor || 'transparent';

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateDimensions = () => {
      if (container && useResponsive) {
        const w = container.offsetWidth || 320;
        setDimensions({ width: w, height: w });
      }
    };

    updateDimensions();

    if (useResponsive && typeof ResizeObserver !== 'undefined') {
      resizeObserver.current = new ResizeObserver(updateDimensions);
      resizeObserver.current.observe(container);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    return () => {
      resizeObserver.current?.disconnect();
      observer.disconnect();
    };
  }, [useResponsive]);

  useEffect(() => {
    let active = true;
    const loadWorldData = async () => {
      try {
        const res = await fetch('../01._home_bhaav_digital_agency/data/countries-110m.json');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const world = await res.json();
        const countries = feature(world, world.objects.countries).features || [];
        if (active) setWorldData(countries);
      } catch (err) {
        console.error('Error loading world atlas:', err);
        if (active) {
          setWorldData([
            {
              type: 'Feature',
              geometry: {
                type: 'Polygon',
                coordinates: [
                  [
                    [-180, -85],
                    [180, -85],
                    [180, 85],
                    [-180, 85],
                    [-180, -85],
                  ],
                ],
              },
              properties: {},
            },
          ]);
        }
      }
    };
    loadWorldData();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (
      !autoRotate ||
      prefersReducedMotion ||
      !isVisible ||
      isDragging ||
      rotateCities.length > 0
    ) {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
        animationFrame.current = null;
      }
      return;
    }

    const rotate = () => {
      setRotation((prev) => [(prev[0] + autoRotateSpeed) % 360, prev[1]]);
      animationFrame.current = requestAnimationFrame(rotate);
    };

    animationFrame.current = requestAnimationFrame(rotate);
    return () => {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
        animationFrame.current = null;
      }
    };
  }, [autoRotate, autoRotateSpeed, isVisible, isDragging, rotateCities.length, prefersReducedMotion]);

  const animateRotationTo = useCallback((target, duration = 1200) => {
    if (rotationAnimFrame.current) {
      cancelAnimationFrame(rotationAnimFrame.current);
    }
    rotationFrom.current = rotationRef.current;
    rotationTo.current = target;
    rotationStartTime.current = performance.now();

    const animate = (time) => {
      const elapsed = time - (rotationStartTime.current || 0);
      const t = Math.min(elapsed / duration, 1);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const lon =
        rotationFrom.current[0] + (rotationTo.current[0] - rotationFrom.current[0]) * eased;
      const lat =
        rotationFrom.current[1] + (rotationTo.current[1] - rotationFrom.current[1]) * eased;
      setRotation([lon, lat]);
      if (t < 1) {
        rotationAnimFrame.current = requestAnimationFrame(animate);
      }
    };

    rotationAnimFrame.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    if (rotateCities.length === 0 || !isVisible) return;

    const rotateToNextCity = () => {
      const nextIndex = (currentCityIndex + 1) % rotateCities.length;
      const city = rotateCities[nextIndex].toLowerCase();
      const coordinates = CITY_COORDINATES[city];
      if (coordinates) {
        animateRotationTo([-coordinates[1], -coordinates[0]], rotationSpeed * 0.6);
        setCurrentCityIndex(nextIndex);
      }
    };

    const city = rotateCities[currentCityIndex].toLowerCase();
    const coordinates = CITY_COORDINATES[city];
    if (coordinates) {
      animateRotationTo([-coordinates[1], -coordinates[0]], rotationSpeed * 0.6);
    }

    rotationInterval.current = setInterval(rotateToNextCity, rotationSpeed);
    return () => {
      if (rotationInterval.current) clearInterval(rotationInterval.current);
    };
  }, [rotateCities, currentCityIndex, rotationSpeed, isVisible, animateRotationTo]);

  useEffect(() => {
    if (!rotateToLocation) return;
    let coordinates;
    if (typeof rotateToLocation === 'string') {
      coordinates = CITY_COORDINATES[rotateToLocation.toLowerCase()] || [0, 0];
    } else {
      coordinates = rotateToLocation;
    }
    setRotation([-coordinates[1], -coordinates[0]]);
  }, [rotateToLocation]);

  const handlePointerDown = (event) => {
    if (!enableInteraction) return;
    setIsDragging(true);
    const rect = svgRef.current?.getBoundingClientRect();
    if (rect) {
      setLastPointer([event.clientX - rect.left, event.clientY - rect.top]);
    }
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!isDragging || !enableInteraction) return;
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const current = [event.clientX - rect.left, event.clientY - rect.top];
    const dx = current[0] - lastPointer[0];
    const dy = current[1] - lastPointer[1];
    const sensitivity = variant === 'wireframe' && progress >= 50 ? 0.25 : 0.5;
    setRotation((prev) => [
      prev[0] + dx * sensitivity,
      Math.max(-90, Math.min(90, prev[1] - dy * sensitivity)),
    ]);
    setLastPointer(current);
  };

  const handlePointerUp = () => setIsDragging(false);

  useEffect(() => {
    if (!svgRef.current || worldData.length === 0) return;
    if (useResponsive && dimensions.width === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    let finalCountryFill = 'none';
    let finalStrokeWidth = strokeWidth;
    let finalOpacity = 1.0;
    let renderGraticule = showGraticule;
    let finalGraticuleOpacity = graticuleOpacity;
    let finalSphereOutlineWidth = sphereOutlineWidth;

    if (variant === 'wireframesolid') {
      finalCountryFill = 'none';
      renderGraticule = showGraticule;
      finalSphereOutlineWidth = 1.5;
    } else if (variant === 'solid') {
      finalCountryFill = defaultCountryFillColor;
      finalStrokeWidth = strokeWidth * 0.5;
      finalOpacity = 0.3;
      renderGraticule = false;
      finalGraticuleOpacity = 0;
      finalSphereOutlineWidth = 1.5;
    }

    if (defaultBackgroundColor !== 'transparent') {
      const radius = (Math.min(finalWidth, finalHeight) / 2) * scale * 0.9;
      svg
        .append('circle')
        .attr('cx', finalWidth / 2)
        .attr('cy', finalHeight / 2)
        .attr('r', radius)
        .attr('fill', defaultBackgroundColor);
    }

    let projection;
    const path = d3.geoPath();

    if (variant === 'wireframe') {
      const t = progress / 100;
      const alpha = Math.pow(t, 0.5);
      const baseScale = Math.min(finalWidth, finalHeight) / 2;
      const scaleRange = d3
        .scaleLinear()
        .domain([0, 1])
        .range([baseScale * 0.9 * scale, baseScale * 0.54 * scale]);
      projection = interpolateProjection(orthographicRaw, equirectangularRaw)
        .scale(scaleRange(alpha))
        .translate([finalWidth / 2, finalHeight / 2])
        .rotate([rotation[0], rotation[1]])
        .precision(0.1);
      projection.alpha(alpha);
      path.projection(projection);
    } else {
      projection = d3
        .geoOrthographic()
        .scale((Math.min(finalWidth, finalHeight) / 2) * scale * 0.9)
        .translate([finalWidth / 2, finalHeight / 2])
        .rotate([rotation[0], rotation[1]])
        .precision(0.1);
      path.projection(projection);
    }

    if (renderGraticule && finalGraticuleOpacity > 0) {
      try {
        const graticule = d3.geoGraticule();
        const graticulePath = path(graticule());
        if (graticulePath) {
          svg
            .append('path')
            .datum(graticule())
            .attr('d', graticulePath)
            .attr('fill', 'none')
            .attr('stroke', graticuleColor)
            .attr('stroke-width', 1)
            .attr('opacity', finalGraticuleOpacity);
        }
      } catch (err) {
        console.error('Error creating graticule:', err);
      }
    }

    svg
      .selectAll('.country')
      .data(worldData)
      .enter()
      .append('path')
      .attr('class', 'country')
      .attr('d', (d) => {
        try {
          const str = path(d);
          if (!str || str.includes('NaN') || str.includes('Infinity')) return '';
          return str;
        } catch {
          return '';
        }
      })
      .attr('fill', finalCountryFill)
      .attr('stroke', strokeColor)
      .attr('stroke-width', finalStrokeWidth)
      .attr('opacity', finalOpacity)
      .style('visibility', function () {
        const d = d3.select(this).attr('d');
        return d && d.length > 0 && !d.includes('NaN') ? 'visible' : 'hidden';
      })
      .on('mouseenter', function () {
        if (countryHoverColor && variant === 'solid') {
          d3.select(this).attr('fill', countryHoverColor);
        }
      })
      .on('mouseleave', function () {
        if (variant === 'solid') {
          d3.select(this).attr('fill', finalCountryFill);
        }
      });

    try {
      const sphereOutline = path({ type: 'Sphere' });
      if (sphereOutline) {
        svg
          .append('path')
          .datum({ type: 'Sphere' })
          .attr('d', sphereOutline)
          .attr('fill', 'none')
          .attr('stroke', sphereOutlineColor)
          .attr('stroke-width', finalSphereOutlineWidth)
          .attr('opacity', variant === 'wireframe' ? 1.0 : 0.75);
      }
    } catch (err) {
      console.error('Error creating sphere outline:', err);
    }
  }, [
    worldData,
    progress,
    rotation,
    isVisible,
    finalWidth,
    finalHeight,
    strokeColor,
    strokeWidth,
    graticuleColor,
    graticuleOpacity,
    sphereOutlineColor,
    sphereOutlineWidth,
    showGraticule,
    defaultCountryFillColor,
    countryHoverColor,
    variant,
    scale,
    defaultBackgroundColor,
    useResponsive,
    dimensions.width,
  ]);

  return html`
    <div ref=${containerRef} className=${`relative ${className}`}>
      <svg
        ref=${svgRef}
        width=${finalWidth}
        height=${finalHeight}
        role="img"
        aria-label="Interactive 3D wireframe globe highlighting India and global client reach"
        onPointerDown=${handlePointerDown}
        onPointerMove=${handlePointerMove}
        onPointerUp=${handlePointerUp}
        onPointerCancel=${handlePointerUp}
        onPointerLeave=${handlePointerUp}
        className=${useResponsive ? 'w-full h-full opacity-0 transition-opacity duration-700 touch-none' : 'touch-none'}
        style=${{
          cursor: enableInteraction ? (isDragging ? 'grabbing' : 'grab') : 'default',
          opacity: useResponsive ? (dimensions.width > 0 ? 1 : 0) : 1,
        }}
      />
    </div>
  `;
}

const mountEl = document.getElementById('contact-globe-mount');
if (mountEl) {
  createRoot(mountEl).render(
    html`
      <${MotionConfig} reducedMotion="user">
        <${GlobeWireframe}
          className="w-full aspect-square max-w-full absolute top-0 left-0"
          variant="wireframesolid"
          strokeColor="#0047B8"
          sphereOutlineColor="#080B63"
          graticuleColor="#087FE5"
          graticuleOpacity=${0.15}
          autoRotate=${true}
          autoRotateSpeed=${0.35}
          initialRotation=${[-77.2, -22]}
          strokeWidth=${0.75}
        />
      </${MotionConfig}>
    `
  );
}
