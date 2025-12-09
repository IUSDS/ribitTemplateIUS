import { IoBoat } from "react-icons/io5";
import { LuShipWheel } from "react-icons/lu";
import { GiPipes } from "react-icons/gi";

/**
 * Warranty page data (English).
 * Details warranty coverage, exclusions, and claim procedures.
 */
export const warrantyData = {
  section1: {
    heading: "USA and Canada limited warranty",
    text: "The warranty on RIB-IT Boats or rigid hull inflatable boats is limited to the original purchaser in the U.S.A. or Canada who registers their product within 60 days of purchase. Boats purchased direct from RIB-IT  are automatically registered with purchaser of record. The warranty applies only to boats purchased and registered through RIB-IT Boats. This warranty is transferable, provided the original purchase was registered, and provided written notification of the transfer of the boat is received by RIB-IT  within 30 days of transfer. Written notification must include the Hull Identification Number. Your RIB-IT  warranty duration is based on the different material types. (See exclusions)",
    timeframe: [
      {
        icon: <IoBoat className="dark:text-primaryDark" size={25} />,
        title: "Hulls",
        warrantyTime: "5 Years Recreational / 1 Year Commercial",
      },
      {
        icon: <LuShipWheel className="dark:text-primaryDark" size={25} />,
        title: "Outboard Motors",
        warrantyTime: "7 Years manufacturers warranty",
      },
      {
        icon: <GiPipes className="dark:text-primaryDark" size={25} />,
        title: "Hypalon",
        warrantyTime: "5 Years Recreational / 1 Year Commercial",
      },
    ],
  },
  section2: {
    heading:
      "5 Year warranty on Hypalon tubing and Aluminum Hulls and superstructures",
    para1:
      "If it is determined by RIB-IT  the buoyancy tube or seams are defective in material or workmanship only (excluding color) during years  through 5 of ownership, a boat hull/replacement buoyancy tube will be offered at the following discount from current manufacturer’s suggested retail price for the model. After inspection of the condition of the boat by an authorized service center, determination of any warranty will be made by RIB-IT  at our sole discretion.",
    para2:
      "RIB-IT  parts, attachments, accessories, electrical , are warranted to be free from defects in material and structure for a period of 1 year from the original date of purchase or RIB-IT  will repair or replace said product (at its sole discretion) at no charge for labor and materials (excluding shipping costs). RIB-IT  retains the right to substitute comparable product. This warranty will be void if the Hull Identification Number (HIN) plate attached to the transom is changed, defaced or detached in any way.",
  },
  section3: {
    heading: "Exclusions from this warranty",
    exclusions: [
      {
        question: "Which components and accessories are not covered?",
        answer:
          "All outboard engines, transmissions, generators, air conditioning systems, antifouling bottom paint and any components and accessories not manufactured by RIB-IT  (See owner’s packet for separate warranty details, if any, on these products).",
      },
      {
        question: "What counts as misuse, abuse, or negligence?",
        answer:
          "Misuse, abuse, or negligence, including without limitation, improper docking, beaching or towing, collision, punctures, tearing, ripping, abrasion, theft, fire and over/under inflation of air chambers. Internal baffle damages due to over inflation, or improper inflation device and/or sequence.",
      },
      {
        question: "What causes seam separation?",
        answer: "Seam separation due to excessive heat exposure / UV exposure.",
      },
      {
        question: "What leads to seam and baffle damage?",
        answer:
          "Seam and baffle damages due to overinflating, or improper inflation device usage and/or chamber fill sequence.",
      },
      {
        question:
          "What happens if the engine exceeds the capacity plate limit?",
        answer:
          "The use of outboard engine in excess of that specified on the capacity plate.",
      },
      {
        question: "What type of usage voids the warranty?",
        answer:
          "Competition, charter, fleet, rental type usage of the boat or product.",
      },
      {
        question: "What is the warranty limit for commercial use?",
        answer:
          "Commercial (Business/Fire/Government/Resorts/Schools /Fisheries or similar professional maritime type usage) are limited to one year warranty.",
      },
      {
        question: "Who can perform warranty repairs?",
        answer:
          "Damages due to assembly, repairs or modifications performed by someone other than Manufacturer or approved repair center.",
      },
      {
        question: "What natural events are not covered?",
        answer:
          "Damage received through Acts of God, including but not limited to, abnormal water, wind or weather conditions, etc.",
      },
      {
        question: "What improper handling can cause damage?",
        answer:
          "Improper trailering, improper lifting, cradling or use of davits.",
      },
      {
        question: "What modifications void the warranty?",
        answer:
          "Alteration or tampering, including but not limited to, transom modification, installation of an engine with incorrect shaft length, etc.",
      },
      {
        question: "What environmental conditions cause damage?",
        answer:
          "Damages or corrosion from abnormal environmental conditions, including but not limited to corrosive water environment, airborne fallout, tree sap, chemical spills, acid rain, hail, windstorm, lightning, etc.",
      },
      {
        question: "What maintenance failures lead to damage?",
        answer:
          "Damages or corrosion due to lack of maintenance or premature wearing resulting from improper assembly or over/under inflation.",
      },
      {
        question: "What wear and tear is not covered?",
        answer:
          "Normal deterioration, wear, discoloration, dulling, crazing, osmotic blistering and aging of fabrics, metals, woods, plastic or fiberglass gel coat (including spider cracks caused by impacts or hull strikes).",
      },
      {
        question: "Are costs due to loss of use covered?",
        answer:
          "Costs resulting from loss of use, including but not limited to transportation or freight to service centers, rigging/de-rigging.",
      },
      {
        question: "Are incidental damages covered?",
        answer: "Consequential or incidental damages.",
      },
      {
        question: "What moisture-related damage is not covered?",
        answer:
          "Moisture damage to wooden parts, wooden laminates or composite assemblies resulting from failure to maintain the protective coating of these parts (varnish, caulking, etc.).",
      },
      {
        question: "What cleaning products void the warranty?",
        answer:
          "Use of strong detergents or silicone based products (ArmorAll or like agents) placed on buoyancy tubes will void this warranty.",
      },
    ],
  },
  section4: {
    heading: "Procedures for warranty claims",
    para1:
      "To receive warranty owner must provide RIB-IT  Inflatables with a reasonable opportunity to repair, and reasonable access to the product for warranty service. Warranty claims shall be made by delivering the product for inspection to an authorized dealer authorized to service RIB-IT  products. If the purchaser cannot deliver the product to such a dealer, written notice must be given to RIB-IT . We will then arrange for the inspection and any covered repair. The purchaser, in that case, shall pay for all related transportation charges and/or travel time. If the service provided is not covered by this warranty, purchaser shall pay for all related labor and material, and any other expenses associated with that service. Purchaser shall not, unless requested by RIB-IT , ship the product or parts of the product directly to RIB-IT . You must take your boat or claimed defective part with proof of purchase (bill of sale) to an authorized service center for inspection during normal working hours. For the location of the nearest service center you may contact us by telephone (800) 881-8512 or through our web page ribitboats.com or by email to sales@ribitboats.com wit h the title “warranty”. All warranty actions are handled by the service center or dealer. To be eligible for warranty determination, you must contact your nearest RIB-IT within 30 days of occurrence of the claimed defect.",
    para2:
      "RIB-IT ’s sole exclusive obligation under this warranty is limited to, at our option, repairing a defective part, replacing such part or parts with new or RIB-IT  Inflatable’s certified re-manufactured parts, or refunding the purchase price of the product. If unit is deemed non-repairable RIB-IT  may offer a prorated credit based on the remaining amount of warranty. The purchaser will be allowed to use that credit toward a replacement model of similar value.",
  },
  section5: {
    heading: "Limitation of liability and other important information",
    limitations: [
      {
        question: "What is the only warranty given by RIB-IT?",
        answer:
          "It is expressly agreed that this is the only warranty given by RIB-IT. No one is authorized to make any other warranties on behalf of RIB-IT.",
      },
      {
        question: "Are there any implied warranties?",
        answer:
          "IMPLIED WARRANTIES, INCLUDING THE IMPLIED WARRANTY OF MERCHANTABILITY AND THE IMPLIED WARRANTY OF FITNESS FOR A PARTICULAR PURPOSE ARE LIMITED TO THE EXPRESS WARRANTIES LISTED ABOVE. Some states do not allow limitations on how long an implied warranty lasts, so the above limitation may not apply to you.",
      },
      {
        question: "What is RIB-IT's sole obligation under this warranty?",
        answer:
          "RIB-IT’s sole obligation, and your exclusive remedy under this warranty, is limited to repair or replacement in accordance with this warranty.",
      },
      {
        question: "What is the maximum obligation for a claim?",
        answer:
          "In no event, shall any obligation exceed the purchase price applicable to the product or part thereof to which the claim relates.",
      },
      {
        question: "Does RIB-IT cover incidental or consequential damages?",
        answer:
          "RIB-IT expressly disclaims and excludes any consequential, incidental, punitive, indirect or contingent damages whatsoever, including any damages related to breach of any express or implied warranty.",
      },
      {
        question: "Do state or province laws affect these limitations?",
        answer:
          "Some states and provinces do not allow (a) limitation on how long a warranty lasts, or (b) the exclusion or limitation of incidental or consequential damages, as such, these limitations or exclusions may not apply to you.",
      },
      {
        question: "What legal rights do consumers have?",
        answer:
          "This warranty gives you specific legal rights, which vary from province to province or state to state.",
      },
      {
        question: "Can RIB-IT change the design of its boats?",
        answer:
          "RIB-IT reserves the right to make changes in the design and material of its inflatable boats without incurring any obligations to incorporate such changes in units already completed or in the hands of dealers or consumers.",
      },
      {
        question: "What is RIB-IT's full obligation regarding its boats?",
        answer:
          "The entire obligation of RIB-IT regarding the sale of its inflatable is stated within this written warranty, except as otherwise provided by law.",
      },
      {
        question: "Can dealers or others make warranties on behalf of RIB-IT?",
        answer:
          "RIB-IT does not authorize its dealer or any other person to assume for it any other warranty or liability in connection with the sale of its boats.",
      },
      {
        question: "What does the Federal Boat Safety Act of 1971 require?",
        answer:
          "The Federal Boat Safety Act of 1971 provides for defect notification by the manufacturer to first purchasers.",
      },
      {
        question: "What happens if a purchaser does not register their boat?",
        answer:
          "Failure to register your purchase with the manufacturer by completing online registration constitutes waiver of the right to defect notification.",
      },
    ],
  },
};

