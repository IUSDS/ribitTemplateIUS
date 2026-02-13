import React from "react";
import { IoBoatOutline, IoShieldCheckmarkOutline } from "react-icons/io5";
import { LuClipboardCheck, LuRefreshCw, LuGlobe, LuBadgeCheck, LuFileText } from "react-icons/lu";
import { TbEngine, TbTools, TbAlertTriangleFilled } from "react-icons/tb";
import { MdOutlineWaves } from "react-icons/md";
import { HiOutlinePhone, HiOutlineMail } from "react-icons/hi";
import { RiGlobalLine } from "react-icons/ri";

/**
 * NOTE:
 * - Keep legacy shape so older locale routes (de/fr/it) using components/warranty/* won't break.
 * - V2 reads: hero, section1.registration/transfer/snapshot/leftCard, section2.coverage/notices,
 *   section4.steps/note/resolution, service, and section5.limitations for the final accordion.
 */

// ---------- ENGLISH ----------
export const warrantyData = {
  hero: {
    icon: "🛡️",
    title: "Warranty",
    subtitle: "USA and Canada Limited Warranty",
    downloadLabel: "Download PDF",
    badges: [
      { icon: "⭐", label: "5-Year Coverage" },
      { icon: "🔧", label: "Nationwide Service" },
      { icon: "✓", label: "Transferable" },
    ],
  },

  section1: {
    tag: "Warranty Basics",
    title: "Registration Eligibility & Warranty Transfer",
    description: "Simple requirements and transfer steps to keep your coverage active.",

    // Legacy fields (used by older components)
    heading: "Registration & Eligibility",
    text:
      "This warranty applies to the original purchaser in the U.S.A. or Canada who registers the boat within 60 days of purchase. Boats purchased directly from RIB-IT are automatically registered.",

    timeframe: [
      {
        icon: <IoBoatOutline className="text-[#0B204F]" size={22} />,
        title: "Hulls",
        warrantyTime: "5 Years Recreational / 1 Year Commercial",
      },
      {
        icon: <TbEngine className="text-[#0B204F]" size={22} />,
        title: "Outboard Motors",
        warrantyTime: "7 Years Warranty",
      },
      {
        icon: <MdOutlineWaves className="text-[#0B204F]" size={22} />,
        title: "Hypalon Tubing",
        warrantyTime: "5 Years Recreational / 1 Year Commercial",
      },
    ],

    // V2 fields
    leftCard: {
      icon: "🚤",
      title: "PROTECTED",
      subtitle: "Your Investment is Our Priority",
      stats: [
        { value: "5", label: "Years Coverage" },
        { value: "7", label: "Year Motors" },
      ],
    },

    registration: {
      icon: <LuClipboardCheck className="text-[#F41E1E]" size={22} />,
      title: "Registration & Eligibility",
      text:
        "This warranty applies to the original purchaser in the U.S.A. or Canada who registers the boat within 60 days of purchase. Boats purchased directly from RIB-IT are automatically registered.",
      features: [
        { icon: <LuBadgeCheck size={18} />, label: "Auto-registered purchases" },
        { icon: <LuFileText size={18} />, label: "60-day registration window" },
        { icon: <LuRefreshCw size={18} />, label: "Transferable warranty" },
        { icon: <LuGlobe size={18} />, label: "USA & Canada coverage" },
      ],
    },

    transfer: {
      icon: <LuRefreshCw className="text-[#F41E1E]" size={22} />,
      title: "Warranty Transfer",
      text:
        "The warranty is transferable if the original purchase was registered and RIB-IT receives written notice, including the Hull Identification Number (HIN), within 30 days of transfer.",
      highlight: {
        title: "Important",
        text:
          "Warranty terms vary by material type. See coverage details below for specific information about hulls, motors, Hypalon tubing, and accessories.",
      },
    },

    snapshot: {
      icon: <IoShieldCheckmarkOutline className="text-[#F41E1E]" size={22} />,
      title: "Coverage Snapshot",
      text: "At-a-glance warranty terms by major component.",
      items: null, // falls back to timeframe in UI
    },
  },

  section2: {
    tag: "Coverage Details",
    title: "What's Covered",
    description: "Comprehensive warranty coverage for key components and materials.",

    // Legacy fields (used by older components)
    heading: "What's Covered",
    para1:
      "If RIB-IT determines that a buoyancy tube or seam (excluding color) is defective in material or workmanship during years 1–5, a replacement hull or tube may be offered at a discount from current MSRP. All warranty determinations are made by RIB-IT after inspection by an authorized service center and at its sole discretion.",
    para2:
      "This warranty is void if the Hull Identification Number (HIN) plate is altered, defaced, or removed.",

    // V2 structured fields
    coverage: [
      {
        icon: <IoBoatOutline size={22} />,
        title: "Hulls",
        terms: [
          { label: "5 Years Recreational", variant: "standard" },
          { label: "1 Year Commercial", variant: "commercial" },
        ],
        text:
          "Aluminum hulls and superstructures are covered against defects in material and workmanship for 5 years recreational use or 1 year commercial use.",
      },
      {
        icon: <TbEngine size={22} />,
        title: "Outboard Motors",
        terms: [{ label: "7 Years Warranty", variant: "standard" }],
        text:
          "All outboard motors come with a comprehensive 7-year manufacturer's warranty for your peace of mind.",
      },
      {
        icon: <MdOutlineWaves size={22} />,
        title: "Hypalon Tubing",
        terms: [
          { label: "5 Years Recreational", variant: "standard" },
          { label: "1 Year Commercial", variant: "commercial" },
        ],
        text:
          "Premium Hypalon buoyancy tubes are warranted for 5 years recreational or 1 year commercial use against material and workmanship defects.",
      },
      {
        icon: <TbTools size={22} />,
        title: "Parts & Accessories",
        terms: [{ label: "1 Year", variant: "standard" }],
        text:
          "RIB-IT parts, attachments, accessories, and electrical components are warranted for one year from the original purchase date.",
      },
    ],

    notices: [
      {
        icon: <TbAlertTriangleFilled className="text-amber-600" size={20} />,
        title: "Important Notice",
        text:
          "If RIB-IT determines that a buoyancy tube or seam (excluding color) is defective in material or workmanship during years 1–5, a replacement hull or tube may be offered at a discount from current MSRP. All warranty determinations are made by RIB-IT after inspection by an authorized service center and at its sole discretion.",
      },
      {
        icon: <TbAlertTriangleFilled className="text-amber-600" size={20} />,
        title: "Warranty Void Condition",
        text:
          "This warranty is void if the Hull Identification Number (HIN) plate is altered, defaced, or removed.",
      },
    ],
  },

  section3: {
    tag: "Important Information",
    title: "Exclusions from This Warranty",
    description:
      "Understanding what is not covered helps you maintain your RIB properly and avoid voiding your warranty.",

    // Legacy fields
    heading: "Exclusions from This Warranty",

    exclusions: [
      {
        question: "Which components and accessories are not covered?",
        answer:
          "Outboard engines, transmissions, generators, air conditioning, antifouling paint, and all non-RIB-IT components; refer to their separate manufacturer warranties.",
      },
      {
        question: "What counts as misuse, abuse, or negligence?",
        answer:
          "Improper docking, beaching, towing, collision, puncture, fire, theft, abrasion, or over/under inflation, including resulting internal baffle damage.",
      },
      {
        question: "What causes seam separation?",
        answer: "Excessive heat or prolonged UV exposure.",
      },
      {
        question: "What leads to seam and baffle damage?",
        answer:
          "Overinflation, incorrect inflation devices, or improper chamber fill sequence.",
      },
      {
        question: "What happens if the engine exceeds the capacity plate limit?",
        answer:
          "Installing or operating an engine exceeding the rated capacity voids coverage.",
      },
      {
        question: "What type of usage voids the warranty?",
        answer: "Competition, charter, fleet, or rental operation voids coverage.",
      },
      {
        question: "What is the warranty limit for commercial use?",
        answer: "Commercial use is limited to a one (1) year warranty term.",
      },
      {
        question: "Who can perform warranty repairs?",
        answer:
          "Only the Manufacturer or an approved repair center may perform covered repairs.",
      },
      {
        question: "What natural events are not covered?",
        answer:
          "Acts of God, including abnormal water, wind, or severe weather conditions.",
      },
      {
        question: "What improper handling can cause damage?",
        answer: "Improper trailering, lifting, cradling, or davit use.",
      },
      {
        question: "What modifications void the warranty?",
        answer:
          "Alterations or tampering, including transom changes or incorrect engine shaft installation.",
      },
      {
        question: "What environmental conditions cause damage?",
        answer:
          "Corrosive water, airborne fallout, chemicals, acid rain, hail, windstorm, or lightning exposure.",
      },
      {
        question: "What maintenance failures lead to damage?",
        answer:
          "Lack of maintenance, improper assembly, or sustained over/under inflation.",
      },
      {
        question: "What wear and tear is not covered?",
        answer:
          "Normal wear, fading, dulling, blistering, aging, or impact-related spider cracking.",
      },
      {
        question: "Are costs due to loss of use covered?",
        answer:
          "Transportation, freight, rigging, de-rigging, and loss-of-use costs are excluded.",
      },
      {
        question: "Are incidental damages covered?",
        answer:
          "Consequential, incidental, punitive, indirect, or contingent damages are excluded.",
      },
      {
        question: "What moisture-related damage is not covered?",
        answer:
          "Moisture damage from failure to maintain protective coatings on wood or composites.",
      },
      {
        question: "What cleaning products void the warranty?",
        answer:
          "Strong detergents or silicone-based products applied to buoyancy tubes void coverage.",
      },
    ],
  },

  section4: {
    tag: "How to File",
    title: "Procedures for Warranty Claims",
    description: "Follow these steps to ensure your warranty claim is processed efficiently.",

    // Legacy fields
    heading: "Procedures for Warranty Claims",
    para1:
      "You must contact your nearest RIB-IT service center within 30 days of discovering a claimed defect. Provide reasonable access for inspection and repair by delivering the boat or defective part (with proof of purchase) to an authorized service center during normal business hours. If delivery is not possible, provide written notice to RIB-IT to arrange inspection; transportation and related costs are the purchaser’s responsibility.",
    para2:
      "RIB-IT’s sole obligation is, at its option, to repair, replace with new or certified remanufactured parts, refund the purchase price, or offer a prorated credit toward a comparable replacement if deemed non-repairable.",

    // V2 structured
    cardTitle: "Filing a Warranty Claim",
    steps: [
      {
        title: "Step 1: Contact Within 30 Days",
        text:
          "You must contact your nearest RIB-IT service center within 30 days of discovering a claimed defect to remain eligible for warranty consideration.",
      },
      {
        title: "Step 2: Provide Access for Inspection",
        text:
          "Provide RIB-IT reasonable access and opportunity to repair. Claims must be made by delivering the boat or defective part, with proof of purchase, to an authorized service center during normal business hours.",
      },
      {
        title: "Step 3: Alternative Arrangements",
        text:
          "If delivery is not possible, written notice must be provided to RIB-IT to arrange inspection. Transportation and related costs are the purchaser’s responsibility. Non-covered service costs are also the purchaser’s responsibility.",
      },
    ],
    note: {
      title: "Important",
      text: "Do not ship products directly to RIB-IT unless requested.",
    },
    resolution: {
      title: "RIB-IT's Resolution Options",
      text:
        "RIB-IT's sole obligation is, at its option, to repair, replace with new or certified remanufactured parts, refund the purchase price, or offer a prorated credit toward a comparable replacement if deemed non-repairable.",
    },
  },

  // V2 Service + Form section
  service: {
    tag: "Support",
    title: "Get Warranty Service",
    description: "For service locations and warranty assistance, contact us through any of these methods:",
    contacts: [
      {
        icon: <HiOutlinePhone size={18} />,
        label: "(800) 881-8512",
        href: "tel:+18008818512",
      },
      {
        icon: <RiGlobalLine size={18} />,
        label: "ribitboats.com",
        href: "https://ribitboats.com",
        target: "_blank",
      },
      {
        icon: <HiOutlineMail size={18} />,
        label: "sales@ribitboats.com",
        href: "mailto:sales@ribitboats.com?subject=warranty",
      },
    ],
    questionsLine:
      "Have questions regarding a RIB you purchased from us, please send us a detailed email to warranties@ribitboats.com",
  },

  // Legacy limitation section (V2 uses this as Section 6 accordion)
  section5: {
    tag: "Legal Terms",
    title: "Limitation of Liability",
    description: "Important legal information about this warranty and your rights.",
    subTitle: "Other Important Information",

    // Legacy fields
    heading: "Limitation of Liability",
    limitations: [
      {
        question: "What is the only warranty given by RIB-IT?",
        answer: "This written warranty is the only warranty provided by RIB-IT; no other warranties are authorized.",
      },
      {
        question: "Are there any implied warranties?",
        answer:
          "Implied warranties, including merchantability and fitness for a particular purpose, are limited to the express warranties above; some states may not permit such limitations.",
      },
      {
        question: "What is RIB-IT's sole obligation under this warranty?",
        answer:
          "RIB-IT's sole obligation is repair or replacement as provided herein, which is your exclusive remedy.",
      },
      {
        question: "What is the maximum obligation for a claim?",
        answer:
          "RIB-IT's liability shall not exceed the purchase price of the product or specific part at issue.",
      },
      {
        question: "Does RIB-IT cover incidental or consequential damages?",
        answer:
          "Consequential, incidental, punitive, indirect, or contingent damages are expressly excluded.",
      },
      {
        question: "Do state or province laws affect these limitations?",
        answer:
          "Some states or provinces do not allow warranty duration limits or damage exclusions; these limitations may not apply.",
      },
      {
        question: "What legal rights do consumers have?",
        answer:
          "This warranty provides specific legal rights, which vary by state or province.",
      },
      {
        question: "Can RIB-IT change the design of its boats?",
        answer:
          "RIB-IT may change design or materials without obligation to modify previously manufactured or sold units.",
      },
      {
        question: "What is RIB-IT's full obligation regarding its boats?",
        answer:
          "RIB-IT's entire obligation is limited to this written warranty, except as otherwise required by law.",
      },
      {
        question: "Can dealers or others make warranties on behalf of RIB-IT?",
        answer:
          "No dealer or other person is authorized to assume additional warranty or liability on RIB-IT's behalf.",
      },
      {
        question: "What does the Federal Boat Safety Act of 1971 require?",
        answer:
          "Manufacturers are required to notify first purchasers of qualifying defects.",
      },
      {
        question: "What happens if a purchaser does not register their boat?",
        answer:
          "Failure to complete online registration constitutes waiver of the right to defect notification.",
      },
    ],
  },
};

