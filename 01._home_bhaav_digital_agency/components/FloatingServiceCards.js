import React, { memo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import htm from 'htm';
import {
  getLayeredCardState,
  CARD_SPRING_TRANSITION,
  getFloatingLoopAnimation,
  getFloatingLoopTransition
} from './motionVariants.js';

const html = htm.bind(React.createElement);

function FloatingServiceCards({
  services,
  activeIndex,
  onSelectIndex,
  isCompactViewport
}) {
  const reduceMotion = useReducedMotion();
  const total = services.length;

  return html`
    <div
      className="relative mx-auto w-full max-w-[300px] sm:max-w-[370px] lg:max-w-[410px] h-[350px] sm:h-[400px] lg:h-[430px] flex items-center justify-center select-none"
      role="region"
      aria-label="Layered Digital Marketing Service Cards"
    >
      ${services.map((service, index) => {
        const slotOffset = (index - activeIndex + total) % total;
        const isActive = slotOffset === 0;
        const cardPose = getLayeredCardState(
          slotOffset,
          isCompactViewport,
          reduceMotion
        );

        return html`
          <${motion.div}
            key=${service.id}
            data-floating-card=${service.number}
            data-active=${isActive ? 'true' : 'false'}
            initial=${false}
            animate=${cardPose}
            transition=${reduceMotion ? { duration: 0.15 } : CARD_SPRING_TRANSITION}
            onClick=${() => onSelectIndex(index)}
            role="button"
            tabIndex=${0}
            aria-pressed=${isActive}
            onKeyDown=${(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectIndex(index);
              }
            }}
            style=${{
              position: 'absolute',
              width: '100%',
              zIndex: cardPose.zIndex,
              transformOrigin: 'center center'
            }}
            className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B8E6] rounded-2xl"
          >
            <${motion.article}
              animate=${getFloatingLoopAnimation(index, reduceMotion)}
              transition=${getFloatingLoopTransition(index)}
              style=${{
                background: service.pastelGradient,
                borderColor: service.borderColor,
                color: service.inkColor,
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)'
              }}
              className="relative overflow-hidden rounded-2xl border p-5 sm:p-6 lg:p-7 shadow-[0_24px_60px_-15px_rgba(3,6,48,0.55)] min-h-[275px] sm:min-h-[305px] flex flex-col justify-between"
            >
              <!-- Oversized transparent background number -->
              <span
                aria-hidden="true"
                style=${{ color: service.inkColor }}
                className="pointer-events-none select-none absolute -bottom-3 right-3 sm:right-4 font-headline font-extrabold text-[5.25rem] sm:text-[7rem] leading-none tracking-tighter opacity-[0.09]"
              >
                ${service.number}
              </span>

              <!-- Card Header Row -->
              <div className="relative z-10 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    style=${{
                      backgroundColor: service.accentBg,
                      color: '#FFFFFF'
                    }}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shadow-sm shrink-0"
                  >
                    <span className="material-symbols-outlined text-[21px]" aria-hidden="true">
                      ${service.icon}
                    </span>
                  </div>
                  <div>
                    <span
                      style=${{ color: service.mutedColor }}
                      className="block font-mono text-[11px] font-semibold tracking-wider uppercase"
                    >
                      ${service.number} · ${service.shortTag}
                    </span>
                    <h3 id=${`floating-card-title-${service.id}`} className="font-headline text-lg sm:text-xl font-bold leading-snug">
                      ${service.title}
                    </h3>
                  </div>
                </div>
                <span
                  style=${{
                    backgroundColor: service.accentSoft,
                    color: service.accentBg
                  }}
                  className="px-2.5 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-wide shrink-0"
                >
                  ${isActive ? 'Active' : 'Ready'}
                </span>
              </div>

              <!-- Platform Pills -->
              <div className="relative z-10 flex flex-wrap gap-1.5 my-4">
                ${service.platforms.map(
                  (platform) => html`
                    <span
                      key=${platform}
                      style=${{
                        backgroundColor: 'rgba(255, 255, 255, 0.72)',
                        borderColor: 'rgba(255, 255, 255, 0.9)',
                        color: service.inkColor
                      }}
                      className="px-2.5 py-1 rounded-md border font-label text-[11px] font-semibold shadow-2xs"
                    >
                      ${platform}
                    </span>
                  `
                )}
              </div>

              <!-- Mini Glass UI Status Elements -->
              <div className="relative z-10 grid grid-cols-2 gap-2.5 pt-2">
                ${service.uiWidgets.map(
                  (widget) => html`
                    <div
                      key=${widget.label}
                      style=${{
                        backgroundColor: 'rgba(255, 255, 255, 0.62)',
                        borderColor: 'rgba(255, 255, 255, 0.85)'
                      }}
                      className="rounded-lg border px-3 py-2"
                    >
                      <span
                        style=${{ color: service.mutedColor }}
                        className="block font-label text-[10px] uppercase tracking-wide"
                      >
                        ${widget.label}
                      </span>
                      <span
                        style=${{ color: service.inkColor }}
                        className="block font-mono text-xs font-bold mt-0.5"
                      >
                        ${widget.status}
                      </span>
                    </div>
                  `
                )}
              </div>
            </${motion.article}>
          </${motion.div}>
        `;
      })}
    </div>
  `;
}

export default memo(FloatingServiceCards);