export const warrantyDataFrench = {
  section1: {
    heading: "Garantie limitée aux États-Unis et au Canada",
    text: "La garantie sur les bateaux RIB-IT ou les bateaux pneumatiques à coque rigide est limitée à l'acheteur initial aux États-Unis ou au Canada qui enregistre son produit dans les 60 jours suivant l'achat. Les bateaux achetés directement auprès de RIB-IT sont automatiquement enregistrés au nom de l'acheteur. La garantie s'applique uniquement aux bateaux achetés et enregistrés via RIB-IT Boats. Cette garantie est transférable, à condition que l'achat initial ait été enregistré et qu'une notification écrite du transfert du bateau soit reçue par RIB-IT dans les 30 jours suivant le transfert. La notification écrite doit inclure le numéro d'identification de la coque. La durée de votre garantie RIB-IT dépend des différents types de matériaux. (Voir exclusions)",
    timeframe: [
      {
        icon: <IoBoat className="dark:text-primaryDark" size={25} />,
        title: "Coques",
        warrantyTime: "5 ans en usage récréatif / 1 an en usage commercial",
      },
      {
        icon: <LuShipWheel className="dark:text-primaryDark" size={25} />,
        title: "Moteurs hors-bord",
        warrantyTime: "7 ans de garantie du fabricant",
      },
      {
        icon: <GiPipes className="dark:text-primaryDark" size={25} />,
        title: "Hypalon",
        warrantyTime: "5 ans en usage récréatif / 1 an en usage commercial",
      },
    ],
  },
  section2: {
    heading:
      "Garantie de 5 ans sur les tubes en Hypalon et les coques et superstructures en aluminium",
    para1:
      "S'il est déterminé par RIB-IT que le tube de flottabilité ou les coutures présentent un défaut de matériau ou de fabrication uniquement (à l'exclusion de la couleur) au cours des 5 premières années de propriété, une coque de bateau ou un tube de flottabilité de remplacement sera proposé avec la remise suivante sur le prix de détail suggéré par le fabricant pour le modèle actuel. Après inspection de l'état du bateau par un centre de service agréé, toute décision de garantie sera prise par RIB-IT à sa seule discrétion.",
    para2:
      "Les pièces, accessoires, attaches et éléments électriques de RIB-IT sont garantis exempts de défauts de matériau et de structure pendant une période d'un an à compter de la date d'achat initiale, ou RIB-IT réparera ou remplacera le produit (à sa seule discrétion) sans frais de main-d'œuvre et de matériaux (hors frais d'expédition). RIB-IT se réserve le droit de substituer un produit comparable. Cette garantie sera annulée si la plaque du numéro d'identification de la coque (HIN) fixée au tableau arrière est modifiée, effacée ou détachée de quelque manière que ce soit.",
  },
  section3: {
    heading: "Exclusions de cette garantie",
    exclusions: [
      {
        question: "Quels composants et accessoires ne sont pas couverts ?",
        answer:
          "Tous les moteurs hors-bord, transmissions, générateurs, systèmes de climatisation, peintures antifouling pour carène ainsi que tous les composants et accessoires non fabriqués par RIB-IT (Voir le dossier du propriétaire pour les détails des garanties séparées, le cas échéant, sur ces produits).",
      },
      {
        question:
          "Qu'est-ce qui est considéré comme une mauvaise utilisation, un abus ou une négligence ?",
        answer:
          "Une mauvaise utilisation, un abus ou une négligence, y compris, sans s'y limiter, un accostage, un échouage ou un remorquage inapproprié, une collision, des perforations, des déchirures, des abrasions, un vol, un incendie ainsi qu'un gonflage excessif ou insuffisant des chambres à air. Les dommages aux cloisons internes dus à un surgonflage, un dispositif de gonflage inapproprié et/ou une séquence de gonflage incorrecte.",
      },
      {
        question: "Quelles sont les causes de la séparation des coutures ?",
        answer:
          "La séparation des coutures due à une exposition excessive à la chaleur ou aux UV.",
      },
      {
        question:
          "Qu'est-ce qui entraîne des dommages aux coutures et aux cloisons ?",
        answer:
          "Les dommages aux coutures et aux cloisons causés par un surgonflage ou l'utilisation d'un dispositif de gonflage inapproprié et/ou une séquence de remplissage incorrecte des chambres.",
      },
      {
        question:
          "Que se passe-t-il si le moteur dépasse la limite indiquée sur la plaque de capacité ?",
        answer:
          "L'utilisation d'un moteur hors-bord dont la puissance dépasse celle spécifiée sur la plaque de capacité.",
      },
      {
        question: "Quel type d'utilisation annule la garantie ?",
        answer:
          "L'utilisation en compétition, en location, en flotte ou à des fins commerciales.",
      },
      {
        question: "Quelle est la durée de garantie pour un usage commercial ?",
        answer:
          "Les utilisations commerciales (entreprise, pompiers, gouvernement, complexes hôteliers, écoles, pêcheries ou toute autre utilisation maritime professionnelle similaire) sont limitées à une garantie d'un an.",
      },
      {
        question: "Qui peut effectuer les réparations sous garantie ?",
        answer:
          "Les dommages causés par un assemblage, une réparation ou une modification effectués par une personne autre que le fabricant ou un centre de réparation agréé.",
      },
      {
        question: "Quels événements naturels ne sont pas couverts ?",
        answer:
          "Les dommages causés par des catastrophes naturelles, y compris, sans s'y limiter, des conditions anormales d’eau, de vent ou de météo.",
      },
      {
        question:
          "Quels types de manutention incorrecte peuvent causer des dommages ?",
        answer:
          "Un transport inadéquat sur remorque, un levage inapproprié, un mauvais positionnement sur un ber ou l'utilisation incorrecte de bossoirs.",
      },
      {
        question: "Quelles modifications annulent la garantie ?",
        answer:
          "Toute altération ou modification, y compris, sans s'y limiter, la modification du tableau arrière, l'installation d'un moteur avec une longueur d'arbre incorrecte, etc.",
      },
      {
        question:
          "Quelles conditions environnementales peuvent causer des dommages ?",
        answer:
          "Les dommages ou la corrosion causés par des conditions environnementales anormales, y compris, sans s'y limiter, un environnement aquatique corrosif, des retombées atmosphériques, la sève d’arbres, les déversements chimiques, les pluies acides, la grêle, les tempêtes de vent, la foudre, etc.",
      },
      {
        question: "Quels défauts d'entretien peuvent entraîner des dommages ?",
        answer:
          "Les dommages ou la corrosion dus à un manque d’entretien ou à une usure prématurée résultant d’un assemblage incorrect ou d’un gonflage excessif/insuffisant.",
      },
      {
        question: "Quelle usure normale n'est pas couverte ?",
        answer:
          "La détérioration normale, l'usure, la décoloration, le ternissement, la fissuration (crazing), l’osmose et le vieillissement des tissus, des métaux, des bois, des plastiques ou du gelcoat en fibre de verre (y compris les fissures en étoile causées par des impacts ou des chocs sur la coque).",
      },
      {
        question: "Les coûts liés à la perte d'utilisation sont-ils couverts ?",
        answer:
          "Les coûts résultant d'une perte d'utilisation, y compris, sans s'y limiter, le transport ou le fret vers les centres de service, ainsi que le gréement/dégréement.",
      },
      {
        question: "Les dommages accessoires sont-ils couverts ?",
        answer: "Les dommages consécutifs ou accessoires.",
      },
      {
        question: "Quels dommages liés à l'humidité ne sont pas couverts ?",
        answer:
          "Les dommages causés par l'humidité sur les pièces en bois, les stratifiés en bois ou les assemblages composites résultant d’un défaut d’entretien du revêtement protecteur de ces pièces (vernis, calfeutrage, etc.).",
      },
      {
        question: "Quels produits de nettoyage annulent la garantie ?",
        answer:
          "L’utilisation de détergents agressifs ou de produits à base de silicone (tels que ArmorAll ou des agents similaires) appliqués sur les tubes de flottabilité annulera cette garantie.",
      },
    ],
  },
  section4: {
    heading: "Procédures pour les réclamations de garantie",
    para1:
      "Pour bénéficier de la garantie, le propriétaire doit donner à RIB-IT Inflatables une possibilité raisonnable de réparer le produit et un accès raisonnable à celui-ci pour un service de garantie. Les réclamations de garantie doivent être effectuées en livrant le produit pour inspection à un concessionnaire autorisé à entretenir les produits RIB-IT. Si l’acheteur ne peut pas livrer le produit à un tel concessionnaire, un avis écrit doit être adressé à RIB-IT. Nous organiserons alors l’inspection et toute réparation couverte. Dans ce cas, l’acheteur devra payer tous les frais de transport et/ou le temps de déplacement associés. Si le service fourni n’est pas couvert par cette garantie, l’acheteur devra payer tous les coûts de main-d’œuvre et de matériel associés, ainsi que toute autre dépense liée à ce service. Sauf demande expresse de RIB-IT, l’acheteur ne doit pas expédier directement le produit ou ses pièces à RIB-IT. Vous devez apporter votre bateau ou la pièce défectueuse revendiquée, accompagné(e) d’une preuve d’achat (facture), à un centre de service agréé pour inspection pendant les heures de travail normales. Pour localiser le centre de service le plus proche, vous pouvez nous contacter par téléphone au (800) 881-8512, via notre site web ribitboats.com ou par e-mail à sales@ribitboats.com avec le titre “garantie”. Toutes les actions de garantie sont gérées par le centre de service ou le concessionnaire. Pour être éligible à une décision de garantie, vous devez contacter votre centre RIB-IT le plus proche dans les 30 jours suivant l’apparition du défaut revendiqué.",
    para2:
      "L’unique obligation exclusive de RIB-IT en vertu de cette garantie se limite, à notre choix, à la réparation d’une pièce défectueuse, au remplacement de celle-ci par une pièce neuve ou reconditionnée certifiée par RIB-IT Inflatables, ou au remboursement du prix d’achat du produit. Si l’unité est jugée irréparable, RIB-IT peut offrir un crédit au prorata basé sur la durée de garantie restante. L’acheteur pourra utiliser ce crédit pour l’achat d’un modèle de remplacement de valeur similaire.",
  },
  section5: {
    heading: "Limitation de responsabilité et autres informations importantes",
    limitations: [
      {
        question: "Quelle est la seule garantie offerte par RIB-IT ?",
        answer:
          "Il est expressément convenu que cette garantie est la seule offerte par RIB-IT. Personne n’est autorisé à établir d’autres garanties au nom de RIB-IT.",
      },
      {
        question: "Existe-t-il des garanties implicites ?",
        answer:
          "LES GARANTIES IMPLICITES, Y COMPRIS LA GARANTIE IMPLICITE DE QUALITÉ MARCHANDE ET LA GARANTIE IMPLICITE D'ADÉQUATION À UN USAGE PARTICULIER, SONT LIMITÉES AUX GARANTIES EXPRESSES ÉNUMÉRÉES CI-DESSUS. Certains États n’autorisent pas de limitations quant à la durée d’une garantie implicite, donc cette limitation peut ne pas s’appliquer à vous.",
      },
      {
        question:
          "Quelle est l’unique obligation de RIB-IT en vertu de cette garantie ?",
        answer:
          "L’unique obligation de RIB-IT, et votre seul recours en vertu de cette garantie, est limitée à la réparation ou au remplacement conformément aux termes de cette garantie.",
      },
      {
        question: "Quelle est l’obligation maximale pour une réclamation ?",
        answer:
          "En aucun cas, une obligation ne dépassera le prix d’achat applicable au produit ou à la pièce concernée par la réclamation.",
      },
      {
        question:
          "RIB-IT couvre-t-il les dommages accessoires ou consécutifs ?",
        answer:
          "RIB-IT décline expressément toute responsabilité pour les dommages consécutifs, accessoires, punitifs, indirects ou éventuels, y compris les dommages liés à une violation de toute garantie expresse ou implicite.",
      },
      {
        question:
          "Les lois des États ou provinces affectent-elles ces limitations ?",
        answer:
          "Certains États et provinces n’autorisent pas (a) une limitation de la durée d’une garantie ou (b) l’exclusion ou la limitation des dommages accessoires ou consécutifs, de sorte que ces limitations ou exclusions peuvent ne pas s’appliquer à vous.",
      },
      {
        question: "Quels sont les droits légaux des consommateurs ?",
        answer:
          "Cette garantie vous confère des droits légaux spécifiques, qui peuvent varier selon la province ou l’État.",
      },
      {
        question: "RIB-IT peut-il modifier la conception de ses bateaux ?",
        answer:
          "RIB-IT se réserve le droit d’apporter des modifications à la conception et aux matériaux de ses bateaux pneumatiques sans aucune obligation d’incorporer ces modifications aux unités déjà fabriquées ou en possession des concessionnaires ou des consommateurs.",
      },
      {
        question:
          "Quelle est l’entière obligation de RIB-IT concernant ses bateaux ?",
        answer:
          "L’obligation totale de RIB-IT concernant la vente de ses pneumatiques est énoncée dans cette garantie écrite, sauf disposition contraire prévue par la loi.",
      },
      {
        question:
          "Les concessionnaires ou autres peuvent-ils offrir des garanties au nom de RIB-IT ?",
        answer:
          "RIB-IT n’autorise pas ses concessionnaires ou toute autre personne à assumer pour son compte une garantie ou une responsabilité quelconque en lien avec la vente de ses bateaux.",
      },
      {
        question:
          "Que stipule la loi fédérale sur la sécurité des bateaux de 1971 ?",
        answer:
          "La loi fédérale sur la sécurité des bateaux de 1971 impose au fabricant de notifier les défauts aux premiers acheteurs.",
      },
      {
        question:
          "Que se passe-t-il si un acheteur ne procède pas à l’enregistrement de son bateau ?",
        answer:
          "Le fait de ne pas enregistrer votre achat auprès du fabricant en complétant l’enregistrement en ligne constitue une renonciation au droit de notification des défauts.",
      },
    ],
  },
};

