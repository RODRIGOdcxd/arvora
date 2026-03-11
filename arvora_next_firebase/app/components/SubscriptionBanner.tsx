"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "../../styles/subscriptionBanner.module.scss";

interface SubscriptionBannerProps {
  title?: string;
  subtitle?: string;
  discount?: string;
  ctaText?: string;
  ctaLink?: string;
}

export default function SubscriptionBanner({
  title = "Suscríbete y recibe descuentos",
  subtitle = "Únete a nuestra comunidad exclusiva y obtén acceso a ofertas especiales, nuevos lanzamientos y descuentos de hasta 25% en productos seleccionados.",
  discount = "25%",
  ctaText = "Suscribirme Ahora",
  ctaLink = "/subscription",
}: SubscriptionBannerProps) {
  const [isHovered, setIsHovered] = useState(false);

  const benefits = [
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>
      ),
      text: "Descuentos exclusivos",
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
          <polyline points="22,4 12,14.01 9,11.01" />
        </svg>
      ),
      text: "Acceso anticipado",
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="1" y="3" width="15" height="13" rx="2" />
          <path d="M16 8h2a2 2 0 012 2v6a2 2 0 01-2 2H7a2 2 0 01-2-2v-2" />
        </svg>
      ),
      text: "Envío gratis",
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
        </svg>
      ),
      text: "Soporte prioritario",
    },
  ];

  return (
    <section className={styles.subscriptionSection}>
      <div className={styles.container}>
        {/* Decorative elements */}
        <div className={styles.decorLeft}>
          <div className={styles.decorCircle}></div>
          <div className={styles.decorLine}></div>
        </div>
        <div className={styles.decorRight}>
          <div className={styles.decorCircle}></div>
          <div className={styles.decorLine}></div>
        </div>

        {/* Main content */}
        <div className={styles.content}>
          {/* Badge */}
          <div className={styles.exclusiveBadge}>
            <span className={styles.badgeIcon}>✦</span>
            <span>Membresía Exclusiva</span>
          </div>

          {/* Title */}
          <h2 className={styles.title}>{title}</h2>

          {/* Discount highlight */}
          <div className={styles.discountHighlight}>
            <span className={styles.discountText}>Hasta</span>
            <span className={styles.discountValue}>{discount}</span>
            <span className={styles.discountText}>de descuento</span>
          </div>

          {/* Subtitle */}
          <p className={styles.subtitle}>{subtitle}</p>

          {/* Benefits */}
          <div className={styles.benefits}>
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className={styles.benefitItem}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={styles.benefitIcon}>{benefit.icon}</div>
                <span>{benefit.text}</span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <Link
            href={ctaLink}
            className={styles.ctaButton}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <span className={styles.ctaText}>{ctaText}</span>
            <span className={`${styles.ctaArrow} ${isHovered ? styles.ctaArrowHover : ""}`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12,5 19,12 12,19" />
              </svg>
            </span>
          </Link>

          {/* Trust indicator */}
          <div className={styles.trustIndicator}>
            <div className={styles.avatarGroup}>
              <div className={styles.avatar}>👤</div>
              <div className={styles.avatar}>👤</div>
              <div className={styles.avatar}>👤</div>
              <div className={styles.avatarMore}>+2.5k</div>
            </div>
            <span className={styles.trustText}>suscriptores ya disfrutan de beneficios exclusivos</span>
          </div>
        </div>
      </div>
    </section>
  );
}
