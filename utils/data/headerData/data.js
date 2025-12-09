import phoneicon from "@/public/icons/phone.png";
import mailIcon from "@/public/icons/mail.png";
import clockIcon from "@/public/icons/clock.png";
import instaIcon from "@/public/icons/instagram.png";

/**
 * Header data (English).
 * Contains navigation links, contact info, social media links, and logo paths.
 */
export const headerData = {
  navLinks: [
    { name: "Home", href: "/", path: null },
    { name: "About Us", href: "/aboutUs", path: "aboutUs" },
    { name: "Models", href: "/models", path: "models" },
    { name: "Services", href: "/services", path: "services" },
    { name: "Warranty", href: "/warranty", path: "warranty" },
    { name: "Contact", href: "/contactUs", path: "contactUs" },
    { name: "Financing", href: "/financing", path: "financing" },
    { name: "Express Docks", href: "https://expressdocks.com/", path: "docks" },
    { name: "Boat Chocks", href: "https://boatchocks.com/", path: "chocks" },
    { name: "Blogs", href: "/blogs", path: "blogs" },
  ],
  infoIcon: phoneicon,
  infoText: "  (833) 742-2628",

  buttonText: "Call Us",
  buttonHref: "tel:+18337422628",
  email: "sales@ribitboats.com",
  emailIcon: mailIcon,
  openingTimes: "Mon - Sat: 8.00 am - 7.00 pm",
  openingTimesIcon: clockIcon,
  socialMediaText: "Visit our social pages",
  socialMediaLinks: [
    // { name: "facebook", icon: fbIcon, url: "https://www.facebook.com" },
    {
      name: "instagram",
      icon: instaIcon,
      text: "Instagram",
      url: "",
    },

    // { name: "twitter", icon: xIcon, url: "https://www.twitter.com" },
    // { name: "pinterest", icon: pinterestIcon, url: "https://www.pinterest.com" },
  ],
  sponsers: [{ text: "We are a proud Sponsor Of ExpressDocks" }],
  logoBlue: "/logos/logo-blue.png",
  logoWhite: "/logos/logo-white.png",
};

export const headerDataGerman = {
  navLinks: [
    { name: "Startseite", href: "/", path: null },
    { name: "Über Uns", href: "/aboutUs", path: "aboutUs" },
    { name: "Dienstleistungen", href: "/services", path: "services" },
    { name: "Mehr", href: "/more", path: "more" },
    { name: "Kontakt", href: "/contactUs", path: "contactUs" },
  ],
  infoIcon: phoneicon,
  infoText: " (833) 742-2628",

  buttonText: "Rufen Sie uns an",
  buttonHref: "tel:+18337422628",
  email: "sales@ribitboats.com",
  emailIcon: mailIcon,
  openingTimes: "Mo - Sa: 8.00 Uhr - 19.00 Uhr",
  openingTimesIcon: clockIcon,
  socialMediaText: "Besuchen Sie unsere Social-Media-Seiten",
  socialMediaLinks: [
    {
      name: "instagram",
      icon: instaIcon,
      text: "Instagram",
      url: "",
    },
  ],
  sponsers: [{ text: "Wir sind stolzer Sponsor von ExpressDocks" }],
  logoBlue: "/logos/logo-blue.png",
  logoWhite: "/logos/logo-white.png",
};

export const headerDataSpanish = {
  navLinks: [
    { name: "Inicio", href: "/", path: null },
    { name: "Sobre Nosotros", href: "/aboutUs", path: "aboutUs" },
    { name: "Servicios", href: "/services", path: "services" },
    { name: "Más", href: "/more", path: "more" },
    { name: "Contacto", href: "/contactUs", path: "contactUs" },
  ],
  infoIcon: phoneicon,
  infoText: " (833) 742-2628",

  buttonText: "Llámanos",
  buttonHref: "tel:+18337422628",
  email: "sales@ribitboats.com",
  emailIcon: mailIcon,
  openingTimes: "Lun - Sáb: 8:00 am - 7:00 pm",
  openingTimesIcon: clockIcon,
  socialMediaText: "Visita nuestras páginas sociales",
  socialMediaLinks: [
    {
      name: "instagram",
      icon: instaIcon,
      text: "Instagram",
      url: "",
    },
  ],
  sponsers: [{ text: "Somos un orgulloso patrocinador de ExpressDocks" }],
  logoBlue: "/logos/logo-blue.png",
  logoWhite: "/logos/logo-white.png",
};

export const headerDataFrench = {
  navLinks: [
    { name: "Accueil", href: "/", path: null },
    { name: "À Propos", href: "/aboutUs", path: "aboutUs" },
    { name: "Services", href: "/services", path: "services" },
    { name: "Plus", href: "/more", path: "more" },
    { name: "Contact", href: "/contactUs", path: "contactUs" },
  ],
  infoIcon: phoneicon,
  infoText: " (833) 742-2628",

  buttonText: "Appelez-nous",
  buttonHref: "tel:+18337422628",
  email: "sales@ribitboats.com",
  emailIcon: mailIcon,
  openingTimes: "Lun - Sam : 8h00 - 19h00",
  openingTimesIcon: clockIcon,
  socialMediaText: "Visitez nos pages sociales",
  socialMediaLinks: [
    {
      name: "instagram",
      icon: instaIcon,
      text: "Instagram",
      url: "",
    },
  ],
  sponsers: [{ text: "Nous sommes un fier sponsor d'ExpressDocks" }],
  logoBlue: "/logos/logo-blue.png",
  logoWhite: "/logos/logo-white.png",
};

export const headerDataItalian = {
  navLinks: [
    { name: "Home", href: "/", path: null },
    { name: "Chi Siamo", href: "/aboutUs", path: "aboutUs" },
    { name: "Servizi", href: "/services", path: "services" },
    { name: "Altro", href: "/more", path: "more" },
    { name: "Contatti", href: "/contactUs", path: "contactUs" },
  ],
  infoIcon: phoneicon,
  infoText: " (833) 742-2628",

  buttonText: "Chiamaci",
  buttonHref: "tel:+18337422628",
  email: "sales@ribitboats.com",
  emailIcon: mailIcon,
  openingTimes: "Lun - Sab: 8:00 - 19:00",
  openingTimesIcon: clockIcon,
  socialMediaText: "Visita le nostre pagine social",
  socialMediaLinks: [
    {
      name: "instagram",
      icon: instaIcon,
      text: "Instagram",
      url: "",
    },
  ],
  sponsers: [{ text: "Siamo orgogliosi sponsor di ExpressDocks" }],
  logoBlue: "/logos/logo-blue.png",
  logoWhite: "/logos/logo-white.png",
};