export const warrantyDataSpanish = {
  section1: {
    heading: "Garantía limitada para EE.UU. y Canadá",
    text: "La garantía de los botes RIB-IT o botes inflables de casco rígido está limitada al comprador original en EE.UU. o Canadá que registre su producto dentro de los 60 días posteriores a la compra. Los botes comprados directamente a RIB-IT se registran automáticamente con el comprador registrado. La garantía se aplica únicamente a los botes comprados y registrados a través de RIB-IT Boats. Esta garantía es transferible, siempre que la compra original haya sido registrada y que RIB-IT reciba una notificación por escrito de la transferencia del bote dentro de los 30 días posteriores a la transferencia. La notificación por escrito debe incluir el Número de Identificación del Casco. La duración de su garantía RIB-IT se basa en los diferentes tipos de materiales. (Ver exclusiones)",
    timeframe: [
      {
        icon: <IoBoat className="dark:text-primaryDark" size={25} />,
        title: "Cascos",
        warrantyTime: "5 Años Recreativo / 1 Año Comercial",
      },
      {
        icon: <LuShipWheel className="dark:text-primaryDark" size={25} />,
        title: "Motores Fuera de Borda",
        warrantyTime: "7 Años de garantía del fabricante",
      },
      {
        icon: <GiPipes className="dark:text-primaryDark" size={25} />,
        title: "Hypalon",
        warrantyTime: "5 Años Recreativo / 1 Año Comercial",
      },
    ],
  },
  section2: {
    heading:
      "Garantía de 5 años en tubos de Hypalon y cascos y superestructuras de aluminio",
    para1:
      "Si RIB-IT determina que el tubo de flotabilidad o las costuras presentan defectos en el material o en la mano de obra únicamente (excluyendo el color) durante los años 3 a 5 de propiedad, se ofrecerá un casco de bote/tubo de flotabilidad de reemplazo con el siguiente descuento sobre el precio minorista sugerido por el fabricante para el modelo actual. Después de la inspección del estado del bote por parte de un centro de servicio autorizado, RIB-IT tomará la determinación de cualquier garantía a su entera discreción.",
    para2:
      "Las piezas, accesorios, complementos y componentes eléctricos de RIB-IT están garantizados contra defectos de material y estructura por un período de 1 año a partir de la fecha original de compra, o RIB-IT reparará o reemplazará dicho producto (a su entera discreción) sin cargo por mano de obra y materiales (excluyendo costos de envío). RIB-IT se reserva el derecho de sustituir el producto por otro comparable. Esta garantía quedará anulada si la placa del Número de Identificación del Casco (HIN) adherida al espejo de popa es modificada, alterada o removida de cualquier forma.",
  },
  section3: {
    heading: "Exclusiones de esta garantía",
    exclusions: [
      {
        question: "¿Qué componentes y accesorios no están cubiertos?",
        answer:
          "Todos los motores fuera de borda, transmisiones, generadores, sistemas de aire acondicionado, pintura antifouling para el fondo y cualquier componente o accesorio no fabricado por RIB-IT (Consulte el paquete del propietario para obtener detalles de garantía separados, si los hubiera, sobre estos productos).",
      },
      {
        question: "¿Qué se considera uso indebido, abuso o negligencia?",
        answer:
          "Uso indebido, abuso o negligencia, incluyendo, entre otros, atraque, varado o remolque inadecuado, colisión, perforaciones, desgarros, rasgaduras, abrasión, robo, incendio y sobreinflado o subinflado de las cámaras de aire. Daños en los deflectores internos debido a sobreinflado, uso incorrecto del dispositivo de inflado y/o secuencia de llenado incorrecta.",
      },
      {
        question: "¿Qué causa la separación de costuras?",
        answer:
          "Separación de costuras debido a exposición excesiva al calor o a los rayos UV.",
      },
      {
        question: "¿Qué provoca daños en costuras y deflectores?",
        answer:
          "Daños en costuras y deflectores debido al sobreinflado o al uso incorrecto del dispositivo de inflado y/o la secuencia de llenado de las cámaras.",
      },
      {
        question:
          "¿Qué sucede si el motor excede el límite de la placa de capacidad?",
        answer:
          "El uso de un motor fuera de borda que exceda lo especificado en la placa de capacidad.",
      },
      {
        question: "¿Qué tipo de uso anula la garantía?",
        answer:
          "Uso en competencias, charters, flotas o alquiler del bote o producto.",
      },
      {
        question: "¿Cuál es el límite de garantía para uso comercial?",
        answer:
          "El uso comercial (negocios, bomberos, gobierno, resorts, escuelas, pesquerías u otras aplicaciones marítimas profesionales similares) está limitado a una garantía de un año.",
      },
      {
        question: "¿Quién puede realizar reparaciones bajo garantía?",
        answer:
          "Daños debidos a ensamblaje, reparaciones o modificaciones realizadas por alguien que no sea el fabricante o un centro de reparación autorizado.",
      },
      {
        question: "¿Qué eventos naturales no están cubiertos?",
        answer:
          "Daños causados por actos de la naturaleza, incluyendo, entre otros, condiciones anormales de agua, viento o clima.",
      },
      {
        question: "¿Qué manejo inadecuado puede causar daños?",
        answer:
          "Remolque inadecuado, levantamiento incorrecto, uso inadecuado de cunas o pescantes.",
      },
      {
        question: "¿Qué modificaciones anulan la garantía?",
        answer:
          "Alteraciones o manipulaciones, incluyendo, entre otras, modificaciones del espejo de popa, instalación de un motor con una longitud de eje incorrecta, etc.",
      },
      {
        question: "¿Qué condiciones ambientales pueden causar daños?",
        answer:
          "Daños o corrosión debido a condiciones ambientales anormales, incluyendo, entre otros, ambientes acuáticos corrosivos, residuos en el aire, savia de árboles, derrames químicos, lluvia ácida, granizo, tormentas de viento, rayos, etc.",
      },
      {
        question: "¿Qué fallos de mantenimiento pueden causar daños?",
        answer:
          "Daños o corrosión debido a la falta de mantenimiento o desgaste prematuro derivado de un ensamblaje incorrecto o del sobreinflado/subinflado.",
      },
      {
        question: "¿Qué desgaste no está cubierto?",
        answer:
          "Deterioro normal, desgaste, decoloración, pérdida de brillo, microfisuras, ampollas osmóticas y envejecimiento de tejidos, metales, maderas, plásticos o gel coat de fibra de vidrio (incluidas las grietas por impactos o golpes en el casco).",
      },
      {
        question: "¿Están cubiertos los costos por pérdida de uso?",
        answer:
          "Los costos derivados de la pérdida de uso, incluyendo, entre otros, transporte o flete a los centros de servicio, montaje/desmontaje.",
      },
      {
        question: "¿Están cubiertos los daños incidentales?",
        answer: "Daños consecuentes o incidentales.",
      },
      {
        question: "¿Qué daños relacionados con la humedad no están cubiertos?",
        answer:
          "Daños por humedad en piezas de madera, laminados de madera o ensamblajes compuestos que resulten de la falta de mantenimiento del recubrimiento protector de estas piezas (barniz, calafateo, etc.).",
      },
      {
        question: "¿Qué productos de limpieza anulan la garantía?",
        answer:
          "El uso de detergentes fuertes o productos a base de silicona (ArmorAll o productos similares) aplicados en los tubos de flotabilidad anulará esta garantía.",
      },
    ],
  },
  section4: {
    heading: "Procedimientos para reclamaciones de garantía",
    para1:
      "Para recibir la garantía, el propietario debe proporcionar a RIB-IT Inflatables una oportunidad razonable para reparar y un acceso razonable al producto para el servicio de garantía. Las reclamaciones de garantía deberán realizarse entregando el producto para su inspección a un distribuidor autorizado para el servicio de productos RIB-IT. Si el comprador no puede entregar el producto a dicho distribuidor, deberá enviar un aviso por escrito a RIB-IT. Luego organizaremos la inspección y cualquier reparación cubierta. En ese caso, el comprador deberá pagar todos los cargos de transporte y/o el tiempo de viaje. Si el servicio prestado no está cubierto por esta garantía, el comprador deberá pagar toda la mano de obra y materiales relacionados, así como cualquier otro gasto asociado con ese servicio. El comprador no deberá, a menos que RIB-IT lo solicite, enviar el producto o partes del mismo directamente a RIB-IT. Debe llevar su embarcación o la pieza reclamada como defectuosa, junto con la prueba de compra (factura de venta), a un centro de servicio autorizado para su inspección durante el horario laboral normal. Para encontrar el centro de servicio más cercano, puede contactarnos por teléfono al (800) 881-8512, a través de nuestra página web ribitboats.com o por correo electrónico a sales@ribitboats.com con el asunto “garantía”. Todas las acciones de garantía son manejadas por el centro de servicio o distribuidor. Para ser elegible para la determinación de garantía, debe contactar a su centro RIB-IT más cercano dentro de los 30 días posteriores a la ocurrencia del defecto reclamado.",
    para2:
      "La única y exclusiva obligación de RIB-IT bajo esta garantía está limitada, a nuestra elección, a la reparación de una pieza defectuosa, al reemplazo de dicha pieza o piezas con piezas nuevas o certificadas como reacondicionadas por RIB-IT Inflatables, o al reembolso del precio de compra del producto. Si la unidad se considera irreparable, RIB-IT puede ofrecer un crédito prorrateado basado en el tiempo restante de garantía. El comprador podrá utilizar dicho crédito para la compra de un modelo de reemplazo de valor similar.",
  },
  section5: {
    heading: "Limitación de responsabilidad y otra información importante",
    limitations: [
      {
        question: "¿Cuál es la única garantía ofrecida por RIB-IT?",
        answer:
          "Se acuerda expresamente que esta es la única garantía ofrecida por RIB-IT. Nadie está autorizado a hacer otras garantías en nombre de RIB-IT.",
      },
      {
        question: "¿Existen garantías implícitas?",
        answer:
          "LAS GARANTÍAS IMPLÍCITAS, INCLUYENDO LA GARANTÍA IMPLÍCITA DE COMERCIABILIDAD Y LA GARANTÍA IMPLÍCITA DE IDONEIDAD PARA UN PROPÓSITO PARTICULAR, ESTÁN LIMITADAS A LAS GARANTÍAS EXPRESAS ENUMERADAS ANTERIORMENTE. Algunos estados no permiten limitaciones sobre la duración de una garantía implícita, por lo que esta limitación puede no aplicarse a usted.",
      },
      {
        question: "¿Cuál es la única obligación de RIB-IT bajo esta garantía?",
        answer:
          "La única obligación de RIB-IT, y su único recurso bajo esta garantía, se limita a la reparación o reemplazo de acuerdo con esta garantía.",
      },
      {
        question: "¿Cuál es la obligación máxima para una reclamación?",
        answer:
          "En ningún caso, la obligación superará el precio de compra aplicable al producto o parte del mismo a la que se refiere la reclamación.",
      },
      {
        question: "¿RIB-IT cubre daños incidentales o consecuentes?",
        answer:
          "RIB-IT renuncia expresamente y excluye cualquier daño consecuente, incidental, punitivo, indirecto o contingente de cualquier tipo, incluidos los daños relacionados con el incumplimiento de cualquier garantía expresa o implícita.",
      },
      {
        question:
          "¿Las leyes estatales o provinciales afectan estas limitaciones?",
        answer:
          "Algunos estados y provincias no permiten (a) la limitación de la duración de una garantía o (b) la exclusión o limitación de daños incidentales o consecuentes; por lo tanto, estas limitaciones o exclusiones pueden no aplicarse a usted.",
      },
      {
        question: "¿Qué derechos legales tienen los consumidores?",
        answer:
          "Esta garantía le otorga derechos legales específicos, los cuales pueden variar según la provincia o el estado.",
      },
      {
        question: "¿Puede RIB-IT cambiar el diseño de sus embarcaciones?",
        answer:
          "RIB-IT se reserva el derecho de realizar cambios en el diseño y materiales de sus embarcaciones inflables sin incurrir en ninguna obligación de incorporar dichos cambios en unidades ya terminadas o en manos de distribuidores o consumidores.",
      },
      {
        question:
          "¿Cuál es la obligación completa de RIB-IT con respecto a sus embarcaciones?",
        answer:
          "Toda la obligación de RIB-IT con respecto a la venta de sus inflables está establecida en esta garantía escrita, salvo que la ley disponga lo contrario.",
      },
      {
        question:
          "¿Los distribuidores u otras personas pueden ofrecer garantías en nombre de RIB-IT?",
        answer:
          "RIB-IT no autoriza a sus distribuidores ni a ninguna otra persona a asumir ninguna otra garantía o responsabilidad en relación con la venta de sus embarcaciones.",
      },
      {
        question:
          "¿Qué exige la Ley Federal de Seguridad en Embarcaciones de 1971?",
        answer:
          "La Ley Federal de Seguridad en Embarcaciones de 1971 establece la obligación del fabricante de notificar a los primeros compradores sobre defectos.",
      },
      {
        question: "¿Qué sucede si un comprador no registra su embarcación?",
        answer:
          "No registrar su compra con el fabricante mediante el registro en línea constituye una renuncia al derecho de notificación de defectos.",
      },
    ],
  },
};

