// El use client significa que el componente debe ejecutarse en el navegador del cliente
"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "../../styles/navbar.module.scss";
import iconoFb from "../../iconos/facebook.png";
import iconoIg from "../../iconos/instagram.png";
import iconoWa from "../../iconos/whatsapp.png";
import iconoUser from "../../iconos/user.svg";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Marcar como montado después de la hidratación
  useEffect(() => {
    setMounted(true);
  }, []);

  // Efecto para detectar scroll y cambiar apariencia del navbar
  useEffect(() => {
    if (!mounted) return;
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    // Verificar posición inicial
    handleScroll();
    //este evento esta ejecutandose en cada momento que se hace scroll
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mounted]);

  // Cerrar menú móvil al hacer click en un enlace
  const closeMobileMenu = () => setMobileMenuOpen(false);

  const navItems = [
    { label: "MUEBLES", href: "/muebles" },
    { label: "PERSONALIZADOS", href: "/personalizados" },
    { label: "OFERTAS", href: "/ofertas" },
    { label: "SOBRE NOSOTROS", href: "/sobre-nosotros" },
    { label: "CONTACTO", href: "/contacto" },
  ];

  const socialLinks = [
    {
      href: "https://www.facebook.com",
      icon: iconoFb,
      alt: "Facebook",
      title: "Síguenos en Facebook"
    },
    {
      href: "https://www.instagram.com",
      icon: iconoIg,
      alt: "Instagram",
      title: "Síguenos en Instagram"
    },
    {
      href: "https://wa.me/",
      icon: iconoWa,
      alt: "WhatsApp",
      title: "Contáctanos por WhatsApp"
    }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Redirect to search results page
      window.location.href = `/busqueda?q=${encodeURIComponent(searchQuery)}`;
      setSearchModalOpen(false);
      setSearchQuery("");
    }
  };

  const openSearchModal = () => {
    setSearchModalOpen(true);
  };

  const closeSearchModal = () => {
    setSearchModalOpen(false);
    setSearchQuery("");
  };

  return (
    <nav className={`${styles.navbar} ${mounted && isScrolled ? styles.scrolled : ''}`}>
      {/* PRIMERA FILA - Top Header */}
      <div className={styles.headerTop}>
        <div className={styles.headerTopContainer}>
          {/* Logo */}
          <Link href="/" className={styles.logo} aria-label="Ir a la página principal">
            <span className={styles.logoText}>ARVORA</span>
          </Link>

          {/* Right Section - Icons */}
          <div className={styles.topRightSection}>
            {/* Search Button */}
            <button onClick={openSearchModal} className={styles.searchBtn} aria-label="Buscar">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="10.5" cy="10.5" r="7.5" stroke="currentColor" strokeWidth="2"/>
                <path d="M17.1213 15.2929L16.4142 14.5858L15 16L15.7071 16.7071L17.1213 15.2929ZM19.2426 20.2426C19.6331 20.6332 20.2663 20.6332 20.6568 20.2426C21.0473 19.8521 21.0473 19.219 20.6568 18.8284L19.2426 20.2426ZM15.7071 16.7071L19.2426 20.2426L20.6568 18.8284L17.1213 15.2929L15.7071 16.7071Z" fill="currentColor"/>
              </svg>
            </button>

            {/* Social Icons */}
            <div className={styles.socialIcons} role="list" aria-label="Redes sociales">
              {socialLinks.map((social) => (
                <a
                  key={social.alt}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.title}
                  className={styles.socialLink}
                  role="listitem"
                >
                  <Image
                    src={social.icon}
                    alt={social.alt}
                    width={18}
                    height={18}
                    className={styles.socialIcon}
                  />
                </a>
              ))}
            </div>

            {/* User Account */}
            <Link href="/login" className={styles.accountBtn} aria-label="Mi cuenta">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.3333 19.25V17.4167C18.3333 16.4442 17.947 15.5116 17.2593 14.8239C16.5717 14.1363 15.6391 13.75 14.6666 13.75H7.33329C6.36083 13.75 5.4282 14.1363 4.74057 14.8239C4.05293 15.5116 3.66663 16.4442 3.66663 17.4167V19.25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M11 10.0833C13.0251 10.0833 14.6667 8.44171 14.6667 6.41667C14.6667 4.39162 13.0251 2.75 11 2.75C8.975 2.75 7.33337 4.39162 7.33337 6.41667C7.33337 8.44171 8.975 10.0833 11 10.0833Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>

            {/* Cart */}
            <button className={styles.cartBtn} aria-label="Carrito de compras">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.5 20C9.77614 20 10 19.7761 10 19.5C10 19.2239 9.77614 19 9.5 19C9.22386 19 9 19.2239 9 19.5C9 19.7761 9.22386 20 9.5 20Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M18.5 20C18.7761 20 19 19.7761 19 19.5C19 19.2239 18.7761 19 18.5 19C18.2239 19 18 19.2239 18 19.5C18 19.7761 18.2239 20 18.5 20Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M3 3H6.27273L8.46545 13.7117C8.54027 14.08 8.7452 14.4109 9.04436 14.6464C9.34351 14.8818 9.71784 15.0069 10.1018 14.9997H18.0545C18.4385 15.0069 18.8129 14.8818 19.112 14.6464C19.4112 14.4109 19.6161 14.08 19.6909 13.7117L21 6.9999H7.09091" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className={styles.cartCount}>0</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className={`${styles.hamburger} ${mobileMenuOpen ? styles.active : ""}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileMenuOpen}
            >
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
            </button>
          </div>
        </div>
      </div>

      {/* SEGUNDA FILA - Bottom Navigation */}
      <div className={styles.headerBottom}>
        <div className={styles.headerBottomContainer}>
          {/* Navigation Links */}
          <ul className={`${styles.navLinks} ${mobileMenuOpen ? styles.active : ""}`}>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={closeMobileMenu}
                  className={styles.navLink}
                >
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Search Modal */}
      {searchModalOpen && (
        <div className={styles.searchModal} onClick={closeSearchModal}>
          <div className={styles.searchModalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.searchHeader}>
              <h2 className={styles.searchTitle}>Buscar en Arvora</h2>
              <button onClick={closeSearchModal} className={styles.closeModalBtn} aria-label="Cerrar">
                ✕
              </button>
            </div>
            <form onSubmit={handleSearch} className={styles.searchModalForm}>
              <div className={styles.searchInputGroup}>
                <input
                  type="text"
                  placeholder="¿Qué muebles buscas?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={styles.searchModalInput}
                  autoFocus
                />
                <button type="submit" className={styles.searchModalBtn} aria-label="Buscar">
                  🔍
                </button>
              </div>
            </form>
            <div className={styles.searchSuggestions}>
              <p className={styles.suggestionTitle}>Búsquedas populares:</p>
              <div className={styles.suggestionTags}>
                <span className={styles.tag} onClick={() => setSearchQuery("mesas")}>Mesas</span>
                <span className={styles.tag} onClick={() => setSearchQuery("sillas")}>Sillas</span>
                <span className={styles.tag} onClick={() => setSearchQuery("sofás")}>Sofás</span>
                <span className={styles.tag} onClick={() => setSearchQuery("armarios")}>Armarios</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className={styles.mobileOverlay}
          onClick={closeMobileMenu}
          aria-hidden="true"
        ></div>
      )}
    </nav>
  );
}