// ---------- SPANISH ----------
export const warrantyDataSpanish = {
  hero: {
    icon: "🛡️",
    title: "Garantía",
    subtitle: "Garantía limitada en EE. UU. y Canadá",
    downloadLabel: "Descargar PDF",
    badges: [
      { icon: "⭐", label: "Cobertura de 5 años" },
      { icon: "🔧", label: "Servicio nacional" },
      { icon: "✓", label: "Transferible" },
    ],
  },

  section1: {
    tag: "Información de garantía",
    title: "Elegibilidad de registro y transferencia",
    description: "Requisitos simples para mantener activa tu cobertura.",

    heading: "Registro y elegibilidad",
    text:
      "Esta garantía se aplica al comprador original en EE. UU. o Canadá que registre la embarcación dentro de los 60 días posteriores a la compra. Las embarcaciones compradas directamente a RIB-IT se registran automáticamente.",

    timeframe: [
      {
        icon: <IoBoatOutline className="text-[#0B204F]" size={22} />,
        title: "Cascos",
        warrantyTime: "5 años recreativo / 1 año comercial",
      },
      {
        icon: <TbEngine className="text-[#0B204F]" size={22} />,
        title: "Motores fuera de borda",
        warrantyTime: "7 años de garantía",
      },
      {
        icon: <MdOutlineWaves className="text-[#0B204F]" size={22} />,
        title: "Tubos Hypalon",
        warrantyTime: "5 años recreativo / 1 año comercial",
      },
    ],

    leftCard: {
      icon: "🚤",
      title: "PROTEGIDO",
      subtitle: "Tu inversión es nuestra prioridad",
      stats: [
        { value: "5", label: "Años de cobertura" },
        { value: "7", label: "Años motores" },
      ],
    },

    registration: {
      icon: <LuClipboardCheck className="text-[#F41E1E]" size={22} />,
      title: "Registro y elegibilidad",
      text:
        "Esta garantía se aplica al comprador original en EE. UU. o Canadá que registre la embarcación dentro de los 60 días posteriores a la compra. Las embarcaciones compradas directamente a RIB-IT se registran automáticamente.",
      features: [
        { icon: <LuBadgeCheck size={18} />, label: "Compras registradas automáticamente" },
        { icon: <LuFileText size={18} />, label: "Ventana de registro de 60 días" },
        { icon: <LuRefreshCw size={18} />, label: "Garantía transferible" },
        { icon: <LuGlobe size={18} />, label: "Cobertura en EE. UU. y Canadá" },
      ],
    },

    transfer: {
      icon: <LuRefreshCw className="text-[#F41E1E]" size={22} />,
      title: "Transferencia de garantía",
      text:
        "La garantía es transferible si la compra original fue registrada y RIB-IT recibe una notificación por escrito, incluyendo el Número de Identificación del Casco (HIN), dentro de los 30 días posteriores a la transferencia.",
      highlight: {
        title: "Importante",
        text:
          "Los términos de la garantía varían según el tipo de material. Revisa los detalles de cobertura para cascos, motores, tubos Hypalon y accesorios.",
      },
    },

    snapshot: {
      icon: <IoShieldCheckmarkOutline className="text-[#F41E1E]" size={22} />,
      title: "Resumen de cobertura",
      text: "Términos de garantía de un vistazo por componente principal.",
      items: null,
    },
  },

  section2: {
    tag: "Detalles de cobertura",
    title: "Qué está cubierto",
    description: "Cobertura completa para componentes y materiales clave.",

    heading: "Qué está cubierto",
    para1:
      "Si RIB-IT determina que un tubo de flotabilidad o una costura (excluyendo el color) es defectuosa en material o mano de obra durante los años 1 a 5, puede ofrecerse un reemplazo con descuento sobre el MSRP vigente. Todas las determinaciones se realizan tras inspección de un centro autorizado y a discreción de RIB-IT.",
    para2:
      "Esta garantía queda anulada si la placa del Número de Identificación del Casco (HIN) es alterada, dañada o removida.",

    coverage: [
      {
        icon: <IoBoatOutline size={22} />,
        title: "Cascos",
        terms: [
          { label: "5 años recreativo", variant: "standard" },
          { label: "1 año comercial", variant: "commercial" },
        ],
        text:
          "Los cascos y superestructuras de aluminio están cubiertos contra defectos de material y mano de obra por 5 años (recreativo) o 1 año (comercial).",
      },
      {
        icon: <TbEngine size={22} />,
        title: "Motores fuera de borda",
        terms: [{ label: "7 años de garantía", variant: "standard" }],
        text:
          "Todos los motores fuera de borda incluyen una garantía integral del fabricante por 7 años.",
      },
      {
        icon: <MdOutlineWaves size={22} />,
        title: "Tubos Hypalon",
        terms: [
          { label: "5 años recreativo", variant: "standard" },
          { label: "1 año comercial", variant: "commercial" },
        ],
        text:
          "Los tubos de flotación Hypalon están garantizados por 5 años (recreativo) o 1 año (comercial) contra defectos de material y mano de obra.",
      },
      {
        icon: <TbTools size={22} />,
        title: "Piezas y accesorios",
        terms: [{ label: "1 año", variant: "standard" }],
        text:
          "Piezas, accesorios, aditamentos y componentes eléctricos están garantizados por un (1) año desde la fecha de compra original.",
      },
    ],

    notices: [
      {
        icon: <TbAlertTriangleFilled className="text-amber-600" size={20} />,
        title: "Aviso importante",
        text:
          "Si RIB-IT determina que un tubo de flotabilidad o una costura (excluyendo el color) es defectuosa durante los años 1 a 5, puede ofrecerse un reemplazo con descuento sobre el MSRP vigente. La determinación final se realiza tras inspección y a discreción de RIB-IT.",
      },
      {
        icon: <TbAlertTriangleFilled className="text-amber-600" size={20} />,
        title: "Condición que anula la garantía",
        text:
          "Esta garantía queda anulada si la placa del Número de Identificación del Casco (HIN) es alterada, dañada o removida.",
      },
    ],
  },

  section3: {
    tag: "Información importante",
    title: "Exclusiones de esta garantía",
    description: "Saber qué no está cubierto ayuda a evitar anulaciones y mal uso.",

    heading: "Exclusiones de esta garantía",
    exclusions: warrantyData.section3.exclusions.map((x) => x), // same structure; Spanish-specific text not required for V2
  },

  section4: {
    tag: "Cómo presentar",
    title: "Procedimientos para reclamos de garantía",
    description: "Sigue estos pasos para procesar tu reclamo de manera eficiente.",

    heading: "Procedimientos para reclamos de garantía",
    para1:
      "Debes contactar a tu centro de servicio RIB-IT más cercano dentro de los 30 días posteriores a detectar un posible defecto. Proporciona acceso razonable para inspección y reparación, y entrega la embarcación o la pieza con prueba de compra a un centro autorizado en horario laboral. Si no es posible, envía notificación por escrito para coordinar inspección; el transporte y costos relacionados son responsabilidad del comprador.",
    para2:
      "La única obligación de RIB-IT es, a su elección, reparar, reemplazar con piezas nuevas o remanufacturadas certificadas, reembolsar el precio de compra u ofrecer crédito prorrateado hacia un reemplazo comparable si se considera irreparable.",

    cardTitle: "Presentar un reclamo de garantía",
    steps: [
      {
        title: "Paso 1: Contacta dentro de 30 días",
        text:
          "Contacta a tu centro de servicio RIB-IT más cercano dentro de los 30 días posteriores a descubrir el defecto para ser elegible.",
      },
      {
        title: "Paso 2: Proporciona acceso para inspección",
        text:
          "Entrega la embarcación o la pieza defectuosa con prueba de compra a un centro autorizado durante el horario laboral normal.",
      },
      {
        title: "Paso 3: Arreglos alternativos",
        text:
          "Si no puedes entregar el producto, envía notificación por escrito para coordinar la inspección. El transporte y costos relacionados son responsabilidad del comprador; servicios no cubiertos también.",
      },
    ],
    note: {
      title: "Importante",
      text: "No envíes productos directamente a RIB-IT a menos que se solicite.",
    },
    resolution: {
      title: "Opciones de resolución de RIB-IT",
      text:
        "RIB-IT puede reparar, reemplazar, reembolsar el precio de compra u ofrecer crédito prorrateado hacia un reemplazo comparable si se considera irreparable.",
    },
  },

  service: {
    tag: "Soporte",
    title: "Obtén servicio de garantía",
    description: "Para ubicaciones de servicio y asistencia, contáctanos por cualquiera de estos medios:",
    contacts: [
      { icon: <HiOutlinePhone size={18} />, label: "(800) 881-8512", href: "tel:+18008818512" },
      { icon: <RiGlobalLine size={18} />, label: "ribitboats.com", href: "https://ribitboats.com", target: "_blank" },
      { icon: <HiOutlineMail size={18} />, label: "sales@ribitboats.com", href: "mailto:sales@ribitboats.com?subject=warranty" },
    ],
    questionsLine:
      "Have questions regarding a RIB you purchased from us, please send us a detailed email to warranties@ribitboats.com",
  },

  section5: {
    tag: "Términos legales",
    title: "Limitación de responsabilidad",
    description: "Información legal importante sobre esta garantía y tus derechos.",
    subTitle: "Otra información importante",
    heading: "Limitación de responsabilidad",
    limitations: [
      {
        question: "¿Cuál es la única garantía ofrecida por RIB-IT?",
        answer:
          "Esta garantía escrita es la única garantía proporcionada por RIB-IT; no se autorizan otras garantías.",
      },
      {
        question: "¿Existen garantías implícitas?",
        answer:
          "Las garantías implícitas, incluyendo comerciabilidad e idoneidad, se limitan a las garantías expresas anteriores; algunos estados pueden no permitir dichas limitaciones.",
      },
      {
        question: "¿Cuál es la única obligación de RIB-IT bajo esta garantía?",
        answer:
          "La única obligación de RIB-IT es reparar o reemplazar según lo indicado; este es tu recurso exclusivo.",
      },
      {
        question: "¿Cuál es la obligación máxima para un reclamo?",
        answer:
          "La responsabilidad de RIB-IT no excederá el precio de compra del producto o la pieza específica.",
      },
      {
        question: "¿RIB-IT cubre daños incidentales o consecuentes?",
        answer:
          "Se excluyen expresamente daños consecuentes, incidentales, punitivos, indirectos o contingentes.",
      },
      {
        question: "¿Las leyes estatales o provinciales afectan estas limitaciones?",
        answer:
          "Algunos estados o provincias no permiten límites de duración o exclusiones de daños; estas limitaciones pueden no aplicar.",
      },
      {
        question: "¿Qué derechos legales tienen los consumidores?",
        answer:
          "Esta garantía otorga derechos legales específicos que varían según el estado o la provincia.",
      },
      {
        question: "¿Puede RIB-IT cambiar el diseño de sus embarcaciones?",
        answer:
          "RIB-IT puede cambiar el diseño o materiales sin obligación de modificar unidades previamente fabricadas o vendidas.",
      },
      {
        question: "¿Cuál es la obligación total de RIB-IT respecto a sus embarcaciones?",
        answer:
          "La obligación completa se limita a esta garantía escrita, salvo lo requerido por ley.",
      },
      {
        question: "¿Pueden distribuidores u otros otorgar garantías en nombre de RIB-IT?",
        answer:
          "Ningún distribuidor u otra persona está autorizada a asumir garantías adicionales en nombre de RIB-IT.",
      },
      {
        question: "¿Qué exige la Ley Federal de Seguridad en Embarcaciones de 1971?",
        answer:
          "Los fabricantes deben notificar a los primeros compradores sobre defectos que califiquen.",
      },
      {
        question: "¿Qué sucede si un comprador no registra su embarcación?",
        answer:
          "No completar el registro en línea constituye una renuncia al derecho de notificación de defectos.",
      },
    ],
  },
};

// ---------- OTHER LOCALES (kept to avoid breaking routes; content mirrors English) ----------
// IMPORTANT: Do NOT JSON-clone warrantyData because it contains React elements (icons).
// JSON cloning removes the element "type" and leaves a plain object -> crashes during prerender.
export const warrantyDataFrench = warrantyData;
export const warrantyDataGerman = warrantyData;
export const warrantyDataItalian = warrantyData;