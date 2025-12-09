import mail from "@/public/icons/mail-field.png";
import { FaFacebookF } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

/**
 * Footer data (English).
 * Contains contact details, social media links, quick links, and gallery images.
 */
export const footerData = {
  contactDetails: [
    {
      mainText: "LOCATIONS",
      subText: "Westchester New York",
      subText2: "Fort Lauderdale Florida",
      subText3: "",
      icon: "/icons/location.png",
    },
    {
      mainText: "EMAIL ADDRESS",
      subText: " sales@ribitboats.com",
      icon: "/icons/mail-footer.png",
    },
    {
      mainText: "PHONE NUMBER",
      subText: "  (833) 742-2628",
      icon: "/icons/call.png",
    },
  ],
  socialMediaLinks: [
    {
      name: "instagram",
      url: "https://www.instagram.com/ribitboats",
      icon: <FaInstagram size={18} className="text-white" />,
    },
    {
      name: "facebook",
      url: "https://www.facebook.com/RibitBoats",
      icon: <FaFacebookF size={18} className="text-white" />,
    },

    {
      name: "Linkedin",
      url: "https://www.linkedin.com/company/ribitboats",
      icon: <FaLinkedin size={18} className="text-white" />,
    },
    {
      name: "X",
      url: "https://x.com/ribitboats",
      icon: <FaXTwitter size={18} className="text-white" />,
    },
  ],
  logoBlue: "/logos/logo-blue.png",
  logoWhite: "/logos/logo-white.png",
  buttonText: "SUBSCRIBE",
  buttonHref: "",
  inputFieldIcon: mail,
  quickLinks: [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/aboutUs" },
    { name: "Models", href: "/models" },
    { name: "Contact", href: "/contactUs" },
  ],
  quickLinks2: [
    { name: "Home", href: "/" },
    { name: "About", href: "/aboutUs" },
    { name: "Models", href: "/models" },
    { name: "Express Docks", href: "https://www.expressdocks.com/" },
    { name: "Contact Us", href: "/contactUs" },
    { name: "Boat Chocks", href: "https://boatchocks.com/" },
    { name: "Services", href: "/services" },
    { name: "Warranty", href: "/warranty" },
    { name: "Financing", href: "/financing" },
  ],
  footerGallery: [
    {
      img: "/images/home/footer_gallery_1.jpg",
    },
    {
      img: "/images/home/footer_gallery_2.webp",
    },
    {
      img: "/images/home/footer_gallery_3.jpg",
    },
    {
      img: "/images/home/footer_gallery_4.jpg",
    },
    {
      img: "/images/home/footer_gallery_5.jpg",
    },
    {
      img: "/images/home/footer_gallery_6.webp",
    },
  ],

  footerImg:
    "https://pub-002c701481b24532b0abc2b3f2946a1a.r2.dev/logos/logo-blue.png",
  welcomeNote:
    "RIB-IT Boats – Precision-engineered aluminum RIBs built for strength, speed, and adventure. Unmatched durability, cutting-edge design, and performance you can trust.",
};

