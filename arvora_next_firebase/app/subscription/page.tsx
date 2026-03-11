"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "../../styles/subscription.module.scss";

interface Plan {
  id: string;
  name: string;
  price: number;
  period: string;
  discount: string;
  features: string[];
  popular?: boolean;
}

export default function SubscriptionPage() {
  const [selectedPlan, setSelectedPlan] = useState<string>("premium");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const plans: Plan[] = [
    {
      id: "basic",
      name: "Básico",
      price: 0,
      period: "Gratis",
      discount: "5%",
      features: [
        "5% de descuento en productos seleccionados",
        "Acceso a ofertas mensuales",
        "Newsletter con novedades",
      ],
    },
    {
      id: "premium",
      name: "Premium",
      price: 9.99,
      period: "/mes",
      discount: "15%",
      popular: true,
      features: [
        "15% de descuento en todos los productos",
        "Envío gratis en pedidos +S/.200",
        "Acceso anticipado a nuevos productos",
        "Ofertas exclusivas semanales",
        "Soporte prioritario 24/7",
      ],
    },
    {
      id: "vip",
      name: "VIP",
      price: 24.99,
      period: "/mes",
      discount: "25%",
      features: [
        "25% de descuento en TODOS los productos",
        "Envío gratis sin mínimo de compra",
        "Acceso a colecciones exclusivas",
        "Devoluciones extendidas (60 días)",
        "Asesoría personalizada de diseño",
        "Eventos VIP y lanzamientos",
      ],
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simular envío
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    alert(`¡Gracias por suscribirte al plan ${plans.find(p => p.id === selectedPlan)?.name}!`);
    setIsSubmitting(false);
  };

  return (
    <main className={styles.subscriptionPage}>
      {/* Header */}
      <div className={styles.header}>
        <Link href="/" className={styles.backLink}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12,19 5,12 12,5" />
          </svg>
          Volver al inicio
        </Link>
        
        <div className={styles.badge}>✦ Membresía Exclusiva</div>
        <h1>Suscríbete y ahorra más</h1>
        <p>Elige el plan que mejor se adapte a ti y comienza a disfrutar de descuentos exclusivos</p>
      </div>

      {/* Plans */}
      <div className={styles.plansContainer}>
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`${styles.planCard} ${selectedPlan === plan.id ? styles.selected : ""} ${plan.popular ? styles.popular : ""}`}
            onClick={() => setSelectedPlan(plan.id)}
          >
            {plan.popular && <span className={styles.popularBadge}>Más Popular</span>}
            
            <div className={styles.planHeader}>
              <h3>{plan.name}</h3>
              <div className={styles.discountTag}>Hasta {plan.discount} OFF</div>
            </div>

            <div className={styles.planPrice}>
              {plan.price === 0 ? (
                <span className={styles.priceValue}>Gratis</span>
              ) : (
                <>
                  <span className={styles.currency}>S/.</span>
                  <span className={styles.priceValue}>{plan.price}</span>
                  <span className={styles.period}>{plan.period}</span>
                </>
              )}
            </div>

            <ul className={styles.features}>
              {plan.features.map((feature, index) => (
                <li key={index}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20,6 9,17 4,12" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>

            <div className={styles.selectIndicator}>
              <div className={styles.radio}>
                {selectedPlan === plan.id && <div className={styles.radioInner}></div>}
              </div>
              <span>{selectedPlan === plan.id ? "Seleccionado" : "Seleccionar"}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Subscription Form */}
      <form className={styles.subscriptionForm} onSubmit={handleSubmit}>
        <h2>Completa tu suscripción</h2>
        
        <div className={styles.formGroup}>
          <label htmlFor="email">Correo electrónico</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@email.com"
            required
          />
        </div>

        <div className={styles.selectedPlanSummary}>
          <span>Plan seleccionado:</span>
          <strong>{plans.find(p => p.id === selectedPlan)?.name}</strong>
          <span className={styles.summaryDiscount}>
            {plans.find(p => p.id === selectedPlan)?.discount} descuento
          </span>
        </div>

        <button 
          type="submit" 
          className={styles.submitButton}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <span className={styles.loading}>Procesando...</span>
          ) : (
            <>
              Suscribirme al Plan {plans.find(p => p.id === selectedPlan)?.name}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12,5 19,12 12,19" />
              </svg>
            </>
          )}
        </button>

        <p className={styles.terms}>
          Al suscribirte aceptas nuestros <a href="/terms">Términos y Condiciones</a> y <a href="/privacy">Política de Privacidad</a>
        </p>
      </form>
    </main>
  );
}
