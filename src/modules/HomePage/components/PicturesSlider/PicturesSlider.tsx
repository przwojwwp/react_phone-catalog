import cn from 'classnames';

import { useIsMobile } from '@/modules/shared/hooks';
import { ArrowButton } from '@/modules/shared/components/ArrowButton';

import { useInfiniteSlider } from './hooks/useInfiniteSlider';
import {
  MOBILE_SLIDER_IMAGES,
  DESKTOP_SLIDER_IMAGES,
} from './slider.constants';

import styles from './PicturesSlider.module.scss';

export const PicturesSlider = () => {
  const isMobile = useIsMobile();

  const images = isMobile ? MOBILE_SLIDER_IMAGES : DESKTOP_SLIDER_IMAGES;

  const {
    slides,
    index,
    withTransition,
    onTransitionEnd,
    goTo,
    prevSlide,
    nextSlide,
    activeDot,
    containerRef,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    dragOffset,
  } = useInfiniteSlider({
    autoplayMs: 5000,
    images,
  });

  return (
    <div className={styles['pictures-slider']}>
      <div className={styles['slider-layout']}>
        <div className={styles['slider-button']}>
          <ArrowButton
            direction="left"
            ariaLabel="Previous slide"
            variant="banner"
            onClick={prevSlide}
          />
        </div>

        <div
          ref={containerRef}
          className={styles['slider-viewport']}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
        >
          <div
            className={cn(styles['slider-track'], {
              [styles['no-transition']]: !withTransition,
            })}
            style={{
              transform: `translateX(calc(-${index * 100}% + ${dragOffset}px))`,
            }}
            onTransitionEnd={onTransitionEnd}
          >
            {slides.map(slide => (
              <div key={slide.key} className={styles.slide}>
                <img src={slide.src} alt="" draggable={false} />
              </div>
            ))}
          </div>
        </div>

        <div className={styles['slider-button']}>
          <ArrowButton
            direction="right"
            ariaLabel="Next slide"
            variant="banner"
            onClick={nextSlide}
          />
        </div>
      </div>

      <div className={styles.dots}>
        {images.map((src, i) => (
          <div key={src} className={styles['dot-container']}>
            <button
              type="button"
              className={cn(styles.dot, {
                [styles.active]: i === activeDot,
              })}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === activeDot ? 'true' : undefined}
              onClick={() => goTo(i)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