export const footerDataGerman = {
  contactDetails: [
    {
      mainText: "STANDORT",
      subText: "Westchester New Your",
      subText2: "Fort Lauderdale",
      subText3: "Florida",
      icon: "/icons/location.png",
    },
    {
      mainText: "E-MAIL-ADRESSE",
      subText: " sales@ribitboats.com",
      icon: "/icons/mail-footer.png",
    },
    {
      mainText: "TELEFONNUMMER",
      subText: " (833) 742-2628",
      icon: "/icons/call.png",
    },
  ],
  socialMediaLinks: [
    {
      name: "instagram",
      url: "https://www.instagram.com/ribitboats",
    },
    { name: "facebook", url: "https://www.facebook.com/RibitBoats" },

    { name: "Linkedin", url: "https://www.twitter.com" },
    {
      name: "X",
      url: "https://www.pinterest.com",
    },
  ],
  logoBlue: "/logos/logo-blue.png",
  logoWhite: "/logos/logo-white.png",
  buttonText: "ABONNIEREN",
  buttonHref: "",
  inputFieldIcon: mail,
  quickLinks: [
    { name: "Startseite", href: "/" },
    { name: "Über uns", href: "/aboutUs" },
    { name: "Zeitplan", href: "/scheduler" },
    { name: "Kontakt", href: "/contactUs" },
  ],
  footerGallery: [
    {
      img: "/images/home/footer_gallery_1.jpg",
    },
    {
      img: "/images/home/footer_gallery_2.webp",
    },
    {
      img: "/images/home/footer_gallery_3.jpg",
    },
    {
      img: "/images/home/footer_gallery_4.jpg",
    },
    {
      img: "/images/home/footer_gallery_5.jpg",
    },
    {
      img: "/images/home/footer_gallery_6.webp",
    },
  ],

  footerImg:
    "https://pub-002c701481b24532b0abc2b3f2946a1a.r2.dev/logos/logo-blue.png",
  welcomeNote:
    "RIB-IT Boats – Präzisionsgefertigte Aluminium-RIBs für Stärke, Geschwindigkeit und Abenteuer. Unübertroffene Haltbarkeit, modernes Design und Leistung, auf die Sie sich verlassen können.",
};

export const footerDataSpanish = {
  contactDetails: [
    {
      mainText: "UBICACIÓN",
      subText: "Westchester New Your",
      subText2: "Fort Lauderdale",
      subText3: "Florida",
      icon: "/icons/location.png",
    },
    {
      mainText: "DIRECCIÓN DE CORREO ELECTRÓNICO",
      subText: " sales@ribitboats.com",
      icon: "/icons/mail-footer.png",
    },
    {
      mainText: "NÚMERO DE TELÉFONO",
      subText: " (833) 742-2628",
      icon: "/icons/call.png",
    },
  ],
  socialMediaLinks: [
    {
      name: "instagram",
      url: "https://www.instagram.com/ribitboats",
    },
    { name: "facebook", url: "https://www.facebook.com/RibitBoats" },

    { name: "Linkedin", url: "https://www.twitter.com" },
    {
      name: "X",
      url: "https://www.pinterest.com",
    },
  ],
  logoBlue: "/logos/logo-blue.png",
  logoWhite: "/logos/logo-white.png",
  buttonText: "SUSCRIBIRSE",
  buttonHref: "",
  inputFieldIcon: mail,
  quickLinks: [
    { name: "Inicio", href: "/" },
    { name: "Sobre Nosotros", href: "/aboutUs" },
    { name: "Horario", href: "/scheduler" },
    { name: "Contacto", href: "/contactUs" },
  ],
  footerGallery: [
    {
      img: "/images/home/footer_gallery_1.jpg",
    },
    {
      img: "/images/home/footer_gallery_2.webp",
    },
    {
      img: "/images/home/footer_gallery_3.jpg",
    },
    {
      img: "/images/home/footer_gallery_4.jpg",
    },
    {
      img: "/images/home/footer_gallery_5.jpg",
    },
    {
      img: "/images/home/footer_gallery_6.webp",
    },
  ],

  footerImg:
    "https://pub-002c701481b24532b0abc2b3f2946a1a.r2.dev/logos/logo-blue.png",
  welcomeNote:
    "RIB-IT Boats – RIBs de aluminio diseñados con precisión para resistencia, velocidad y aventura. Durabilidad inigualable, diseño de vanguardia y rendimiento en el que puedes confiar.",
};

