"use client";
import { useState, useEffect } from "react";
import Image, { StaticImageData } from "next/image";
import styles from "../../styles/featuredProducts.module.scss";

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: StaticImageData | string;
  rating?: number;
  isNew?: boolean;
  subscriberDiscount?: number; // Descuento adicional para suscriptores
}

interface FeaturedProductsProps {
  bestSellers: Product[];
  newArrivals: Product[];
  recommended: Product[];
  title?: string;
}

type TabType = "bestSellers" | "newArrivals" | "recommended";

export default function FeaturedProducts({
  bestSellers,
  newArrivals,
  recommended,
  title = "Productos Destacados",
}: FeaturedProductsProps) {
  const [activeTab, setActiveTab] = useState<TabType>("bestSellers");
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>(bestSellers);

  const tabs = [
    { id: "bestSellers" as TabType, label: "Más Vendidos", icon: "🔥" },
    { id: "newArrivals" as TabType, label: "Nuevos", icon: "✨" },
    { id: "recommended" as TabType, label: "Recomendados", icon: "⭐" },
  ];

  const getActiveProducts = () => {
    switch (activeTab) {
      case "bestSellers":
        return bestSellers;
      case "newArrivals":
        return newArrivals;
      case "recommended":
        return recommended;
      default:
        return bestSellers;
    }
  };

  // Manejar cambio de tab con animación skeleton
  const handleTabChange = (tabId: TabType) => {
    if (tabId === activeTab || showSkeleton) return;
    
    setShowSkeleton(true);
    setActiveTab(tabId);
    
    // Mostrar skeleton por un momento y luego mostrar productos
    setTimeout(() => {
      const newProducts = tabId === "bestSellers" 
        ? bestSellers 
        : tabId === "newArrivals" 
          ? newArrivals 
          : recommended;
      setDisplayedProducts(newProducts);
      setShowSkeleton(false);
    }, 400);
  };

  // Skeleton Card Component
  const SkeletonCard = ({ index }: { index: number }) => (
    <article 
      className={styles.skeletonCard}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className={styles.skeletonImage}></div>
      <div className={styles.skeletonInfo}>
        <div className={styles.skeletonStars}></div>
        <div className={styles.skeletonTitle}></div>
        <div className={styles.skeletonTitleShort}></div>
        <div className={styles.skeletonPrice}></div>
        <div className={styles.skeletonButton}></div>
      </div>
    </article>
  );

  // Sincronizar productos al montar
  useEffect(() => {
    setDisplayedProducts(getActiveProducts());
  }, []);

  const formatPrice = (price: number) => {
    return `S/. ${price.toLocaleString("es-PE")}`;
  };

  const calculateDiscount = (original: number, current: number) => {
    return Math.round(((original - current) / original) * 100);
  };

  const renderStars = (rating: number = 5) => {
    return (
      <div className={styles.stars}>
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className={i < Math.floor(rating) ? styles.starFilled : styles.starEmpty}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <section className={styles.featuredSection}>
      <div className={styles.sectionHeader}>
        <h2>{title}</h2>
        
        {/* Tabs de navegación */}
        <div className={styles.tabsContainer}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ""}`}
              onClick={() => handleTabChange(tab.id)}
            >
              <span className={styles.tabIcon}>{tab.icon}</span>
              <span className={styles.tabLabel}>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Grid de productos */}
      <div className={styles.productsGrid}>
        {showSkeleton ? (
          // Skeleton Loading UI
          [...Array(8)].map((_, index) => (
            <SkeletonCard key={`skeleton-${index}`} index={index} />
          ))
        ) : (
          displayedProducts.map((product, index) => (
          <article 
            key={`${activeTab}-${product.id}`} 
            className={`${styles.productCard} ${styles.fadeIn}`}
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            {/* Imagen */}
            <a href={`/product/${product.id}`} className={styles.imageWrapper}>
              <Image
                src={product.image}
                alt={product.name}
                fill
                className={styles.productImage}
                style={{ objectFit: "cover" }}
              />
              {/* Badges */}
              {product.isNew && <span className={styles.newBadge}>Nuevo</span>}
              {product.originalPrice && (
                <span className={styles.discountBadge}>
                  -{calculateDiscount(product.originalPrice, product.price)}%
                </span>
              )}
              {product.subscriberDiscount && (
                <span className={styles.subscriberBadge}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                  </svg>
                  -{product.subscriberDiscount}% Suscriptor
                </span>
              )}
            </a>

            {/* Info del producto */}
            <div className={styles.productInfo}>
              {/* Rating */}
              {product.rating && renderStars(product.rating)}

              {/* Nombre */}
              <a href={`/product/${product.id}`} className={styles.productName}>
                {product.name}
              </a>

              {/* Precios */}
              <div className={styles.priceRow}>
                <span className={styles.currentPrice}>
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <del className={styles.originalPrice}>
                    {formatPrice(product.originalPrice)}
                  </del>
                )}
              </div>

              {/* Botón de compra */}
              <button className={styles.buyButton}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
                <span>Agregar</span>
              </button>
            </div>
          </article>
        ))
        )}
      </div>

      {/* Ver más */}
      <div className={styles.viewAllWrapper}>
        <a href="/products" className={styles.viewAllButton}>
          Ver todos los productos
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
        </a>
      </div>
    </section>
  );
}