export const warrantyDataGerman = {
  section1: {
    heading: "Begrenzte Garantie für die USA und Kanada",
    text: "Die Garantie für RIB-IT-Boote oder Festrumpf-Schlauchboote gilt nur für den ursprünglichen Käufer in den USA oder Kanada, der sein Produkt innerhalb von 60 Tagen nach dem Kauf registriert. Boote, die direkt bei RIB-IT gekauft wurden, werden automatisch mit dem registrierten Käufer erfasst. Die Garantie gilt nur für Boote, die über RIB-IT Boats gekauft und registriert wurden. Diese Garantie ist übertragbar, sofern der ursprüngliche Kauf registriert wurde und RIB-IT innerhalb von 30 Tagen nach der Übertragung eine schriftliche Benachrichtigung erhält. Die schriftliche Benachrichtigung muss die Rumpf-Identifikationsnummer (Hull Identification Number) enthalten. Die Dauer Ihrer RIB-IT-Garantie hängt von den verschiedenen Materialtypen ab. (Siehe Ausschlüsse)",
    timeframe: [
      {
        icon: <IoBoat className="dark:text-primaryDark" size={25} />,
        title: "Rümpfe",
        warrantyTime: "5 Jahre Freizeitnutzung / 1 Jahr gewerbliche Nutzung",
      },
      {
        icon: <LuShipWheel className="dark:text-primaryDark" size={25} />,
        title: "Außenbordmotoren",
        warrantyTime: "7 Jahre Herstellergarantie",
      },
      {
        icon: <GiPipes className="dark:text-primaryDark" size={25} />,
        title: "Hypalon",
        warrantyTime: "5 Jahre Freizeitnutzung / 1 Jahr gewerbliche Nutzung",
      },
    ],
  },
  section2: {
    heading:
      "5 Jahre Garantie auf Hypalon-Schläuche und Aluminiumrümpfe sowie -aufbauten",
    para1:
      "Wenn RIB-IT feststellt, dass der Auftriebsschlauch oder die Nähte ausschließlich aufgrund von Material- oder Verarbeitungsfehlern (Farbe ausgeschlossen) innerhalb von fünf Jahren nach dem Kauf defekt sind, wird ein Ersatz für den Bootsrumpf/Auftriebsschlauch mit folgendem Rabatt auf den aktuellen Herstellerpreis für das Modell angeboten. Nach einer Inspektion des Boots durch ein autorisiertes Servicezentrum wird RIB-IT nach eigenem Ermessen über eine mögliche Garantie entscheiden.",
    para2:
      "RIB-IT-Teile, Befestigungen, Zubehör und elektrische Komponenten sind für einen Zeitraum von 1 Jahr ab dem ursprünglichen Kaufdatum gegen Material- und Konstruktionsfehler garantiert. RIB-IT wird das betreffende Produkt entweder reparieren oder ersetzen (nach eigenem Ermessen) und übernimmt die Kosten für Arbeit und Materialien (ausgenommen Versandkosten). RIB-IT behält sich das Recht vor, ein vergleichbares Produkt als Ersatz bereitzustellen. Diese Garantie erlischt, wenn die am Heckspiegel befestigte Rumpf-Identifikationsnummer (HIN) verändert, unkenntlich gemacht oder entfernt wird.",
  },
  section3: {
    heading: "Ausschlüsse von dieser Garantie",
    exclusions: [
      {
        question: "Welche Komponenten und Zubehörteile sind nicht abgedeckt?",
        answer:
          "Alle Außenbordmotoren, Getriebe, Generatoren, Klimaanlagen, Antifouling-Unterwasseranstriche sowie alle Komponenten und Zubehörteile, die nicht von RIB-IT hergestellt wurden (siehe Besitzerhandbuch für separate Garantieinformationen, falls vorhanden).",
      },
      {
        question:
          "Was zählt als unsachgemäßer Gebrauch, Missbrauch oder Fahrlässigkeit?",
        answer:
          "Unsachgemäßer Gebrauch, Missbrauch oder Fahrlässigkeit, einschließlich, aber nicht beschränkt auf unsachgemäßes Anlegen, Auflaufen oder Abschleppen, Kollision, Einstiche, Risse, Abrieb, Diebstahl, Feuer sowie Über- oder Unterdruck in Luftkammern. Schäden an internen Baffeln durch Überdruck oder unsachgemäße Verwendung eines Aufblasgeräts und/oder falsche Reihenfolge beim Aufpumpen.",
      },
      {
        question: "Was verursacht Nahttrennung?",
        answer: "Nahttrennung durch übermäßige Hitze- oder UV-Belastung.",
      },
      {
        question: "Was führt zu Schäden an Nähten und Baffeln?",
        answer:
          "Schäden an Nähten und Baffeln durch Überdruck oder unsachgemäße Verwendung eines Aufblasgeräts und/oder falsche Reihenfolge beim Aufpumpen.",
      },
      {
        question:
          "Was passiert, wenn der Motor die Kapazitätsgrenze überschreitet?",
        answer:
          "Die Verwendung eines Außenbordmotors, der die auf dem Typenschild angegebene maximale Leistung überschreitet.",
      },
      {
        question: "Welche Nutzungsarten führen zum Erlöschen der Garantie?",
        answer:
          "Wettbewerbseinsatz, Charterbetrieb, Flotten- oder Vermietungsbetrieb des Bootes oder Produkts.",
      },
      {
        question: "Wie lange gilt die Garantie für gewerbliche Nutzung?",
        answer:
          "Für die gewerbliche Nutzung (Unternehmen/Feuerwehr/Regierung/Resorts/Schulen/Fischerei oder ähnliche professionelle maritime Nutzung) gilt eine auf ein Jahr beschränkte Garantie.",
      },
      {
        question: "Wer darf Garantie-Reparaturen durchführen?",
        answer:
          "Schäden durch Montage, Reparaturen oder Modifikationen, die nicht vom Hersteller oder einer zugelassenen Reparaturwerkstatt durchgeführt wurden.",
      },
      {
        question: "Welche Naturereignisse sind nicht abgedeckt?",
        answer:
          "Schäden durch höhere Gewalt, einschließlich, aber nicht beschränkt auf ungewöhnliche Wasser-, Wind- oder Wetterbedingungen.",
      },
      {
        question: "Welche unsachgemäße Handhabung kann Schäden verursachen?",
        answer:
          "Unsachgemäßes Trailern, falsches Anheben, falsches Lagern oder unsachgemäße Nutzung von Davits.",
      },
      {
        question: "Welche Modifikationen führen zum Erlöschen der Garantie?",
        answer:
          "Änderungen oder Manipulationen, einschließlich, aber nicht beschränkt auf Modifikationen des Hecks oder die Installation eines Motors mit falscher Schaftlänge.",
      },
      {
        question: "Welche Umweltbedingungen können Schäden verursachen?",
        answer:
          "Schäden oder Korrosion durch ungewöhnliche Umweltbedingungen, einschließlich, aber nicht beschränkt auf korrosive Wasserumgebungen, Luftverschmutzung, Baumharz, Chemikalienverschüttungen, sauren Regen, Hagel, Stürme oder Blitzeinschläge.",
      },
      {
        question: "Welche Wartungsmängel führen zu Schäden?",
        answer:
          "Schäden oder Korrosion durch mangelnde Wartung oder vorzeitigen Verschleiß aufgrund unsachgemäßer Montage oder Über-/Unterdruck.",
      },
      {
        question: "Welche Abnutzung ist nicht abgedeckt?",
        answer:
          "Normale Alterung, Verschleiß, Verfärbung, Mattwerden, Rissbildung, osmotische Blasenbildung sowie die Alterung von Stoffen, Metallen, Hölzern, Kunststoffen oder Fiberglas-Gelcoat (einschließlich Rissbildung durch Stöße oder Aufprallschäden am Rumpf).",
      },
      {
        question: "Sind Kosten aufgrund von Nutzungsausfall abgedeckt?",
        answer:
          "Kosten durch Nutzungsausfall, einschließlich, aber nicht beschränkt auf Transport- oder Frachtkosten zu Servicezentren sowie Montage/Demontage.",
      },
      {
        question: "Sind Folgeschäden abgedeckt?",
        answer: "Folge- oder Nebenschäden.",
      },
      {
        question: "Welche feuchtigkeitsbedingten Schäden sind nicht abgedeckt?",
        answer:
          "Feuchtigkeitsschäden an Holzteilen, Holzlaminaten oder Verbundbaugruppen, die durch mangelnde Pflege der Schutzbeschichtung (Lack, Dichtmasse etc.) entstehen.",
      },
      {
        question: "Welche Reinigungsmittel führen zum Erlöschen der Garantie?",
        answer:
          "Die Verwendung starker Reinigungsmittel oder silikonbasierter Produkte (z. B. ArmorAll oder ähnliche Mittel) auf den Auftriebsschläuchen führt zum Erlöschen dieser Garantie.",
      },
    ],
  },
  section4: {
    heading: "Verfahren für Garantieansprüche",
    para1:
      "Um die Garantie in Anspruch zu nehmen, muss der Eigentümer RIB-IT Inflatables eine angemessene Gelegenheit zur Reparatur sowie einen angemessenen Zugang zum Produkt für den Garantieservice gewähren. Garantieansprüche sind geltend zu machen, indem das Produkt zur Inspektion an einen autorisierten Händler geliefert wird, der zur Wartung von RIB-IT-Produkten berechtigt ist. Falls der Käufer das Produkt nicht zu einem solchen Händler bringen kann, muss RIB-IT schriftlich benachrichtigt werden. Wir werden dann die Inspektion und gegebenenfalls die Reparatur arrangieren. In diesem Fall trägt der Käufer alle damit verbundenen Transportkosten und/oder Reisezeiten. Falls die durchgeführte Dienstleistung nicht durch diese Garantie abgedeckt ist, trägt der Käufer alle anfallenden Arbeits- und Materialkosten sowie alle sonstigen mit der Dienstleistung verbundenen Kosten. Der Käufer darf das Produkt oder Teile davon nicht direkt an RIB-IT senden, es sei denn, RIB-IT fordert dies ausdrücklich an. Sie müssen Ihr Boot oder das als fehlerhaft geltende Teil zusammen mit einem Kaufnachweis (Rechnung) während der regulären Arbeitszeiten zu einem autorisierten Servicecenter bringen. Um den nächstgelegenen Servicecenter zu finden, können Sie uns telefonisch unter (800) 881-8512 kontaktieren, unsere Website ribitboats.com besuchen oder eine E-Mail mit dem Betreff „Garantie“ an sales@ribitboats.com senden. Alle Garantieangelegenheiten werden vom Servicecenter oder Händler abgewickelt. Um für eine Garantieleistung in Frage zu kommen, müssen Sie innerhalb von 30 Tagen nach Auftreten des behaupteten Mangels Ihr nächstgelegenes RIB-IT kontaktieren.",
    para2:
      "Die einzige und ausschließliche Verpflichtung von RIB-IT unter dieser Garantie beschränkt sich nach unserem Ermessen auf die Reparatur eines fehlerhaften Teils, den Ersatz eines solchen Teils durch neue oder von RIB-IT Inflatables zertifizierte generalüberholte Teile oder die Rückerstattung des Kaufpreises des Produkts. Falls das Gerät als nicht reparierbar eingestuft wird, kann RIB-IT eine anteilige Gutschrift basierend auf der verbleibenden Garantielaufzeit anbieten. Der Käufer kann diese Gutschrift für ein Ersatzmodell mit ähnlichem Wert nutzen.",
  },
  section5: {
    heading: "Haftungsbeschränkung und weitere wichtige Informationen",
    limitations: [
      {
        question: "Welche Garantie gibt RIB-IT?",
        answer:
          "Es wird ausdrücklich vereinbart, dass dies die einzige von RIB-IT gewährte Garantie ist. Niemand ist berechtigt, weitere Garantien im Namen von RIB-IT abzugeben.",
      },
      {
        question: "Gibt es stillschweigende Garantien?",
        answer:
          "STILLSCHWEIGENDE GARANTIEN, EINSCHLIESSLICH DER STILLSCHWEIGENDEN GARANTIE DER MARKTGÄNGIGKEIT UND DER STILLSCHWEIGENDEN GARANTIE DER EIGNUNG FÜR EINEN BESTIMMTEN ZWECK, SIND AUF DIE OBEN GENANNTEN AUSDRÜCKLICHEN GARANTIEN BESCHRÄNKT. Einige Staaten erlauben keine Begrenzung der Dauer stillschweigender Garantien, daher gilt diese Einschränkung möglicherweise nicht für Sie.",
      },
      {
        question:
          "Was ist die einzige Verpflichtung von RIB-IT unter dieser Garantie?",
        answer:
          "Die einzige Verpflichtung von RIB-IT und Ihr ausschließlicher Anspruch im Rahmen dieser Garantie beschränkt sich auf Reparatur oder Ersatz gemäß dieser Garantie.",
      },
      {
        question: "Wie hoch ist die maximale Verpflichtung bei einem Anspruch?",
        answer:
          "In keinem Fall darf eine Verpflichtung den Kaufpreis des Produkts oder des betreffenden Teils überschreiten.",
      },
      {
        question: "Deckt RIB-IT beiläufige oder Folgeschäden ab?",
        answer:
          "RIB-IT lehnt ausdrücklich jegliche Haftung für beiläufige, Folgeschäden, Strafschäden, indirekte oder zufällige Schäden ab, einschließlich Schäden im Zusammenhang mit der Verletzung einer ausdrücklichen oder stillschweigenden Garantie.",
      },
      {
        question:
          "Beeinflussen staatliche oder bundesstaatliche Gesetze diese Einschränkungen?",
        answer:
          "Einige Staaten und Provinzen erlauben keine (a) Begrenzung der Dauer einer Garantie oder (b) den Ausschluss oder die Begrenzung beiläufiger oder Folgeschäden. Daher gelten diese Einschränkungen oder Ausschlüsse möglicherweise nicht für Sie.",
      },
      {
        question: "Welche gesetzlichen Rechte haben Verbraucher?",
        answer:
          "Diese Garantie gewährt Ihnen spezifische gesetzliche Rechte, die je nach Bundesstaat oder Provinz variieren können.",
      },
      {
        question: "Kann RIB-IT das Design seiner Boote ändern?",
        answer:
          "RIB-IT behält sich das Recht vor, Änderungen am Design und an den Materialien seiner Schlauchboote vorzunehmen, ohne verpflichtet zu sein, solche Änderungen an bereits gefertigten oder sich im Besitz von Händlern oder Verbrauchern befindlichen Einheiten vorzunehmen.",
      },
      {
        question: "Welche Verpflichtung hat RIB-IT in Bezug auf seine Boote?",
        answer:
          "Die gesamte Verpflichtung von RIB-IT in Bezug auf den Verkauf seiner Schlauchboote ist in dieser schriftlichen Garantie festgelegt, sofern gesetzlich nichts anderes vorgesehen ist.",
      },
      {
        question:
          "Können Händler oder andere Personen Garantien im Namen von RIB-IT abgeben?",
        answer:
          "RIB-IT ermächtigt seine Händler oder sonstige Personen nicht, im Zusammenhang mit dem Verkauf seiner Boote andere Garantien oder Haftungen zu übernehmen.",
      },
      {
        question: "Was schreibt der Federal Boat Safety Act von 1971 vor?",
        answer:
          "Der Federal Boat Safety Act von 1971 sieht eine Benachrichtigung über Mängel durch den Hersteller an Erstkäufer vor.",
      },
      {
        question: "Was passiert, wenn ein Käufer sein Boot nicht registriert?",
        answer:
          "Das Versäumnis, den Kauf durch eine Online-Registrierung beim Hersteller zu registrieren, stellt einen Verzicht auf das Recht auf Mängelanzeige dar.",
      },
    ],
  },
};

