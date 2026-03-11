"use client";
import { useState, useRef, useEffect } from "react";
import Image, { StaticImageData } from "next/image";
import styles from "../../styles/productCarousel.module.scss";

interface ProductPromo {
  id: number;
  name: string;
  image: StaticImageData | string;
  salePrice: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  tags: string[];
  badge?: string; // "NEW", "VALUE BUNDLE", etc.
}

interface ProductCarouselProps {
  products: ProductPromo[];
  title?: string;
  subtitle?: string;
}

export default function ProductCarousel({
  products,
  title = "Ofertas Especiales",
  subtitle = "Productos con descuentos exclusivos",
}: ProductCarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const checkScrollButtons = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScrollButtons();
    const carousel = carouselRef.current;
    if (carousel) {
      carousel.addEventListener("scroll", checkScrollButtons);
      window.addEventListener("resize", checkScrollButtons);
    }
    return () => {
      if (carousel) {
        carousel.removeEventListener("scroll", checkScrollButtons);
      }
      window.removeEventListener("resize", checkScrollButtons);
    };
  }, [mounted]);

  const scroll = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const scrollAmount = 320; // Ancho aproximado de una card + gap
      const newScrollLeft =
        direction === "left"
          ? carouselRef.current.scrollLeft - scrollAmount
          : carouselRef.current.scrollLeft + scrollAmount;

      carouselRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth",
      });
    }
  };

  const calculateDiscount = (original: number, sale: number) => {
    return Math.round(((original - sale) / original) * 100);
  };

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <div className={styles.starRating}>
        {[...Array(fullStars)].map((_, i) => (
          <span key={`full-${i}`} className={styles.starFull}>★</span>
        ))}
        {hasHalfStar && <span className={styles.starHalf}>★</span>}
        {[...Array(emptyStars)].map((_, i) => (
          <span key={`empty-${i}`} className={styles.starEmpty}>★</span>
        ))}
      </div>
    );
  };

  const formatPrice = (price: number) => {
    return `S/. ${price.toLocaleString("es-PE")}`;
  };

  if (!mounted) {
    return (
      <section className={styles.promoSection}>
        <div className={styles.sectionHeader}>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <div className={styles.carouselContainer}>
          <div className={styles.carousel}>
            {products.slice(0, 4).map((product) => (
              <div key={product.id} className={styles.productCard}>
                <div className={styles.productImageWrapper}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className={styles.productImage}
                    style={{ objectFit: "cover" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.promoSection}>
      <div className={styles.sectionHeader}>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>

      <div className={styles.carouselWrapper}>
        {/* Botón Anterior */}
        <button
          className={`${styles.navButton} ${styles.navButtonPrev} ${
            !canScrollLeft ? styles.navButtonDisabled : ""
          }`}
          onClick={() => scroll("left")}
          disabled={!canScrollLeft}
          aria-label="Anterior"
        >
          <svg
            fill="none"
            height="16"
            viewBox="0 0 10 16"
            width="10"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8.5 1L1.5 8L8.5 15"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Carrusel */}
        <div className={styles.carouselContainer}>
          <div ref={carouselRef} className={styles.carousel}>
            {products.map((product) => (
              <article key={product.id} className={styles.productCard}>
                {/* Imagen del producto */}
                <a href="#" className={styles.productImageWrapper}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className={styles.productImage}
                    style={{ objectFit: "cover" }}
                  />
                  {/* Badges */}
                  <div className={styles.badges}>
                    <span className={styles.discountBadge}>
                      -{calculateDiscount(product.originalPrice, product.salePrice)}%
                    </span>
                    {product.badge && (
                      <span className={styles.specialBadge}>{product.badge}</span>
                    )}
                  </div>
                </a>

                {/* Info del producto */}
                <div className={styles.productInfo}>
                  {/* Precios */}
                  <div className={styles.priceContainer}>
                    <span className={styles.salePrice}>
                      {formatPrice(product.salePrice)}
                    </span>
                    <del className={styles.originalPrice}>
                      {formatPrice(product.originalPrice)}
                    </del>
                  </div>

                  {/* Nombre */}
                  <a href="#" className={styles.productName}>
                    {product.name}
                  </a>

                  {/* Rating */}
                  <div className={styles.ratingContainer}>
                    {renderStars(product.rating)}
                    <span className={styles.reviewCount}>({product.reviewCount})</span>
                  </div>

                  {/* Tags */}
                  <div className={styles.tagsContainer}>
                    {product.tags.slice(0, 2).map((tag, index) => (
                      <span key={index} className={styles.tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Botón Siguiente */}
        <button
          className={`${styles.navButton} ${styles.navButtonNext} ${
            !canScrollRight ? styles.navButtonDisabled : ""
          }`}
          onClick={() => scroll("right")}
          disabled={!canScrollRight}
          aria-label="Siguiente"
        >
          <svg
            fill="none"
            height="16"
            viewBox="0 0 10 16"
            width="10"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1.5 1L8.5 8L1.5 15"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
