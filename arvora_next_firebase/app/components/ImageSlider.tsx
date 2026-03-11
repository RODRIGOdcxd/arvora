"use client";
import { useState, useEffect, useCallback } from "react";
import Image, { StaticImageData } from "next/image";
import styles from "../../styles/imageSlider.module.scss";

interface SlideData {
  id: number;
  image: StaticImageData | string;
  alt: string;
  title?: string;
  subtitle?: string;
}

interface ImageSliderProps {
  slides: SlideData[];
  autoPlayInterval?: number; // en milisegundos, default 6000
  showContent?: boolean;
}

export default function ImageSlider({
  slides,
  autoPlayInterval = 6000,
  showContent = true,
}: ImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [slideDirection, setSlideDirection] = useState<"left" | "right">("left");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Función para ir al siguiente slide
  const goToNext = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setSlideDirection("left");
    setCurrentIndex((prevIndex) =>
      prevIndex === slides.length - 1 ? 0 : prevIndex + 1
    );
    setTimeout(() => setIsAnimating(false), 1200);
  }, [isAnimating, slides.length]);

  // Función para ir al slide anterior
  const goToPrev = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setSlideDirection("right");
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
    setTimeout(() => setIsAnimating(false), 1200);
  }, [isAnimating, slides.length]);

  // Función para ir a un slide específico
  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating || index === currentIndex) return;
      setIsAnimating(true);
      setSlideDirection(index > currentIndex ? "left" : "right");
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 1200);
    },
    [isAnimating, currentIndex]
  );

  // Auto-play
  useEffect(() => {
    if (!mounted) return;

    const interval = setInterval(() => {
      goToNext();
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [mounted, autoPlayInterval, goToNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goToPrev();
      if (e.key === "ArrowRight") goToNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNext, goToPrev]);

  if (!mounted) {
    return (
      <div className={styles.sliderContainer}>
        <div className={styles.slider}>
          <div className={styles.slide}>
            <Image
              src={slides[0].image}
              alt={slides[0].alt}
              fill
              priority
              className={styles.slideImage}
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.sliderContainer}>
      {/* Slides */}
      <div className={styles.slider}>
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`${styles.slide} ${
              index === currentIndex ? styles.active : ""
            } ${
              isAnimating && index === currentIndex
                ? slideDirection === "left"
                  ? styles.slideInFromRight
                  : styles.slideInFromLeft
                : ""
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              className={styles.slideImage}
              style={{ objectFit: "cover" }}
            />
            {/* Overlay */}
            <div className={styles.slideOverlay} />
            {/* Content */}
            {showContent && (slide.title || slide.subtitle) && (
              <div className={styles.slideContent}>
                {slide.title && <h2 className={styles.slideTitle}>{slide.title}</h2>}
                {slide.subtitle && (
                  <p className={styles.slideSubtitle}>{slide.subtitle}</p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Navigation Controls */}
      <div className={styles.navigationContainer}>
        {/* Previous Button */}
        <button
          className={`${styles.sliderButton} ${styles.prevButton} ${
            currentIndex === 0 ? styles.disabled : ""
          }`}
          onClick={goToPrev}
          aria-label="Slide anterior"
          tabIndex={0}
        >
          <svg
            fill="none"
            height="11"
            viewBox="0 0 6 11"
            width="6"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              clipRule="evenodd"
              d="m4.32845 10.0708-4.18198-4.18194c-.195261-.19526-.195261-.51185 0-.70711l4.18198-4.181979c.19527-.195262.51185-.195262.70711 0 .19526.195259.19526.511849 0 .707109l-3.32843 3.32842s-.70713.4647-.00002 1l3.32845 3.32843c.19526.19526.19526.51185 0 .70707-.19526.1953-.51185.1953-.70711 0z"
              fill="currentColor"
              fillRule="evenodd"
            />
          </svg>
          <span className={styles.visuallyHidden}>Slide anterior</span>
        </button>

        {/* Dot Navigation */}
        <div
          className={styles.dotNavigation}
          style={{ "--size": slides.length } as React.CSSProperties}
        >
          {slides.map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${
                index === currentIndex ? styles.active : ""
              }`}
              onClick={() => goToSlide(index)}
              aria-label={`Mostrar slide ${index + 1}`}
              tabIndex={0}
            >
              {/* Progress indicator for active dot */}
              {index === currentIndex && (
                <span
                  className={styles.dotProgress}
                  style={{
                    animationDuration: `${autoPlayInterval}ms`,
                  }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Next Button */}
        <button
          className={`${styles.sliderButton} ${styles.nextButton} ${
            currentIndex === slides.length - 1 ? styles.disabled : ""
          }`}
          onClick={goToNext}
          aria-label="Siguiente slide"
          tabIndex={0}
        >
          <svg
            fill="none"
            height="11"
            viewBox="0 0 6 11"
            width="6"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              clipRule="evenodd"
              d="m.853555.999962 4.181985 4.181978c.19526.19526.19526.51185 0 .70711l-4.181983 4.18195c-.195263.1953-.511845.1953-.707108 0-.1952631-.19523-.1952632-.51181 0-.70708l3.328431-3.32842s.70713-.4647.00002-1l-3.328453-3.32843c-.1952626-.19526-.1952627-.51185 0-.707108.195263-.195262.511845-.195262.707108 0z"
              fill="currentColor"
              fillRule="evenodd"
            />
          </svg>
          <span className={styles.visuallyHidden}>Siguiente slide</span>
        </button>
      </div>
    </div>
  );
}