export const footerDataFrench = {
  contactDetails: [
    {
      mainText: "LOCALISATION",
      subText: "Westchester New Your",
      subText2: "Fort Lauderdale",
      subText3: "Florida",
      icon: "/icons/location.png",
    },
    {
      mainText: "ADRESSE E-MAIL",
      subText: " sales@ribitboats.com",
      icon: "/icons/mail-footer.png",
    },
    {
      mainText: "NUMÉRO DE TÉLÉPHONE",
      subText: " (833) 742-2628",
      icon: "/icons/call.png",
    },
  ],
  socialMediaLinks: [
    {
      name: "instagram",
      url: "https://www.instagram.com/ribitboats",
    },
    { name: "facebook", url: "https://www.facebook.com/RibitBoats" },

    { name: "Linkedin", url: "https://www.twitter.com" },
    {
      name: "X",
      url: "https://www.pinterest.com",
    },
  ],
  logoBlue: "/logos/logo-blue.png",
  logoWhite: "/logos/logo-white.png",
  buttonText: "S'ABONNER",
  buttonHref: "",
  inputFieldIcon: mail,
  quickLinks: [
    { name: "Accueil", href: "/" },
    { name: "À Propos", href: "/aboutUs" },
    { name: "Programme", href: "/scheduler" },
    { name: "Contact", href: "/contactUs" },
  ],
  footerGallery: [
    {
      img: "/images/home/footer_gallery_1.jpg",
    },
    {
      img: "/images/home/footer_gallery_2.webp",
    },
    {
      img: "/images/home/footer_gallery_3.jpg",
    },
    {
      img: "/images/home/footer_gallery_4.jpg",
    },
    {
      img: "/images/home/footer_gallery_5.jpg",
    },
    {
      img: "/images/home/footer_gallery_6.webp",
    },
  ],

  footerImg:
    "https://pub-002c701481b24532b0abc2b3f2946a1a.r2.dev/logos/logo-blue.png",
  welcomeNote:
    "RIB-IT Boats – RIBs en aluminium conçus avec précision pour la solidité, la vitesse et l'aventure. Une durabilité inégalée, un design innovant et des performances fiables.",
};

export const footerDataItalian = {
  contactDetails: [
    {
      mainText: "POSIZIONE",
      subText: "Westchester New Your",
      subText2: "Fort Lauderdale",
      subText3: "Florida",
      icon: "/icons/location.png",
    },
    {
      mainText: "INDIRIZZO EMAIL",
      subText: " sales@ribitboats.com",
      icon: "/icons/mail-footer.png",
    },
    {
      mainText: "NUMERO DI TELEFONO",
      subText: " (833) 742-2628",
      icon: "/icons/call.png",
    },
  ],
  socialMediaLinks: [
    {
      name: "instagram",
      url: "https://www.instagram.com/ribitboats",
    },
    { name: "facebook", url: "https://www.facebook.com/RibitBoats" },

    { name: "Linkedin", url: "https://www.twitter.com" },
    {
      name: "X",
      url: "https://www.pinterest.com",
    },
  ],
  logoBlue: "/logos/logo-blue.png",
  logoWhite: "/logos/logo-white.png",
  buttonText: "ISCRIVITI",
  buttonHref: "",
  inputFieldIcon: mail,
  quickLinks: [
    { name: "Home", href: "/" },
    { name: "Chi Siamo", href: "/aboutUs" },
    { name: "Programma", href: "/scheduler" },
    { name: "Contatto", href: "/contactUs" },
  ],
  footerGallery: [
    {
      img: "/images/home/footer_gallery_1.jpg",
    },
    {
      img: "/images/home/footer_gallery_2.webp",
    },
    {
      img: "/images/home/footer_gallery_3.jpg",
    },
    {
      img: "/images/home/footer_gallery_4.jpg",
    },
    {
      img: "/images/home/footer_gallery_5.jpg",
    },
    {
      img: "/images/home/footer_gallery_6.webp",
    },
  ],

  footerImg:
    "https://pub-002c701481b24532b0abc2b3f2946a1a.r2.dev/logos/logo-blue.png",
  welcomeNote:
    "RIB-IT Boats – RIB in alluminio progettati con precisione per resistenza, velocità e avventura. Durabilità impareggiabile, design all'avanguardia e prestazioni affidabili.",
};
