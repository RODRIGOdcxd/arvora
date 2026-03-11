"use client";
import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import styles from "../../styles/mainCategories.module.scss";

interface MainCategory {
  id: number;
  name: string;
  slug: string;
  image: StaticImageData | string;
  description: string;
  productCount?: number;
  icon: React.ReactNode;
}

interface MainCategoriesProps {
  categories: MainCategory[];
  title?: string;
  subtitle?: string;
}

// Iconos SVG para cada categoría
const CategoryIcons = {
  sala: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 21h18M4 21V10a1 1 0 011-1h14a1 1 0 011 1v11M6 9V6a1 1 0 011-1h10a1 1 0 011 1v3M2 16h20M6 16v-3a1 1 0 011-1h10a1 1 0 011 1v3" />
    </svg>
  ),
  dormitorio: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 21V10M21 21V10M3 10h18M3 10l2-6h14l2 6M7 10v4M17 10v4M5 14h14v7H5v-7z" />
    </svg>
  ),
  cocina: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 9h18M3 15h18M5 9V5a2 2 0 012-2h10a2 2 0 012 2v4M5 9v12a2 2 0 002 2h10a2 2 0 002-2V9M9 13v4M15 13v4" />
    </svg>
  ),
  oficina: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 21h16M4 21V8l8-5 8 5v13M9 21v-6h6v6M9 12h6" />
    </svg>
  ),
  decoracion: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 3v3M12 21v-3M3 12h3M21 12h-3M5.636 5.636l2.122 2.122M18.364 18.364l-2.122-2.122M5.636 18.364l2.122-2.122M18.364 5.636l-2.122 2.122" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  ),
};

export default function MainCategories({
  categories,
  title = "Categorías Principales",
  subtitle = "Encuentra el estilo perfecto para cada espacio",
}: MainCategoriesProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section className={styles.mainCategoriesSection}>
      <div className={styles.sectionHeader}>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>

      <div className={styles.categoriesContainer}>
        {/* Vista de cards en grid */}
        <div className={styles.categoriesGrid}>
          {categories.map((category, index) => (
            <a
              key={category.id}
              href={`/categories/${category.slug}`}
              className={`${styles.categoryCard} ${
                hoveredId === category.id ? styles.active : ""
              } ${activeIndex === index ? styles.featured : ""}`}
              onMouseEnter={() => {
                setHoveredId(category.id);
                setActiveIndex(index);
              }}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Imagen de fondo */}
              <div className={styles.cardBackground}>
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className={styles.cardImage}
                  style={{ objectFit: "cover" }}
                />
                <div className={styles.cardOverlay} />
              </div>

              {/* Contenido */}
              <div className={styles.cardContent}>
                {/* Icono */}
                <div className={styles.iconWrapper}>
                  {category.icon}
                </div>

                {/* Info */}
                <div className={styles.cardInfo}>
                  <h3 className={styles.categoryName}>{category.name}</h3>
                  <p className={styles.categoryDescription}>
                    {category.description}
                  </p>
                  {category.productCount && (
                    <span className={styles.productCount}>
                      {category.productCount} productos
                    </span>
                  )}
                </div>

                {/* Botón explorar */}
                <div className={styles.exploreButton}>
                  <span>Explorar</span>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>

              {/* Línea decorativa animada */}
              <div className={styles.decorativeLine} />
            </a>
          ))}
        </div>

        {/* Indicadores de navegación móvil */}
        <div className={styles.mobileIndicators}>
          {categories.map((_, index) => (
            <button
              key={index}
              className={`${styles.indicator} ${
                activeIndex === index ? styles.indicatorActive : ""
              }`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Ver categoría ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export { CategoryIcons };
