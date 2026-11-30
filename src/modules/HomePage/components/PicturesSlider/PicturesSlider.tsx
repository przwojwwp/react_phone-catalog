import cn from 'classnames';
import styles from './PicturesSlider.module.scss';
import { useInfinitySlider } from './hooks/useInfinitySlider';
import { useIsMobile } from '@/modules/shared/hooks';
import {
  MOBILE_SLIDER_IMAGES,
  DESKTOP_SLIDER_IMAGES,
} from './slider.constants';

export const PicturesSlider = () => {
  const isMobile = useIsMobile();

  const images = isMobile ? MOBILE_SLIDER_IMAGES : DESKTOP_SLIDER_IMAGES;

  const {
    slides,
    index,
    withTransition,
    onTransitionEnd,
    goTo,
    activeDot,
    containerRef,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    dragOffset,
  } = useInfinitySlider({
    autoplayMs: 5000,
    startDot: 0,
    images,
  });

  return (
    <div
      ref={containerRef}
      className={styles['pictures-slider']}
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
        {slides.map((slide, i) => (
          <div key={slide.key} className={styles.slide}>
            <img src={slide.src} alt={`slide=${i}`} draggable={false} />
          </div>
        ))}
      </div>

      <div className={styles.dots}>
        {images.map((src, i) => (
          <span key={`dot-${i}-${src}`} className={styles['dot-container']}>
            <button
              className={cn(styles.dot, { [styles.active]: i === activeDot })}
              onClick={() => goTo(i)}
            />
          </span>
        ))}
      </div>
    </div>
  );
};
