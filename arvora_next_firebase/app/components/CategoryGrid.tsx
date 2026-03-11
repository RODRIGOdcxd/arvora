"use client";
import Image, { StaticImageData } from "next/image";
import styles from "../../styles/categoryGrid.module.scss";

interface CategoryCard {
  id: number;
  image: StaticImageData | string;
  caption: string; // "NEW", "22% OFF", "Just Arrived", etc.
  title: string;
  buttonText: string;
  buttonLink: string;
  backgroundColor: string; // Color de fondo de la card
  textColor?: string; // Color del texto (default: white)
  columnSize?: "large" | "small"; // large = 7 cols, small = 5 cols
}

interface CategoryGridProps {
  categories: CategoryCard[];
  title?: string;
  subtitle?: string;
}

export default function CategoryGrid({
  categories,
  title,
  subtitle,
}: CategoryGridProps) {
  return (
    <section className={styles.categorySection}>
      {(title || subtitle) && (
        <div className={styles.sectionHeader}>
          {title && <h2>{title}</h2>}
          {subtitle && <p>{subtitle}</p>}
        </div>
      )}

      <div className={styles.grid}>
        {categories.map((category) => (
          <article
            key={category.id}
            className={`${styles.card} ${
              category.columnSize === "large" ? styles.cardLarge : styles.cardSmall
            }`}
            style={{
              "--card-bg": category.backgroundColor,
              "--card-text": category.textColor || "#ffffff",
            } as React.CSSProperties}
          >
            {/* Imagen */}
            <a href={category.buttonLink} className={styles.cardImageWrapper}>
              <div className={styles.cardImage}>
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className={styles.image}
                  style={{ objectFit: "cover", objectPosition: "center" }}
                />
              </div>
            </a>

            {/* Contenido */}
            <div className={styles.cardContent}>
              {/* Caption/Badge */}
              <span className={styles.caption}>{category.caption}</span>

              {/* Título */}
              <h3 className={styles.cardTitle}>{category.title}</h3>

              {/* Botón */}
              <a href={category.buttonLink} className={styles.cardButton}>
                <span className={styles.buttonIcon}>
                  <svg
                    width="21"
                    height="9"
                    viewBox="0 0 21 9"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M20.354 4.854a.5.5 0 0 0 0-.708L17.172.964a.5.5 0 1 0-.707.708L19.293 4.5l-2.828 2.828a.5.5 0 1 0 .707.708l3.182-3.182ZM0 5h20V4H0v1Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <span className={styles.buttonText}>{category.buttonText}</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