export const warrantyDataItalian = {
  section1: {
    heading: "Garanzia limitata per USA e Canada",
    text: "La garanzia sui battelli RIB-IT o sui battelli a scafo rigido gonfiabile è limitata all'acquirente originale negli Stati Uniti o in Canada che registra il proprio prodotto entro 60 giorni dall'acquisto. Le imbarcazioni acquistate direttamente da RIB-IT sono registrate automaticamente con l'acquirente registrato. La garanzia si applica solo alle imbarcazioni acquistate e registrate tramite RIB-IT Boats. Questa garanzia è trasferibile, a condizione che l'acquisto originale sia stato registrato e che RIB-IT riceva una notifica scritta del trasferimento della barca entro 30 giorni dal trasferimento. La notifica scritta deve includere il numero di identificazione dello scafo (Hull Identification Number). La durata della garanzia RIB-IT dipende dai diversi tipi di materiale. (Vedere le esclusioni)",
    timeframe: [
      {
        icon: <IoBoat className="dark:text-primaryDark" size={25} />,
        title: "Scafi",
        warrantyTime: "5 Anni per uso ricreativo / 1 Anno per uso commerciale",
      },
      {
        icon: <LuShipWheel className="dark:text-primaryDark" size={25} />,
        title: "Motori fuoribordo",
        warrantyTime: "7 Anni di garanzia del produttore",
      },
      {
        icon: <GiPipes className="dark:text-primaryDark" size={25} />,
        title: "Hypalon",
        warrantyTime: "5 Anni per uso ricreativo / 1 Anno per uso commerciale",
      },
    ],
  },
  section2: {
    heading:
      "Garanzia di 5 anni su tubolari in Hypalon e scafi e sovrastrutture in alluminio",
    para1:
      "Se RIB-IT determina che il tubolare di galleggiamento o le cuciture presentano difetti nei materiali o nella lavorazione (escluso il colore) durante i primi 5 anni di proprietà, verrà offerto uno scafo sostitutivo/tubolare di galleggiamento sostitutivo con lo sconto seguente rispetto al prezzo di listino suggerito dal produttore per il modello attuale. Dopo l'ispezione delle condizioni della barca da parte di un centro di assistenza autorizzato, la determinazione di qualsiasi garanzia sarà effettuata da RIB-IT a sua esclusiva discrezione.",
    para2:
      "Le parti, gli accessori, gli attacchi, gli elementi elettrici RIB-IT sono garantiti privi di difetti nei materiali e nella struttura per un periodo di 1 anno dalla data originale di acquisto, oppure RIB-IT riparerà o sostituirà il prodotto (a sua esclusiva discrezione) senza alcun costo per manodopera e materiali (esclusi i costi di spedizione). RIB-IT si riserva il diritto di sostituire il prodotto con uno comparabile. Questa garanzia sarà annullata se la targa del numero di identificazione dello scafo (HIN) fissata allo specchio di poppa viene modificata, deturpata o rimossa in qualsiasi modo.",
  },
  section3: {
    heading: "Esclusioni da questa garanzia",
    exclusions: [
      {
        question: "Quali componenti e accessori non sono coperti?",
        answer:
          "Tutti i motori fuoribordo, trasmissioni, generatori, sistemi di condizionamento dell’aria, vernici antivegetative per il fondo e qualsiasi componente o accessorio non prodotto da RIB-IT (Consultare il pacchetto del proprietario per i dettagli della garanzia separata, se disponibile, su questi prodotti).",
      },
      {
        question: "Cosa si intende per uso improprio, abuso o negligenza?",
        answer:
          "Uso improprio, abuso o negligenza, inclusi, senza limitazioni, ormeggio improprio, spiaggiamento o traino, collisione, forature, strappi, lacerazioni, abrasioni, furto, incendio e sovra/sotto gonfiaggio delle camere d’aria. Danni ai diaframmi interni dovuti a sovra-gonfiaggio, utilizzo di un dispositivo di gonfiaggio inadeguato e/o errata sequenza di gonfiaggio.",
      },
      {
        question: "Cosa causa la separazione delle cuciture?",
        answer:
          "Separazione delle cuciture dovuta a esposizione eccessiva al calore o ai raggi UV.",
      },
      {
        question: "Cosa porta a danni alle cuciture e ai diaframmi?",
        answer:
          "Danni alle cuciture e ai diaframmi dovuti a sovra-gonfiaggio o uso improprio del dispositivo di gonfiaggio e/o errata sequenza di riempimento delle camere.",
      },
      {
        question:
          "Cosa succede se il motore supera il limite indicato sulla targhetta di capacità?",
        answer:
          "L’uso di un motore fuoribordo che supera i limiti specificati sulla targhetta di capacità.",
      },
      {
        question: "Quale tipo di utilizzo invalida la garanzia?",
        answer:
          "Utilizzo dell’imbarcazione o del prodotto per competizioni, noleggio, flotte o attività commerciali.",
      },
      {
        question: "Qual è il limite di garanzia per l’uso commerciale?",
        answer:
          "L’uso commerciale (attività aziendali, antincendio, enti governativi, resort, scuole, pesca o simili usi marittimi professionali) è limitato a un anno di garanzia.",
      },
      {
        question: "Chi può eseguire le riparazioni in garanzia?",
        answer:
          "Danni causati da montaggi, riparazioni o modifiche eseguite da soggetti diversi dal produttore o da un centro di riparazione approvato.",
      },
      {
        question: "Quali eventi naturali non sono coperti?",
        answer:
          "Danni causati da eventi naturali (Forza Maggiore), inclusi, senza limitazioni, condizioni anomale dell’acqua, del vento o del clima.",
      },
      {
        question:
          "Quali tipi di movimentazione impropria possono causare danni?",
        answer:
          "Traino improprio, sollevamento errato, posizionamento scorretto o uso improprio di gruette e supporti.",
      },
      {
        question: "Quali modifiche invalidano la garanzia?",
        answer:
          "Alterazioni o manomissioni, inclusi, senza limitazioni, modifiche dello specchio di poppa, installazione di un motore con una lunghezza dell’albero errata, ecc.",
      },
      {
        question: "Quali condizioni ambientali causano danni?",
        answer:
          "Danni o corrosione derivanti da condizioni ambientali anomale, inclusi, senza limitazioni, ambienti acquatici corrosivi, residui trasportati dall’aria, resina degli alberi, sversamenti chimici, piogge acide, grandine, tempeste di vento, fulmini, ecc.",
      },
      {
        question: "Quali mancanze di manutenzione possono portare a danni?",
        answer:
          "Danni o corrosione dovuti alla mancanza di manutenzione o all'usura prematura causata da montaggio improprio o sovra/sotto gonfiaggio.",
      },
      {
        question: "Quali segni di usura non sono coperti?",
        answer:
          "Deterioramento normale, usura, scolorimento, opacizzazione, screpolature, vescicazione osmotica e invecchiamento di tessuti, metalli, legno, plastica o gelcoat in fibra di vetro (incluse crepe superficiali causate da impatti o urti sullo scafo).",
      },
      {
        question: "I costi dovuti alla perdita d’uso sono coperti?",
        answer:
          "I costi derivanti dalla perdita d’uso, inclusi, senza limitazioni, trasporto o spedizione verso i centri di assistenza, montaggio/smontaggio.",
      },
      {
        question: "Sono coperti i danni accidentali?",
        answer: "Danni consequenziali o accidentali.",
      },
      {
        question: "Quali danni legati all’umidità non sono coperti?",
        answer:
          "Danni da umidità a parti in legno, laminati di legno o assemblaggi compositi derivanti dalla mancata manutenzione del rivestimento protettivo di queste parti (verniciatura, sigillatura, ecc.).",
      },
      {
        question: "Quali prodotti per la pulizia invalidano la garanzia?",
        answer:
          "L’uso di detergenti aggressivi o prodotti a base di silicone (come ArmorAll o prodotti simili) applicati sui tubolari di galleggiamento invaliderà questa garanzia.",
      },
    ],
  },
  section4: {
    heading: "Procedure per le richieste di garanzia",
    para1:
      "Per ricevere la garanzia, il proprietario deve fornire a RIB-IT Inflatables un’opportunità ragionevole per effettuare la riparazione e un accesso adeguato al prodotto per il servizio in garanzia. Le richieste di garanzia devono essere presentate consegnando il prodotto per l'ispezione a un concessionario autorizzato a fornire assistenza per i prodotti RIB-IT. Se l’acquirente non può consegnare il prodotto a un concessionario autorizzato, deve inviare una comunicazione scritta a RIB-IT. In tal caso, RIB-IT organizzerà l'ispezione e le eventuali riparazioni coperte dalla garanzia. L’acquirente, in questo caso, dovrà sostenere tutte le spese di trasporto e/o di viaggio correlate. Se il servizio fornito non è coperto da questa garanzia, l’acquirente dovrà pagare tutti i costi relativi alla manodopera, ai materiali e a qualsiasi altra spesa associata a tale servizio. L’acquirente non deve, salvo richiesta esplicita di RIB-IT, spedire il prodotto o parti di esso direttamente a RIB-IT. È necessario portare l'imbarcazione o il componente difettoso, insieme alla prova d'acquisto (fattura), presso un centro di assistenza autorizzato per l'ispezione durante l'orario lavorativo. Per trovare il centro di assistenza più vicino, è possibile contattarci telefonicamente al numero (800) 881-8512, tramite il nostro sito web ribitboats.com o via email all’indirizzo sales@ribitboats.com con il titolo “garanzia”. Tutte le richieste di garanzia sono gestite dal centro di assistenza o dal concessionario. Per essere idonei alla determinazione della garanzia, è necessario contattare il centro RIB-IT più vicino entro 30 giorni dall'insorgenza del difetto segnalato.",
    para2:
      "L’unico obbligo esclusivo di RIB-IT ai sensi di questa garanzia è limitato, a sua discrezione, alla riparazione di una parte difettosa, alla sua sostituzione con parti nuove o rigenerate certificate da RIB-IT Inflatables, o al rimborso del prezzo di acquisto del prodotto. Se l’unità viene considerata non riparabile, RIB-IT può offrire un credito proporzionale basato sul periodo residuo di garanzia. L’acquirente potrà utilizzare tale credito per l’acquisto di un modello sostitutivo di valore simile.",
  },
  section5: {
    heading: "Limitazione di responsabilità e altre informazioni importanti",
    limitations: [
      {
        question: "Qual è l'unica garanzia fornita da RIB-IT?",
        answer:
          "Si conviene espressamente che questa è l’unica garanzia fornita da RIB-IT. Nessuno è autorizzato a rilasciare altre garanzie per conto di RIB-IT.",
      },
      {
        question: "Esistono garanzie implicite?",
        answer:
          "LE GARANZIE IMPLICITE, INCLUSA LA GARANZIA IMPLICITA DI COMMERCIABILITÀ E LA GARANZIA IMPLICITA DI IDONEITÀ PER UNO SCOPO PARTICOLARE, SONO LIMITATE ALLE GARANZIE ESPRESSE SOPRA INDICATE. Alcuni stati non consentono limitazioni sulla durata delle garanzie implicite, quindi questa limitazione potrebbe non essere applicabile nel tuo caso.",
      },
      {
        question:
          "Qual è l'unico obbligo di RIB-IT ai sensi di questa garanzia?",
        answer:
          "L'unico obbligo di RIB-IT, e il tuo rimedio esclusivo ai sensi di questa garanzia, è limitato alla riparazione o sostituzione in conformità con questa garanzia.",
      },
      {
        question: "Qual è l'obbligo massimo per un reclamo?",
        answer:
          "In nessun caso l'obbligo di RIB-IT potrà superare il prezzo di acquisto del prodotto o della parte a cui si riferisce il reclamo.",
      },
      {
        question: "RIB-IT copre danni accidentali o consequenziali?",
        answer:
          "RIB-IT declina espressamente qualsiasi responsabilità per danni consequenziali, incidentali, punitivi, indiretti o contingenti di qualsiasi tipo, inclusi eventuali danni derivanti dalla violazione di qualsiasi garanzia espressa o implicita.",
      },
      {
        question:
          "Le leggi degli stati o delle province influenzano queste limitazioni?",
        answer:
          "Alcuni stati e province non consentono (a) limitazioni sulla durata di una garanzia o (b) l'esclusione o la limitazione di danni incidentali o consequenziali, quindi tali limitazioni o esclusioni potrebbero non essere applicabili nel tuo caso.",
      },
      {
        question: "Quali diritti legali hanno i consumatori?",
        answer:
          "Questa garanzia conferisce diritti legali specifici, che possono variare da stato a stato o da provincia a provincia.",
      },
      {
        question: "RIB-IT può modificare il design delle sue imbarcazioni?",
        answer:
          "RIB-IT si riserva il diritto di apportare modifiche al design e ai materiali delle sue imbarcazioni gonfiabili senza assumere alcun obbligo di incorporare tali modifiche nelle unità già prodotte o in possesso dei concessionari o dei consumatori.",
      },
      {
        question:
          "Qual è l'obbligo completo di RIB-IT riguardo alle sue imbarcazioni?",
        answer:
          "L’intero obbligo di RIB-IT in merito alla vendita delle sue imbarcazioni gonfiabili è definito esclusivamente nella presente garanzia scritta, salvo quanto diversamente previsto dalla legge.",
      },
      {
        question:
          "I concessionari o altri possono rilasciare garanzie per conto di RIB-IT?",
        answer:
          "RIB-IT non autorizza i suoi concessionari o qualsiasi altra persona ad assumere per suo conto alcuna altra garanzia o responsabilità in relazione alla vendita delle sue imbarcazioni.",
      },
      {
        question: "Cosa prevede il Federal Boat Safety Act del 1971?",
        answer:
          "Il Federal Boat Safety Act del 1971 prevede che il produttore notifichi eventuali difetti ai primi acquirenti.",
      },
      {
        question:
          "Cosa succede se un acquirente non registra la propria imbarcazione?",
        answer:
          "La mancata registrazione dell’acquisto presso il produttore tramite la registrazione online comporta la rinuncia al diritto di ricevere notifiche sui difetti.",
      },
    ],
  },
};
