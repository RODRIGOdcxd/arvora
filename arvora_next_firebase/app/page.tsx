import Navbar from "./components/Navbar";
import Image from "next/image";
import styles from "../styles/home.module.scss";
import PanelP from "../iconos/images.jpeg";
import ImageSlider from "./components/ImageSlider";
import ProductCarousel from "./components/ProductCarousel";
import CategoryGrid from "./components/CategoryGrid";
import MainCategories, { CategoryIcons } from "./components/MainCategories";
import FeaturedProducts from "./components/FeaturedProducts";
import SubscriptionBanner from "./components/SubscriptionBanner";

export default function Home() {
  // Slides para el carousel
  const sliderData = [
    {
      id: 1,
      image: PanelP,
      alt: "Colección de muebles premium",
      title: "Nueva Colección 2025",
      subtitle: "Descubre los muebles que transformarán tu hogar",
    },
    {
      id: 2,
      image: PanelP,
      alt: "Herramientas profesionales",
      title: "Herramientas Profesionales",
      subtitle: "Calidad y precisión para cada proyecto",
    },
    {
      id: 3,
      image: PanelP,
      alt: "Ofertas especiales",
      title: "Ofertas de Temporada",
      subtitle: "Hasta 40% de descuento en productos seleccionados",
    },
    {
      id: 4,
      image: PanelP,
      alt: "Diseño interior",
      title: "Diseña tu Espacio",
      subtitle: "Muebles modernos para cada rincón",
    },
  ];

  const products = [
    {
      id: 1,
      name: "Escritorio de Madera Maciza",
      category: "Muebles",
      price: "$450",
      image: PanelP,
      rating: 4.8,
    },
    {
      id: 2,
      name: "Juego de Herramientas Premium",
      category: "Herramientas",
      price: "$180",
      image: PanelP,
      rating: 4.9,
    },
    {
      id: 3,
      name: "Estantería Modulable",
      category: "Muebles",
      price: "$320",
      image: PanelP,
      rating: 4.7,
    },
    {
      id: 4,
      name: "Taladro Profesional",
      category: "Herramientas",
      price: "$280",
      image: PanelP,
      rating: 4.8,
    },
  ];

  const features = [
    {
      title: "Productos de Calidad",
      description: "Muebles y herramientas de primera categoría",
      icon: "⭐",
    },
    {
      title: "Envío Rápido",
      description: "Entrega en 24-48 horas a todo el país",
      icon: "🚚",
    },
    {
      title: "Garantía Total",
      description: "Garantía de 2 años en todos nuestros productos",
      icon: "✅",
    },
    {
      title: "Atención Personalizada",
      description: "Soporte técnico disponible 24/7",
      icon: "💬",
    },
  ];

  const testimonials = [
    {
      name: "Carlos González",
      role: "Contratista",
      message:
        "Excelente calidad en herramientas y muy buen servicio al cliente.",
      rating: 5,
    },
    {
      name: "María López",
      role: "Diseñadora Interior",
      message: "Los muebles son hermosos y durables. Recomiendo ARVORA.",
      rating: 5,
    },
    {
      name: "Juan Pérez",
      role: "Carpintero",
      message: "Las mejores herramientas al mejor precio. ¡100% recomendado!",
      rating: 5,
    },
  ];

  // Productos en promoción para el carrusel
  const promoProducts = [
    {
      id: 1,
      name: "Set de Jarrones de Vidrio",
      image: PanelP,
      salePrice: 498,
      originalPrice: 782,
      rating: 5,
      reviewCount: 2,
      tags: ["Vidrio soplado", "Artesanal"],
    },
    {
      id: 2,
      name: "Set de Candelabros",
      image: PanelP,
      salePrice: 427,
      originalPrice: 569,
      rating: 5,
      reviewCount: 1,
      tags: ["Simplicidad", "Latón cepillado"],
    },
    {
      id: 3,
      name: "Candelabros Latón Bronceado",
      image: PanelP,
      salePrice: 604,
      originalPrice: 906,
      rating: 4.75,
      reviewCount: 4,
      tags: ["Artesanal", "Latón bronceado"],
      badge: "NEW",
    },
    {
      id: 4,
      name: "2 Vasos y Jarra",
      image: PanelP,
      salePrice: 313,
      originalPrice: 398,
      rating: 5,
      reviewCount: 1,
      tags: ["Diseño moderno", "Vidrio"],
    },
    {
      id: 5,
      name: "Set de 4 Macetas",
      image: PanelP,
      salePrice: 711,
      originalPrice: 995,
      rating: 4.83,
      reviewCount: 6,
      tags: ["Concreto", "Hecho a mano"],
      badge: "VALUE BUNDLE",
    },
    {
      id: 6,
      name: "Manta de Lana",
      image: PanelP,
      salePrice: 2842,
      originalPrice: 3552,
      rating: 5,
      reviewCount: 1,
      tags: ["100% Lana Merino"],
    },
    {
      id: 7,
      name: "Set Cojines de Lino",
      image: PanelP,
      salePrice: 1776,
      originalPrice: 2558,
      rating: 4.5,
      reviewCount: 2,
      tags: ["Hecho en Italia", "Lino sólido"],
    },
    {
      id: 8,
      name: "Throw Bundle",
      image: PanelP,
      salePrice: 1066,
      originalPrice: 1492,
      rating: 5,
      reviewCount: 1,
      tags: ["Hecho en Italia", "Lino sólido"],
    },
  ];

  // Categorías para el grid dinámico
  const categoryGridData = [
    {
      id: 1,
      image: PanelP,
      caption: "NUEVO",
      title: "Set de Jarrones de Vidrio",
      buttonText: "EXPLORAR",
      buttonLink: "/products/glass-vases",
      backgroundColor: "#585149",
      textColor: "#ffffff",
      columnSize: "large" as const,
    },
    {
      id: 2,
      image: PanelP,
      caption: "22% OFF",
      title: "Kits de Candelabros",
      buttonText: "AHORRAR",
      buttonLink: "/products/candleholder-set",
      backgroundColor: "#212225",
      textColor: "#ffffff",
      columnSize: "small" as const,
    },
    {
      id: 3,
      image: PanelP,
      caption: "Recién Llegado",
      title: "Kits para Dormitorio",
      buttonText: "VER MÁS",
      buttonLink: "/collections/bedroom",
      backgroundColor: "#343434",
      textColor: "#ffffff",
      columnSize: "small" as const,
    },
    {
      id: 4,
      image: PanelP,
      caption: "Presentando",
      title: "Nuestros Accesorios",
      buttonText: "COMPRAR",
      buttonLink: "/collections/accessories",
      backgroundColor: "#4a4339",
      textColor: "#ffffff",
      columnSize: "large" as const,
    },
  ];

  // Categorías principales con iconos
  const mainCategoriesData = [
    {
      id: 1,
      name: "Sala",
      slug: "sala",
      image: PanelP,
      description: "Sofás, mesas de centro y muebles para tu sala de estar",
      productCount: 124,
      icon: CategoryIcons.sala,
    },
    {
      id: 2,
      name: "Dormitorio",
      slug: "dormitorio",
      image: PanelP,
      description: "Camas, armarios y todo para tu descanso perfecto",
      productCount: 98,
      icon: CategoryIcons.dormitorio,
    },
    {
      id: 3,
      name: "Cocina",
      slug: "cocina",
      image: PanelP,
      description: "Muebles funcionales y elegantes para tu cocina",
      productCount: 76,
      icon: CategoryIcons.cocina,
    },
    {
      id: 4,
      name: "Oficina",
      slug: "oficina",
      image: PanelP,
      description: "Escritorios, sillas ergonómicas y organización",
      productCount: 89,
      icon: CategoryIcons.oficina,
    },
    {
      id: 5,
      name: "Decoración",
      slug: "decoracion",
      image: PanelP,
      description: "Accesorios y detalles que transforman espacios",
      productCount: 156,
      icon: CategoryIcons.decoracion,
    },
  ];

  // Productos Más Vendidos
  const bestSellersData = [
    {
      id: 1,
      name: "Sofá Modular Escandinavo",
      price: 2499,
      originalPrice: 2999,
      image: PanelP,
      rating: 5,
      isNew: false,
      subscriberDiscount: 10,
    },
    {
      id: 2,
      name: "Mesa de Centro Nogal",
      price: 899,
      image: PanelP,
      rating: 4.5,
      subscriberDiscount: 15,
    },
    {
      id: 3,
      name: "Lámpara de Pie Arcó",
      price: 459,
      originalPrice: 599,
      image: PanelP,
      rating: 5,
    },
    {
      id: 4,
      name: "Silla Ergonómica Pro",
      price: 1299,
      image: PanelP,
      rating: 4.8,
      subscriberDiscount: 8,
    },
    {
      id: 5,
      name: "Estantería Flotante Set",
      price: 349,
      image: PanelP,
      rating: 4.7,
    },
    {
      id: 6,
      name: "Cama King con Cabecera",
      price: 3299,
      originalPrice: 3899,
      image: PanelP,
      rating: 5,
      subscriberDiscount: 12,
    },
    {
      id: 7,
      name: "Escritorio Ejecutivo",
      price: 1599,
      image: PanelP,
      rating: 4.9,
    },
    {
      id: 8,
      name: "Juego de Cojines Premium",
      price: 189,
      image: PanelP,
      rating: 4.6,
      subscriberDiscount: 20,
    },
  ];

  // Nuevos Productos
  const newArrivalsData = [
    {
      id: 9,
      name: "Sofá Curvo Bouclé",
      price: 3499,
      image: PanelP,
      rating: 5,
      isNew: true,
      subscriberDiscount: 15,
    },
    {
      id: 10,
      name: "Mesa Consola Marmol",
      price: 1299,
      image: PanelP,
      rating: 4.8,
      isNew: true,
    },
    {
      id: 11,
      name: "Espejo Decorativo XXL",
      price: 599,
      image: PanelP,
      rating: 5,
      isNew: true,
      subscriberDiscount: 10,
    },
    {
      id: 12,
      name: "Sillón Individual Cuero",
      price: 1899,
      image: PanelP,
      rating: 4.9,
      isNew: true,
    },
    {
      id: 13,
      name: "Alfombra Persa Moderna",
      price: 799,
      image: PanelP,
      isNew: true,
      subscriberDiscount: 18,
    },
    {
      id: 14,
      name: "Aparador Minimalista",
      price: 1499,
      image: PanelP,
      rating: 4.7,
      isNew: true,
    },
    {
      id: 15,
      name: "Set Mesitas Nido",
      price: 449,
      image: PanelP,
      rating: 5,
      isNew: true,
      subscriberDiscount: 12,
    },
    {
      id: 16,
      name: "Banco Tapizado Terciopelo",
      price: 389,
      image: PanelP,
      rating: 4.8,
      isNew: true,
    },
  ];

  // Productos Recomendados
  const recommendedData = [
    {
      id: 17,
      name: "Comedor 6 Puestos Roble",
      price: 2899,
      originalPrice: 3499,
      image: PanelP,
      rating: 5,
      subscriberDiscount: 15,
    },
    {
      id: 18,
      name: "Librero Industrial",
      price: 999,
      image: PanelP,
      rating: 4.6,
      subscriberDiscount: 10,
    },
    {
      id: 19,
      name: "Cabecera Capitonada",
      price: 699,
      image: PanelP,
      rating: 4.9,
    },
    {
      id: 20,
      name: "Organizador de Closet",
      price: 549,
      originalPrice: 699,
      image: PanelP,
      rating: 4.7,
      subscriberDiscount: 8,
    },
    {
      id: 21,
      name: "Sillas Comedor x4",
      price: 1199,
      image: PanelP,
      rating: 5,
    },
    {
      id: 22,
      name: "Tocador con Espejo",
      price: 899,
      image: PanelP,
      rating: 4.8,
      subscriberDiscount: 12,
    },
    {
      id: 23,
      name: "Mueble TV Flotante",
      price: 749,
      originalPrice: 899,
      image: PanelP,
      rating: 4.9,
    },
    {
      id: 24,
      name: "Perchero de Pie",
      price: 299,
      image: PanelP,
      rating: 4.5,
      subscriberDiscount: 20,
    },
  ];

  return (
    <>
      {/* Importacion de Navbar */}
      <Navbar />
      <main className={styles.main}>
        {/* HERO SLIDER / CAROUSEL */}
        <ImageSlider
          slides={sliderData}
          autoPlayInterval={6000}
          showContent={true}
        />

        {/* CATEGORÍAS PRINCIPALES */}
        <MainCategories
          categories={mainCategoriesData}
          title="Categorías Principales"
          subtitle="Encuentra el estilo perfecto para cada espacio de tu hogar"
        />

        {/* PRODUCTOS DESTACADOS - Tabs */}
        <FeaturedProducts
          bestSellers={bestSellersData}
          newArrivals={newArrivalsData}
          recommended={recommendedData}
          title="Productos Destacados"
        />

        {/* CARRUSEL DE PRODUCTOS EN PROMOCIÓN */}
        <ProductCarousel
          products={promoProducts}
          title="Ofertas Especiales"
          subtitle="Productos con descuentos exclusivos por tiempo limitado"
        />

        {/* GRID DE CATEGORÍAS */}
        <CategoryGrid
          categories={categoryGridData}
          title="Explora Nuestras Colecciones"
          subtitle="Descubre categorías únicas para cada estilo"
        />

        {/* BANNER DE SUSCRIPCIÓN */}
        <SubscriptionBanner
          title="Suscríbete y recibe descuentos"
          subtitle="Únete a nuestra comunidad exclusiva y obtén acceso a ofertas especiales, nuevos lanzamientos y descuentos de hasta 25% en productos seleccionados."
          discount="25%"
          ctaText="Suscribirme Ahora"
          ctaLink="/subscription"
        />

        {/* PRODUCTOS DESTACADOS */}
        <section className={styles.featured}>
          <div className={styles.sectionHeader}>
            <h2>Productos Destacados</h2>
            <p>Los favoritos de nuestros clientes</p>
          </div>
          <div className={styles.productsGrid}>
            {products.map((product) => (
              <div key={product.id} className={styles.productCard}>
                <div className={styles.productImage}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className={styles.productImg}
                  />
                  <span className={styles.productBadge}>
                    {product.category}
                  </span>
                </div>
                <div className={styles.productInfo}>
                  <div className={styles.productRating}>
                    {"⭐".repeat(Math.floor(product.rating))}
                    <span className={styles.ratingNumber}>
                      {product.rating}
                    </span>
                  </div>
                  <h3>{product.name}</h3>
                  <p className={styles.productPrice}>{product.price}</p>
                  <button className={styles.btnAddCart}>
                    Agregar al Carrito
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CARACTERÍSTICAS */}
        <section className={styles.features}>
          <div className={styles.sectionHeader}>
            <h2>¿Por qué elegir ARVORA?</h2>
            <p>Somos tu mejor opción en muebles y herramientas</p>
          </div>
          <div className={styles.featuresGrid}>
            {features.map((feature) => (
              <div key={feature.title} className={styles.featureCard}>
                <div className={styles.featureIcon}>{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* TESTIMONIOS */}
        <section className={styles.testimonials}>
          <div className={styles.sectionHeader}>
            <h2>Lo que dicen nuestros clientes</h2>
            <p>Opiniones reales de usuarios satisfechos</p>
          </div>
          <div className={styles.testimonialsGrid}>
            {testimonials.map((testimonial, index) => (
              <div key={index} className={styles.testimonialCard}>
                <div className={styles.testimonialRating}>
                  {"⭐".repeat(testimonial.rating)}
                </div>
                <p className={styles.testimonialMessage}>
                  "{testimonial.message}"
                </p>
                <div className={styles.testimonialAuthor}>
                  <div>
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* NEWSLETTER */}
        <section className={styles.newsletter}>
          <div className={styles.newsletterContent}>
            <h2>Recibe nuestras ofertas exclusivas</h2>
            <p>Suscríbete para obtener descuentos especiales y novedades</p>
            <form className={styles.newsletterForm}>
              <input
                type="email"
                placeholder="Tu correo electrónico"
                required
              />
              <button type="submit" className={styles.btnSubscribe}>
                Suscribirse
              </button>
            </form>
          </div>
        </section>

        {/* FOOTER */}
        <footer className={styles.footer}>
          <div className={styles.footerContent}>
            <div className={styles.footerSection}>
              <h4>ARVORA</h4>
              <p>
                Tu tienda de confianza en muebles y herramientas de calidad.
              </p>
              <div className={styles.socialLinks}>
                <a href="#" aria-label="Facebook">
                  f
                </a>
                <a href="#" aria-label="Instagram">
                  📷
                </a>
                <a href="#" aria-label="WhatsApp">
                  💬
                </a>
              </div>
            </div>
            <div className={styles.footerSection}>
              <h5>Productos</h5>
              <ul>
                <li>
                  <a href="#">Muebles</a>
                </li>
                <li>
                  <a href="#">Herramientas</a>
                </li>
                <li>
                  <a href="#">Accesorios</a>
                </li>
                <li>
                  <a href="#">Ofertas</a>
                </li>
              </ul>
            </div>
            <div className={styles.footerSection}>
              <h5>Empresa</h5>
              <ul>
                <li>
                  <a href="#">Nosotros</a>
                </li>
                <li>
                  <a href="#">Contacto</a>
                </li>
                <li>
                  <a href="#">Blog</a>
                </li>
                <li>
                  <a href="#">Careers</a>
                </li>
              </ul>
            </div>
            <div className={styles.footerSection}>
              <h5>Legal</h5>
              <ul>
                <li>
                  <a href="#">Privacidad</a>
                </li>
                <li>
                  <a href="#">Términos</a>
                </li>
                <li>
                  <a href="#">Cookies</a>
                </li>
                <li>
                  <a href="#">Seguridad</a>
                </li>
              </ul>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>&copy; 2024 ARVORA. Todos los derechos reservados.</p>
          </div>
        </footer>
      </main>
    </>
  );
}
