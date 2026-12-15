import { locales, type Locale } from "@/i18n/config";

export interface ProductSpecification {
  inci: string;
  botanicalName: string;
  casNumber: string;
  extraction: string;
  origin: string;
  grade: string;
  certifications: string;
  shelfLife: string;
  appearance: string;
}

export interface LocalizedProductSpecs {
  extraction: string;
  origin: string;
  grade: string;
  certifications: string;
  shelfLife: string;
  appearance: string;
}

export interface ProductLocalizedContent {
  title: string;
  metaTitle: string;
  metaDescription: string;
  badge: string;
  subtitle: string;
  lead: string;
  overview: string;
  moq?: string;
  shortExtraction?: string;
  shortOrigin?: string;
  specs?: LocalizedProductSpecs;
  benefits: { title: string; description: string }[];
  applications: string[];
  packagingOptions: { title: string; description: string; moq?: string }[];
  faq: { q: string; a: string }[];
  /** Step-by-step usage instructions (optional). */
  usage?: string[];
  /** Safety notes and precautions (optional). */
  precautions?: string[];
  /** Formulation variants sold under the same product (e.g. scented black soaps). */
  variants?: { name: string; description: string; image?: string }[];
}

export interface ProductData {
  slug: string;
  /**
   * "draft" = availability not yet confirmed by the owner: the page is generated with
   * noindex, excluded from the catalogue, sitemap, hreflang and internal links.
   */
  status?: "published" | "draft";
  category: string;
  image: string;
  gallery: string[];
  bestFor: string;
  formats: string;
  moq: string;
  specs: ProductSpecification;
  en: ProductLocalizedContent;
  fr: ProductLocalizedContent;
  ar: ProductLocalizedContent;
  es?: ProductLocalizedContent;
}

export const PRODUCTS_DATA: ProductData[] = [
    {
      "slug": "organic-argan-oil",
      "category": "oils",
      "image": "/image/organic-argan-oil-bulk-drums.webp",
      "gallery": [
        "/image/organic-argan-oil-bulk-drums.webp",
        "/image/organic-argan-oil-jerrycan-5l.webp",
        "/image/organic-argan-oil-jerrycan-25l.webp",
        "/image/liquid-gold-argan-oil.webp"
      ],
      "bestFor": "Anti-aging skincare, premium hair serums, luxury massage blends, soap & cosmetic manufacturing",
      "formats": "1L, 5L, 25L HDPE jerrycans, 200L drums, 1,000L IBC, custom private label retail bottles (30ml, 50ml, 100ml)",
      "moq": "5 Liters (Bulk) / 50 Units (Private Label)",
      "specs": {
        "inci": "Argania Spinosa Kernel Oil",
        "botanicalName": "Argania spinosa (L.) Skeels",
        "casNumber": "223747-87-3",
        "extraction": "First cold-pressed, extra virgin, unrefined mechanically extracted without solvents",
        "origin": "Souss-Massa & Essaouira UNESCO Biosphere Reserve, Morocco",
        "grade": "100% Pure Cosmetic Grade A",
        "certifications": "ECOCERT COSMOS Organic, USDA NOP Organic, ISO 22716 GMP, Halal Certified",
        "shelfLife": "24 months when stored in cool, dark place away from direct sunlight",
        "appearance": "Clear golden amber liquid with delicate, characteristic raw nutty aroma"
      },
      "en": {
        "title": "Pure Cosmetic Argan Oil Bulk (Liquid Gold)",
        "metaTitle": "Moroccan Cosmetic Argan Oil Bulk | Private Label Supplier",
        "metaDescription": "Bulk and private label cold-pressed cosmetic argan oil from Morocco's Souss region. Batch COA, fatty-acid profile and flexible MOQ from 5 L.",
        "badge": "Cold-Pressed • Unroasted Kernels • Batch COA",
        "subtitle": "Extra Virgin Cold-Pressed Moroccan Argania Spinosa Kernel Oil",
        "lead": "Cosmetic argan oil cold-pressed from unroasted kernels of the argan tree, endemic to south-western Morocco. Supplied in bulk for formulators and in finished bottles for private label brands.",
        "overview": "Cosmetic argan oil is pressed from raw, unroasted argan kernels collected in the Souss-Massa region, home to the Arganeraie Biosphere Reserve recognised by UNESCO in 1998. The kernels are cracked and mechanically cold-pressed without solvents, then filtered. The oil is mainly composed of oleic and linoleic fatty acids and also contains tocopherols (vitamin E), sterols and squalene. It absorbs well, leaves a light finish and is one of the most versatile oils for face oils, hair serums, body care and soap making. Each batch is supplied with a Certificate of Analysis so formulators can check acidity, peroxide value and fatty-acid profile.",
        "benefits": [
          {
            "title": "Supports the Skin Barrier",
            "description": "Oleic and linoleic fatty acids help replenish skin lipids and reduce the feeling of dryness and tightness."
          },
          {
            "title": "Natural Antioxidants",
            "description": "Tocopherols (vitamin E) help protect the oil itself — and the formulas it goes into — against oxidation."
          },
          {
            "title": "Smoother, Shinier Hair",
            "description": "A few drops on lengths and ends reduce frizz and add shine without a heavy residue."
          },
          {
            "title": "Light, Versatile Texture",
            "description": "Absorbs quickly and blends well with other carrier oils, butters and emulsions."
          }
        ],
        "applications": [
          "Face oils, serums and day/night creams",
          "Hair serums, beard oils and leave-in treatments",
          "Body oils, massage blends and after-sun care",
          "Cold-process soaps and balms"
        ],
        "packagingOptions": [
          {
            "title": "Bulk HDPE Jerrycans (5L & 25L)",
            "description": "Food-grade, tamper-evident UN-certified containers ideal for cosmetic formulators and small-batch manufacturers.",
            "moq": "5 Liters"
          },
          {
            "title": "Industrial Drums (200L) & IBC (1000L)",
            "description": "Heavy-duty steel or plastic drums with nitrogen blanket flushing for international sea/air freight.",
            "moq": "200 Liters"
          },
          {
            "title": "Custom Private Label (30ml, 50ml, 100ml)",
            "description": "Luxury amber or frosted glass dropper bottles with silk-screen printing, metallic foil labels, and custom boxes.",
            "moq": "50 Units"
          }
        ],
        "faq": [
          {
            "q": "Do you provide Certificate of Analysis (COA) and MSDS for every batch?",
            "a": "Yes. Every shipment includes a lot-specific Certificate of Analysis detailing fatty acid profiles, peroxide value, acidity, and microbiology tests, alongside complete MSDS and technical data sheets."
          },
          {
            "q": "Can you handle custom bottling and label printing?",
            "a": "Absolutely. We offer complete OEM turnkey solutions including bottle sourcing (droppers, pumps, mists), label design compliance, box packaging, and batch coding."
          },
          {
            "q": "What is the delivery timeline for bulk orders?",
            "a": "Bulk orders up to 500kg ship within 2-4 business days via DHL/FedEx Express (3-5 days delivery worldwide). Larger cargo orders ship via air or ocean freight according to agreed incoterms (FOB, CIF, DDP)."
          },
          {
            "q": "What is the difference between cosmetic and culinary argan oil?",
            "a": "Cosmetic argan oil is pressed from raw, unroasted kernels and has a light, slightly nutty smell. Culinary argan oil is pressed from roasted kernels, which gives it a darker colour and a toasted flavour. They are not interchangeable."
          }
        ],
        "moq": "5 Liters (Bulk) / 50 Units (OEM)",
        "shortExtraction": "First cold-pressed extra virgin",
        "shortOrigin": "Souss & Essaouira, Morocco",
        "specs": {
          "extraction": "First cold-pressed, extra virgin, unrefined mechanically extracted without solvents",
          "origin": "Souss-Massa & Essaouira UNESCO Biosphere Reserve, Morocco",
          "grade": "100% Pure Cosmetic Grade A",
          "certifications": "ECOCERT COSMOS Organic, USDA NOP Organic, ISO 22716 GMP, Halal Certified",
          "shelfLife": "24 months when stored in cool, dark place away from direct sunlight",
          "appearance": "Clear golden amber liquid with delicate, characteristic raw nutty aroma"
        },
        "usage": [
          "Face: warm 2–3 drops between the fingertips and press onto clean, slightly damp skin, morning or evening.",
          "Hair: apply 1–3 drops to lengths and ends on damp or dry hair; do not rinse.",
          "Formulation: typical use levels range from a few percent in emulsions up to 100% in pure face or body oils."
        ],
        "precautions": [
          "For external use only. Patch-test before first use, especially if you have a nut allergy.",
          "Store tightly closed, away from light and heat, to limit oxidation."
        ]
      },
      "fr": {
        "title": "Huile d'Argan Cosmétique Pure en Vrac (Or Liquide)",
        "metaTitle": "Huile d'Argan Cosmétique en Vrac | Fournisseur Maroc",
        "metaDescription": "Huile d'argan cosmétique pressée à froid du Souss, en vrac et en marque blanche. COA par lot et MOQ flexible dès 5 L.",
        "badge": "Pressée à Froid • Amandons non Torréfiés • COA par lot",
        "subtitle": "Huile d'Argania Spinosa Extra Vierge Pressée à Froid",
        "lead": "Huile d'argan cosmétique pressée à froid à partir d'amandons non torréfiés, issue de l'arganier, arbre endémique du sud-ouest marocain. Disponible en vrac pour les formulateurs et en flacons pour la marque blanche.",
        "overview": "L'huile d'argan cosmétique est pressée à partir d'amandons crus récoltés dans la région du Souss-Massa, où se trouve la Réserve de biosphère de l'Arganeraie reconnue par l'UNESCO en 1998. Les amandons sont concassés puis pressés mécaniquement à froid, sans solvant, avant filtration. L'huile est composée principalement d'acides gras oléique et linoléique et contient aussi des tocophérols (vitamine E), des stérols et du squalène. Légère et polyvalente, elle convient aux huiles visage, sérums capillaires, soins corps et savonnerie. Chaque lot est fourni avec un certificat d'analyse (acidité, indice de peroxyde, profil d'acides gras).",
        "benefits": [
          {
            "title": "Soutien de la Barrière Cutanée",
            "description": "Les acides gras oléique et linoléique aident à reconstituer les lipides de la peau et réduisent la sensation de sécheresse."
          },
          {
            "title": "Antioxydants Naturels",
            "description": "Les tocophérols (vitamine E) aident à protéger l'huile — et vos formules — contre l'oxydation."
          },
          {
            "title": "Cheveux plus Doux et Brillants",
            "description": "Quelques gouttes sur les longueurs réduisent les frisottis et apportent de la brillance sans alourdir."
          },
          {
            "title": "Texture Légère et Polyvalente",
            "description": "Pénètre rapidement et se mélange facilement aux huiles, beurres et émulsions."
          }
        ],
        "applications": [
          "Huiles visage, sérums et crèmes jour/nuit",
          "Sérums capillaires, huiles à barbe et soins sans rinçage",
          "Huiles corps, massages et après-soleil",
          "Savons à froid et baumes"
        ],
        "packagingOptions": [
          {
            "title": "Bidons PEHD Vrac (5L & 25L)",
            "description": "Contenants homologués qualité alimentaire pour laboratoires et formulateurs.",
            "moq": "5 Litres"
          },
          {
            "title": "Fûts Industriels (200L) & IBC (1000L)",
            "description": "Conditionnement professionnel sous azote pour fret aérien ou maritime.",
            "moq": "200 Litres"
          },
          {
            "title": "Marque Blanche Prête à Vendre (30ml à 100ml)",
            "description": "Flacons verre ambré ou dépoli avec pipette compte-gouttes, étiquetage personnalisé et étuis.",
            "moq": "50 Unités"
          }
        ],
        "faq": [
          {
            "q": "Fournissez-vous les analyses de laboratoire (CoA et FDS) ?",
            "a": "Oui, chaque lot expédié s'accompagne d'un certificat d'analyse complet (profil lipidique, acidité, indice de peroxyde) ainsi que de la fiche de données de sécurité."
          },
          {
            "q": "Proposez-vous le conditionnement complet sous notre propre marque ?",
            "a": "Tout à fait. Nous prenons en charge la totalité du processus OEM : choix du flaconnage, sérigraphie, conception graphique des étiquettes et mise en boîte."
          },
          {
            "q": "Quels sont les délais d'expédition internationale ?",
            "a": "Les commandes jusqu'à 500 kg sont expédiées sous 48 à 72h via DHL/FedEx Express (3 à 5 jours ouvrés). Les volumes plus importants font l'objet d'un fret sur mesure."
          }
        ],
        "moq": "Dès 5 Litres (Vrac) / 50 Unités (OEM)",
        "shortExtraction": "1ère pression à froid extra vierge",
        "shortOrigin": "Souss & Essaouira, Maroc",
        "specs": {
          "extraction": "Première pression à froid mécanique, extra vierge, non raffinée sans solvants",
          "origin": "Réserve de biosphère UNESCO du Souss-Massa et Essaouira, Maroc",
          "grade": "100% Pure, Grade A Cosmétique",
          "certifications": "ECOCERT COSMOS Organic, USDA NOP Organic, ISO 22716 BPF, Certifié Halal",
          "shelfLife": "24 mois dans un endroit frais et sec à l'abri de la lumière",
          "appearance": "Huile limpide jaune doré ambré avec arôme subtil de noisette fraîche"
        },
        "usage": [
          "Visage : chauffer 2 à 3 gouttes entre les doigts et presser sur la peau propre, matin ou soir.",
          "Cheveux : appliquer 1 à 3 gouttes sur les longueurs et pointes, sans rincer.",
          "Formulation : de quelques pourcents en émulsion jusqu'à 100 % en huile pure."
        ],
        "precautions": [
          "Usage externe uniquement. Faire un test cutané avant la première utilisation, notamment en cas d'allergie aux fruits à coque.",
          "Conserver bien fermée, à l'abri de la lumière et de la chaleur."
        ]
      },
      "ar": {
        "title": "زيت الأركان التجميلي النقي بالجملة (الذهب السائل)",
        "metaTitle": "زيت الأركان التجميلي بالجملة | مورد مغربي",
        "metaDescription": "زيت أركان تجميلي معصور على البارد من سوس، بالجملة وبعلامة خاصة. شهادة تحليل لكل دفعة وطلب أدنى من 5 لترات.",
        "badge": "معصور على البارد • لوز غير محمص • تعاونيات مغربية",
        "subtitle": "زيت لوز الأركان المغربي البكر الممتاز المعصور على البارد",
        "lead": "زيت أركان تجميلي معصور على البارد من لوز غير محمص لشجرة الأركان المستوطنة في جنوب غرب المغرب، متوفر بالجملة للمصنّعين وفي عبوات جاهزة للعلامات الخاصة.",
        "overview": "يُعصر زيت الأركان التجميلي من لوز خام غير محمص يُجمع في جهة سوس ماسة، موطن محمية المحيط الحيوي لشجر الأركان التي اعترفت بها اليونسكو سنة 1998. يُكسر اللوز ويُعصر ميكانيكياً على البارد دون مذيبات ثم يُصفّى. يتكون الزيت أساساً من حمضي الأوليك واللينوليك ويحتوي على التوكوفيرولات (فيتامين E) والستيرولات والسكوالين. خفيف ومتعدد الاستعمالات للزيوت الوجهية وسيرومات الشعر والعناية بالجسم وصناعة الصابون. تُرفق كل دفعة بشهادة تحليل (الحموضة، مؤشر البيروكسيد، تركيبة الأحماض الدهنية).",
        "benefits": [
          {
            "title": "دعم حاجز البشرة",
            "description": "يساعد حمضا الأوليك واللينوليك على تعويض دهون البشرة والتخفيف من الإحساس بالجفاف."
          },
          {
            "title": "مضادات أكسدة طبيعية",
            "description": "تساعد التوكوفيرولات (فيتامين E) على حماية الزيت والتركيبات من التأكسد."
          },
          {
            "title": "شعر أنعم وأكثر لمعاناً",
            "description": "بضع قطرات على الأطراف تقلل التجعد وتمنح لمعاناً دون إثقال الشعر."
          },
          {
            "title": "قوام خفيف ومتعدد الاستعمالات",
            "description": "يمتص بسرعة ويمتزج بسهولة مع الزيوت والزبدات والمستحلبات."
          }
        ],
        "applications": [
          "زيوت الوجه والسيرومات وكريمات النهار والليل",
          "سيرومات الشعر وزيوت اللحية",
          "زيوت الجسم والتدليك والعناية بعد الشمس",
          "الصابون المصنوع على البارد والمراهم"
        ],
        "packagingOptions": [
          {
            "title": "جالونات البولي إيثيلين (5 لتر و 25 لتر)",
            "description": "عبوات غذائية محكمة الإغلاق ومطابقة للمواصفات التصديرية للمصانع والمختبرات.",
            "moq": "5 لتر"
          },
          {
            "title": "براميل صناعية (200 لتر) وخزانات (1000 لتر)",
            "description": "براميل فولاذية أو بلاستيكية معبأة تحت غاز النيتروجين للشحن البحري والجوي الدولي.",
            "moq": "200 لتر"
          },
          {
            "title": "علامة تجارية خاصة جاهزة للبيع (30 مل إلى 100 مل)",
            "description": "قوارير زجاجية بنية أو غير لامعة مع قطارات، طباعة حرارية للشعار، وتغليف كرتوني أنيق.",
            "moq": "50 قطعة"
          }
        ],
        "faq": [
          {
            "q": "هل تقدمون شهادات التحليل المخبري (COA) وبطاقة بيانات السلامة (MSDS)؟",
            "a": "نعم، كل شحنة تصدر معها شهادة تحليل مخبري خاصة برقم الدفعة توضح نسبة الحموضة، معامل البيروكسيد، والمواصفات الميكروبيولوجية."
          },
          {
            "q": "هل تتيحون خدمة التعبئة والتغليف باسم علامتي التجارية الخاصة؟",
            "a": "بالتأكيد، نوفر حلول OEM متكاملة تشمل اختيار العبوات، تصميم الملصقات، الطباعة، ووضع الباركود والكراتين الخارجية."
          },
          {
            "q": "ما هي المدة الزمنية المستغرقة للشحن والتوصيل الدولي؟",
            "a": "الطلبات حتى 500 كغ تُشحن خلال 2-4 أيام عمل عبر DHL أو FedEx Express وتصل إلى وجهتكم في 3-5 أيام حول العالم."
          }
        ],
        "moq": "ابتداءً من 5 لتر (جملة) / 50 عبوة (OEM)",
        "shortExtraction": "عصر أول بكر ممتاز على البارد",
        "shortOrigin": "سوس والصويرة، المغرب",
        "specs": {
          "extraction": "عصر ميكانيكي أول على البارد، بكر ممتاز، غير مكرر وخالٍ من أي مذيبات كيميائية",
          "origin": "محمية المحيط الحيوي لليونسكو بسوس ماسة والصويرة، المغرب",
          "grade": "نقي 100% درجة أولى تجميلية",
          "certifications": "إيكوسيرت العضوية، وزارة الزراعة الأمريكية، ISO 22716 للممارسات الجيدة، حلال",
          "shelfLife": "24 شهراً عند الحفظ في مكان بارد وجاف بعيداً عن أشعة الشمس المباشرة",
          "appearance": "سائل عنبري ذهبي صافٍ برائحة جوزية طبيعية خفيفة ومميزة"
        },
        "usage": [
          "الوجه: دفّئ 2–3 قطرات بين الأصابع وضعها على بشرة نظيفة صباحاً أو مساءً.",
          "الشعر: ضع 1–3 قطرات على الأطراف دون شطف.",
          "التصنيع: من بضعة في المئة في المستحلبات حتى 100% في الزيوت النقية."
        ],
        "precautions": [
          "للاستعمال الخارجي فقط. يُنصح باختبار على جزء صغير من الجلد، خاصة عند الحساسية من المكسرات.",
          "يُحفظ مغلقاً بعيداً عن الضوء والحرارة."
        ]
      },
      "es": {
        "title": "Aceite de argán cosmético puro a granel",
        "metaTitle": "Aceite de Argán Cosmético a Granel | Proveedor de Marruecos",
        "metaDescription": "Aceite de argán cosmético prensado en frío de la región de Souss, a granel y en marca propia. COA por lote y pedido mínimo desde 5 L.",
        "badge": "Prensado en frío • Almendras sin tostar • COA por lote",
        "subtitle": "Aceite virgen de almendra de Argania spinosa prensado en frío",
        "lead": "Aceite de argán cosmético prensado en frío a partir de almendras sin tostar del argán, árbol endémico del suroeste de Marruecos. Disponible a granel para formuladores y en frascos para marcas propias.",
        "overview": "El aceite de argán cosmético se prensa a partir de almendras crudas recolectadas en la región de Souss-Massa, donde se encuentra la Reserva de la Biosfera del Arganeral, reconocida por la UNESCO en 1998. Las almendras se parten y se prensan mecánicamente en frío, sin disolventes, y después se filtran. El aceite está compuesto principalmente por ácidos grasos oleico y linoleico y contiene tocoferoles (vitamina E), esteroles y escualeno. Ligero y versátil, es adecuado para aceites faciales, sérums capilares, cuidado corporal y jabonería. Cada lote se entrega con certificado de análisis (acidez, índice de peróxidos y perfil de ácidos grasos).",
        "benefits": [
          {
            "title": "Apoyo a la barrera cutánea",
            "description": "Los ácidos oleico y linoleico ayudan a reponer los lípidos de la piel y reducen la sensación de sequedad."
          },
          {
            "title": "Antioxidantes naturales",
            "description": "Los tocoferoles (vitamina E) ayudan a proteger el aceite y sus fórmulas de la oxidación."
          },
          {
            "title": "Cabello más suave y brillante",
            "description": "Unas gotas en medios y puntas reducen el encrespamiento y aportan brillo sin apelmazar."
          },
          {
            "title": "Textura ligera y versátil",
            "description": "Se absorbe rápido y se mezcla fácilmente con otros aceites, mantecas y emulsiones."
          }
        ],
        "applications": [
          "Aceites faciales, sérums y cremas de día y noche",
          "Sérums capilares, aceites de barba y tratamientos sin aclarado",
          "Aceites corporales, masajes y aftersun",
          "Jabones en frío y bálsamos"
        ],
        "usage": [
          "Rostro: calentar 2–3 gotas entre los dedos y presionar sobre la piel limpia, mañana o noche.",
          "Cabello: aplicar 1–3 gotas en medios y puntas, sin aclarar.",
          "Formulación: desde un pequeño porcentaje en emulsiones hasta el 100 % en aceites puros."
        ],
        "precautions": [
          "Solo para uso externo. Hacer una prueba cutánea antes del primer uso, sobre todo en caso de alergia a frutos secos.",
          "Conservar bien cerrado, protegido de la luz y del calor."
        ],
        "packagingOptions": [
          {
            "title": "Garrafas de HDPE (5 L y 25 L)",
            "description": "Envases precintados aptos para uso alimentario, ideales para formuladores y pequeños fabricantes.",
            "moq": "5 litros"
          },
          {
            "title": "Bidones (200 L) e IBC (1.000 L)",
            "description": "Envases industriales para transporte aéreo o marítimo.",
            "moq": "200 litros"
          },
          {
            "title": "Marca propia (30, 50 y 100 ml)",
            "description": "Frascos cuentagotas de vidrio ámbar o esmerilado con etiqueta y caja personalizadas.",
            "moq": "50 unidades"
          }
        ],
        "faq": [
          {
            "q": "¿Entregan certificado de análisis (COA) y FDS con cada lote?",
            "a": "Sí. Cada envío incluye un COA del lote (perfil de ácidos grasos, índice de peróxidos, acidez) y la ficha de datos de seguridad."
          },
          {
            "q": "¿Qué diferencia hay entre el argán cosmético y el alimentario?",
            "a": "El cosmético se prensa con almendras crudas sin tostar y tiene un olor suave. El alimentario se prensa con almendras tostadas, de ahí su color más oscuro y su sabor tostado. No son intercambiables."
          },
          {
            "q": "¿Pueden envasar y etiquetar con mi marca?",
            "a": "Sí. Ofrecemos frascos cuentagotas, dosificadores o pulverizadores, etiquetas, cajas y codificación de lote."
          }
        ],
        "moq": "Desde 5 L (granel) / 50 unidades (OEM)",
        "shortExtraction": "Primera presión en frío, virgen",
        "shortOrigin": "Souss y Esauira, Marruecos",
        "specs": {
          "extraction": "Prensado mecánico en frío de almendras sin tostar, sin disolventes, filtrado",
          "origin": "Región de Souss-Massa y Esauira, Marruecos",
          "grade": "Grado cosmético, puro, sin refinar",
          "certifications": "ECOCERT COSMOS Organic, USDA NOP Organic, ISO 22716 BPF, Halal",
          "shelfLife": "24 meses en lugar fresco y oscuro",
          "appearance": "Líquido dorado claro con un ligero aroma a fruto seco"
        }
      }
    },
    {
      "slug": "moroccan-black-soap",
      "category": "hammam",
      "image": "/image/moroccan-black-soap-beldi-paste.webp",
      "gallery": [
        "/image/moroccan-black-soap-beldi-paste.webp",
        "/image/moroccan-black-soap-argan-25kg.webp",
        "/image/moroccan-black-soap-eucalyptus-25kg.webp",
        "/image/traditional-black-soap.webp",
        "/image/beldi-soap-olive-oil.webp",
        "/image/black-soap-argan-oil.webp",
        "/image/black-soap-eucalyptus-pumice.webp"
      ],
      "bestFor": "Hammam spa rituals, deep exfoliating body treatments, professional esthetics, private label bath collections",
      "formats": "1kg, 5kg, 25kg bulk buckets, custom branded cosmetic jars (200g, 250g, 500g)",
      "moq": "10 kg (Bulk) / 50 Jars (Private Label)",
      "specs": {
        "inci": "Olea Europaea Fruit Oil, Potassium Hydroxide, Aqua, Argania Spinosa Kernel Oil / Eucalyptus Globulus Leaf Oil",
        "botanicalName": "Olea europaea saponified paste",
        "casNumber": "8001-25-0",
        "extraction": "Traditional Moroccan saponification of olive oil pulp and crushed black olives",
        "origin": "Marrakesh & Fez, Morocco",
        "grade": "100% Natural Traditional Spa Grade",
        "certifications": "ISO 22716 GMP Compliant, COA & MSDS Laboratory Tested, 100% Biodegradable",
        "shelfLife": "24 months in a tightly closed container away from water and humidity",
        "appearance": "Rich, dark amber to black gelatinous botanical paste with authentic natural olive aroma"
      },
      "en": {
        "title": "Moroccan Black Soap (Savon Beldi) Wholesale",
        "metaTitle": "Moroccan Black Soap Wholesale | Beldi Soap for Spas",
        "metaDescription": "Wholesale Moroccan black soap (savon beldi) made from olive oil and olive pulp, in bulk buckets or private label jars. Plain, eucalyptus and argan.",
        "badge": "Traditional Beldi Soap • Hammam Ritual • Spa Grade",
        "subtitle": "Traditional Moroccan Olive Oil & Crushed Olive Exfoliating Paste",
        "lead": "Savon beldi is the soft olive-based soap at the heart of the Moroccan hammam. Applied to damp skin before a kessa glove, it softens the skin so dead cells can be lifted away.",
        "overview": "Moroccan black soap (savon beldi) is a soft potassium soap made by saponifying olive oil and olive pulp, which gives it its dark colour and gel-like texture. In the hammam it is spread over skin warmed by steam, left for a few minutes, rinsed, then followed by exfoliation with a kessa glove. We supply a classic olive version and variants enriched with argan oil or scented with eucalyptus or rose essential oil, in bulk buckets for spas and in jars for private label hammam collections.",
        "benefits": [
          {
            "title": "Prepares Skin for Exfoliation",
            "description": "Softens the outer layer of the skin so the kessa glove can lift dead cells more easily."
          },
          {
            "title": "Thorough Cleansing",
            "description": "A true olive-oil soap that removes sebum and impurities in a single step."
          },
          {
            "title": "Smooth, Soft Skin",
            "description": "Leaves the body ready for body oils and moisturisers after the hammam."
          },
          {
            "title": "Simple Ingredient List",
            "description": "Olive oil, potassium hydroxide and water, with optional argan oil or essential oils."
          }
        ],
        "applications": [
          "Professional hammam and spa body rituals",
          "Home bath and shower exfoliation routines",
          "Hammam gift sets with kessa glove and ghassoul",
          "Private label bath and body lines"
        ],
        "packagingOptions": [
          {
            "title": "Bulk Buckets (5kg & 25kg)",
            "description": "Heavy-duty airtight plastic buckets with secure lid seals for spas, wellness resorts, and packaging plants.",
            "moq": "10 kg"
          },
          {
            "title": "Custom Retail Cosmetic Jars (200g - 500g)",
            "description": "Amber, clear, or matte black jars with luxury aluminum lids, waterproof foil labels, and outer boxes.",
            "moq": "50 Jars"
          },
          {
            "title": "Custom Formulations (Eucalyptus, Argan, Rose)",
            "description": "Tailored aroma profiles using pure essential oils according to your brand specification.",
            "moq": "50 kg / 100 Jars"
          }
        ],
        "faq": [
          {
            "q": "What variants of Moroccan Black Soap do you produce?",
            "a": "We manufacture Classic Pure Olive, Eucalyptus (for a fresh hammam aroma), Argan Oil enriched, and Damask Rose infused black soap."
          },
          {
            "q": "Can it be used on sensitive or dry skin?",
            "a": "Yes. Because it is formulated with pure olive oil and vegetable glycerin, it is completely free of synthetic surfactants, parabens, and sulfates, making it suitable for all skin types."
          },
          {
            "q": "What is the recommended usage protocol for spas?",
            "a": "Apply to warm, damp skin in a steam room or hot bath for 5-10 minutes. Rinse with warm water, then vigorously exfoliate using a Moroccan Kessa glove in circular upward motions."
          },
          {
            "q": "Is black soap suitable for the face?",
            "a": "It can be used on the face of non-sensitive skin for a short contact time, without using the kessa glove on the face. For sensitive skin, we recommend the plain olive version and a patch test."
          }
        ],
        "moq": "10 kg (Bulk) / 50 Jars (OEM)",
        "shortExtraction": "Traditional olive saponification",
        "shortOrigin": "Marrakesh & Fez, Morocco",
        "specs": {
          "extraction": "Traditional Moroccan saponification of olive oil pulp and crushed black olives",
          "origin": "Marrakesh & Fez, Morocco",
          "grade": "100% Natural Traditional Spa Grade",
          "certifications": "ISO 22716 GMP Compliant, COA & MSDS Laboratory Tested, 100% Biodegradable",
          "shelfLife": "24 months in a tightly closed container away from water and humidity",
          "appearance": "Rich, dark amber to black gelatinous botanical paste with authentic natural olive aroma"
        },
        "usage": [
          "Take a small amount and spread it over damp skin warmed by a bath, shower or steam room.",
          "Leave on for 5–10 minutes, then rinse with warm water.",
          "Exfoliate with a kessa glove using firm, long strokes, then rinse again and moisturise."
        ],
        "precautions": [
          "Avoid contact with eyes; rinse thoroughly if it occurs.",
          "Do not use on broken, sunburnt or irritated skin. Limit exfoliation to once or twice a week.",
          "Variants with essential oils may not suit very sensitive skin — patch-test first."
        ],
        "variants": [
          {
            "name": "Classic olive",
            "description": "The traditional plain beldi soap made from olive oil and olive pulp.",
            "image": "/image/beldi-soap-olive-oil.webp"
          },
          {
            "name": "With argan oil",
            "description": "Enriched with argan oil for a more nourishing feel.",
            "image": "/image/black-soap-argan-oil.webp"
          },
          {
            "name": "With eucalyptus",
            "description": "Scented with eucalyptus essential oil for a fresh hammam aroma.",
            "image": "/image/black-soap-eucalyptus-pumice.webp"
          },
          {
            "name": "With Damask rose",
            "description": "Scented with rose for a floral version."
          },
          {
            "name": "With blue nila",
            "description": "Mixed with nila powder for traditional hammam scrubs; supplied in bulk tubs."
          },
          {
            "name": "With aker fassi",
            "description": "Mixed with aker fassi powder; supplied in bulk tubs."
          }
        ]
      },
      "fr": {
        "title": "Savon Noir Marocain (Savon Beldi) Vente en Gros",
        "metaTitle": "Savon Noir Marocain en Gros | Savon Beldi pour Spas",
        "metaDescription": "Savon noir marocain (savon beldi) à l'huile et à la pulpe d'olive, en seaux ou en pots marque blanche. Versions classique, eucalyptus et argan.",
        "badge": "100% Naturel • Rituel du Hammam • Qualité Spa",
        "subtitle": "Pâte Exfoliante Traditionnelle aux Olives Écrasées et Huile d'Olive",
        "lead": "Le savon beldi est le savon mou à base d'olive au cœur du hammam marocain. Appliqué sur peau humide avant le gant de kessa, il assouplit la peau pour faciliter l'élimination des cellules mortes.",
        "overview": "Le savon noir marocain (savon beldi) est un savon mou au potassium obtenu par saponification de l'huile et de la pulpe d'olive, d'où sa couleur sombre et sa texture gélifiée. Au hammam, on l'étale sur la peau réchauffée par la vapeur, on le laisse poser quelques minutes, on rince puis on exfolie au gant de kessa. Nous fournissons une version olive classique et des variantes enrichies à l'huile d'argan ou parfumées à l'eucalyptus ou à la rose, en seaux pour les spas et en pots pour les gammes en marque blanche.",
        "benefits": [
          {
            "title": "Prépare la Peau à l'Exfoliation",
            "description": "Assouplit la couche superficielle de la peau pour que le gant de kessa élimine plus facilement les cellules mortes."
          },
          {
            "title": "Nettoyage en Profondeur",
            "description": "Un véritable savon à l'huile d'olive qui élimine sébum et impuretés."
          },
          {
            "title": "Peau Douce et Lisse",
            "description": "Laisse le corps prêt à recevoir huiles et soins hydratants après le hammam."
          },
          {
            "title": "Liste d'Ingrédients Simple",
            "description": "Huile d'olive, hydroxyde de potassium et eau, avec huile d'argan ou huiles essentielles en option."
          }
        ],
        "applications": [
          "Rituels hammam et spa professionnels",
          "Gommage corps à la maison",
          "Coffrets hammam avec gant de kessa et ghassoul",
          "Gammes bain et corps en marque blanche"
        ],
        "packagingOptions": [
          {
            "title": "Seaux Vrac (5kg et 25kg)",
            "description": "Seaux hermétiques pour centres de bien-être et reconditionnement.",
            "moq": "10 kg"
          },
          {
            "title": "Pots Cosmétiques Personnalisés (200g à 500g)",
            "description": "Pots avec opercule étanche, étiquettes résistantes à l'eau et design sur-mesure.",
            "moq": "50 Pots"
          }
        ],
        "faq": [
          {
            "q": "Quelles sont les formules disponibles ?",
            "a": "Nous produisons le savon noir classique à l'olive, à l'eucalyptus, à l'huile d'argan ou à l'eau de rose de Damas."
          },
          {
            "q": "Le produit est-il conforme aux normes cosmétiques internationales ?",
            "a": "Oui. Chaque lot dispose de son certificat d'analyse et de sa fiche de données de sécurité."
          }
        ],
        "moq": "Dès 10 kg (Vrac) / 50 Pots (OEM)",
        "shortExtraction": "Saponification traditionnelle à l'olive",
        "shortOrigin": "Marrakech & Fès, Maroc",
        "specs": {
          "extraction": "Saponification artisanale à froid d'huile d'olive et de pulpe d'olives noires",
          "origin": "Marrakech et Fès, Maroc",
          "grade": "100% Naturel Qualité Spa Professionnelle",
          "certifications": "Conforme ISO 22716 BPF, Testé en Laboratoire (CoA & FDS), 100% Biodégradable",
          "shelfLife": "24 mois dans son pot fermé à l'abri de l'eau et de l'humidité",
          "appearance": "Pâte végétale onctueuse ambrée sombre à noire au parfum naturel d'olive"
        },
        "usage": [
          "Étaler une petite quantité sur la peau humide et réchauffée (bain, douche ou hammam).",
          "Laisser poser 5 à 10 minutes puis rincer à l'eau tiède.",
          "Exfolier au gant de kessa par longs mouvements, rincer et hydrater."
        ],
        "precautions": [
          "Éviter le contact avec les yeux ; rincer abondamment le cas échéant.",
          "Ne pas appliquer sur une peau lésée, irritée ou brûlée par le soleil. Limiter l'exfoliation à une ou deux fois par semaine.",
          "Les variantes aux huiles essentielles peuvent ne pas convenir aux peaux très sensibles : faire un test."
        ],
        "variants": [
          {
            "name": "Classique à l'olive",
            "description": "Le savon beldi traditionnel à l'huile et à la pulpe d'olive.",
            "image": "/image/beldi-soap-olive-oil.webp"
          },
          {
            "name": "À l'huile d'argan",
            "description": "Enrichi en huile d'argan pour un toucher plus nourrissant.",
            "image": "/image/black-soap-argan-oil.webp"
          },
          {
            "name": "À l'eucalyptus",
            "description": "Parfumé à l'huile essentielle d'eucalyptus pour un hammam frais.",
            "image": "/image/black-soap-eucalyptus-pumice.webp"
          },
          {
            "name": "À la rose de Damas",
            "description": "Parfumé à la rose pour une version florale."
          },
          {
            "name": "À la nila bleue",
            "description": "Mélangé à la poudre de nila pour les gommages hammam ; en seaux vrac."
          },
          {
            "name": "À l'aker fassi",
            "description": "Mélangé à la poudre d'aker fassi ; en seaux vrac."
          }
        ]
      },
      "ar": {
        "title": "الصابون المغربي الأسود (الصابون البلدي) بالجملة",
        "metaTitle": "الصابون البلدي المغربي بالجملة | للحمامات والمنتجعات",
        "metaDescription": "صابون بلدي مغربي من زيت ولب الزيتون، في دلاء بالجملة أو علب بعلامة خاصة. نسخ كلاسيكية وبالأوكالبتوس والأركان.",
        "badge": "طبيعي 100% • طقس الحمام المغربي الأصيل • جودة سبا فاخرة",
        "subtitle": "معجون التقشير التقليدي بزيت الزيتون والزيتون الأسود المهروس",
        "lead": "الصابون البلدي هو الصابون الطري المصنوع من الزيتون والذي يشكل قلب الحمام المغربي. يوضع على البشرة المبللة قبل الكيسة ليليّن الجلد ويسهّل إزالة الخلايا الميتة.",
        "overview": "الصابون البلدي المغربي صابون بوتاسيوم طري يُصنع بتصبين زيت الزيتون ولب الزيتون، ومن هنا لونه الداكن وقوامه الهلامي. في الحمام يُدهن على البشرة الدافئة بالبخار ويُترك بضع دقائق ثم يُشطف ويليه التقشير بقفاز الكيسة. نوفر النسخة الكلاسيكية بالزيتون وأنواعاً معززة بزيت الأركان أو معطرة بالأوكالبتوس أو الورد، في دلاء للمنتجعات وفي علب للعلامات الخاصة.",
        "benefits": [
          {
            "title": "يهيئ البشرة للتقشير",
            "description": "يليّن الطبقة السطحية للجلد ليسهل على الكيسة إزالة الخلايا الميتة."
          },
          {
            "title": "تنظيف عميق",
            "description": "صابون حقيقي بزيت الزيتون يزيل الدهون والشوائب."
          },
          {
            "title": "بشرة ناعمة وملساء",
            "description": "يترك الجسم مهيأً للزيوت والمرطبات بعد الحمام."
          },
          {
            "title": "مكونات بسيطة",
            "description": "زيت زيتون وهيدروكسيد البوتاسيوم وماء، مع زيت الأركان أو زيوت عطرية اختيارياً."
          }
        ],
        "applications": [
          "طقوس الحمام والمنتجعات الاحترافية",
          "التقشير المنزلي في الحمام",
          "أطقم الحمام مع الكيسة والغاسول",
          "منتجات الاستحمام بعلامة خاصة"
        ],
        "packagingOptions": [
          {
            "title": "دلاء بالجملة (5 كغ و 25 كغ)",
            "description": "دلاء محكمة الإغلاق ومصممة للتصدير والاستخدام المهني في السبا.",
            "moq": "10 كغ"
          },
          {
            "title": "عبوات تجارية مخصصة (200 غ إلى 500 غ)",
            "description": "أوعية فاخرة بأغطية ألومنيوم مع طباعة اسم علامتكم التجارية وتصميم جذاب.",
            "moq": "50 عبوة"
          }
        ],
        "faq": [
          {
            "q": "ما هي النكهات والتركيبات المتوفرة لديكم؟",
            "a": "نوفر الصابون البلدي الأصلي بزيت الزيتون، وبالأوكالبتوس الطبيعي، وبزيت الأركان، وبماء ورد قلعة مكونة."
          },
          {
            "q": "هل المنتج خالٍ من المواد الكيميائية الضارة؟",
            "a": "نعم، منتجنا طبيعي 100% وخالٍ تماماً من البارابين، العطور الاصطناعية، والكبريتات."
          }
        ],
        "moq": "ابتداءً من 10 كغ (جملة) / 50 عبوة (OEM)",
        "shortExtraction": "تصبين تقليدي لزيت الزيتون والزيتون الأسود",
        "shortOrigin": "مراكش وفاس، المغرب",
        "specs": {
          "extraction": "تصبين تقليدي على البارد لزيت الزيتون الصافي ولُب الزيتون الأسود المهروس",
          "origin": "مراكش وفاس، المملكة المغربية",
          "grade": "طبيعي 100% درجة سبا احترافية فاخرة",
          "certifications": "مطابق لمعايير ISO 22716، تحاليل مخبرية COA و MSDS، قابل للتحلل الحيوي",
          "shelfLife": "24 شهراً في وعاء محكم الإغلاق بعيداً عن الرطوبة والماء",
          "appearance": "معجون نباتي هلامي متماسك بلون عنبري داكن إلى أسود برائحة الزيتون الأصيلة"
        },
        "usage": [
          "ضع كمية صغيرة على البشرة المبللة والدافئة.",
          "اتركه 5–10 دقائق ثم اشطفه بماء دافئ.",
          "قشّر بالكيسة بحركات طويلة ثم اشطف ورطّب البشرة."
        ],
        "precautions": [
          "تجنب ملامسة العينين، وفي حال حدوث ذلك يُشطف جيداً.",
          "لا يُستعمل على بشرة مجروحة أو متهيجة أو محروقة من الشمس. التقشير مرة أو مرتين أسبوعياً.",
          "الأنواع المعطرة قد لا تناسب البشرة شديدة الحساسية؛ يُنصح بالاختبار أولاً."
        ],
        "variants": [
          {
            "name": "كلاسيكي بالزيتون",
            "description": "الصابون البلدي التقليدي من زيت ولب الزيتون.",
            "image": "/image/beldi-soap-olive-oil.webp"
          },
          {
            "name": "بزيت الأركان",
            "description": "معزز بزيت الأركان لملمس أكثر تغذية.",
            "image": "/image/black-soap-argan-oil.webp"
          },
          {
            "name": "بالأوكالبتوس",
            "description": "معطر بزيت الأوكالبتوس العطري لحمام منعش.",
            "image": "/image/black-soap-eucalyptus-pumice.webp"
          },
          {
            "name": "بالورد الدمشقي",
            "description": "معطر بالورد لنسخة زهرية."
          },
          {
            "name": "بالنيلة الزرقاء",
            "description": "ممزوج بمسحوق النيلة لمقشرات الحمام؛ في دلاء بالجملة."
          },
          {
            "name": "بالعكر الفاسي",
            "description": "ممزوج بمسحوق العكر الفاسي؛ في دلاء بالجملة."
          }
        ]
      },
      "es": {
        "title": "Jabón negro marroquí (savon beldi) al por mayor",
        "metaTitle": "Jabón Negro Marroquí al por Mayor | Savon Beldi para Spas",
        "metaDescription": "Jabón negro marroquí (savon beldi) de aceite y pulpa de oliva, a granel o en tarros de marca propia. Versiones clásica, eucalipto y argán.",
        "badge": "Jabón beldi tradicional • Ritual de hammam • Calidad spa",
        "subtitle": "Pasta tradicional de aceite y pulpa de oliva para el hammam",
        "lead": "El savon beldi es el jabón blando de oliva que protagoniza el hammam marroquí. Aplicado sobre la piel húmeda antes del guante kessa, la suaviza para facilitar la retirada de células muertas.",
        "overview": "El jabón negro marroquí (savon beldi) es un jabón blando de potasio obtenido por saponificación del aceite y la pulpa de oliva, de ahí su color oscuro y su textura de gel. En el hammam se extiende sobre la piel calentada por el vapor, se deja actuar unos minutos, se aclara y se exfolia con guante kessa. Suministramos la versión clásica de oliva y variantes con aceite de argán o perfumadas con eucalipto o rosa, en cubos para spas y en tarros para colecciones de marca propia.",
        "benefits": [
          {
            "title": "Prepara la piel para la exfoliación",
            "description": "Suaviza la capa superficial para que el guante kessa retire mejor las células muertas."
          },
          {
            "title": "Limpieza profunda",
            "description": "Un auténtico jabón de aceite de oliva que elimina sebo e impurezas."
          },
          {
            "title": "Piel suave y lisa",
            "description": "Deja el cuerpo listo para aceites y cremas tras el hammam."
          },
          {
            "title": "Ingredientes sencillos",
            "description": "Aceite de oliva, hidróxido de potasio y agua, con argán o aceites esenciales opcionales."
          }
        ],
        "applications": [
          "Rituales profesionales de hammam y spa",
          "Exfoliación corporal en casa",
          "Kits de hammam con guante kessa y ghassoul",
          "Líneas de baño de marca propia"
        ],
        "usage": [
          "Extender una pequeña cantidad sobre la piel húmeda y caliente (baño, ducha o vapor).",
          "Dejar actuar 5–10 minutos y aclarar con agua tibia.",
          "Exfoliar con guante kessa con movimientos largos, aclarar e hidratar."
        ],
        "precautions": [
          "Evitar el contacto con los ojos; en caso de contacto, aclarar abundantemente.",
          "No aplicar sobre piel dañada, irritada o quemada por el sol. Exfoliar una o dos veces por semana como máximo.",
          "Las variantes con aceites esenciales pueden no convenir a pieles muy sensibles: hacer una prueba."
        ],
        "packagingOptions": [
          {
            "title": "Cubos a granel (5 kg y 25 kg)",
            "description": "Cubos herméticos para spas, hoteles y envasadores.",
            "moq": "10 kg"
          },
          {
            "title": "Tarros de venta (200–500 g)",
            "description": "Tarros ámbar, transparentes o negros con tapa de aluminio y etiqueta resistente al agua.",
            "moq": "50 tarros"
          },
          {
            "title": "Variantes a medida (eucalipto, argán, rosa)",
            "description": "Perfiles aromáticos con aceites esenciales según su especificación.",
            "moq": "50 kg / 100 tarros"
          }
        ],
        "faq": [
          {
            "q": "¿Qué variantes de jabón negro fabrican?",
            "a": "Clásico de oliva, con eucalipto, con aceite de argán y con rosa."
          },
          {
            "q": "¿Se puede usar en el rostro?",
            "a": "En pieles no sensibles, con un tiempo de exposición corto y sin usar el guante kessa en la cara. Para pieles sensibles recomendamos la versión clásica y una prueba previa."
          },
          {
            "q": "¿Cuál es el protocolo recomendado para spas?",
            "a": "Aplicar sobre la piel húmeda en sala de vapor 5–10 minutos, aclarar con agua tibia y exfoliar con guante kessa."
          }
        ],
        "moq": "Desde 10 kg (granel) / 50 tarros (OEM)",
        "shortExtraction": "Saponificación tradicional de oliva",
        "shortOrigin": "Marrakech y Fez, Marruecos",
        "specs": {
          "extraction": "Saponificación tradicional de aceite y pulpa de oliva",
          "origin": "Marrakech y Fez, Marruecos",
          "grade": "Natural, calidad spa tradicional",
          "certifications": "Conforme ISO 22716 BPF, COA y FDS, biodegradable",
          "shelfLife": "24 meses en envase cerrado, protegido del agua y la humedad",
          "appearance": "Pasta gelificada de ámbar oscuro a negro con olor natural a oliva"
        },
        "variants": [
          {
            "name": "Clásico de oliva",
            "description": "El jabón beldi tradicional de aceite y pulpa de oliva.",
            "image": "/image/beldi-soap-olive-oil.webp"
          },
          {
            "name": "Con aceite de argán",
            "description": "Enriquecido con aceite de argán para un tacto más nutritivo.",
            "image": "/image/black-soap-argan-oil.webp"
          },
          {
            "name": "Con eucalipto",
            "description": "Perfumado con aceite esencial de eucalipto para un hammam fresco.",
            "image": "/image/black-soap-eucalyptus-pumice.webp"
          },
          {
            "name": "Con rosa de Damasco",
            "description": "Perfumado con rosa para una versión floral."
          },
          {
            "name": "Con nila azul",
            "description": "Mezclado con polvo de nila para exfoliantes de hammam; en cubos a granel."
          },
          {
            "name": "Con aker fassi",
            "description": "Mezclado con polvo de aker fassi; en cubos a granel."
          }
        ]
      }
    },
    {
      "slug": "prickly-pear-seed-oil",
      "category": "oils",
      "image": "/image/organic-prickly-pear-seed-oil-elixir.webp",
      "gallery": [
        "/image/organic-prickly-pear-seed-oil-elixir.webp",
        "/image/prickly-pear-seed-oil-jerrycan-5l.webp",
        "/image/prickly-pear-seed-oil-dropper-bottle.webp",
        "/image/prickly-pear-cactus-scrub.webp"
      ],
      "bestFor": "Premium face oils and serums, eye-area care, mature and dry skin lines",
      "formats": "500ml, 1L, 5L, 25L bulk containers, or luxury private label dropper bottles (15ml, 30ml, 50ml)",
      "moq": "500ml (Bulk) / 30 Units (Private Label)",
      "specs": {
        "inci": "Opuntia Ficus-Indica Seed Oil",
        "botanicalName": "Opuntia ficus-indica (L.) Mill.",
        "casNumber": "90082-21-6",
        "extraction": "First cold-pressed from seeds only (requires nearly 1 ton of prickly pear fruit for 1 liter of pure oil)",
        "origin": "Ait Baamrane, Sidi Ifni region, Morocco",
        "grade": "100% Pure Virgin Cosmetic Grade",
        "certifications": "ECOCERT COSMOS Organic, USDA Organic, ISO 22716, COA & MSDS Laboratory Certified",
        "shelfLife": "24 months in amber glass protected from light and heat",
        "appearance": "Clear emerald-green to golden-yellow oil with a light, natural herbaceous scent"
      },
      "en": {
        "title": "Pure Prickly Pear Seed Oil Bulk Supplier",
        "metaTitle": "Prickly Pear Seed Oil Wholesale | Cold-Pressed, Morocco",
        "metaDescription": "Cold-pressed Opuntia ficus-indica seed oil from Sidi Ifni, Morocco. Bulk from 500 ml and private label dropper bottles from 30 units, with batch COA.",
        "badge": "Cold-Pressed Seed Oil • Sidi Ifni • Premium Facial Oil",
        "subtitle": "Pure Cold-Pressed Opuntia Ficus-Indica Seed Oil",
        "lead": "A rare, dry-touch oil cold-pressed only from the seeds of the prickly pear cactus grown around Sidi Ifni. Because the seeds contain very little oil, a large quantity of fruit is needed for each litre — which explains its premium price.",
        "overview": "Prickly pear seed oil (Opuntia ficus-indica seed oil) is extracted by mechanical cold-pressing of the small hard seeds found inside the cactus fruit. Its fatty-acid profile is dominated by linoleic acid (omega-6), and it is naturally rich in tocopherols — mainly gamma-tocopherol — and sterols. The result is a light, fast-absorbing oil with a dry finish, prized as a hero ingredient in premium face oils and serums for mature or dry skin. Be careful with cheaper 'cactus oils', which are often sunflower or soybean oil macerated with cactus pulp or flowers; ask for the fatty-acid profile on the COA to confirm you are buying true seed oil.",
        "benefits": [
          {
            "title": "Rich in Tocopherols",
            "description": "Naturally high in vitamin E (mainly gamma-tocopherol), which helps protect formulas against oxidation."
          },
          {
            "title": "Linoleic-Rich Profile",
            "description": "Linoleic acid is a key component of the skin's own lipids and helps limit moisture loss."
          },
          {
            "title": "Dry, Fast-Absorbing Finish",
            "description": "Leaves skin soft without a greasy film — well suited to face oils and serums."
          },
          {
            "title": "Premium Positioning",
            "description": "Its rarity and Moroccan origin make it a strong hero ingredient for prestige skincare lines."
          }
        ],
        "applications": [
          "Premium face oils and night serums",
          "Eye-area and neck care formulas",
          "Blends with argan oil to create signature face oils",
          "Luxury private label dropper bottles"
        ],
        "packagingOptions": [
          {
            "title": "Bulk Aluminum / Amber Glass (500ml, 1L, 5L)",
            "description": "UV-shielded, nitrogen-flushed containers to safeguard delicate active tocopherols.",
            "moq": "500 ml"
          },
          {
            "title": "Luxury Private Label Dropper Bottles (15ml, 30ml)",
            "description": "Premium glass droppers with customized gold/rose-gold pipettes, UV coating, and embossed luxury boxes.",
            "moq": "30 Units"
          }
        ],
        "faq": [
          {
            "q": "Why is pure Prickly Pear Seed Oil so precious?",
            "a": "It takes approximately 1 ton (1,000 kg) of prickly pear cactus fruits and over 30 hours of labor to extract the 30-50 kg of seeds needed to yield just 1 single liter of pure cold-pressed oil."
          },
          {
            "q": "How can I verify the purity of your oil?",
            "a": "We provide third-party GC-MS chromatography analyses with every batch showing the fatty acid profile (minimum 60-65% linoleic acid, 15-20% oleic acid) and tocopherol quantification."
          },
          {
            "q": "What is the difference between macerated cactus oil and pure seed oil?",
            "a": "Macerated cactus oil is cheap sunflower or soybean oil steeped with cactus flowers or pulp. Our product is 100% PURE seed oil pressed exclusively from the hard internal seeds, containing maximum therapeutic potency."
          },
          {
            "q": "Why is prickly pear seed oil so expensive?",
            "a": "The seeds make up only a small part of the fruit and contain only a few percent oil, so a very large amount of fruit and labour is needed for each litre. Seed separation, drying and slow pressing are also done largely by hand."
          }
        ],
        "moq": "500ml (Bulk) / 30 Units (OEM)",
        "shortExtraction": "Pure cold-pressed cactus seeds",
        "shortOrigin": "Sidi Ifni, Morocco",
        "specs": {
          "extraction": "First cold-pressed from seeds only (nearly 1 ton of fruit for 1 liter of pure oil)",
          "origin": "Ait Baamrane, Sidi Ifni region, Morocco",
          "grade": "100% Pure Virgin Cosmetic Grade",
          "certifications": "ECOCERT COSMOS Organic, USDA Organic, ISO 22716, COA & MSDS Laboratory Certified",
          "shelfLife": "24 months in amber glass protected from light and heat",
          "appearance": "Clear emerald-green to golden-yellow oil with a light, natural herbaceous scent"
        },
        "usage": [
          "Apply 2–3 drops to clean face and neck in the evening, alone or under a moisturiser.",
          "Can be mixed with argan oil for a richer texture.",
          "In formulation, often used as the highlighted active oil in serums and face oils."
        ],
        "precautions": [
          "For external use only. Patch-test before first use.",
          "Sensitive to light and heat: keep tightly closed in amber glass and use within the indicated shelf life once opened."
        ]
      },
      "fr": {
        "title": "Huile de Pépins de Figue de Barbarie Pure en Vrac",
        "metaTitle": "Huile de Pépins de Figue de Barbarie en Gros | Maroc",
        "metaDescription": "Huile de pépins d'Opuntia ficus-indica pressée à froid, de Sidi Ifni. En vrac dès 500 ml ou en flacons marque blanche dès 30 unités.",
        "badge": "Soin d'Exception • Anti-Âge Ultime • Région de Sidi Ifni",
        "subtitle": "Huile Pure de Graines d'Opuntia Ficus-Indica Pressée à Froid",
        "lead": "Une huile rare au toucher sec, pressée à froid uniquement à partir des graines du figuier de Barbarie cultivé autour de Sidi Ifni. Les graines étant très pauvres en huile, il faut une grande quantité de fruits pour chaque litre.",
        "overview": "L'huile de pépins de figue de Barbarie (Opuntia ficus-indica seed oil) est obtenue par pression mécanique à froid des petites graines dures contenues dans le fruit. Son profil est dominé par l'acide linoléique (oméga-6) et elle est naturellement riche en tocophérols — surtout le gamma-tocophérol — et en stérols. C'est une huile légère, au fini sec, très appréciée dans les huiles et sérums visage haut de gamme pour peaux matures ou sèches. Attention aux « huiles de cactus » bon marché, souvent de l'huile de tournesol ou de soja macérée : demandez le profil d'acides gras sur le COA.",
        "benefits": [
          {
            "title": "Riche en Tocophérols",
            "description": "Naturellement riche en vitamine E (surtout gamma-tocophérol), qui aide à protéger les formules de l'oxydation."
          },
          {
            "title": "Profil Riche en Acide Linoléique",
            "description": "L'acide linoléique est un composant clé des lipides cutanés et aide à limiter la perte d'eau."
          },
          {
            "title": "Fini Sec, Pénétration Rapide",
            "description": "Laisse la peau douce sans film gras — idéale en huile et sérum visage."
          },
          {
            "title": "Positionnement Premium",
            "description": "Sa rareté et son origine marocaine en font un actif phare pour les gammes de prestige."
          }
        ],
        "applications": [
          "Huiles visage et sérums de nuit premium",
          "Soins contour des yeux et cou",
          "Assemblages avec l'huile d'argan",
          "Flacons compte-gouttes de luxe en marque blanche"
        ],
        "packagingOptions": [
          {
            "title": "Flacons Vrac Anti-UV (500ml à 5L)",
            "description": "Conditionnement sous azote pour préserver la fraîcheur des principes actifs.",
            "moq": "500 ml"
          },
          {
            "title": "Marque Blanche Flacons Compte-gouttes (15ml à 50ml)",
            "description": "Flaconnage haut de gamme avec finitions or ou argent et étuis luxe.",
            "moq": "30 Flacons"
          }
        ],
        "faq": [
          {
            "q": "Comment différencier la vraie huile de pépins du macérât ?",
            "a": "Notre huile est 100% pure, extraite des graines uniquement (INCI: Opuntia Ficus-Indica Seed Oil), avec une analyse chromatographique certifiant plus de 60% d'acide linoléique."
          },
          {
            "q": "Quelle est la quantité minimale de commande ?",
            "a": "À partir de 500 ml en vrac et seulement 30 unités pour le développement de votre marque blanche."
          }
        ],
        "moq": "Dès 500ml (Vrac) / 30 Flacons (OEM)",
        "shortExtraction": "Pression à froid des graines pures",
        "shortOrigin": "Sidi Ifni, Maroc",
        "specs": {
          "extraction": "Première pression à froid mécanique des graines uniquement (1 tonne de fruits pour 1L)",
          "origin": "Aït Baâmrane, région de Sidi Ifni, Maroc",
          "grade": "100% Pure & Vierge Grade Cosmétique d'Exception",
          "certifications": "ECOCERT COSMOS Bio, USDA Organic, ISO 22716, Certifié CoA & FDS",
          "shelfLife": "24 mois dans un flacon teinté à l'abri de la lumière",
          "appearance": "Huile fluide vert émeraude à jaune doré avec une senteur végétale fraîche"
        },
        "usage": [
          "Appliquer 2 à 3 gouttes sur le visage et le cou propres le soir, seule ou sous une crème.",
          "Peut être mélangée à l'huile d'argan pour une texture plus riche.",
          "En formulation, souvent utilisée comme huile active mise en avant."
        ],
        "precautions": [
          "Usage externe uniquement. Faire un test cutané avant la première utilisation.",
          "Sensible à la lumière et à la chaleur : conserver fermée dans du verre ambré."
        ]
      },
      "ar": {
        "title": "زيت بذور التين الشوكي النقي بالجملة",
        "metaTitle": "زيت بذور التين الشوكي بالجملة | معصور على البارد",
        "metaDescription": "زيت بذور التين الشوكي من سيدي إفني معصور على البارد، بالجملة من 500 مل أو في قطارات بعلامة خاصة من 30 عبوة.",
        "badge": "الزيت الأغلى عالمياً • أعلى نسبة فيتامين E • أصيل من سيدي إفني",
        "subtitle": "زيت بذور الصبار المغربي النقي البكر المعصور على البارد",
        "lead": "زيت نادر بقوام جاف يُعصر على البارد من بذور التين الشوكي المزروع في منطقة سيدي إفني فقط. ولأن البذور فقيرة بالزيت، يتطلب كل لتر كمية كبيرة جداً من الثمار.",
        "overview": "يُستخرج زيت بذور التين الشوكي بالعصر الميكانيكي على البارد للبذور الصغيرة الصلبة داخل الثمرة. يغلب على تركيبته حمض اللينوليك (أوميغا 6)، وهو غني طبيعياً بالتوكوفيرولات — خاصة غاما توكوفيرول — والستيرولات. زيت خفيف سريع الامتصاص يُقدَّر في زيوت وسيرومات الوجه الفاخرة للبشرة الناضجة أو الجافة. احذروا «زيوت الصبار» الرخيصة التي تكون غالباً زيت عباد الشمس أو الصويا المنقوع؛ اطلبوا تركيبة الأحماض الدهنية في شهادة التحليل.",
        "benefits": [
          {
            "title": "غني بالتوكوفيرولات",
            "description": "غني طبيعياً بفيتامين E الذي يساعد على حماية التركيبات من التأكسد."
          },
          {
            "title": "غني بحمض اللينوليك",
            "description": "مكون أساسي في دهون البشرة يساعد على الحد من فقدان الرطوبة."
          },
          {
            "title": "قوام جاف وامتصاص سريع",
            "description": "يترك البشرة ناعمة دون طبقة دهنية."
          },
          {
            "title": "تموضع فاخر",
            "description": "ندرته وأصله المغربي يجعلانه مكوناً رئيسياً للمنتجات الراقية."
          }
        ],
        "applications": [
          "زيوت وسيرومات ليلية فاخرة للوجه",
          "منتجات العناية بمحيط العين والرقبة",
          "خلطات مع زيت الأركان",
          "عبوات قطارة فاخرة بعلامة خاصة"
        ],
        "packagingOptions": [
          {
            "title": "عبوات بالجملة محمية من الضوء (500 مل إلى 5 لتر)",
            "description": "عبوات زجاجية أو ألومنيوم معبأة بغاز خامل لضمان أطول مدة صلاحية.",
            "moq": "500 مل"
          },
          {
            "title": "علامة تجارية خاصة بقوارير قطارة فاخرة (15 مل إلى 50 مل)",
            "description": "قوارير زجاجية بألوان مخصصة مع قطارات ذهبية وطباعة اسم علامتكم التجارية.",
            "moq": "30 عبوة"
          }
        ],
        "faq": [
          {
            "q": "لماذا يعتبر زيت بذور التين الشوكي من أغلى الزيوت في العالم؟",
            "a": "لأن إنتاج لتر واحد فقط يتطلب جمع حوالي 1 طن من ثمار الصبار، واستخراج البذور وغسلها وتجفيفها ثم عصرها على البارد بعناية فائقة."
          },
          {
            "q": "كيف نتأكد من نقاوة الزيت وأنه ليس زيتاً منقوعاً (Macérât)؟",
            "a": "نرفق مع كل شحنة تقرير فحص مخبري كروماتوغرافي يثبت تركيبة الأحماض الدهنية ونقاوة الزيت 100% خالية من أي شوائب أو زيوت مضافة."
          }
        ],
        "moq": "ابتداءً من 500 مل (جملة) / 30 قطعة (OEM)",
        "shortExtraction": "عصر بارد نقي لبذور الصبار فقط",
        "shortOrigin": "سيدي إفني، المغرب",
        "specs": {
          "extraction": "عصر أول ميكانيكي على البارد للبذور الصلبة فقط (طن من الصبار لكل لتر زيت)",
          "origin": "آيت بعمران، إقليم سيدي إفني، المملكة المغربية",
          "grade": "نقي وبكر 100% درجة تجميلية ملكية فاخرة",
          "certifications": "إيكوسيرت العضوية، وزارة الزراعة الأمريكية، ISO 22716، تقارير مخبرية معتمدة",
          "shelfLife": "24 شهراً في زجاج معتم بعيداً عن الحرارة والضوء",
          "appearance": "زيت شفاف بلون أخضر زمردي إلى أصفر ذهبي برائحة عشبية طبيعية ناعمة"
        },
        "usage": [
          "ضع 2–3 قطرات على الوجه والرقبة النظيفين مساءً.",
          "يمكن خلطه مع زيت الأركان لقوام أغنى.",
          "في التصنيع يُستعمل غالباً كزيت فعال رئيسي."
        ],
        "precautions": [
          "للاستعمال الخارجي فقط مع اختبار مسبق على الجلد.",
          "حساس للضوء والحرارة: يُحفظ مغلقاً في زجاج داكن."
        ]
      },
      "es": {
        "title": "Aceite de semilla de chumbera a granel",
        "metaTitle": "Aceite de Semilla de Chumbera al por Mayor | Marruecos",
        "metaDescription": "Aceite de semilla de Opuntia ficus-indica prensado en frío de Sidi Ifni. A granel desde 500 ml y en frascos de marca propia desde 30 unidades.",
        "badge": "Aceite de semilla prensado en frío • Sidi Ifni • Gama premium",
        "subtitle": "Aceite de semilla de Opuntia ficus-indica prensado en frío",
        "lead": "Un aceite escaso, de tacto seco, prensado en frío solo a partir de las semillas de la chumbera cultivada en Sidi Ifni. Como las semillas contienen muy poco aceite, cada litro exige una gran cantidad de fruta.",
        "overview": "El aceite de semilla de chumbera se obtiene por prensado mecánico en frío de las pequeñas semillas duras del fruto. Su perfil está dominado por el ácido linoleico (omega-6) y es rico en tocoferoles —sobre todo gamma-tocoferol— y esteroles. Es un aceite ligero y de acabado seco, muy valorado en aceites y sérums faciales premium para pieles maduras o secas. Cuidado con los «aceites de cactus» baratos, que suelen ser aceite de girasol o soja macerado: pida el perfil de ácidos grasos en el COA.",
        "benefits": [
          {
            "title": "Rico en tocoferoles",
            "description": "Rico en vitamina E (sobre todo gamma-tocoferol), que ayuda a proteger las fórmulas de la oxidación."
          },
          {
            "title": "Rico en ácido linoleico",
            "description": "Componente clave de los lípidos de la piel que ayuda a limitar la pérdida de agua."
          },
          {
            "title": "Acabado seco y absorción rápida",
            "description": "Deja la piel suave sin película grasa."
          },
          {
            "title": "Posicionamiento premium",
            "description": "Su escasez y su origen marroquí lo convierten en un ingrediente estrella para líneas de prestigio."
          }
        ],
        "applications": [
          "Aceites faciales y sérums de noche premium",
          "Contorno de ojos y cuello",
          "Mezclas con aceite de argán",
          "Frascos cuentagotas de lujo de marca propia"
        ],
        "usage": [
          "Aplicar 2–3 gotas en rostro y cuello limpios por la noche, solo o bajo la crema.",
          "Puede mezclarse con aceite de argán para una textura más rica.",
          "En formulación suele ser el aceite activo destacado."
        ],
        "precautions": [
          "Solo para uso externo. Hacer una prueba cutánea antes del primer uso.",
          "Sensible a la luz y al calor: conservar cerrado en vidrio ámbar."
        ],
        "packagingOptions": [
          {
            "title": "Granel en aluminio o vidrio ámbar (500 ml, 1 L, 5 L)",
            "description": "Envases protegidos de la luz para preservar los tocoferoles.",
            "moq": "500 ml"
          },
          {
            "title": "Frascos cuentagotas de marca propia (15 y 30 ml)",
            "description": "Vidrio de calidad con pipeta y estuche personalizados.",
            "moq": "30 unidades"
          }
        ],
        "faq": [
          {
            "q": "¿Por qué es tan caro el aceite de semilla de chumbera?",
            "a": "Las semillas son una pequeña parte del fruto y contienen pocas cantidades de aceite, por lo que cada litro requiere mucha fruta y mano de obra."
          },
          {
            "q": "¿Cómo puedo comprobar la pureza?",
            "a": "Cada lote se entrega con un COA que incluye el perfil de ácidos grasos, en el que debe predominar el ácido linoleico."
          },
          {
            "q": "¿Qué diferencia hay con el «aceite de cactus» macerado?",
            "a": "El macerado es un aceite vegetal barato en el que se ha dejado reposar la pulpa o la flor del cactus. Nuestro producto es aceite prensado exclusivamente de las semillas."
          }
        ],
        "moq": "Desde 500 ml (granel) / 30 unidades (OEM)",
        "shortExtraction": "Semillas prensadas en frío",
        "shortOrigin": "Sidi Ifni, Marruecos",
        "specs": {
          "extraction": "Primera presión en frío exclusivamente de las semillas",
          "origin": "Ait Baamrane, región de Sidi Ifni, Marruecos",
          "grade": "Grado cosmético virgen, puro",
          "certifications": "ECOCERT COSMOS Organic, USDA Organic, ISO 22716, COA y FDS",
          "shelfLife": "24 meses en vidrio ámbar, protegido de la luz y el calor",
          "appearance": "Aceite de verde claro a amarillo dorado con un ligero olor herbáceo"
        }
      }
    },
    {
      "slug": "blue-nila-powder",
      "category": "powders",
      "image": "/image/blue-nila-powder.webp",
      "gallery": [
        "/image/blue-nila-powder.webp",
        "/image/moroccan-blue-nila-raw-powder.webp"
      ],
      "bestFor": "Face masks, hammam body scrubs, natural soap colouring, Moroccan ritual sets",
      "formats": "1kg, 5kg, 25kg bulk bags, or branded cosmetic jars (100g, 200g)",
      "moq": "5 kg (Bulk) / 50 Jars (Private Label)",
      "specs": {
        "inci": "Indigofera Tinctoria Leaf Extract / Mineral Pigment",
        "botanicalName": "Indigofera tinctoria (L.)",
        "casNumber": "84775-63-3",
        "extraction": "Traditional extraction from Saharan botanical indigo plants, sun-dried and micronized",
        "origin": "Zagora & Western Sahara, Morocco",
        "grade": "100% Pure Ultra-Fine Cosmetic Grade",
        "certifications": "Lab Tested for Heavy Metals & Purity, ISO 22716, COA & MSDS Compliant",
        "shelfLife": "36 months stored dry in a sealed container away from sunlight",
        "appearance": "Intense deep royal blue ultra-fine powder, odorless and easily dispersible"
      },
      "en": {
        "title": "Authentic Moroccan Blue Nila Powder Wholesale",
        "metaTitle": "Moroccan Blue Nila Powder Wholesale | Bulk & Private Label",
        "metaDescription": "Wholesale Moroccan blue nila powder for masks, hammam scrubs and soaps. Bulk from 5 kg or private label jars, with heavy-metal test reports.",
        "badge": "Traditional Saharan Powder • Masks & Hammam • Lab Tested",
        "subtitle": "Natural Saharan Indigofera Tinctoria Botanical Brightening Powder",
        "lead": "A deep-blue traditional powder used in southern Morocco in masks and hammam scrubs to give skin a fresher, more even-looking appearance.",
        "overview": "Moroccan nila is a deep-blue powder traditionally obtained from indigo-producing plants (Indigofera) and used in southern Morocco in beauty rituals, notably mixed with black soap or yoghurt and rose water. Today it is used in face masks, body scrubs, soaps and hammam preparations for the colour and ritual it brings, and for a brighter-looking complexion. Quality varies widely on the market — some 'nila' is synthetic blue pigment — so we supply batch test reports for purity and heavy metals. Note that nila is a colourant: brands selling in the EU, UK or US must check its regulatory status as a cosmetic colourant for their intended use.",
        "benefits": [
          {
            "title": "Brighter-Looking Skin",
            "description": "Used in masks and scrubs to help skin look fresher and more even after rinsing."
          },
          {
            "title": "Gentle Hammam Exfoliation",
            "description": "Mixed with black soap, it adds a traditional step to body exfoliation rituals."
          },
          {
            "title": "Natural Colour for Soaps & Masks",
            "description": "Gives a distinctive blue tone to soaps, clays and bath products."
          },
          {
            "title": "Easy to Formulate",
            "description": "Fine powder that disperses in black soap, yoghurt, oils or clay pastes."
          }
        ],
        "applications": [
          "Face masks mixed with clay or yoghurt",
          "Hammam body scrubs with black soap",
          "Natural soap colouring",
          "Private label powder jars and mask sachets"
        ],
        "packagingOptions": [
          {
            "title": "Bulk Aluminum Sealed Bags (1kg, 5kg, 25kg)",
            "description": "Moisture-barrier, light-protective industrial bags for formulators and cosmetic labs.",
            "moq": "5 kg"
          },
          {
            "title": "Cosmetic Jars & Pouches (50g, 100g, 200g)",
            "description": "Clear PET or glass jars with tamper seals, luxury lids, and multilingual branding.",
            "moq": "50 Jars"
          }
        ],
        "faq": [
          {
            "q": "How can buyers differentiate between genuine Moroccan Nila and synthetic blue dye?",
            "a": "Genuine Saharan Nila has a velvety mineral-botanical texture, is insoluble in pure water alone (disperses in oils, yogurt, or soap), and does not stain skin blue when washed off. We provide heavy metal and purity test certificates with every batch."
          },
          {
            "q": "How is Nila powder traditionally prepared for hammam treatments?",
            "a": "It is typically mixed with Moroccan Black Soap or Greek yogurt/rose water to create an exfoliating paste applied to the body for 10-15 minutes before rinsing."
          },
          {
            "q": "Does nila whiten or bleach the skin?",
            "a": "No. Nila is not a bleaching agent and we do not promote it as one. It is used for a fresher, more radiant look in masks and hammam rituals."
          }
        ],
        "moq": "5 kg (Bulk) / 50 Jars (OEM)",
        "shortExtraction": "Sun-dried & micronized Saharan indigo",
        "shortOrigin": "Zagora & Sahara, Morocco",
        "specs": {
          "extraction": "Traditional extraction from Saharan botanical indigo plants, sun-dried and micronized",
          "origin": "Zagora & Western Sahara, Morocco",
          "grade": "100% Pure Ultra-Fine Cosmetic Grade",
          "certifications": "Lab Tested for Heavy Metals & Purity, ISO 22716, COA & MSDS Compliant",
          "shelfLife": "36 months stored dry in a sealed container away from sunlight",
          "appearance": "Intense deep royal blue ultra-fine powder, odorless and easily dispersible"
        },
        "usage": [
          "Mix a small amount (about ½ teaspoon) with rose water, yoghurt or black soap to form a paste.",
          "Apply to clean skin for 10–15 minutes, then rinse thoroughly with lukewarm water.",
          "Use once or twice a week."
        ],
        "precautions": [
          "Patch-test 24 hours before first use. Avoid the eye area.",
          "A light temporary blue tint may remain on very dry skin; rinse with warm water and soap.",
          "Brands must confirm the regulatory status of nila as a colourant in their sales market."
        ]
      },
      "fr": {
        "title": "Poudre de Nila Bleu Marocaine Authentique en Gros",
        "metaTitle": "Poudre de Nila Bleue Marocaine en Gros | Vrac & OEM",
        "metaDescription": "Poudre de nila bleue marocaine pour masques, gommages hammam et savons. En vrac dès 5 kg ou en pots marque blanche, avec analyses par lot.",
        "badge": "Poudre Traditionnelle • Masques & Hammam • Analysée",
        "subtitle": "Poudre Botanique d'Indigofera Tinctoria du Sahara Marocain",
        "lead": "Une poudre bleu profond utilisée dans le sud du Maroc dans les masques et gommages de hammam pour un teint d'apparence plus fraîche et plus uniforme.",
        "overview": "La nila marocaine est une poudre bleu profond traditionnellement obtenue à partir de plantes à indigo (Indigofera) et utilisée dans le sud du Maroc dans les rituels de beauté, notamment mélangée au savon noir ou au yaourt et à l'eau de rose. Elle entre aujourd'hui dans les masques, gommages corps, savons et préparations de hammam pour sa couleur, son rituel et un teint d'apparence plus lumineuse. La qualité varie beaucoup sur le marché — certaines « nila » sont des pigments synthétiques — c'est pourquoi nous fournissons des analyses de pureté et de métaux lourds par lot. La nila étant un colorant, les marques doivent vérifier son statut réglementaire dans leur marché.",
        "benefits": [
          {
            "title": "Teint d'Apparence plus Lumineuse",
            "description": "Utilisée en masque ou gommage pour une peau d'aspect plus frais et plus uniforme après rinçage."
          },
          {
            "title": "Exfoliation Douce au Hammam",
            "description": "Mélangée au savon noir, elle ajoute une étape traditionnelle au gommage du corps."
          },
          {
            "title": "Couleur Naturelle pour Savons et Masques",
            "description": "Donne une teinte bleue caractéristique aux savons, argiles et produits de bain."
          },
          {
            "title": "Facile à Formuler",
            "description": "Poudre fine qui se disperse dans le savon noir, le yaourt, les huiles ou l'argile."
          }
        ],
        "applications": [
          "Masques visage à l'argile ou au yaourt",
          "Gommages hammam au savon noir",
          "Coloration naturelle de savons",
          "Pots et sachets en marque blanche"
        ],
        "packagingOptions": [
          {
            "title": "Sacs Vrac Hermétiques (1kg à 25kg)",
            "description": "Conditionnement protecteur contre l'humidité pour laboratoires et grossistes.",
            "moq": "5 kg"
          },
          {
            "title": "Pots Cosmétiques Marque Blanche (50g à 200g)",
            "description": "Conditionnement prêt à commercialiser avec votre logo et étiquette bilingue.",
            "moq": "50 Pots"
          }
        ],
        "faq": [
          {
            "q": "Comment reconnaître la vraie Nila de la contrefaçon ?",
            "a": "Notre Nila est 100% pure et naturelle, testée sans métaux lourds ni colorants chimiques. Elle ne tache pas la peau de manière indélébile après rinçage."
          }
        ],
        "moq": "Dès 5 kg (Vrac) / 50 Pots (OEM)",
        "shortExtraction": "Séchage solaire & micronisation d'indigo",
        "shortOrigin": "Zagora & Sahara, Maroc",
        "specs": {
          "extraction": "Extraction botanique traditionnelle d'indigo saharien, séchage au soleil et micronisation",
          "origin": "Zagora et Sahara marocain",
          "grade": "100% Pure & Poudre Ultra-Fine Cosmétique",
          "certifications": "Analysée sans métaux lourds, ISO 22716 BPF, Conforme CoA & FDS",
          "shelfLife": "36 mois conservée au sec dans un emballage hermétique",
          "appearance": "Poudre ultra-fine bleu roi profond, inodore et hautement dispersible"
        },
        "usage": [
          "Mélanger environ ½ cuillère à café avec de l'eau de rose, du yaourt ou du savon noir.",
          "Appliquer 10 à 15 minutes sur peau propre puis rincer à l'eau tiède.",
          "Utiliser une à deux fois par semaine."
        ],
        "precautions": [
          "Faire un test cutané 24 h avant. Éviter le contour des yeux.",
          "Une légère teinte bleue temporaire peut subsister sur peau très sèche ; rincer à l'eau tiède savonneuse.",
          "Les marques doivent vérifier le statut réglementaire de la nila comme colorant."
        ]
      },
      "ar": {
        "title": "بودرة النيلة الزرقاء المغربية الأصلية بالجملة",
        "metaTitle": "بودرة النيلة الزرقاء المغربية بالجملة | سائب وعلامة خاصة",
        "metaDescription": "بودرة النيلة المغربية للأقنعة ومقشرات الحمام والصابون، بالجملة من 5 كغ أو في علب بعلامة خاصة مع تحاليل لكل دفعة.",
        "badge": "سر الجمال الصحراوي • طبيعية 100% • تفتيح وتوحيد لون البشرة",
        "subtitle": "مسحوق النيلة الزرقاء الطبيعية المستخرج من نبات الإنديجو الصحراوي",
        "lead": "مسحوق أزرق داكن يُستعمل في جنوب المغرب في الأقنعة ومقشرات الحمام لمنح البشرة مظهراً أكثر نضارة وتوحداً.",
        "overview": "النيلة المغربية مسحوق أزرق داكن يُستخلص تقليدياً من نباتات النيلة (Indigofera) ويُستعمل في جنوب المغرب في طقوس الجمال، ممزوجاً بالصابون البلدي أو الزبادي وماء الورد. يدخل اليوم في الأقنعة ومقشرات الجسم والصابون ومستحضرات الحمام للونه وطقسه ولإشراقة البشرة. تتفاوت الجودة في السوق، إذ إن بعض «النيلة» صبغة اصطناعية، لذلك نوفر تحاليل النقاوة والمعادن الثقيلة لكل دفعة. وبما أن النيلة مادة ملونة، على العلامات التحقق من وضعها القانوني في سوق البيع.",
        "benefits": [
          {
            "title": "بشرة بمظهر أكثر إشراقاً",
            "description": "تُستعمل في الأقنعة والمقشرات لمظهر أكثر نضارة وتوحداً بعد الشطف."
          },
          {
            "title": "تقشير لطيف في الحمام",
            "description": "ممزوجة بالصابون البلدي تضيف خطوة تقليدية لتقشير الجسم."
          },
          {
            "title": "لون طبيعي للصابون والأقنعة",
            "description": "تمنح لوناً أزرق مميزاً للصابون والطين ومنتجات الاستحمام."
          },
          {
            "title": "سهلة التصنيع",
            "description": "مسحوق ناعم ينتشر في الصابون البلدي والزبادي والزيوت والطين."
          }
        ],
        "applications": [
          "أقنعة الوجه بالطين أو الزبادي",
          "مقشرات الحمام بالصابون البلدي",
          "تلوين الصابون طبيعياً",
          "علب وأكياس بعلامة خاصة"
        ],
        "packagingOptions": [
          {
            "title": "أكياس ألومنيوم معزولة بالجملة (1 كغ إلى 25 كغ)",
            "description": "تغليف محكم يحمي المسحوق من الرطوبة وأشعة الشمس مخصص للمصانع والموزعين.",
            "moq": "5 كغ"
          },
          {
            "title": "عبوات تجارية جاهزة بعلامتكم الخاصة (50 غ إلى 200 غ)",
            "description": "أوعية بلاستيكية أو زجاجية شفافة مع غطاء ذهبي وطباعة اسم علامتكم التجارية.",
            "moq": "50 عبوة"
          }
        ],
        "faq": [
          {
            "q": "كيف نميز بين النيلة الزرقاء الأصلية والصبغات الكيميائية المغشوشة؟",
            "a": "النيلة الأصلية تكون ناعمة الملمس، لا تذوب كلياً في الماء وحده بل تمتزج مع الزيوت أو الصابون، ولا تصبغ الجلد بشكل دائم عند غسلها بالماء الدافئ والصابون. كما نرفق شهادات فحص خلوها من المعادن الثقيلة."
          },
          {
            "q": "كيف تستخدم النيلة في طقس الحمام المغربي؟",
            "a": "تُمزج كمية ملعقة صغيرة من النيلة مع الصابون البلدي أو الزبادي وماء الورد، وتوضع على الجسم لمدة 10 دقائق ثم تُشطف ويفرك الجسم بالكيسة المغربية."
          }
        ],
        "moq": "ابتداءً من 5 كغ (جملة) / 50 عبوة (OEM)",
        "shortExtraction": "تجفيف شمسي وطحن ناعم لنبات النيلة",
        "shortOrigin": "زاكورة والصحراء، المغرب",
        "specs": {
          "extraction": "استخلاص نباتي صحراوي تقليدي من أوراق الإنديجو، تجفيف تحت أشعة الشمس وطحن ميكروني فائق النعومة",
          "origin": "زاكورة والأقاليم الصحراوية الجنوبية، المملكة المغربية",
          "grade": "طبيعية ونقية 100% درجة تجميلية فائقة النعومة",
          "certifications": "فحص مخبري شامل لخلوها من المعادن الثقيلة، ISO 22716، شهادات COA و MSDS",
          "shelfLife": "36 شهراً في عبوة محكمة الإغلاق في مكان جاف ومظلم",
          "appearance": "مسحوق أزرق ملكي داكن فائق النعومة، عديم الرائحة وسهل التوزيع والدمج"
        },
        "usage": [
          "امزج نحو نصف ملعقة صغيرة مع ماء الورد أو الزبادي أو الصابون البلدي.",
          "ضعها 10–15 دقيقة على بشرة نظيفة ثم اشطف بماء دافئ.",
          "مرة أو مرتين أسبوعياً."
        ],
        "precautions": [
          "اختبار على الجلد قبل 24 ساعة وتجنب محيط العين.",
          "قد يبقى لون أزرق خفيف مؤقت على البشرة الجافة جداً؛ يُزال بالماء الدافئ والصابون.",
          "على العلامات التحقق من الوضع القانوني للنيلة كمادة ملونة."
        ]
      },
      "es": {
        "title": "Polvo de nila azul marroquí al por mayor",
        "metaTitle": "Polvo de Nila Azul Marroquí al por Mayor | Granel y OEM",
        "metaDescription": "Polvo de nila azul marroquí para mascarillas, exfoliantes de hammam y jabones. A granel desde 5 kg o en tarros de marca propia, con análisis.",
        "badge": "Polvo tradicional • Mascarillas y hammam • Analizado",
        "subtitle": "Polvo azul tradicional para mascarillas y rituales de hammam",
        "lead": "Polvo azul intenso utilizado en el sur de Marruecos en mascarillas y exfoliantes de hammam para dar a la piel un aspecto más fresco y uniforme.",
        "overview": "La nila marroquí es un polvo azul intenso obtenido tradicionalmente de plantas productoras de índigo (Indigofera) y utilizado en el sur de Marruecos en rituales de belleza, mezclada con jabón negro o con yogur y agua de rosas. Hoy se usa en mascarillas, exfoliantes corporales, jabones y preparados de hammam por su color, su ritual y un aspecto más luminoso de la piel. La calidad varía mucho en el mercado —algunas «nilas» son pigmentos sintéticos—, por lo que entregamos análisis de pureza y metales pesados por lote. Al tratarse de un colorante, las marcas deben comprobar su situación reglamentaria en su mercado.",
        "benefits": [
          {
            "title": "Piel de aspecto más luminoso",
            "description": "Usada en mascarillas y exfoliantes para un aspecto más fresco y uniforme tras el aclarado."
          },
          {
            "title": "Exfoliación suave en el hammam",
            "description": "Mezclada con jabón negro, añade un paso tradicional a la exfoliación corporal."
          },
          {
            "title": "Color natural para jabones y mascarillas",
            "description": "Aporta un tono azul característico a jabones, arcillas y productos de baño."
          },
          {
            "title": "Fácil de formular",
            "description": "Polvo fino que se dispersa en jabón negro, yogur, aceites o arcilla."
          }
        ],
        "applications": [
          "Mascarillas faciales con arcilla o yogur",
          "Exfoliantes de hammam con jabón negro",
          "Coloración natural de jabones",
          "Tarros y sobres de marca propia"
        ],
        "usage": [
          "Mezclar ½ cucharadita con agua de rosas, yogur o jabón negro.",
          "Aplicar 10–15 minutos sobre la piel limpia y aclarar con agua tibia.",
          "Usar una o dos veces por semana."
        ],
        "precautions": [
          "Hacer una prueba cutánea 24 h antes. Evitar el contorno de ojos.",
          "Puede quedar un ligero tono azul temporal en pieles muy secas; aclarar con agua tibia y jabón.",
          "Las marcas deben confirmar la situación reglamentaria de la nila como colorante."
        ],
        "packagingOptions": [
          {
            "title": "Bolsas de aluminio selladas (1, 5 y 25 kg)",
            "description": "Bolsas industriales con barrera a la humedad y la luz.",
            "moq": "5 kg"
          },
          {
            "title": "Tarros y bolsitas (50, 100 y 200 g)",
            "description": "Tarros de PET o vidrio con precinto y etiqueta personalizada.",
            "moq": "50 tarros"
          }
        ],
        "faq": [
          {
            "q": "¿Cómo distinguir la nila auténtica de un tinte azul sintético?",
            "a": "La nila auténtica tiene una textura aterciopelada, no se disuelve en agua sola y no tiñe la piel de forma duradera al aclararla. Entregamos análisis de pureza y metales pesados con cada lote."
          },
          {
            "q": "¿La nila blanquea la piel?",
            "a": "No. La nila no es un agente blanqueante y no la promocionamos como tal; se usa por su aspecto luminoso en mascarillas y rituales de hammam."
          }
        ],
        "moq": "Desde 5 kg (granel) / 50 tarros (OEM)",
        "shortExtraction": "Polvo tradicional secado al sol y micronizado",
        "shortOrigin": "Sur de Marruecos",
        "specs": {
          "extraction": "Preparación tradicional a partir de plantas de índigo, secada al sol y micronizada",
          "origin": "Zagora y sur de Marruecos",
          "grade": "Polvo cosmético ultrafino",
          "certifications": "Análisis de metales pesados y pureza, ISO 22716, COA y FDS",
          "shelfLife": "36 meses en envase cerrado, seco y protegido de la luz",
          "appearance": "Polvo ultrafino azul intenso, inodoro, fácil de dispersar"
        }
      }
    },
    {
      "slug": "aker-fassi-powder",
      "category": "powders",
      "image": "/image/aker-fassi-powder.webp",
      "gallery": [
        "/image/aker-fassi-powder.webp",
        "/image/moroccan-aker-fassi-clay-pot.webp"
      ],
      "bestFor": "Natural lip & cheek tints, radiance masks, colour-rich clay masks, traditional Moroccan cosmetic collections",
      "formats": "500g, 1kg, 5kg bulk jars, terracotta clay pots, or branded mini cosmetic jars (10g, 25g, 50g)",
      "moq": "1 kg (Bulk) / 50 Jars (Private Label)",
      "specs": {
        "inci": "Papaver Rhoeas Petal Powder & Punica Granatum Fruit Extract",
        "botanicalName": "Papaver rhoeas / Punica granatum bark",
        "casNumber": "84696-43-5",
        "extraction": "Sun-dried wild poppy petals and pomegranate bark, traditionally ground into fine crimson-golden pigment",
        "origin": "Fez & High Atlas Mountains, Morocco",
        "grade": "100% Pure Natural Plant Pigment",
        "certifications": "Lab Tested for Purity & Heavy Metals, ISO 22716 GMP, COA & MSDS Compliant",
        "shelfLife": "36 months stored in dry, dark ambient temperature",
        "appearance": "Deep red to brick-crimson powder with a shimmering golden metallic reflection"
      },
      "en": {
        "title": "Moroccan Aker Fassi (Poppy Flower Powder) Wholesale",
        "metaTitle": "Moroccan Aker Fassi Wholesale | Poppy & Pomegranate Powder",
        "metaDescription": "Wholesale Moroccan aker fassi powder from poppy petals and pomegranate, for masks and natural tints. Bulk from 1 kg, clay pots and private label jars.",
        "badge": "Traditional Moroccan Tint • Poppy & Pomegranate • Fez Craft",
        "subtitle": "Natural Poppy Flower Petal & Pomegranate Rind Radiance Powder",
        "lead": "Aker fassi is the traditional red beauty powder of Fez, made from sun-dried poppy petals and pomegranate. Moistened with water, it gives a natural rosy tint to lips and cheeks and colour to masks.",
        "overview": "Aker fassi ('aker from Fez') is prepared from dried petals of the corn poppy (Papaver rhoeas) and pomegranate peel, ground into a fine red powder. Traditionally it is sold impregnated in small terracotta pots and applied with a damp fingertip as a lip and cheek tint, or mixed into clay masks for a radiant look. Poppy and pomegranate are naturally rich in pigments and polyphenols. For brands, aker fassi is a strong storytelling ingredient for clean-beauty tints and heritage gift sets. Because it is used as a colourant — including on lips — brands selling in the EU, UK or US must have its use validated by their safety assessor against the applicable colourant rules.",
        "benefits": [
          {
            "title": "Natural Buildable Tint",
            "description": "Gives lips and cheeks a soft red-pink colour that can be layered."
          },
          {
            "title": "Plant Polyphenols",
            "description": "Poppy petals and pomegranate peel naturally contain pigments and antioxidant polyphenols."
          },
          {
            "title": "Radiance Masks",
            "description": "Mixed with ghassoul clay and rose water, it adds colour and a fresh glow to face masks."
          },
          {
            "title": "Heritage Storytelling",
            "description": "An iconic Moroccan beauty object, ideal for gift sets and terracotta-pot retail formats."
          }
        ],
        "applications": [
          "Traditional terracotta tint pots",
          "Natural lip and cheek tints, tinted balms",
          "Radiance face masks with clay",
          "Heritage gift boxes and hammam sets"
        ],
        "packagingOptions": [
          {
            "title": "Bulk Jars / Pouches (500g, 1kg, 5kg)",
            "description": "Sealed light-proof containers for cosmetics laboratories and artisan formulators.",
            "moq": "1 kg"
          },
          {
            "title": "Traditional Glazed Terracotta Pots",
            "description": "Clay pots impregnated with Aker Fassi pigment, activated with a wet brush or finger.",
            "moq": "50 Units"
          },
          {
            "title": "Mini Glass / Acrylic Pots (10g, 25g, 50g)",
            "description": "Retail-ready branded cosmetic pots with custom labels and boxes.",
            "moq": "50 Jars"
          }
        ],
        "faq": [
          {
            "q": "How can I tell authentic Aker Fassi from synthetic food dye?",
            "a": "Genuine Aker Fassi has a distinctive golden-metallic sheen when dry, turning vivid red upon contact with water or oil. It has no artificial perfume and passes laboratory purity testing without synthetic FD&C dyes."
          },
          {
            "q": "Is Aker Fassi safe for lips and facial applications?",
            "a": "Yes, our Aker Fassi is 100% pure food-and-cosmetic grade botanical extract made exclusively from edible poppy petals and pomegranate bark."
          },
          {
            "q": "How can I recognise authentic aker fassi?",
            "a": "Genuine aker fassi is made from plant material only and turns red when moistened. It should not contain synthetic dyes; our batch reports cover purity and heavy metals."
          }
        ],
        "moq": "1 kg (Bulk) / 50 Jars (OEM)",
        "shortExtraction": "Sun-dried wild poppy & pomegranate",
        "shortOrigin": "Fez, Morocco",
        "specs": {
          "extraction": "Sun-dried wild poppy petals and pomegranate bark, traditionally ground into fine pigment",
          "origin": "Fez & High Atlas Mountains, Morocco",
          "grade": "100% Pure Natural Plant Pigment",
          "certifications": "Lab Tested for Purity & Heavy Metals, ISO 22716 GMP, COA & MSDS Compliant",
          "shelfLife": "36 months stored in dry, dark ambient temperature",
          "appearance": "Deep red to brick-crimson powder with a shimmering golden metallic reflection"
        },
        "usage": [
          "Tint: moisten a fingertip, touch the powder or pot and dab onto lips or cheeks; build up gradually.",
          "Mask: mix ½ teaspoon with ghassoul clay and rose water, apply for 10 minutes and rinse.",
          "Keep the pot dry between uses."
        ],
        "precautions": [
          "Patch-test before first use. Do not use on irritated or cracked lips.",
          "Colourant use on lips must be validated for your market by a qualified safety assessor.",
          "Store dry and away from light to preserve the colour."
        ]
      },
      "fr": {
        "title": "Aker Fassi Marocain (Poudre de Coquelicot) en Gros",
        "metaTitle": "Aker Fassi Marocain en Gros | Coquelicot et Grenade",
        "metaDescription": "Poudre d'aker fassi au coquelicot et à la grenade pour masques et teintes naturelles. En vrac dès 1 kg, pots en terre cuite et marque blanche.",
        "badge": "100% Naturel • Maquillage Traditionnel • Artisanat de Fès",
        "subtitle": "Poudre Botanique de Pétales de Coquelicot et Écorce de Grenade",
        "lead": "L'aker fassi est la poudre de beauté rouge traditionnelle de Fès, préparée à partir de pétales de coquelicot et de grenade séchés au soleil. Humidifiée, elle teinte naturellement lèvres et joues.",
        "overview": "L'aker fassi (« aker de Fès ») est préparé à partir de pétales séchés de coquelicot (Papaver rhoeas) et d'écorce de grenade, broyés en une fine poudre rouge. Traditionnellement vendu imprégné dans de petits pots en terre cuite, il s'applique du bout du doigt humide sur les lèvres et les joues, ou se mélange aux masques d'argile pour un teint éclatant. Coquelicot et grenade sont naturellement riches en pigments et polyphénols. Utilisé comme colorant — y compris sur les lèvres — son usage doit être validé par l'évaluateur de sécurité de la marque selon la réglementation applicable.",
        "benefits": [
          {
            "title": "Teinte Naturelle Modulable",
            "description": "Donne aux lèvres et aux joues une couleur rose-rouge douce que l'on peut intensifier."
          },
          {
            "title": "Polyphénols Végétaux",
            "description": "Les pétales de coquelicot et l'écorce de grenade contiennent naturellement des pigments et polyphénols antioxydants."
          },
          {
            "title": "Masques Éclat",
            "description": "Mélangé à l'argile ghassoul et à l'eau de rose, il colore et illumine les masques."
          },
          {
            "title": "Un Objet du Patrimoine",
            "description": "Iconique de la beauté marocaine, idéal pour les coffrets et les pots en terre cuite."
          }
        ],
        "applications": [
          "Pots traditionnels en terre cuite",
          "Teintes naturelles lèvres et joues, baumes teintés",
          "Masques éclat à l'argile",
          "Coffrets cadeaux et sets hammam"
        ],
        "packagingOptions": [
          {
            "title": "Vrac en Pots Hermétiques (500g à 5kg)",
            "description": "Pour formulateurs de cosmétiques naturels et savonneries.",
            "moq": "1 kg"
          },
          {
            "title": "Tajines Traditionnels en Terre Cuite",
            "description": "Conditionnement marocain authentique prêt pour la revente.",
            "moq": "50 Pièces"
          }
        ],
        "faq": [
          {
            "q": "Le produit est-il 100% végétal ?",
            "a": "Oui, notre Aker Fassi est entièrement naturel, composé exclusivement de pétales de coquelicot sauvage et d'écorce de grenade séchés à Fès."
          }
        ],
        "moq": "Dès 1 kg (Vrac) / 50 Pots (OEM)",
        "shortExtraction": "Pétales de coquelicot séchés & broyés",
        "shortOrigin": "Fès, Maroc",
        "specs": {
          "extraction": "Pétales de coquelicot sauvage et écorce de grenade séchés au soleil et broyés artisanalement",
          "origin": "Fès et Haut Atlas, Maroc",
          "grade": "Pigment 100% Végétal Naturel Pur",
          "certifications": "Testé en laboratoire sans colorants synthétiques, ISO 22716, Conforme CoA",
          "shelfLife": "36 mois à l'abri de l'humidité et de la lumière",
          "appearance": "Poudre rouge brique à carmin aux reflets dorés métallisés caractéristiques"
        },
        "usage": [
          "Teinte : humidifier le bout du doigt, toucher la poudre et tapoter sur lèvres ou joues.",
          "Masque : mélanger ½ cuillère à café avec du ghassoul et de l'eau de rose, poser 10 minutes, rincer.",
          "Garder le pot au sec."
        ],
        "precautions": [
          "Faire un test cutané. Ne pas appliquer sur des lèvres irritées ou gercées.",
          "L'usage comme colorant sur les lèvres doit être validé par un évaluateur de sécurité.",
          "Conserver au sec et à l'abri de la lumière."
        ]
      },
      "ar": {
        "title": "العكر الفاسي المغربي (دم الغزال) بالجملة",
        "metaTitle": "العكر الفاسي المغربي بالجملة | شقائق النعمان والرمان",
        "metaDescription": "مسحوق العكر الفاسي من شقائق النعمان والرمان للأقنعة والتلوين الطبيعي، بالجملة من 1 كغ وفي أوانٍ فخارية وعلامة خاصة.",
        "badge": "طبيعي 100% • مكياج مغربي أصيل • صناعة تقليدية من فاس",
        "subtitle": "مسحوق أوراق شقائق النعمان المجففة وقشور الرمان الطبيعية",
        "lead": "العكر الفاسي هو مسحوق الجمال الأحمر التقليدي لمدينة فاس، يُحضّر من بتلات شقائق النعمان وقشر الرمان المجففة. عند ترطيبه يمنح الشفاه والخدود لوناً وردياً طبيعياً.",
        "overview": "يُحضّر العكر الفاسي من بتلات شقائق النعمان (Papaver rhoeas) المجففة وقشر الرمان، المطحونة إلى مسحوق أحمر ناعم. يُباع تقليدياً مشرّباً في أواني فخارية صغيرة ويوضع بطرف إصبع مبلل على الشفاه والخدود، أو يُمزج بأقنعة الطين لإشراقة البشرة. نبات شقائق النعمان والرمان غنيان طبيعياً بالأصباغ والبوليفينولات. وبما أنه يُستعمل كمادة ملونة، بما في ذلك على الشفاه، يجب أن يصادق مقيّم السلامة لدى العلامة على استعماله وفق القوانين المعمول بها.",
        "benefits": [
          {
            "title": "لون طبيعي قابل للتدرج",
            "description": "يمنح الشفاه والخدود لوناً وردياً أحمر ناعماً يمكن تكثيفه."
          },
          {
            "title": "بوليفينولات نباتية",
            "description": "تحتوي البتلات وقشر الرمان طبيعياً على أصباغ ومضادات أكسدة."
          },
          {
            "title": "أقنعة الإشراق",
            "description": "ممزوجاً بالغاسول وماء الورد يمنح الأقنعة لوناً وإشراقة."
          },
          {
            "title": "قطعة من التراث",
            "description": "رمز للجمال المغربي، مثالي لعلب الهدايا والأواني الفخارية."
          }
        ],
        "applications": [
          "الأواني الفخارية التقليدية",
          "ملونات طبيعية للشفاه والخدود",
          "أقنعة الإشراق بالطين",
          "علب الهدايا وأطقم الحمام"
        ],
        "packagingOptions": [
          {
            "title": "عبوات محكمة الإغلاق بالجملة (500 غ إلى 5 كغ)",
            "description": "علب محكمة مانعة للضوء والرطوبة مخصصة للمصانع والمختبرات التجميلية.",
            "moq": "1 كغ"
          },
          {
            "title": "طواجين الفخار التقليدية المطلية بالعكر الفاسي",
            "description": "أوعية فخارية مجهزة بطريقة تقليدية جاهزة للاستخدام بالماء أو ماء الورد.",
            "moq": "50 حبة"
          },
          {
            "title": "علب زجاجية صغيرة جاهزة للبيع (10 غ إلى 50 غ)",
            "description": "أوعية كريستالية أو زجاجية فاخرة مع تصميم وطباعة اسم علامتكم التجارية.",
            "moq": "50 علبة"
          }
        ],
        "faq": [
          {
            "q": "كيف يمكن التمييز بين العكر الفاسي الأصلي والملونات المغشوشة؟",
            "a": "العكر الفاسي الأصلي يكون بلون قرمزي وله لمعان ذهبي برونزي تحت الضوء، ويتحول إلى لون وردي محمر فوري عند ملامسة الماء، ولا يترك طعماً مراً أو كيميائياً على الشفاه."
          },
          {
            "q": "هل يمكن استخدامه للشعر؟",
            "a": "نعم، يُضاف تقليدياً إلى الحناء المغربية لمنح الشعر لوناً كستنائياً محمراً جذاباً وتغذية طبيعية للبصيلات."
          }
        ],
        "moq": "ابتداءً من 1 كغ (جملة) / 50 عبوة (OEM)",
        "shortExtraction": "تجفيف شمسي لبتلات شقائق النعمان والرمان",
        "shortOrigin": "فاس، المغرب",
        "specs": {
          "extraction": "بتلات شقائق النعمان البرية وقشور الرمان مجففة تحت شمس فاس ومطحونة وفق أصول الحرفة التقليدية",
          "origin": "فاس وجبال الأطلس الكبير، المملكة المغربية",
          "grade": "صبغة نباتية طبيعية حرة 100%",
          "certifications": "فحص مخبري لضمان النقاوة وخلوه من الملونات الصناعية، ISO 22716، مطابقة COA",
          "shelfLife": "36 شهراً عند الحفظ في مكان جاف ومعتم بدرجة حرارة الغرفة",
          "appearance": "مسحوق أحمر قرمزي ناعم ببريق ولمعان ذهبي معدني يعكس الضوء"
        },
        "usage": [
          "للتلوين: بلل طرف الإصبع وضعه على المسحوق ثم على الشفاه أو الخدود.",
          "للقناع: امزج نصف ملعقة صغيرة مع الغاسول وماء الورد، اتركه 10 دقائق ثم اشطف.",
          "احفظ الإناء جافاً."
        ],
        "precautions": [
          "اختبار على الجلد مسبقاً، ولا يُستعمل على شفاه متشققة أو متهيجة.",
          "يجب أن يصادق مقيّم سلامة مؤهل على استعماله كملوّن للشفاه.",
          "يُحفظ جافاً بعيداً عن الضوء."
        ]
      },
      "es": {
        "title": "Aker fassi marroquí al por mayor",
        "metaTitle": "Aker Fassi Marroquí al por Mayor | Amapola y Granada",
        "metaDescription": "Aker fassi marroquí de pétalos de amapola y granada para mascarillas y tintes naturales. A granel desde 1 kg, tarros de barro y marca propia.",
        "badge": "Tinte tradicional marroquí • Amapola y granada • Artesanía de Fez",
        "subtitle": "Polvo de pétalos de amapola y cáscara de granada",
        "lead": "El aker fassi es el polvo de belleza rojo tradicional de Fez, elaborado con pétalos de amapola y granada secados al sol. Humedecido, da un tono rosado natural a labios y mejillas.",
        "overview": "El aker fassi («aker de Fez») se prepara con pétalos secos de amapola (Papaver rhoeas) y cáscara de granada, molidos hasta obtener un polvo rojo fino. Tradicionalmente se vende impregnado en pequeños tarros de barro y se aplica con la yema del dedo humedecida en labios y mejillas, o se mezcla con mascarillas de arcilla. La amapola y la granada son ricas en pigmentos y polifenoles. Al usarse como colorante —también en labios—, su uso debe ser validado por el evaluador de seguridad de la marca según la normativa aplicable.",
        "benefits": [
          {
            "title": "Tinte natural modulable",
            "description": "Aporta a labios y mejillas un tono rosa-rojo suave que puede intensificarse."
          },
          {
            "title": "Polifenoles vegetales",
            "description": "Los pétalos de amapola y la cáscara de granada contienen pigmentos y polifenoles antioxidantes."
          },
          {
            "title": "Mascarillas de luminosidad",
            "description": "Mezclado con ghassoul y agua de rosas, colorea e ilumina las mascarillas."
          },
          {
            "title": "Un objeto del patrimonio",
            "description": "Icono de la belleza marroquí, ideal para estuches de regalo y tarros de barro."
          }
        ],
        "applications": [
          "Tarros tradicionales de barro",
          "Tintes naturales de labios y mejillas, bálsamos con color",
          "Mascarillas de luminosidad con arcilla",
          "Estuches de regalo y kits de hammam"
        ],
        "usage": [
          "Tinte: humedecer la yema del dedo, tocar el polvo y aplicar a toques en labios o mejillas.",
          "Mascarilla: mezclar ½ cucharadita con ghassoul y agua de rosas, dejar 10 minutos y aclarar.",
          "Mantener el tarro seco."
        ],
        "precautions": [
          "Hacer una prueba cutánea. No aplicar sobre labios irritados o agrietados.",
          "El uso como colorante en labios debe validarlo un evaluador de seguridad cualificado.",
          "Conservar en lugar seco y protegido de la luz."
        ],
        "packagingOptions": [
          {
            "title": "Tarros o bolsas a granel (500 g, 1 kg, 5 kg)",
            "description": "Envases opacos y sellados para laboratorios y formuladores.",
            "moq": "1 kg"
          },
          {
            "title": "Tarros tradicionales de barro",
            "description": "Tarros impregnados de aker fassi, listos para usar con el dedo húmedo.",
            "moq": "50 unidades"
          },
          {
            "title": "Mini tarros (10, 25 y 50 g)",
            "description": "Tarros cosméticos de venta con etiqueta y caja personalizadas.",
            "moq": "50 tarros"
          }
        ],
        "faq": [
          {
            "q": "¿Cómo reconocer el aker fassi auténtico?",
            "a": "Está elaborado solo con material vegetal y se vuelve rojo al humedecerlo. No debe contener colorantes sintéticos; nuestros análisis cubren pureza y metales pesados."
          },
          {
            "q": "¿Se puede usar en los labios?",
            "a": "Es su uso tradicional, pero en cada mercado el uso como colorante labial debe validarlo el evaluador de seguridad de la marca."
          }
        ],
        "moq": "Desde 1 kg (granel) / 50 tarros (OEM)",
        "shortExtraction": "Amapola y granada secadas al sol",
        "shortOrigin": "Fez, Marruecos",
        "specs": {
          "extraction": "Pétalos de amapola y cáscara de granada secados al sol y molidos",
          "origin": "Fez y Alto Atlas, Marruecos",
          "grade": "Pigmento vegetal natural",
          "certifications": "Análisis de pureza y metales pesados, ISO 22716 BPF, COA y FDS",
          "shelfLife": "36 meses en lugar seco y oscuro",
          "appearance": "Polvo de rojo intenso a carmín con reflejos dorados"
        }
      }
    },
    {
      "slug": "moroccan-ghassoul-clay",
      "category": "clays",
      "image": "/image/moroccan-ghassoul-clay-powder.webp",
      "gallery": [
        "/image/moroccan-ghassoul-clay-powder.webp",
        "/image/ghassoul-clay-paste-rose.webp",
        "/image/rhassoul-rose-face-mask.webp"
      ],
      "bestFor": "Purifying facial masks, mineral hair volume treatments, luxury spa body wraps, natural soap making",
      "formats": "Raw flakes, micronized fine powder, or ready-to-use paste in 1kg, 5kg, 25kg bulk bags, or branded jars (200g, 500g)",
      "moq": "10 kg (Bulk) / 50 Jars (Private Label)",
      "specs": {
        "inci": "Moroccan Lava Clay",
        "botanicalName": "Stevensite-rich smectite clay (magnesium silicate)",
        "casNumber": "12417-43-7",
        "extraction": "Extracted from ancient underground Atlas Mountain deposits, washed with water, and dried in the Saharan sun",
        "origin": "Moulouya Valley, Middle Atlas Mountains, Morocco",
        "grade": "100% Pure Cosmetic & Spa Mineral Grade",
        "certifications": "ECOCERT Approved, ISO 22716 GMP, Lab Tested for Heavy Metals, 100% Natural",
        "shelfLife": "Indefinite when stored dry in a cool place",
        "appearance": "Light greyish-brown flakes or ultra-fine powder; swells into silky chocolate-colored paste with water"
      },
      "en": {
        "title": "Moroccan Ghassoul (Rhassoul) Clay Mineral Mask Bulk",
        "metaTitle": "Moroccan Ghassoul Clay Wholesale | Rhassoul Bulk Supplier",
        "metaDescription": "Wholesale Moroccan ghassoul (rhassoul) clay from the Middle Atlas: flakes, micronised powder or paste. Bulk from 10 kg, heavy-metal tested.",
        "badge": "Middle Atlas Clay • Flakes & Powder • Heavy-Metal Tested",
        "subtitle": "Natural Moroccan Lava Clay (Stevensite / Smectite)",
        "lead": "Ghassoul — from the Arabic verb 'ghassala', to wash — is a mineral clay mined in the Middle Atlas and used in Morocco for centuries to cleanse skin and hair without soap.",
        "overview": "Ghassoul (also spelled rhassoul) is a magnesium-rich clay composed mainly of stevensite, a mineral of the smectite family. It is extracted from deposits in the Moulouya valley of the Middle Atlas, then washed and sun-dried, and supplied as traditional flakes or as micronised powder. When mixed with water it swells into a smooth paste that absorbs excess sebum and impurities and rinses off easily. In the hammam it is used after black soap and the kessa glove as a face and body mask, and as a gentle hair wash. Each batch is tested for heavy metals and microbiology to support your product safety file.",
        "benefits": [
          {
            "title": "Absorbs Excess Sebum",
            "description": "Its high absorption capacity draws sebum and impurities from the skin surface and scalp."
          },
          {
            "title": "Cleanses without Soap",
            "description": "Traditionally used as a mild wash for skin and hair, leaving them soft rather than squeaky."
          },
          {
            "title": "Mineral-Rich Clay",
            "description": "Naturally composed mainly of silica and magnesium, with smaller amounts of other minerals."
          },
          {
            "title": "Comfortable Mask Texture",
            "description": "Rinses off easily and tends to feel less tight on the skin than many other clays."
          }
        ],
        "applications": [
          "Purifying face masks and cleansing pastes",
          "Hammam body masks and wraps",
          "Gentle hair and scalp washes",
          "Soaps, bath powders and dry shampoos"
        ],
        "packagingOptions": [
          {
            "title": "Bulk Sacks & Bags (5kg, 25kg, 1000kg)",
            "description": "Heavy-duty multi-ply kraft paper or polypropylene bags with moisture lining.",
            "moq": "10 kg"
          },
          {
            "title": "Custom Branded Jars & Pouches (200g - 1kg)",
            "description": "Matte pouches or clear jars with customized foil labels and wooden spoons.",
            "moq": "50 Jars"
          },
          {
            "title": "Ready-to-Use Formulated Pastes (with Rose or Orange Blossom)",
            "description": "Pre-hydrated silky pastes infused with pure floral hydrosols and argan oil.",
            "moq": "25 kg / 50 Jars"
          }
        ],
        "faq": [
          {
            "q": "What is the difference between Ghassoul Flakes and Powder?",
            "a": "Both have the exact same mineral composition. Flakes (plaquettes) are traditional sun-dried chips that dissolve in warm water within seconds. Micronized powder is ultra-fine for smooth cosmetic emulsions and face masks."
          },
          {
            "q": "Is your Ghassoul tested for heavy metals?",
            "a": "Yes. Every batch undergoes rigorous laboratory testing for lead, arsenic, cadmium, and mercury to strictly comply with European (EC 1223/2009) and US FDA cosmetic safety standards."
          },
          {
            "q": "What is the difference between ghassoul and other clays?",
            "a": "Ghassoul is a stevensite clay found in Morocco's Middle Atlas. Compared with many green clays it is softer on the skin and is traditionally used as a wash as well as a mask."
          }
        ],
        "moq": "10 kg (Bulk) / 50 Jars (OEM)",
        "shortExtraction": "Subterranean mining & sun-dried",
        "shortOrigin": "Middle Atlas Mountains, Morocco",
        "specs": {
          "extraction": "Extracted from ancient underground Atlas Mountain deposits, washed with water, and sun-dried",
          "origin": "Moulouya Valley, Middle Atlas Mountains, Morocco",
          "grade": "100% Pure Cosmetic & Spa Mineral Grade",
          "certifications": "ECOCERT Approved, ISO 22716 GMP, Lab Tested for Heavy Metals, 100% Natural",
          "shelfLife": "Indefinite when stored dry in a cool place",
          "appearance": "Light greyish-brown flakes or ultra-fine powder; swells into silky chocolate paste"
        },
        "usage": [
          "Mix 1–2 tablespoons of powder (or soaked flakes) with water or rose water into a smooth paste.",
          "Apply to face, body or hair for 5–10 minutes — do not let it dry completely on the face.",
          "Rinse with lukewarm water and follow with argan oil or a moisturiser."
        ],
        "precautions": [
          "Avoid the eye area. Do not inhale the dry powder.",
          "For dry or sensitive skin, reduce contact time and add a few drops of oil to the paste.",
          "Store dry and tightly closed."
        ]
      },
      "fr": {
        "title": "Argile Ghassoul (Rhassoul) Marocaine en Vrac",
        "metaTitle": "Argile Ghassoul Marocaine en Gros | Rhassoul en Vrac",
        "metaDescription": "Argile ghassoul (rhassoul) du Moyen Atlas en plaquettes, poudre micronisée ou pâte. En vrac dès 10 kg, analysée pour les métaux lourds.",
        "badge": "100% Pure • Unique Gisement Mondial • Riche en Minéraux",
        "subtitle": "Argile Minérale Naturelle de l'Atlas Marocain (Moroccan Lava Clay)",
        "lead": "Le ghassoul — du verbe arabe « ghassala », laver — est une argile minérale extraite dans le Moyen Atlas et utilisée au Maroc depuis des siècles pour laver la peau et les cheveux sans savon.",
        "overview": "Le ghassoul (ou rhassoul) est une argile riche en magnésium, composée principalement de stévensite, un minéral de la famille des smectites. Il est extrait de gisements de la vallée de la Moulouya, dans le Moyen Atlas, puis lavé, séché au soleil et fourni en plaquettes traditionnelles ou en poudre micronisée. Mélangé à l'eau, il forme une pâte onctueuse qui absorbe l'excès de sébum et les impuretés et se rince facilement. Au hammam, il s'utilise après le savon noir et le gant de kessa en masque visage et corps, ainsi qu'en lavage doux des cheveux. Chaque lot est analysé (métaux lourds, microbiologie).",
        "benefits": [
          {
            "title": "Absorbe l'Excès de Sébum",
            "description": "Sa forte capacité d'absorption capte le sébum et les impuretés à la surface de la peau et du cuir chevelu."
          },
          {
            "title": "Lave sans Savon",
            "description": "Utilisé traditionnellement comme lavant doux pour la peau et les cheveux."
          },
          {
            "title": "Argile Riche en Minéraux",
            "description": "Composée principalement de silice et de magnésium."
          },
          {
            "title": "Texture de Masque Confortable",
            "description": "Se rince facilement et tiraille généralement moins que beaucoup d'autres argiles."
          }
        ],
        "applications": [
          "Masques visage purifiants et pâtes nettoyantes",
          "Masques et enveloppements corps au hammam",
          "Lavages doux cheveux et cuir chevelu",
          "Savons, poudres de bain et shampooings secs"
        ],
        "packagingOptions": [
          {
            "title": "Sacs Vrac (5kg à 25kg)",
            "description": "Disponible en plaquettes traditionnelles ou poudre ultra-ventilée.",
            "moq": "10 kg"
          },
          {
            "title": "Pots Cosmétiques Marque Blanche (200g à 500g)",
            "description": "Conditionnement sur-mesure avec votre identité visuelle et accessoires.",
            "moq": "50 Pots"
          }
        ],
        "faq": [
          {
            "q": "Le produit est-il testé en laboratoire ?",
            "a": "Oui, notre Ghassoul fait l'objet d'analyses microbiologiques et de recherche de métaux lourds systématiques pour chaque lot exporté."
          }
        ],
        "moq": "Dès 10 kg (Vrac) / 50 Pots (OEM)",
        "shortExtraction": "Extraction minière de l'Atlas & séchage",
        "shortOrigin": "Moyen Atlas, Maroc",
        "specs": {
          "extraction": "Argile extraite de galeries souterraines de l'Atlas, lavée à l'eau pure et séchée au soleil",
          "origin": "Vallée de la Moulouya, Moyen Atlas, Maroc",
          "grade": "100% Pure & Argile Minérale Qualité Spa",
          "certifications": "Approuvé ECOCERT, ISO 22716 BPF, Testé sans métaux lourds, 100% Naturel",
          "shelfLife": "Indéfinie si conservée au sec",
          "appearance": "Plaquettes beiges-brunes ou poudre ultra-ventilée devenant une pâte chocolatée soyeuse"
        },
        "usage": [
          "Mélanger 1 à 2 cuillères à soupe de poudre (ou de plaquettes trempées) avec de l'eau ou de l'eau de rose.",
          "Appliquer 5 à 10 minutes sur le visage, le corps ou les cheveux, sans laisser sécher complètement sur le visage.",
          "Rincer à l'eau tiède puis appliquer de l'huile d'argan ou une crème."
        ],
        "precautions": [
          "Éviter le contour des yeux. Ne pas inhaler la poudre.",
          "Pour les peaux sèches ou sensibles, réduire le temps de pose et ajouter quelques gouttes d'huile.",
          "Conserver au sec, bien fermé."
        ]
      },
      "ar": {
        "title": "طين الغاسول المغربي الطبيعي بالجملة (الصلصال البركاني)",
        "metaTitle": "طين الغاسول المغربي بالجملة | رقائق ومسحوق",
        "metaDescription": "طين الغاسول من الأطلس المتوسط على شكل رقائق أو مسحوق أو عجينة، بالجملة من 10 كغ مع تحاليل المعادن الثقيلة.",
        "badge": "طبيعي 100% • المنجم الوحيد بالعالم • غني بالمعادن والمغنيسيوم",
        "subtitle": "صلصال طبيعي مغربي نقي (Moroccan Lava Clay)",
        "lead": "الغاسول — من الفعل العربي «غسل» — طين معدني يُستخرج من الأطلس المتوسط ويُستعمل في المغرب منذ قرون لغسل البشرة والشعر دون صابون.",
        "overview": "الغاسول طين غني بالمغنيسيوم يتكون أساساً من معدن الستيفنسيت من عائلة السمكتيت. يُستخرج من رواسب وادي ملوية في الأطلس المتوسط، ثم يُغسل ويُجفف تحت الشمس، ويُوفَّر على شكل رقائق تقليدية أو مسحوق ناعم. عند خلطه بالماء يصبح عجينة ناعمة تمتص الدهون الزائدة والشوائب وتُشطف بسهولة. في الحمام يُستعمل بعد الصابون البلدي والكيسة كقناع للوجه والجسم وكغسول لطيف للشعر. تخضع كل دفعة لتحاليل المعادن الثقيلة والميكروبيولوجيا.",
        "benefits": [
          {
            "title": "يمتص الدهون الزائدة",
            "description": "قدرته العالية على الامتصاص تزيل الدهون والشوائب من سطح البشرة وفروة الرأس."
          },
          {
            "title": "ينظف دون صابون",
            "description": "يُستعمل تقليدياً كغسول لطيف للبشرة والشعر."
          },
          {
            "title": "طين غني بالمعادن",
            "description": "يتكون أساساً من السيليكا والمغنيسيوم."
          },
          {
            "title": "قوام مريح للقناع",
            "description": "يُشطف بسهولة وغالباً ما يسبب شدّاً أقل من أنواع الطين الأخرى."
          }
        ],
        "applications": [
          "أقنعة الوجه المنقية",
          "أقنعة ولفائف الجسم في الحمام",
          "غسول لطيف للشعر وفروة الرأس",
          "الصابون ومساحيق الاستحمام"
        ],
        "packagingOptions": [
          {
            "title": "أكياس ورقية وبلاستيكية بالجملة (5 كغ إلى 25 كغ)",
            "description": "متوفر على شكل رقائق مجففة بالشمس (شقف) أو مسحوق ناعم جداً للمصانع.",
            "moq": "10 كغ"
          },
          {
            "title": "عبوات تجارية جاهزة لعلامتكم الخاصة (200 غ إلى 500 غ)",
            "description": "علب أو أكياس أنيقة مجهزة بملصقات مقاومة للماء مع ملاعق خشبية اختيارية.",
            "moq": "50 عبوة"
          }
        ],
        "faq": [
          {
            "q": "ما الفرق بين الغاسول رقائق (شقف) والغاسول المطحون؟",
            "a": "كلاهما لهما نفس التركيبة المعدنية تماماً؛ الرقائق هي الشكل التقليدي المجفف بالشمس الذي يذوب في الماء الدافئ خلال ثوانٍ، بينما المطحون فائق النعومة لتسهيل المزج المباشر في الماسكات والكريمات."
          },
          {
            "q": "هل طين الغاسول آمن ومفحوص مخبرياً؟",
            "a": "نعم، نضمن خلو الغاسول من أي معادن ثقيلة وضمان سلامته الميكروبيولوجية بشهادات تحليل معتمدة دولياً."
          }
        ],
        "moq": "ابتداءً من 10 كغ (جملة) / 50 عبوة (OEM)",
        "shortExtraction": "استخراج باطني من مناجم الأطلس وتجفيف شمسي",
        "shortOrigin": "جبال الأطلس المتوسط، المغرب",
        "specs": {
          "extraction": "صلصال طبيعي يُستخرج من أعماق مناجم ملوية، يُغسل بالماء العذب ويُجفف تحت أشعة الشمس",
          "origin": "حوض ملوية، جبال الأطلس المتوسط، المملكة المغربية",
          "grade": "طبيعي ومعدني نقي 100% درجة سبا وعناية تجميلية",
          "certifications": "معتمد من إيكوسيرت، ISO 22716، فحص مخبري شامل للمعادن الثقيلة",
          "shelfLife": "صلاحية غير محدودة عند الحفظ في مكان جاف",
          "appearance": "رقائق مجففة (شقف) أو مسحوق ناعم يتحول إلى معجون شوكولاتة حريري عند خلطه بالماء"
        },
        "usage": [
          "امزج ملعقة أو ملعقتين من المسحوق مع الماء أو ماء الورد حتى تحصل على عجينة ناعمة.",
          "ضعه 5–10 دقائق دون تركه يجف تماماً على الوجه.",
          "اشطف بماء دافئ ثم ضع زيت الأركان أو مرطباً."
        ],
        "precautions": [
          "تجنب محيط العين ولا تستنشق المسحوق الجاف.",
          "للبشرة الجافة أو الحساسة قلّل مدة الوضع وأضف قطرات من الزيت.",
          "يُحفظ جافاً ومغلقاً."
        ]
      },
      "es": {
        "title": "Arcilla ghassoul (rhassoul) marroquí a granel",
        "metaTitle": "Arcilla Ghassoul Marroquí al por Mayor | Rhassoul a Granel",
        "metaDescription": "Arcilla ghassoul (rhassoul) del Atlas medio en láminas, polvo micronizado o pasta. A granel desde 10 kg, con análisis de metales pesados.",
        "badge": "Arcilla del Atlas medio • Láminas y polvo • Analizada",
        "subtitle": "Arcilla mineral marroquí (estevensita / esmectita)",
        "lead": "El ghassoul —del verbo árabe «ghassala», lavar— es una arcilla mineral extraída en el Atlas medio y utilizada en Marruecos desde hace siglos para lavar la piel y el cabello sin jabón.",
        "overview": "El ghassoul (o rhassoul) es una arcilla rica en magnesio compuesta principalmente por estevensita, un mineral de la familia de las esmectitas. Se extrae de yacimientos del valle del Moulouya, en el Atlas medio, se lava, se seca al sol y se suministra en láminas tradicionales o en polvo micronizado. Mezclado con agua forma una pasta suave que absorbe el exceso de sebo y las impurezas y se aclara con facilidad. En el hammam se usa después del jabón negro y el guante kessa como mascarilla facial y corporal, y como lavado suave del cabello. Cada lote se analiza (metales pesados y microbiología).",
        "benefits": [
          {
            "title": "Absorbe el exceso de sebo",
            "description": "Su alta capacidad de absorción capta el sebo y las impurezas de la piel y el cuero cabelludo."
          },
          {
            "title": "Limpia sin jabón",
            "description": "Se usa tradicionalmente como lavado suave para piel y cabello."
          },
          {
            "title": "Arcilla rica en minerales",
            "description": "Compuesta principalmente por sílice y magnesio."
          },
          {
            "title": "Textura de mascarilla cómoda",
            "description": "Se aclara fácilmente y suele tirar menos que muchas otras arcillas."
          }
        ],
        "applications": [
          "Mascarillas faciales purificantes",
          "Mascarillas y envolturas corporales de hammam",
          "Lavados suaves de cabello y cuero cabelludo",
          "Jabones, sales de baño y champús secos"
        ],
        "usage": [
          "Mezclar 1–2 cucharadas de polvo (o láminas remojadas) con agua o agua de rosas hasta formar una pasta.",
          "Aplicar 5–10 minutos sin dejar que se seque por completo en el rostro.",
          "Aclarar con agua tibia y aplicar aceite de argán o una crema."
        ],
        "precautions": [
          "Evitar el contorno de ojos. No inhalar el polvo seco.",
          "En pieles secas o sensibles, reducir el tiempo de exposición y añadir unas gotas de aceite.",
          "Conservar en lugar seco y bien cerrado."
        ],
        "packagingOptions": [
          {
            "title": "Sacos a granel (5, 25 y 1.000 kg)",
            "description": "Sacos de papel kraft multicapa o polipropileno con barrera a la humedad.",
            "moq": "10 kg"
          },
          {
            "title": "Tarros y bolsas de marca propia (200 g – 1 kg)",
            "description": "Bolsas mate o tarros con etiqueta personalizada.",
            "moq": "50 tarros"
          },
          {
            "title": "Pasta lista para usar (con rosa o azahar)",
            "description": "Pasta prehidratada con hidrolatos florales y aceite de argán.",
            "moq": "25 kg / 50 tarros"
          }
        ],
        "faq": [
          {
            "q": "¿Qué diferencia hay entre láminas y polvo?",
            "a": "Tienen la misma composición. Las láminas son el formato tradicional y se disuelven en agua tibia; el polvo micronizado es más práctico para mascarillas y formulaciones."
          },
          {
            "q": "¿Está analizada para metales pesados?",
            "a": "Sí. Cada lote se analiza para plomo, arsénico, cadmio y mercurio, y se entrega con COA."
          }
        ],
        "moq": "Desde 10 kg (granel) / 50 tarros (OEM)",
        "shortExtraction": "Extraída, lavada y secada al sol",
        "shortOrigin": "Atlas medio, Marruecos",
        "specs": {
          "extraction": "Extraída de yacimientos del Atlas medio, lavada con agua y secada al sol",
          "origin": "Valle del Moulouya, Atlas medio, Marruecos",
          "grade": "Grado cosmético y spa",
          "certifications": "Aprobada ECOCERT, ISO 22716 BPF, análisis de metales pesados",
          "shelfLife": "Estable si se conserva seca y en lugar fresco",
          "appearance": "Láminas o polvo gris parduzco; forma una pasta marrón suave con agua"
        }
      }
    },
    {
      "slug": "moroccan-rose-water",
      "category": "watersToners",
      "image": "/image/moroccan-rose-water-distillate.webp",
      "gallery": [
        "/image/moroccan-rose-water-distillate.webp",
        "/image/pure-natural-rose-water.webp",
        "/image/dried-rosebuds-petals.webp"
      ],
      "bestFor": "Facial toning mists, refreshing face mists, sensitive skin soothing, premium natural cosmetic formulations",
      "formats": "1L, 5L, 25L bulk drums, or private label fine-mist spray bottles (100ml, 150ml, 200ml)",
      "moq": "5 Liters (Bulk) / 50 Units (Private Label)",
      "specs": {
        "inci": "Rosa Damascena Flower Water",
        "botanicalName": "Rosa damascena Mill.",
        "casNumber": "90106-38-0",
        "extraction": "First steam distillation of fresh hand-picked Damask rose petals (1:1 distillation ratio)",
        "origin": "Kelaat M'Gouna (Valley of the Roses), Dades Valley, Morocco",
        "grade": "100% Pure Hydrosol (Alcohol-Free, Preservative-Free)",
        "certifications": "ECOCERT COSMOS Organic, USDA NOP Organic, ISO 22716, Microbially Tested",
        "shelfLife": "24 months stored in a cool place away from sunlight and direct heat",
        "appearance": "Crystal clear liquid with an enchanting, authentic fresh Moroccan Damask rose bouquet"
      },
      "en": {
        "title": "Moroccan Rose Water & Floral Hydrosols",
        "metaTitle": "Moroccan Rose Water Wholesale | Rosa Damascena Hydrosol",
        "metaDescription": "Steam-distilled Rosa damascena water from Kelaat M'Gouna, Morocco. Bulk from 5 L or private label mist bottles from 50 units, with batch COA.",
        "badge": "Steam-Distilled • Valley of Roses • Rosa damascena",
        "subtitle": "Pure Steam-Distilled Moroccan Rosa Damascena Floral Water",
        "lead": "A true hydrosol obtained by steam distillation of fresh Damask rose petals from the Valley of Roses around Kelaat M'Gouna — not water with added fragrance.",
        "overview": "Moroccan rose water is the aromatic water collected during the steam distillation of fresh Rosa damascena petals harvested each spring in the Dades valley around Kelaat M'Gouna. It naturally contains traces of the rose's volatile aromatic compounds, which give it its fresh floral scent. It is used as a gentle toner after cleansing, as a facial mist, as the liquid for clay and powder masks, and as the water phase in creams and serums. Because hydrosols are water-based, microbial quality matters: each batch is supplied with a COA including microbiological results, and private label finished products may require a suitable preservative system for your market.",
        "benefits": [
          {
            "title": "Gentle Toning",
            "description": "Removes residues after cleansing and leaves skin feeling fresh and comfortable."
          },
          {
            "title": "Refreshing Mist",
            "description": "A light spritz refreshes the skin during the day and can help set makeup."
          },
          {
            "title": "Ideal Mask Base",
            "description": "The traditional liquid for mixing ghassoul, nila and aker fassi masks."
          },
          {
            "title": "Natural Rose Scent",
            "description": "Its delicate, authentic aroma makes it a pleasant sensory step in any routine."
          }
        ],
        "applications": [
          "Facial toners and mists",
          "Liquid base for clay and powder masks",
          "Water phase of creams, serums and gels",
          "Hammam rituals and spa treatments"
        ],
        "packagingOptions": [
          {
            "title": "Bulk Jerrycans & Drums (5L, 25L, 200L)",
            "description": "Food-grade HDPE containers sealed for bulk cosmetic and perfumery manufacturing.",
            "moq": "5 Liters"
          },
          {
            "title": "Luxury Fine Mist Spray Bottles (100ml, 150ml)",
            "description": "Amber or frosted glass and PET bottles with micro-diffusers and branded packaging.",
            "moq": "50 Units"
          }
        ],
        "faq": [
          {
            "q": "Is this pure steam distillate or water with added rose fragrance?",
            "a": "Our Moroccan Rose Water is 100% pure steam-distilled floral hydrosol, containing genuine volatile rose essential oil. We never use artificial fragrance, alcohol, or synthetic solubilizers."
          },
          {
            "q": "What is the distillation ratio?",
            "a": "We use a premium 1:1 distillation ratio (1 kg of fresh rose petals yields 1 liter of concentrated hydrosol), ensuring rich aromatic potency and maximum active compounds."
          },
          {
            "q": "Does your rose water contain preservatives?",
            "a": "Our bulk hydrosol is supplied as pure distillate with its COA. For finished retail products, we advise on a suitable preservative system depending on packaging and market requirements."
          }
        ],
        "moq": "5 Liters (Bulk) / 50 Units (OEM)",
        "shortExtraction": "First copper steam distillation",
        "shortOrigin": "Kelaat M'Gouna, Morocco",
        "specs": {
          "extraction": "First steam distillation of fresh hand-picked Damask rose petals (1:1 ratio)",
          "origin": "Kelaat M'Gouna (Valley of the Roses), Dades Valley, Morocco",
          "grade": "100% Pure Hydrosol (Alcohol-Free, Preservative-Free)",
          "certifications": "ECOCERT COSMOS Organic, USDA NOP Organic, ISO 22716, Microbially Tested",
          "shelfLife": "24 months stored in a cool place away from sunlight",
          "appearance": "Crystal clear liquid with an enchanting, authentic fresh Damask rose bouquet"
        },
        "usage": [
          "After cleansing, spray onto the face or apply with a cotton pad.",
          "Use as a mist during the day as needed.",
          "Mix with ghassoul clay or nila powder to prepare a mask."
        ],
        "precautions": [
          "For external use. Avoid direct contact with eyes.",
          "Store in a cool, dark place; once opened, keep tightly closed and use within the recommended period."
        ]
      },
      "fr": {
        "title": "Eau de Rose Marocaine & Hydrolats Floraux",
        "metaTitle": "Eau de Rose Marocaine en Gros | Hydrolat de Rosa Damascena",
        "metaDescription": "Eau de rose de Damas distillée à la vapeur à Kelaat M'Gouna. En vrac dès 5 L ou en brumisateurs marque blanche dès 50 unités.",
        "badge": "Distillation Vapeur • Vallée des Roses • Rose de Damas",
        "subtitle": "Hydrolat Pur de Rosa Damascena de Kelaat M'Gouna",
        "lead": "Un véritable hydrolat obtenu par distillation à la vapeur de pétales frais de rose de Damas de la Vallée des Roses, autour de Kelaat M'Gouna — et non une eau parfumée.",
        "overview": "L'eau de rose marocaine est l'eau aromatique recueillie lors de la distillation à la vapeur des pétales frais de Rosa damascena récoltés chaque printemps dans la vallée du Dadès, autour de Kelaat M'Gouna. Elle contient naturellement des traces des composés aromatiques de la rose, qui lui donnent son parfum floral. Elle s'utilise en lotion tonique douce après le nettoyage, en brume visage, comme liquide pour les masques d'argile et en phase aqueuse des crèmes et sérums. Chaque lot est fourni avec un COA incluant les résultats microbiologiques ; les produits finis peuvent nécessiter un système conservateur adapté.",
        "benefits": [
          {
            "title": "Tonique Doux",
            "description": "Élimine les résidus après le nettoyage et laisse la peau fraîche et confortable."
          },
          {
            "title": "Brume Rafraîchissante",
            "description": "Rafraîchit la peau dans la journée et peut aider à fixer le maquillage."
          },
          {
            "title": "Base Idéale pour les Masques",
            "description": "Le liquide traditionnel pour préparer les masques au ghassoul, à la nila et à l'aker fassi."
          },
          {
            "title": "Parfum Naturel de Rose",
            "description": "Son arôme délicat apporte une étape sensorielle agréable."
          }
        ],
        "applications": [
          "Lotions toniques et brumes visage",
          "Base liquide des masques d'argile",
          "Phase aqueuse des crèmes, sérums et gels",
          "Rituels hammam et soins spa"
        ],
        "packagingOptions": [
          {
            "title": "Bidons Vrac (5L à 200L)",
            "description": "Pour laboratoires cosmétiques et conditionneurs.",
            "moq": "5 Litres"
          },
          {
            "title": "Flacons Spray Micro-Brume (100ml et 200ml)",
            "description": "Flacons verre ambré ou blanc opaque avec pulvérisateur et étui.",
            "moq": "50 Flacons"
          }
        ],
        "faq": [
          {
            "q": "Quel est le ratio de distillation ?",
            "a": "Notre hydrolat est issu d'un ratio 1:1 (1 kg de roses fraîches pour 1 litre d'eau florale), garantissant une haute teneur en molécules aromatiques actives."
          }
        ],
        "moq": "Dès 5 Litres (Vrac) / 50 Flacons (OEM)",
        "shortExtraction": "1ère distillation vapeur cuivre (ratio 1:1)",
        "shortOrigin": "Kelaat M'Gouna, Maroc",
        "specs": {
          "extraction": "Première distillation artisanale à la vapeur de pétales frais de rose de Damas (ratio 1:1)",
          "origin": "Kelaat M'Gouna (Vallée des Roses), Vallée du Dadès, Maroc",
          "grade": "Hydrolat Pur 100% (Sans Alcool, Sans Conservateur)",
          "certifications": "ECOCERT COSMOS Bio, USDA Organic, ISO 22716 BPF, Contrôlé Microbiologiquement",
          "shelfLife": "24 mois dans un endroit frais à l'abri de la lumière",
          "appearance": "Eau florale limpide et transparente au parfum captivant de roses fraîches"
        },
        "usage": [
          "Après le nettoyage, vaporiser sur le visage ou appliquer avec un coton.",
          "Utiliser en brume dans la journée selon les besoins.",
          "Mélanger avec du ghassoul ou de la nila pour préparer un masque."
        ],
        "precautions": [
          "Usage externe. Éviter le contact direct avec les yeux.",
          "Conserver au frais et à l'abri de la lumière ; une fois ouvert, bien refermer."
        ]
      },
      "ar": {
        "title": "ماء الورد المغربي والمقطرات الزهرية بالجملة",
        "metaTitle": "ماء الورد المغربي بالجملة | هيدروسول الورد الدمشقي",
        "metaDescription": "ماء ورد دمشقي مقطر بالبخار في قلعة مكونة، بالجملة من 5 لترات أو في بخاخات بعلامة خاصة من 50 عبوة.",
        "badge": "تقطير بالبخار • وادي الورود قلعة مكونة • ورد دمشقي",
        "subtitle": "ماء الورد الدمشقي المغربي المقطر بالبخار (Rosa Damascena)",
        "lead": "هيدروسول حقيقي يُحصل عليه بتقطير بتلات الورد الدمشقي الطازجة بالبخار في وادي الورود حول قلعة مكونة — وليس ماء مضافاً إليه عطر.",
        "overview": "ماء الورد المغربي هو الماء العطري الناتج عن تقطير بتلات الورد الدمشقي الطازجة بالبخار، والتي تُقطف كل ربيع في وادي دادس حول قلعة مكونة. يحتوي طبيعياً على آثار من المركبات العطرية للورد التي تمنحه رائحته الزهرية. يُستعمل كتونر لطيف بعد التنظيف، وكرذاذ للوجه، وكسائل لتحضير أقنعة الطين، وكمرحلة مائية في الكريمات والسيرومات. تُرفق كل دفعة بشهادة تحليل تشمل النتائج الميكروبيولوجية، وقد تحتاج المنتجات الجاهزة إلى نظام حفظ مناسب.",
        "benefits": [
          {
            "title": "تونر لطيف",
            "description": "يزيل البقايا بعد التنظيف ويترك البشرة منتعشة ومرتاحة."
          },
          {
            "title": "رذاذ منعش",
            "description": "ينعش البشرة خلال اليوم ويساعد على تثبيت المكياج."
          },
          {
            "title": "قاعدة مثالية للأقنعة",
            "description": "السائل التقليدي لتحضير أقنعة الغاسول والنيلة والعكر الفاسي."
          },
          {
            "title": "رائحة ورد طبيعية",
            "description": "رائحته الرقيقة تضيف لمسة حسية ممتعة."
          }
        ],
        "applications": [
          "تونر ورذاذ الوجه",
          "قاعدة سائلة لأقنعة الطين",
          "المرحلة المائية في الكريمات والسيرومات",
          "طقوس الحمام والمنتجعات"
        ],
        "packagingOptions": [
          {
            "title": "جالونات وبراميل بالجملة (5 لتر إلى 200 لتر)",
            "description": "عبوات معقمة مخصصة لمصانع ومختبرات المستحضرات التجميلية.",
            "moq": "5 لتر"
          },
          {
            "title": "قوارير بخاخ رذاذ ناعم جاهزة لعلامتكم (100 مل إلى 200 مل)",
            "description": "قوارير زجاجية أو بلاستيكية فاخرة مع مضخات رذاذ دقيق وتصميم هوية علامتكم.",
            "moq": "50 عبوة"
          }
        ],
        "faq": [
          {
            "q": "هل هو ماء مقطر حقيقي أم ماء عادي مع عطر ورد مضاف؟",
            "a": "ماء الورد لدينا مقطر بالبخار 100% من بتلات الورد الطبيعي ويحتوي على زيوت الورد الطيارة الأصلية دون أي إضافة عطور اصطناعية أو كحول."
          },
          {
            "q": "ما هي نسبة التقطير المعتمدة لديكم؟",
            "a": "نعتمد نسبة التقطير المركزة 1:1 (كل كيلوغرام من بتلات الورد الطازجة ينتج لتراً واحداً من الهيدرولات المركز)."
          }
        ],
        "moq": "ابتداءً من 5 لتر (جملة) / 50 عبوة (OEM)",
        "shortExtraction": "تقطير بخاري أول بقطرات زيت الورد (1:1)",
        "shortOrigin": "قلعة مكونة، المغرب",
        "specs": {
          "extraction": "تقطير بخاري نقي أول لبتلات الورد الدمشقي الطازجة بنسبة تركيز مركزة 1:1",
          "origin": "قلعة مكونة (وادي الورود)، وادي دادس، المملكة المغربية",
          "grade": "ماء ورد مقطر نقي 100% (خالٍ من الكحول والمواد الحافظة)",
          "certifications": "إيكوسيرت العضوية، وزارة الزراعة الأمريكية، ISO 22716، فحص ميكروبيولوجي كامل",
          "shelfLife": "24 شهراً عند الحفظ في مكان بارد بعيداً عن أشعة الشمس والحرارة",
          "appearance": "سائل نقي بلوري صافٍ برائحة الورد الدمشقي المغربي الفواحة والمنعشة"
        },
        "usage": [
          "بعد التنظيف، رشّه على الوجه أو ضعه بقطنة.",
          "استعمله كرذاذ خلال اليوم حسب الحاجة.",
          "امزجه مع الغاسول أو النيلة لتحضير قناع."
        ],
        "precautions": [
          "للاستعمال الخارجي مع تجنب العينين.",
          "يُحفظ في مكان بارد ومظلم ويُغلق جيداً بعد الفتح."
        ]
      },
      "es": {
        "title": "Agua de rosas marroquí e hidrolatos florales",
        "metaTitle": "Agua de Rosas Marroquí al por Mayor | Hidrolato de Damascena",
        "metaDescription": "Agua de Rosa damascena destilada al vapor en Kelaat M'Gouna. A granel desde 5 L o en pulverizadores de marca propia desde 50 unidades.",
        "badge": "Destilada al vapor • Valle de las Rosas • Rosa damascena",
        "subtitle": "Agua floral de Rosa damascena destilada al vapor",
        "lead": "Un auténtico hidrolato obtenido por destilación al vapor de pétalos frescos de rosa de Damasco del Valle de las Rosas, en torno a Kelaat M'Gouna; no es agua perfumada.",
        "overview": "El agua de rosas marroquí es el agua aromática que se obtiene al destilar al vapor los pétalos frescos de Rosa damascena cosechados cada primavera en el valle del Dadés, en torno a Kelaat M'Gouna. Contiene de forma natural trazas de los compuestos aromáticos de la rosa, que le dan su aroma floral. Se usa como tónico suave tras la limpieza, como bruma facial, como líquido para mascarillas de arcilla y como fase acuosa de cremas y sérums. Cada lote incluye COA con resultados microbiológicos; los productos terminados pueden requerir un sistema conservante adecuado.",
        "benefits": [
          {
            "title": "Tónico suave",
            "description": "Elimina residuos tras la limpieza y deja la piel fresca y cómoda."
          },
          {
            "title": "Bruma refrescante",
            "description": "Refresca la piel durante el día y ayuda a fijar el maquillaje."
          },
          {
            "title": "Base ideal para mascarillas",
            "description": "El líquido tradicional para preparar mascarillas de ghassoul, nila y aker fassi."
          },
          {
            "title": "Aroma natural de rosa",
            "description": "Su aroma delicado aporta un paso sensorial agradable."
          }
        ],
        "applications": [
          "Tónicos y brumas faciales",
          "Base líquida para mascarillas de arcilla",
          "Fase acuosa de cremas, sérums y geles",
          "Rituales de hammam y tratamientos de spa"
        ],
        "usage": [
          "Tras la limpieza, pulverizar sobre el rostro o aplicar con un algodón.",
          "Usar como bruma durante el día cuando se desee.",
          "Mezclar con ghassoul o nila para preparar una mascarilla."
        ],
        "precautions": [
          "Uso externo. Evitar el contacto directo con los ojos.",
          "Conservar en lugar fresco y oscuro; una vez abierto, cerrar bien."
        ],
        "packagingOptions": [
          {
            "title": "Garrafas y bidones (5, 25 y 200 L)",
            "description": "Envases de HDPE aptos para uso alimentario para fabricación cosmética.",
            "moq": "5 litros"
          },
          {
            "title": "Pulverizadores de marca propia (100 y 150 ml)",
            "description": "Frascos de vidrio o PET con difusor fino y etiqueta personalizada.",
            "moq": "50 unidades"
          }
        ],
        "faq": [
          {
            "q": "¿Es un destilado o agua con perfume de rosa?",
            "a": "Es un hidrolato 100 % destilado al vapor de pétalos de rosa, sin perfume añadido ni alcohol."
          },
          {
            "q": "¿Lleva conservantes?",
            "a": "El hidrolato a granel se entrega como destilado puro con su COA. Para productos de venta le asesoramos sobre un sistema conservante adecuado según envase y mercado."
          }
        ],
        "moq": "Desde 5 L (granel) / 50 unidades (OEM)",
        "shortExtraction": "Destilación al vapor de pétalos frescos",
        "shortOrigin": "Kelaat M'Gouna, Marruecos",
        "specs": {
          "extraction": "Destilación al vapor de pétalos frescos de rosa de Damasco",
          "origin": "Kelaat M'Gouna (Valle de las Rosas), valle del Dadés, Marruecos",
          "grade": "Hidrolato puro, sin alcohol",
          "certifications": "ECOCERT COSMOS Organic, USDA NOP Organic, ISO 22716, control microbiológico",
          "shelfLife": "24 meses en lugar fresco, protegido de la luz",
          "appearance": "Líquido transparente con aroma fresco de rosa de Damasco"
        }
      }
    },
    {
      "slug": "kessa-exfoliating-glove",
      "category": "hammam",
      "image": "/image/kessa-exfoliating-glove.webp",
      "gallery": [
        "/image/kessa-exfoliating-glove.webp",
        "/image/handmade-pumice-stone-wool.webp"
      ],
      "bestFor": "Spa body exfoliation, hammam rituals, retail and private label hammam sets",
      "formats": "Bulk cartons of 100, 500, 1000 units, or individually packaged in custom branded boxes/pouches",
      "moq": "50 Units (Wholesale / OEM Custom Branded)",
      "specs": {
        "inci": "Viscose / Crepe textile fiber glove",
        "botanicalName": "Granular crepe weave textile",
        "casNumber": "N/A (Textile Accessory)",
        "extraction": "Woven using authentic Moroccan granular-crepe threading designed for mechanical body peeling",
        "origin": "Fez & Casablanca, Morocco",
        "grade": "Professional Premium Spa Grade (Durable Double Stitching)",
        "certifications": "Oeko-Tex Standard Compliant, Skin-Safe Certified, Washable & Reusable",
        "shelfLife": "Reusable for 3-6 months of regular spa use",
        "appearance": "Textured crepe glove with elastic wrist band; available in classic black, sand, terracotta, and custom colors"
      },
      "en": {
        "title": "Traditional Moroccan Kessa Exfoliating Glove Wholesale",
        "metaTitle": "Moroccan Kessa Glove Wholesale | Hammam Exfoliating Mitt",
        "metaDescription": "Wholesale Moroccan kessa exfoliating gloves for spas and hammam kits. Double-stitched crepe fabric, custom colours and branded labels from 50 pieces.",
        "badge": "Hammam Essential • Double-Stitched • Washable & Reusable",
        "subtitle": "Traditional Moroccan Granular Crepe Exfoliating Hammam Mitt",
        "lead": "The textured glove used in every Moroccan hammam after black soap. Its rough crepe weave lifts away softened dead skin in a single session.",
        "overview": "The kessa is a mitt made from a rough, granular crepe fabric. After black soap has softened the skin in a warm, steamy environment, the kessa is rubbed over the body with firm, long strokes; the dead skin rolls off in visible particles. It is the essential companion to savon beldi and the step that gives the hammam its 'new skin' feeling. Our gloves are double-stitched with an elastic wrist band for professional spa use and are available in several colours, with custom woven labels and retail packaging for private label sets.",
        "benefits": [
          {
            "title": "Visible Exfoliation",
            "description": "Lifts away dead skin softened by black soap, leaving the body smooth."
          },
          {
            "title": "Smoother Skin Texture",
            "description": "Regular use helps keep rough areas such as elbows and knees softer."
          },
          {
            "title": "Invigorating Massage Feel",
            "description": "The firm strokes give an energising, cared-for sensation."
          },
          {
            "title": "Durable and Reusable",
            "description": "Reinforced seams and a sturdy wrist band withstand repeated washing and spa use."
          }
        ],
        "applications": [
          "Hammam and spa body exfoliation",
          "Home weekly body scrub routine",
          "Gift sets with black soap and ghassoul",
          "Branded accessories for private label lines"
        ],
        "packagingOptions": [
          {
            "title": "Bulk Master Cartons (100, 500, 1000 units)",
            "description": "Packed flat in polybags for high-volume spa use and repackaging.",
            "moq": "50 Units"
          },
          {
            "title": "Private Label Individual Packaging",
            "description": "Custom kraft paper boxes, branded cotton drawstring pouches, or transparent OPP sleeves with header cards.",
            "moq": "100 Units"
          }
        ],
        "faq": [
          {
            "q": "Can you customize the wristband tag with our brand logo?",
            "a": "Yes! We offer custom woven satin labels sewn onto the wristband, custom glove colors, and bespoke printed retail packaging."
          },
          {
            "q": "How often should a Kessa glove be used?",
            "a": "For optimal skin health, we recommend using it once a week after a warm bath or shower with Moroccan black soap."
          },
          {
            "q": "Can you add our logo?",
            "a": "Yes — we can sew a custom woven label onto the wrist band, offer custom colours and supply branded pouches or boxes."
          }
        ],
        "moq": "50 Units (Wholesale / OEM)",
        "shortExtraction": "Granular crepe weave textile",
        "shortOrigin": "Fez & Casablanca, Morocco",
        "specs": {
          "extraction": "Woven using authentic Moroccan granular-crepe threading for mechanical body peeling",
          "origin": "Fez & Casablanca, Morocco",
          "grade": "Professional Premium Spa Grade (Double-Stitched)",
          "certifications": "Oeko-Tex Standard Compliant, Skin-Safe Certified, Washable & Reusable",
          "shelfLife": "Reusable for 3-6 months of regular spa use",
          "appearance": "Textured crepe glove with elastic wrist band (Black, sand, or custom colors)"
        },
        "usage": [
          "Use after 5–10 minutes of black soap on warm, damp skin.",
          "Rub with firm, long strokes over the body, avoiding the face and sensitive areas.",
          "Rinse the glove after use, let it dry fully, and wash regularly."
        ],
        "precautions": [
          "Do not use on broken, sunburnt or irritated skin, or on the face.",
          "Limit to once a week for most skin types; replace the glove when the texture wears down."
        ]
      },
      "fr": {
        "title": "Gant Kessa Marocain Traditionnel Vente en Gros",
        "metaTitle": "Gant de Kessa Marocain en Gros | Gant Exfoliant Hammam",
        "metaDescription": "Gants de kessa marocains en gros pour spas et coffrets hammam. Crêpe à double couture, couleurs et étiquettes personnalisées dès 50 pièces.",
        "badge": "Indispensable du Hammam • Qualité Professionnelle • Lavable",
        "subtitle": "Gant de Gommage Traditionnel en Crêpe Granuleux",
        "lead": "Le gant texturé utilisé dans tous les hammams marocains après le savon noir. Son tissage crêpe rugueux élimine en une séance les peaux mortes assouplies.",
        "overview": "Le kessa est un gant en tissu crêpe rugueux et granuleux. Une fois la peau assouplie par le savon noir dans une ambiance chaude et humide, on le frotte sur le corps par longs mouvements fermes ; les peaux mortes s'éliminent en petits rouleaux visibles. C'est le compagnon indispensable du savon beldi et l'étape qui donne au hammam sa sensation de « peau neuve ». Nos gants sont doublement cousus avec un poignet élastique pour un usage professionnel, et disponibles en plusieurs couleurs, avec étiquettes tissées et emballages personnalisés.",
        "benefits": [
          {
            "title": "Exfoliation Visible",
            "description": "Élimine les peaux mortes assouplies par le savon noir et laisse le corps lisse."
          },
          {
            "title": "Grain de Peau plus Lisse",
            "description": "Utilisé régulièrement, il aide à garder les zones rugueuses comme les coudes et genoux plus douces."
          },
          {
            "title": "Sensation de Massage Tonique",
            "description": "Les mouvements fermes procurent une sensation énergisante."
          },
          {
            "title": "Durable et Réutilisable",
            "description": "Coutures renforcées et poignet solide pour les lavages répétés et l'usage en spa."
          }
        ],
        "applications": [
          "Gommage corps au hammam et en spa",
          "Gommage hebdomadaire à la maison",
          "Coffrets avec savon noir et ghassoul",
          "Accessoires en marque blanche"
        ],
        "packagingOptions": [
          {
            "title": "Cartons Vrac (100 à 1000 unités)",
            "description": "Pour professionnels du spa et distributeurs.",
            "moq": "50 Pièces"
          },
          {
            "title": "Conditionnement Personnalisé avec Étiquette Logo",
            "description": "Étiquette tissée avec votre marque cousue au poignet et étui cartonné personnalisé.",
            "moq": "100 Pièces"
          }
        ],
        "faq": [
          {
            "q": "Le gant est-il réutilisable ?",
            "a": "Oui, parfaitement lavable à l'eau chaude et réutilisable pendant plusieurs mois sans perdre son efficacité de frottement."
          }
        ],
        "moq": "Dès 50 Pièces (Gros / Marque Blanche)",
        "shortExtraction": "Tissage crêpe granuleux renforcé",
        "shortOrigin": "Fès & Casablanca, Maroc",
        "specs": {
          "extraction": "Tissage en crêpe granuleux traditionnel marocain conçu pour l'exfoliation corporelle",
          "origin": "Fès et Casablanca, Maroc",
          "grade": "Qualité Professionnelle pour Spas (Coutures Doublées)",
          "certifications": "Conforme Oeko-Tex, Garanti sans risque cutané, Lavable & Réutilisable",
          "shelfLife": "Réutilisable pendant 3 à 6 mois d'utilisation régulière",
          "appearance": "Gant en crêpe texturé avec élastique de maintien au poignet"
        },
        "usage": [
          "Utiliser après 5 à 10 minutes de pose du savon noir sur peau chaude et humide.",
          "Frotter par longs mouvements fermes sur le corps, en évitant le visage.",
          "Rincer le gant après usage, le laisser sécher et le laver régulièrement."
        ],
        "precautions": [
          "Ne pas utiliser sur une peau lésée, irritée ou brûlée par le soleil, ni sur le visage.",
          "Limiter à une fois par semaine ; remplacer le gant lorsqu'il s'use."
        ]
      },
      "ar": {
        "title": "كيس الحمام المغربي (قفاز الكيسة التقليدي) بالجملة",
        "metaTitle": "قفاز الكيسة المغربي بالجملة | قفاز تقشير الحمام",
        "metaDescription": "قفازات كيسة مغربية بالجملة للمنتجعات وأطقم الحمام، خياطة مزدوجة وألوان وملصقات مخصصة ابتداءً من 50 قطعة.",
        "badge": "أصل الحمام المغربي • خياطة مزدوجة احترافية • جودة تدوم طويلاً",
        "subtitle": "قفاز الحمام المغربي التقليدي من قماش الكريب الحبيبي المقاوم",
        "lead": "القفاز المحبب المستعمل في كل حمام مغربي بعد الصابون البلدي. نسيجه الخشن يزيل الجلد الميت الذي ليّنه الصابون في جلسة واحدة.",
        "overview": "الكيسة قفاز من نسيج كريب خشن ومحبب. بعد أن يليّن الصابون البلدي البشرة في جو دافئ ورطب، يُفرك على الجسم بحركات طويلة وثابتة فيتساقط الجلد الميت بشكل مرئي. هي الرفيق الأساسي للصابون البلدي والخطوة التي تمنح الحمام إحساس «البشرة الجديدة». قفازاتنا مخيطة خياطة مزدوجة مع معصم مطاطي للاستعمال الاحترافي، ومتوفرة بعدة ألوان مع ملصقات منسوجة وتغليف بعلامة خاصة.",
        "benefits": [
          {
            "title": "تقشير مرئي",
            "description": "يزيل الجلد الميت الذي ليّنه الصابون البلدي ويترك الجسم أملس."
          },
          {
            "title": "ملمس أنعم للبشرة",
            "description": "الاستعمال المنتظم يحافظ على نعومة المناطق الخشنة كالمرفقين والركبتين."
          },
          {
            "title": "إحساس تدليك منعش",
            "description": "الحركات الثابتة تمنح إحساساً بالحيوية."
          },
          {
            "title": "متين وقابل لإعادة الاستعمال",
            "description": "خياطة معززة ومعصم متين يتحملان الغسل المتكرر والاستعمال في المنتجعات."
          }
        ],
        "applications": [
          "تقشير الجسم في الحمام والمنتجعات",
          "التقشير الأسبوعي في المنزل",
          "أطقم الهدايا مع الصابون البلدي والغاسول",
          "إكسسوارات بعلامة خاصة"
        ],
        "packagingOptions": [
          {
            "title": "كراتين بالجملة (100 إلى 1000 قطعة)",
            "description": "مغلفة بشكل مسطح ومثالية لمراكز السبا والموزعين الكبار.",
            "moq": "50 حبة"
          },
          {
            "title": "تغليف مخصص لعلامتكم التجارية",
            "description": "خياطة علامة قماشية بشعاركم على المعصم وعلب كرتونية فاخرة مخصصة.",
            "moq": "100 حبة"
          }
        ],
        "faq": [
          {
            "q": "هل يمكن وضع شعار علامتي التجارية على الكيسة؟",
            "a": "نعم، نقوم بخياطة شريط حريري مطبوع بشعاركم واسم علامتكم على شريط المعصم وتوفير أكياس كرتونية مخصصة."
          },
          {
            "q": "كم مرة يمكن استخدام قفاز الكيسة؟",
            "a": "قفازنا ذو خياطة مزدوجة متينة تدوم من 3 إلى 6 أشهر من الاستخدام المنتظم دون تمزق."
          }
        ],
        "moq": "ابتداءً من 50 حبة (جملة / علامة خاصة)",
        "shortExtraction": "نسيج كريب حبيبي بخياطة مزدوجة",
        "shortOrigin": "فاس والدار البيضاء، المغرب",
        "specs": {
          "extraction": "حياكة تقليدية من خيوط الكريب الحبيبي المغربي المخصص لفرك وتقشير الجلد الميت",
          "origin": "فاس والدار البيضاء، المملكة المغربية",
          "grade": "درجة سبا احترافية ممتازة (خياطة مزدوجة معززة)",
          "certifications": "مطابق لمعايير Oeko-Tex، آمن على البشرة، قابل للغسيل وإعادة الاستخدام",
          "shelfLife": "صالح للاستخدام المتكرر لمدة 3 إلى 6 أشهر دون تمزق",
          "appearance": "قفاز كريب حبيبي خشن الملمس مع شريط مطاطي مريح عند المعصم"
        },
        "usage": [
          "يُستعمل بعد 5–10 دقائق من وضع الصابون البلدي على البشرة الدافئة والمبللة.",
          "افرك الجسم بحركات طويلة وثابتة مع تجنب الوجه.",
          "اشطف القفاز بعد الاستعمال واتركه يجف واغسله بانتظام."
        ],
        "precautions": [
          "لا يُستعمل على بشرة مجروحة أو متهيجة أو محروقة من الشمس، ولا على الوجه.",
          "مرة في الأسبوع لمعظم أنواع البشرة، ويُستبدل عند تآكل نسيجه."
        ]
      },
      "es": {
        "title": "Guante kessa exfoliante marroquí al por mayor",
        "metaTitle": "Guante Kessa Marroquí al por Mayor | Manopla de Hammam",
        "metaDescription": "Guantes kessa exfoliantes marroquíes al por mayor para spas y kits de hammam. Tejido crepé con doble costura, colores y etiqueta desde 50 unidades.",
        "badge": "Esencial del hammam • Doble costura • Lavable y reutilizable",
        "subtitle": "Manopla exfoliante tradicional de tejido crepé granulado",
        "lead": "El guante texturizado que se usa en todos los hammams marroquíes después del jabón negro. Su tejido crepé áspero retira en una sesión la piel muerta ya suavizada.",
        "overview": "La kessa es una manopla de tejido crepé áspero y granulado. Una vez que el jabón negro ha suavizado la piel en un ambiente cálido y húmedo, se frota sobre el cuerpo con movimientos largos y firmes; la piel muerta se desprende en pequeños rollitos visibles. Es el complemento indispensable del savon beldi y el paso que da al hammam su sensación de «piel nueva». Nuestros guantes tienen doble costura y puño elástico para uso profesional, y están disponibles en varios colores, con etiquetas tejidas y envases personalizados.",
        "benefits": [
          {
            "title": "Exfoliación visible",
            "description": "Retira la piel muerta suavizada por el jabón negro y deja el cuerpo liso."
          },
          {
            "title": "Textura de piel más lisa",
            "description": "Con un uso regular ayuda a mantener más suaves zonas ásperas como codos y rodillas."
          },
          {
            "title": "Sensación de masaje tonificante",
            "description": "Los movimientos firmes aportan una sensación revitalizante."
          },
          {
            "title": "Duradero y reutilizable",
            "description": "Costuras reforzadas y puño resistente para lavados repetidos y uso en spa."
          }
        ],
        "applications": [
          "Exfoliación corporal en hammam y spa",
          "Exfoliación semanal en casa",
          "Kits con jabón negro y ghassoul",
          "Accesorios de marca propia"
        ],
        "usage": [
          "Usar tras 5–10 minutos de jabón negro sobre la piel caliente y húmeda.",
          "Frotar con movimientos largos y firmes por el cuerpo, evitando el rostro.",
          "Aclarar el guante, dejarlo secar y lavarlo con regularidad."
        ],
        "precautions": [
          "No usar sobre piel dañada, irritada o quemada por el sol, ni en el rostro.",
          "Una vez por semana para la mayoría de pieles; sustituir el guante cuando se desgaste."
        ],
        "packagingOptions": [
          {
            "title": "Cajas a granel (100, 500 y 1.000 unidades)",
            "description": "Embalaje plano en bolsas para uso intensivo en spa y reenvasado.",
            "moq": "50 unidades"
          },
          {
            "title": "Envase individual de marca propia",
            "description": "Cajas kraft, bolsitas de algodón con marca o fundas transparentes con cartón.",
            "moq": "100 unidades"
          }
        ],
        "faq": [
          {
            "q": "¿Pueden añadir nuestro logotipo?",
            "a": "Sí: cosemos una etiqueta tejida personalizada en el puño, ofrecemos colores a medida y envases con su marca."
          },
          {
            "q": "¿Con qué frecuencia se usa?",
            "a": "Una vez por semana, tras un baño o ducha caliente con jabón negro."
          }
        ],
        "moq": "Desde 50 unidades (mayorista / OEM)",
        "shortExtraction": "Tejido crepé granulado",
        "shortOrigin": "Fez y Casablanca, Marruecos",
        "specs": {
          "extraction": "Tejido crepé granulado tradicional para exfoliación mecánica",
          "origin": "Fez y Casablanca, Marruecos",
          "grade": "Calidad spa profesional, doble costura",
          "certifications": "Conforme a Oeko-Tex, lavable y reutilizable",
          "shelfLife": "Reutilizable durante 3–6 meses de uso regular",
          "appearance": "Guante de crepé texturizado con puño elástico, en varios colores"
        }
      }
    },
    {
      "slug": "food-grade-argan-oil",
      "category": "oils",
      "image": "/image/culinary-argan-oil-bulk.webp",
      "gallery": [
        "/image/culinary-argan-oil-bulk.webp",
        "/image/cosmetic-argan-oil-handmade.webp"
      ],
      "bestFor": "Gourmet retail, restaurants, amlou production, gourmet gift boxes",
      "formats": "250ml, 500ml marasca glass bottles, 5L, 25L food-grade jerrycans, 200L drums",
      "moq": "5 Liters (Bulk) / 50 Bottles (Private Label)",
      "specs": {
        "inci": "Argania Spinosa Kernel Oil (Roasted Culinary Grade)",
        "botanicalName": "Argania spinosa (L.) Skeels",
        "casNumber": "223747-87-3",
        "extraction": "Artisanal light wood-fire roasting of kernels followed by cold mechanical pressing and decantation",
        "origin": "Taroudant & Souss Valley, Morocco",
        "grade": "Extra Virgin Culinary Food Grade (Acidity < 0.8%)",
        "certifications": "ONSSA Food Safety Certified, USDA Organic, ECOCERT Organic, ISO 22000 / HACCP",
        "shelfLife": "24 months in a cool, dark pantry",
        "appearance": "Luminous deep amber-copper oil with an unforgettable roasted hazelnut and sesame aroma"
      },
      "en": {
        "title": "Culinary Extra Virgin Moroccan Argan Oil Bulk",
        "metaTitle": "Culinary Argan Oil Wholesale | Roasted Moroccan Argan Oil",
        "metaDescription": "Wholesale roasted culinary argan oil from Morocco's Souss valley for gourmet retail and food service. Bulk from 5 L or private label bottles.",
        "badge": "Roasted Kernels • Gourmet Finishing Oil • Souss Valley",
        "subtitle": "Extra Virgin Cold-Pressed Roasted Moroccan Argania Spinosa Oil",
        "lead": "Culinary argan oil is pressed from lightly roasted kernels, which gives it its deep amber colour and toasted, nutty flavour — the taste of Moroccan amlou and argan-dressed salads.",
        "overview": "Culinary argan oil is made by roasting argan kernels before mechanical pressing, a step that develops its characteristic hazelnut and sesame notes. Like cosmetic argan oil, it is mainly composed of unsaturated fatty acids (oleic and linoleic) and contains vitamin E and plant sterols. It is a finishing oil: used raw on salads, couscous, grilled vegetables, cheese or bread, and blended with roasted almonds and honey to make amlou. It is not a frying oil. For food retailers and distributors we supply it in food-grade jerrycans and dark glass bottles with private labels; food labelling and any nutrition claims must follow the rules of your destination market.",
        "benefits": [
          {
            "title": "Distinctive Roasted Flavour",
            "description": "Toasted hazelnut and sesame notes that set it apart from any other finishing oil."
          },
          {
            "title": "Rich in Unsaturated Fatty Acids",
            "description": "Mainly oleic and linoleic acids, with naturally occurring vitamin E and plant sterols."
          },
          {
            "title": "Authentic Moroccan Origin",
            "description": "A signature product of the Souss region, with strong appeal for gourmet and specialty retail."
          },
          {
            "title": "Food-Grade Packaging",
            "description": "Supplied in food-grade jerrycans and dark glass bottles that protect it from light."
          }
        ],
        "applications": [
          "Gourmet retail and delicatessen bottles",
          "Restaurants and hotel kitchens",
          "Amlou spread production",
          "Gourmet gift boxes"
        ],
        "packagingOptions": [
          {
            "title": "Bulk Food-Grade Jerrycans (5L & 25L)",
            "description": "Food-certified containers for food processors, restaurants, and catering services.",
            "moq": "5 Liters"
          },
          {
            "title": "Marasca Dark Glass Bottles (250ml & 500ml)",
            "description": "Square UV-protective dark green glass bottles with non-drip pourer inserts and luxury labels.",
            "moq": "50 Bottles"
          }
        ],
        "faq": [
          {
            "q": "What is the difference between cosmetic and culinary argan oil?",
            "a": "Cosmetic argan oil is cold-pressed from raw, unroasted kernels (pale gold with faint aroma). Culinary argan oil is pressed from lightly roasted kernels, developing a deep amber color and exquisite toasted hazelnut taste."
          },
          {
            "q": "Can culinary argan oil be used for high-heat frying?",
            "a": "No. Culinary argan oil is an extra-virgin finishing oil. To preserve its delicate aromatic compounds and nutritional integrity, it should never be heated to high frying temperatures; use it as a finishing drizzle over cooked or fresh dishes."
          },
          {
            "q": "Can culinary argan oil be used on the skin?",
            "a": "It is not designed for cosmetic use: the roasted aroma is strong and the oil is produced for food. For skincare, use our cosmetic argan oil pressed from unroasted kernels."
          }
        ],
        "moq": "5 Liters (Bulk) / 50 Bottles (OEM)",
        "shortExtraction": "Artisanal wood-fire roasted & cold pressed",
        "shortOrigin": "Taroudant, Morocco",
        "specs": {
          "extraction": "Artisanal light wood-fire roasting of kernels followed by cold mechanical pressing",
          "origin": "Taroudant & Souss Valley, Morocco",
          "grade": "Extra Virgin Culinary Food Grade (Acidity < 0.8%)",
          "certifications": "ONSSA Food Safety Certified, USDA Organic, ECOCERT Organic, ISO 22000 / HACCP",
          "shelfLife": "24 months in a cool, dark pantry",
          "appearance": "Luminous deep amber-copper oil with toasted hazelnut and sesame aroma"
        },
        "usage": [
          "Use raw, as a finishing oil: a drizzle on salads, couscous, tagines or grilled vegetables.",
          "Blend with roasted almonds and honey to make amlou.",
          "Do not use for frying or high-heat cooking."
        ],
        "precautions": [
          "Contains argan kernels; people with nut allergies should seek advice before consumption.",
          "Store tightly closed in a cool, dark place and consume within the best-before date."
        ]
      },
      "fr": {
        "title": "Huile d'Argan Culinaire Extra Vierge en Vrac",
        "metaTitle": "Huile d'Argan Alimentaire en Gros | Argan Torréfiée",
        "metaDescription": "Huile d'argan culinaire torréfiée de la vallée du Souss pour l'épicerie fine et la restauration. En vrac dès 5 L ou en bouteilles marque blanche.",
        "badge": "Qualité Gastronomique • Amandons Torréfiés • Vallée du Souss",
        "subtitle": "Huile d'Argan Alimentaire Vierge Pressée à Froid",
        "lead": "L'huile d'argan alimentaire est pressée à partir d'amandons légèrement torréfiés, d'où sa couleur ambrée et son goût de noisette grillée — le goût de l'amlou et des salades marocaines.",
        "overview": "L'huile d'argan alimentaire est obtenue en torréfiant les amandons avant pression mécanique, étape qui développe ses notes de noisette et de sésame. Comme l'huile cosmétique, elle est composée principalement d'acides gras insaturés (oléique et linoléique) et contient de la vitamine E et des stérols végétaux. C'est une huile d'assaisonnement à utiliser crue : salades, couscous, légumes grillés, fromage, pain, ou mélangée aux amandes grillées et au miel pour faire l'amlou. Ce n'est pas une huile de friture. L'étiquetage alimentaire et les éventuelles allégations nutritionnelles doivent respecter la réglementation du pays de destination.",
        "benefits": [
          {
            "title": "Saveur Torréfiée Unique",
            "description": "Des notes de noisette et de sésame grillés qui la distinguent de toute autre huile."
          },
          {
            "title": "Riche en Acides Gras Insaturés",
            "description": "Principalement acides oléique et linoléique, avec vitamine E et stérols naturellement présents."
          },
          {
            "title": "Origine Marocaine Authentique",
            "description": "Un produit emblématique du Souss, très apprécié en épicerie fine."
          },
          {
            "title": "Conditionnement Alimentaire",
            "description": "Bidons alimentaires et bouteilles en verre foncé qui la protègent de la lumière."
          }
        ],
        "applications": [
          "Épiceries fines",
          "Restaurants et cuisines d'hôtels",
          "Production d'amlou",
          "Coffrets gourmands"
        ],
        "packagingOptions": [
          {
            "title": "Bidons Vrac Alimentaires (5L à 25L)",
            "description": "Homologués contact alimentaire pour restaurateurs et transformateurs.",
            "moq": "5 Litres"
          },
          {
            "title": "Bouteilles Verre Marasca (250ml et 500ml)",
            "description": "Verre teinté protecteur avec bouchon verseur anti-goutte et étiquetage bilingue.",
            "moq": "50 Bouteilles"
          }
        ],
        "faq": [
          {
            "q": "L'huile est-elle chauffée pendant la cuisson ?",
            "a": "Non, c'est une huile de finition à déguster crue pour préserver ses arômes délicats et ses vitamines."
          }
        ],
        "moq": "Dès 5 Litres (Vrac) / 50 Bouteilles (OEM)",
        "shortExtraction": "Torréfié au feu de bois & pressé à froid",
        "shortOrigin": "Taroudant, Maroc",
        "specs": {
          "extraction": "Légère torréfaction artisanale au feu de bois des amandons suivie d'un pressage à froid",
          "origin": "Taroudant et Vallée du Souss, Maroc",
          "grade": "Extra Vierge Alimentaire Gastronomique (Acidité < 0,8%)",
          "certifications": "Certifié Sanitaire ONSSA, USDA Organic, ECOCERT Bio, ISO 22000 / HACCP",
          "shelfLife": "24 mois dans un endroit frais et sombre",
          "appearance": "Huile ambrée cuivrée au goût et parfum incomparables de noisette grillée"
        },
        "usage": [
          "À utiliser crue en filet sur salades, couscous, tajines ou légumes grillés.",
          "Mélanger aux amandes grillées et au miel pour préparer l'amlou.",
          "Ne pas utiliser pour la friture ou la cuisson à haute température."
        ],
        "precautions": [
          "Contient des amandons d'argan : prudence en cas d'allergie aux fruits à coque.",
          "Conserver bien fermée au frais et à l'abri de la lumière."
        ]
      },
      "ar": {
        "title": "زيت الأركان الغذائي البكر الممتاز بالجملة",
        "metaTitle": "زيت الأركان الغذائي بالجملة | أركان محمص",
        "metaDescription": "زيت أركان غذائي محمص من وادي سوس لمتاجر المنتجات الفاخرة والمطاعم، بالجملة من 5 لترات أو في قوارير بعلامة خاصة.",
        "badge": "درجة غذائية • لوز محمص تقليدي • وادي سوس",
        "subtitle": "زيت أركان غذائي بكر ممتاز معصور على البارد من لوز محمص",
        "lead": "يُعصر زيت الأركان الغذائي من لوز محمص قليلاً، ومن هنا لونه الكهرماني ونكهته المحمصة — طعم أملو والسلطات المغربية.",
        "overview": "يُحضّر زيت الأركان الغذائي بتحميص اللوز قبل العصر الميكانيكي، وهي خطوة تمنحه نكهة البندق والسمسم. مثل الزيت التجميلي، يتكون أساساً من أحماض دهنية غير مشبعة (الأوليك واللينوليك) ويحتوي على فيتامين E والستيرولات النباتية. هو زيت للتتبيل يُستعمل نيئاً على السلطات والكسكس والخضر المشوية والجبن والخبز، أو مع اللوز المحمص والعسل لتحضير أملو، وليس زيتاً للقلي. يجب أن يحترم التوسيم الغذائي وأي ادعاءات غذائية قوانين بلد الوجهة.",
        "benefits": [
          {
            "title": "نكهة محمصة مميزة",
            "description": "نكهات البندق والسمسم المحمص تميزه عن أي زيت آخر."
          },
          {
            "title": "غني بالأحماض الدهنية غير المشبعة",
            "description": "أساساً الأوليك واللينوليك، مع فيتامين E والستيرولات."
          },
          {
            "title": "أصل مغربي أصيل",
            "description": "منتج رمزي لمنطقة سوس مطلوب في متاجر المنتجات الفاخرة."
          },
          {
            "title": "تعبئة غذائية",
            "description": "عبوات غذائية وقوارير زجاج داكن تحميه من الضوء."
          }
        ],
        "applications": [
          "متاجر المنتجات الفاخرة",
          "المطاعم ومطابخ الفنادق",
          "تحضير أملو",
          "علب الهدايا"
        ],
        "packagingOptions": [
          {
            "title": "جالونات غذائية بالجملة (5 لتر و 25 لتر)",
            "description": "عبوات معتمدة للمطاعم والفنادق وشركات الصناعات الغذائية.",
            "moq": "5 لتر"
          },
          {
            "title": "قوارير زجاجية مربعة ماراسكا (250 مل و 500 مل)",
            "description": "زجاج داكن عازل للضوء مع سدادة صب مانعة للتسريب وملصق أنيق.",
            "moq": "50 قارورة"
          }
        ],
        "faq": [
          {
            "q": "ما الفرق بين زيت الأركان التجميلي والغذائي؟",
            "a": "الزيت التجميلي يُعصر من لوز نيء غير محمص ويكون بلون ذهبي فاتح ورائحة خفيفة، بينما الزيت الغذائي يُعصر من لوز محمص بعناية ليكتسب لوناً عنبرياً داكناً ونكهة بندق شهية."
          },
          {
            "q": "هل يصلح زيت الأركان للقلي والطبخ على درجات حرارة عالية؟",
            "a": "لا، زيت الأركان يُعتبر زيت إضافة ونكهة فاخرة يُضاف بعد انتهاء الطهي أو على الأطباق الباردة حتى لا يفقد قيمته الغذائية العالية."
          }
        ],
        "moq": "ابتداءً من 5 لتر (جملة) / 50 قارورة (OEM)",
        "shortExtraction": "تحميص هادئ على الحطب وعصر على البارد",
        "shortOrigin": "تارودانت، المغرب",
        "specs": {
          "extraction": "تحميص خفيف تقليدي للوز على نار هادئة متبوع بعصر ميكانيكي بارد وترسيب طبيعي",
          "origin": "تارودانت وسهل سوس، المملكة المغربية",
          "grade": "بكر ممتاز درجة طهي فاخرة (حموضة أقل من 0.8%)",
          "certifications": "مرخص من المكتب الوطني للسلامة الصحية (ONSSA)، إيكوسيرت، HACCP",
          "shelfLife": "24 شهراً في مكان بارد ومعتم",
          "appearance": "زيت عنبري نحاسي صافٍ بنكهة ورائحة البندق والسمسم المحمص الفاخرة"
        },
        "usage": [
          "يُستعمل نيئاً على السلطات والكسكس والطواجن والخضر المشوية.",
          "يُمزج مع اللوز المحمص والعسل لتحضير أملو.",
          "لا يُستعمل للقلي أو الطهي على حرارة عالية."
        ],
        "precautions": [
          "يحتوي على لوز الأركان؛ الحذر عند الحساسية من المكسرات.",
          "يُحفظ مغلقاً في مكان بارد ومظلم."
        ]
      },
      "es": {
        "title": "Aceite de argán alimentario tostado a granel",
        "metaTitle": "Aceite de Argán Alimentario al por Mayor | Argán Tostado",
        "metaDescription": "Aceite de argán culinario tostado del valle del Souss para tiendas gourmet y hostelería. A granel desde 5 L o en botellas de marca propia.",
        "badge": "Almendras tostadas • Aceite gourmet de acabado • Valle del Souss",
        "subtitle": "Aceite de almendra de argán tostada, prensado mecánicamente",
        "lead": "El aceite de argán alimentario se prensa con almendras ligeramente tostadas, de ahí su color ámbar y su sabor tostado a avellana: el sabor del amlou y de las ensaladas marroquíes.",
        "overview": "El aceite de argán alimentario se obtiene tostando las almendras antes del prensado mecánico, un paso que desarrolla sus notas de avellana y sésamo. Como el cosmético, está compuesto principalmente por ácidos grasos insaturados (oleico y linoleico) y contiene vitamina E y esteroles vegetales. Es un aceite de acabado para usar en crudo: ensaladas, cuscús, verduras asadas, queso o pan, o mezclado con almendras tostadas y miel para preparar amlou. No es un aceite para freír. El etiquetado alimentario y cualquier declaración nutricional deben cumplir la normativa del país de destino.",
        "benefits": [
          {
            "title": "Sabor tostado único",
            "description": "Notas de avellana y sésamo tostados que lo distinguen de cualquier otro aceite."
          },
          {
            "title": "Rico en ácidos grasos insaturados",
            "description": "Principalmente oleico y linoleico, con vitamina E y esteroles naturalmente presentes."
          },
          {
            "title": "Origen marroquí auténtico",
            "description": "Producto emblemático del Souss, muy apreciado en tiendas gourmet."
          },
          {
            "title": "Envase alimentario",
            "description": "Garrafas alimentarias y botellas de vidrio oscuro que lo protegen de la luz."
          }
        ],
        "applications": [
          "Tiendas gourmet y delicatessen",
          "Restaurantes y cocinas de hotel",
          "Elaboración de amlou",
          "Estuches gourmet"
        ],
        "usage": [
          "Usar en crudo, en un hilo sobre ensaladas, cuscús, tajines o verduras asadas.",
          "Mezclar con almendras tostadas y miel para preparar amlou.",
          "No usar para freír ni para cocinar a alta temperatura."
        ],
        "precautions": [
          "Contiene almendra de argán: precaución en caso de alergia a frutos secos.",
          "Conservar bien cerrado en lugar fresco y oscuro."
        ],
        "packagingOptions": [
          {
            "title": "Garrafas alimentarias (5 L y 25 L)",
            "description": "Envases certificados para la industria alimentaria, restauración y catering.",
            "moq": "5 litros"
          },
          {
            "title": "Botellas de vidrio oscuro (250 y 500 ml)",
            "description": "Botellas que protegen de la luz, con dosificador antigoteo y etiqueta personalizada.",
            "moq": "50 botellas"
          }
        ],
        "faq": [
          {
            "q": "¿Qué diferencia hay entre el argán alimentario y el cosmético?",
            "a": "El cosmético se prensa con almendras crudas; el alimentario con almendras tostadas, lo que le da un color más oscuro y su sabor característico."
          },
          {
            "q": "¿Se puede freír con aceite de argán?",
            "a": "No. Es un aceite de acabado; el calor intenso destruye su aroma. Úselo en crudo."
          }
        ],
        "moq": "Desde 5 L (granel) / 50 botellas (OEM)",
        "shortExtraction": "Almendras tostadas y prensadas",
        "shortOrigin": "Tarudant, Marruecos",
        "specs": {
          "extraction": "Tostado artesanal de las almendras seguido de prensado mecánico",
          "origin": "Tarudant y valle del Souss, Marruecos",
          "grade": "Grado alimentario virgen extra (acidez < 0,8 %)",
          "certifications": "ONSSA, USDA Organic, ECOCERT Organic, ISO 22000 / HACCP",
          "shelfLife": "24 meses en lugar fresco y oscuro",
          "appearance": "Aceite ámbar oscuro con aroma a avellana y sésamo tostados"
        }
      }
    },
    {
      "slug": "organic-jojoba-oil",
      "category": "oils",
      "image": "/image/organic-jojoba-oil.webp",
      "gallery": [
        "/image/organic-jojoba-oil.webp"
      ],
      "bestFor": "Face oils for combination skin, cleansing balms, carrier oil, beard and hair care",
      "formats": "1L, 5L, 25L HDPE jerrycans, 200L drums, or custom dropper bottles (30ml, 50ml, 100ml)",
      "moq": "5 Liters (Bulk) / 50 Units (Private Label)",
      "specs": {
        "inci": "Simmondsia Chinensis Seed Oil",
        "botanicalName": "Simmondsia chinensis (Link) C.K.Schneid.",
        "casNumber": "90045-98-0",
        "extraction": "Pure cold-pressed virgin extraction from golden desert jojoba seeds",
        "origin": "Confirmed per lot on the COA (owner to verify)",
        "grade": "100% Pure Golden Unrefined Cosmetic Grade",
        "certifications": "ECOCERT Organic, ISO 22716 GMP, COA & MSDS Laboratory Certified",
        "shelfLife": "36+ months (Extremely stable liquid wax esters that resist oxidation)",
        "appearance": "Bright clear golden yellow liquid with clean, faint characteristic wax aroma"
      },
      "en": {
        "title": "Pure Cold-Pressed Golden Jojoba Oil Bulk",
        "metaTitle": "Golden Jojoba Oil Wholesale | Cold-Pressed, Unrefined",
        "metaDescription": "Wholesale golden cold-pressed jojoba oil (Simmondsia chinensis) for face oils, cleansing balms and hair care. Bulk from 5 L or private label bottles.",
        "badge": "Golden Unrefined • Liquid Wax • Very Stable",
        "subtitle": "Virgin Cold-Pressed Simmondsia Chinensis Liquid Wax",
        "lead": "Jojoba 'oil' is in fact a liquid wax made of wax esters — a structure similar to part of human sebum. That is why it feels light, absorbs well and stays stable over time.",
        "overview": "Jojoba (Simmondsia chinensis) seeds are cold-pressed to obtain a golden liquid wax made mainly of long-chain wax esters. Wax esters are also a natural component of human sebum, which helps explain jojoba's comfortable, non-greasy feel on oily and combination skin. Its composition makes it unusually resistant to oxidation compared with most vegetable oils, so it is widely used as a stable carrier in face oils, cleansing balms, beard oils and hair serums. We supply the unrefined golden grade; it naturally becomes cloudy or solid below about 10 °C and returns to liquid at room temperature.",
        "benefits": [
          {
            "title": "Light, Non-Greasy Feel",
            "description": "Its wax-ester structure is similar to part of the skin's sebum, so it spreads easily and absorbs well."
          },
          {
            "title": "Suitable for Combination Skin",
            "description": "A comfortable choice for face oils on oily and combination skin types."
          },
          {
            "title": "Exceptional Oxidative Stability",
            "description": "Resists rancidity far better than most vegetable oils — an excellent carrier for active blends."
          },
          {
            "title": "Gentle Makeup Removal",
            "description": "Dissolves makeup and sunscreen in cleansing oils and balms."
          }
        ],
        "applications": [
          "Face oils for combination skin",
          "Cleansing oils and balms, makeup removers",
          "Carrier oil for essential oil blends",
          "Beard oils, scalp and hair serums"
        ],
        "packagingOptions": [
          {
            "title": "Bulk HDPE Containers (5L, 25L, 200L)",
            "description": "Heavy-duty containers for formulators and cosmetic brands.",
            "moq": "5 Liters"
          },
          {
            "title": "Private Label Glass Dropper Bottles (30ml, 50ml, 100ml)",
            "description": "Clear or amber bottles with tailored labeling, droppers, or spray pumps.",
            "moq": "50 Units"
          }
        ],
        "faq": [
          {
            "q": "What is the difference between Golden Jojoba and Clear Jojoba?",
            "a": "Golden Jojoba is 100% unrefined, virgin, and cold-pressed, retaining all its natural golden carotenoids and nutrients. Clear jojoba has undergone chemical bleaching and deodorization. We supply 100% pure unrefined Golden Grade."
          },
          {
            "q": "Does Jojoba oil solidify in cold temperatures?",
            "a": "Yes! Because it is technically a natural wax ester, pure jojoba oil naturally solidifies below approximately 10°C (50°F). It liquefies completely when brought to room temperature without any loss of quality."
          },
          {
            "q": "Is your jojoba grown in Morocco?",
            "a": "Jojoba is native to the Sonoran Desert and is cultivated in several arid regions. Please contact us for the confirmed origin of the current lot — it is stated on the COA."
          }
        ],
        "moq": "5 Liters (Bulk) / 50 Units (OEM)",
        "shortExtraction": "Virgin cold-pressed unrefined wax",
        "shortOrigin": "Origin stated on each lot COA",
        "specs": {
          "extraction": "Pure cold-pressed virgin extraction from golden desert jojoba seeds",
          "origin": "Confirmed per lot on the Certificate of Analysis",
          "grade": "100% Pure Golden Unrefined Cosmetic Grade",
          "certifications": "ECOCERT Organic, ISO 22716 GMP, COA & MSDS Laboratory Certified",
          "shelfLife": "36+ months (Extremely stable liquid wax esters)",
          "appearance": "Bright clear golden yellow liquid with clean, faint characteristic wax aroma"
        },
        "usage": [
          "Face: apply 2–3 drops to clean skin, alone or mixed with your moisturiser.",
          "Makeup removal: massage onto dry skin, then wipe with a warm damp cloth.",
          "Hair and scalp: a few drops on lengths or massaged into the scalp before washing."
        ],
        "precautions": [
          "For external use only. Patch-test before first use.",
          "May solidify in cold weather — this is normal and does not affect quality."
        ]
      },
      "fr": {
        "title": "Huile de Jojoba Dorée Pure Pressée à Froid en Vrac",
        "metaTitle": "Huile de Jojoba Dorée en Gros | Pressée à Froid",
        "metaDescription": "Huile de jojoba dorée non raffinée pour huiles visage, baumes démaquillants et soins capillaires. En vrac dès 5 L ou en flacons marque blanche.",
        "badge": "100% Pure & Vierge • Cire Biomimétique • Stabilité Remarquable",
        "subtitle": "Cire Liquide Pure Extraite de Graines de Simmondsia Chinensis",
        "lead": "L'« huile » de jojoba est en réalité une cire liquide composée d'esters de cire — une structure proche d'une partie du sébum humain. D'où sa légèreté, sa bonne pénétration et sa grande stabilité.",
        "overview": "Les graines de jojoba (Simmondsia chinensis) sont pressées à froid pour obtenir une cire liquide dorée composée principalement d'esters de cire à longue chaîne. Les esters de cire sont aussi un composant naturel du sébum humain, ce qui explique en partie le toucher confortable et non gras du jojoba sur les peaux mixtes à grasses. Sa composition la rend particulièrement résistante à l'oxydation, d'où son usage comme base stable dans les huiles visage, baumes démaquillants, huiles à barbe et sérums capillaires. Nous fournissons la qualité dorée non raffinée ; elle se fige naturellement en dessous d'environ 10 °C.",
        "benefits": [
          {
            "title": "Toucher Léger, Non Gras",
            "description": "Sa structure d'esters de cire est proche d'une partie du sébum : elle s'étale et pénètre facilement."
          },
          {
            "title": "Adaptée aux Peaux Mixtes",
            "description": "Un choix confortable pour les huiles visage des peaux mixtes à grasses."
          },
          {
            "title": "Stabilité Exceptionnelle",
            "description": "Rancit beaucoup moins que la plupart des huiles végétales."
          },
          {
            "title": "Démaquillage Doux",
            "description": "Dissout maquillage et écran solaire dans les huiles et baumes démaquillants."
          }
        ],
        "applications": [
          "Huiles visage pour peaux mixtes",
          "Huiles et baumes démaquillants",
          "Huile support pour huiles essentielles",
          "Huiles à barbe, soins du cuir chevelu et des cheveux"
        ],
        "packagingOptions": [
          {
            "title": "Bidons Vrac (5L à 200L)",
            "description": "Conditionnement professionnel sécurisé pour la fabrication cosmétique.",
            "moq": "5 Litres"
          },
          {
            "title": "Marque Blanche Flacons Pipette (30ml à 100ml)",
            "description": "Flacons verre ambré ou transparents avec bouchon pipette personnalisé.",
            "moq": "50 Flacons"
          }
        ],
        "faq": [
          {
            "q": "L'huile se fige-t-elle au froid ?",
            "a": "Oui, étant une cire liquide naturelle, elle se fige naturellement sous 10°C et redevient parfaitement liquide à température ambiante sans altération de ses propriétés."
          }
        ],
        "moq": "Dès 5 Litres (Vrac) / 50 Flacons (OEM)",
        "shortExtraction": "Cire liquide vierge pressée à froid",
        "shortOrigin": "Terroirs Désertiques du Maroc",
        "specs": {
          "extraction": "Extraction mécanique à froid de graines de jojoba doré du désert",
          "origin": "Terroirs désertiques ensoleillés du Maroc",
          "grade": "100% Pure Dorée Non Raffinée Grade Cosmétique",
          "certifications": "ECOCERT Bio, ISO 22716 BPF, Certifié en Laboratoire (CoA & FDS)",
          "shelfLife": "36 mois et plus (Cire liquide naturellement très stable)",
          "appearance": "Liquide limpide jaune doré éclatant à l'odeur très discrète et neutre"
        },
        "usage": [
          "Visage : 2 à 3 gouttes sur peau propre, seule ou mélangée à la crème.",
          "Démaquillage : masser sur peau sèche puis retirer avec un linge tiède humide.",
          "Cheveux : quelques gouttes sur les longueurs ou en massage du cuir chevelu avant shampooing."
        ],
        "precautions": [
          "Usage externe uniquement. Faire un test cutané.",
          "Peut se figer par temps froid : c'est normal et sans effet sur la qualité."
        ]
      },
      "ar": {
        "title": "زيت الجوجوبا الذهبي النقي المعصور على البارد بالجملة",
        "metaTitle": "زيت الجوجوبا الذهبي بالجملة | معصور على البارد",
        "metaDescription": "زيت جوجوبا ذهبي غير مكرر لزيوت الوجه ومزيلات المكياج والعناية بالشعر، بالجملة من 5 لترات أو بعلامة خاصة.",
        "badge": "ذهبي نقي 100% • شمع سائل حيوي • ثبات استثنائي ضد الأكسدة",
        "subtitle": "شمع سائل بكر معصور على البارد من بذور الجوجوبا الطبيعية",
        "lead": "«زيت» الجوجوبا هو في الحقيقة شمع سائل مكوّن من استرات الشمع — بنية قريبة من جزء من دهون البشرة الطبيعية. لذلك يتميز بخفته وامتصاصه الجيد وثباته.",
        "overview": "تُعصر بذور الجوجوبا (Simmondsia chinensis) على البارد للحصول على شمع سائل ذهبي يتكون أساساً من استرات الشمع طويلة السلسلة. وتوجد استرات الشمع أيضاً في دهون البشرة الطبيعية، ما يفسر ملمسه المريح غير الدهني على البشرة المختلطة والدهنية. تركيبته تجعله مقاوماً للتأكسد بدرجة كبيرة مقارنة بمعظم الزيوت النباتية، لذا يُستعمل كقاعدة ثابتة في زيوت الوجه ومزيلات المكياج وزيوت اللحية وسيرومات الشعر. نوفر النوع الذهبي غير المكرر، ويتجمد طبيعياً تحت 10 درجات مئوية تقريباً.",
        "benefits": [
          {
            "title": "ملمس خفيف غير دهني",
            "description": "بنيته قريبة من جزء من دهون البشرة فينتشر ويمتص بسهولة."
          },
          {
            "title": "مناسب للبشرة المختلطة",
            "description": "خيار مريح لزيوت الوجه للبشرة المختلطة والدهنية."
          },
          {
            "title": "ثبات استثنائي",
            "description": "يقاوم التزنخ أكثر بكثير من معظم الزيوت النباتية."
          },
          {
            "title": "إزالة لطيفة للمكياج",
            "description": "يذيب المكياج وواقي الشمس في الزيوت والبلسم المنظف."
          }
        ],
        "applications": [
          "زيوت الوجه للبشرة المختلطة",
          "زيوت وبلسم إزالة المكياج",
          "زيت حامل للزيوت العطرية",
          "زيوت اللحية والعناية بالشعر وفروة الرأس"
        ],
        "packagingOptions": [
          {
            "title": "جالونات وبراميل بالجملة (5 لتر إلى 200 لتر)",
            "description": "عبوات صناعية مخصصة لمعامل ومصانع المستحضرات التجميلية.",
            "moq": "5 لتر"
          },
          {
            "title": "قوارير قطارة مخصصة لعلامتكم التجارية (30 مل إلى 100 مل)",
            "description": "قوارير زجاجية بأشكال متنوعة مع قطارات وطباعة فاخرة لشعاركم.",
            "moq": "50 عبوة"
          }
        ],
        "faq": [
          {
            "q": "ما الفرق بين الجوجوبا الذهبي النقي والجوجوبا المكرر الشفاف؟",
            "a": "الجوجوبا الذهبي غير مكرر ومعصور على البارد ويحتفظ بكامل المعادن والفيتامينات واللون الذهبي، بينما الشفاف خضع للتبييض الكيميائي. نحن نوفر الذهبي البكر 100%."
          },
          {
            "q": "هل يتجمد زيت الجوجوبا في الشتاء أو درجات الحرارة المنخفضة؟",
            "a": "نعم! لكونه شمعاً سائلاً، يتجمد طبيعياً تحت درجة حرارة 10 درجات مئوية، ويعود سائلاً تماماً في حرارة الغرفة دون أن تتأثر جودته مطلقاً."
          }
        ],
        "moq": "ابتداءً من 5 لتر (جملة) / 50 عبوة (OEM)",
        "shortExtraction": "عصر أول بكر لشمع الجوجوبا الذهبي",
        "shortOrigin": "أراضي المغرب الصحراوية",
        "specs": {
          "extraction": "عصر ميكانيكي نقي على البارد لبذور شجيرات الجوجوبا الصحراوية الذهبية",
          "origin": "الأراضي الصحراوية المشمسة، المملكة المغربية",
          "grade": "ذهبي نقي وغير مكرر 100% درجة تجميلية ممتازة",
          "certifications": "إيكوسيرت العضوية، معايير ISO 22716، تحاليل مخبرية COA و MSDS",
          "shelfLife": "أكثر من 36 شهراً (شمع نباتي فائق الثبات والمقاومة للتأكسد)",
          "appearance": "سائل أصفر ذهبي براق عديم الشوائب برائحة شمعية طبيعية خفيفة جداً"
        },
        "usage": [
          "الوجه: 2–3 قطرات على بشرة نظيفة وحده أو مع المرطب.",
          "إزالة المكياج: دلّك على بشرة جافة ثم امسح بقطعة قماش دافئة ومبللة.",
          "الشعر: بضع قطرات على الأطراف أو تدليك فروة الرأس قبل الغسل."
        ],
        "precautions": [
          "للاستعمال الخارجي فقط مع اختبار مسبق.",
          "قد يتجمد في البرد، وهذا طبيعي ولا يؤثر على الجودة."
        ]
      },
      "es": {
        "title": "Aceite de jojoba dorado prensado en frío a granel",
        "metaTitle": "Aceite de Jojoba Dorado al por Mayor | Prensado en Frío",
        "metaDescription": "Aceite de jojoba dorado sin refinar (Simmondsia chinensis) para aceites faciales, bálsamos desmaquillantes y cuidado capilar. A granel desde 5 L.",
        "badge": "Dorado sin refinar • Cera líquida • Muy estable",
        "subtitle": "Cera líquida virgen de Simmondsia chinensis prensada en frío",
        "lead": "El «aceite» de jojoba es en realidad una cera líquida formada por ésteres de cera, una estructura parecida a parte del sebo humano. Por eso resulta ligero, se absorbe bien y es muy estable.",
        "overview": "Las semillas de jojoba (Simmondsia chinensis) se prensan en frío para obtener una cera líquida dorada compuesta principalmente por ésteres de cera de cadena larga. Los ésteres de cera también forman parte del sebo humano, lo que explica en parte su tacto cómodo y no graso en pieles mixtas y grasas. Su composición la hace muy resistente a la oxidación, por lo que se usa como base estable en aceites faciales, bálsamos desmaquillantes, aceites de barba y sérums capilares. Suministramos la calidad dorada sin refinar; se solidifica de forma natural por debajo de unos 10 °C.",
        "benefits": [
          {
            "title": "Tacto ligero y no graso",
            "description": "Su estructura de ésteres de cera se parece a parte del sebo: se extiende y se absorbe fácilmente."
          },
          {
            "title": "Adecuado para pieles mixtas",
            "description": "Una opción cómoda para aceites faciales de pieles mixtas y grasas."
          },
          {
            "title": "Estabilidad excepcional",
            "description": "Se enrancia mucho menos que la mayoría de los aceites vegetales."
          },
          {
            "title": "Desmaquillado suave",
            "description": "Disuelve maquillaje y protector solar en aceites y bálsamos limpiadores."
          }
        ],
        "applications": [
          "Aceites faciales para pieles mixtas",
          "Aceites y bálsamos desmaquillantes",
          "Aceite portador para aceites esenciales",
          "Aceites de barba y cuidado capilar"
        ],
        "usage": [
          "Rostro: 2–3 gotas sobre la piel limpia, solo o mezclado con la crema.",
          "Desmaquillado: masajear sobre la piel seca y retirar con un paño tibio húmedo.",
          "Cabello: unas gotas en medios y puntas o masaje en el cuero cabelludo antes del lavado."
        ],
        "precautions": [
          "Solo para uso externo. Hacer una prueba cutánea.",
          "Puede solidificarse con el frío; es normal y no afecta a la calidad."
        ],
        "packagingOptions": [
          {
            "title": "Envases de HDPE (5, 25 y 200 L)",
            "description": "Envases resistentes para formuladores y marcas.",
            "moq": "5 litros"
          },
          {
            "title": "Frascos cuentagotas de marca propia (30, 50 y 100 ml)",
            "description": "Vidrio transparente o ámbar con etiqueta, cuentagotas o pulverizador.",
            "moq": "50 unidades"
          }
        ],
        "faq": [
          {
            "q": "¿Qué diferencia hay entre jojoba dorada y transparente?",
            "a": "La dorada es virgen y sin refinar; la transparente ha sido refinada y desodorizada. Suministramos la calidad dorada."
          },
          {
            "q": "¿Se solidifica con el frío?",
            "a": "Sí, por debajo de unos 10 °C. Vuelve a ser líquida a temperatura ambiente sin pérdida de calidad."
          }
        ],
        "moq": "Desde 5 L (granel) / 50 unidades (OEM)",
        "shortExtraction": "Cera virgen prensada en frío, sin refinar",
        "shortOrigin": "Origen indicado en el COA del lote",
        "specs": {
          "extraction": "Prensado en frío de semillas de jojoba, sin refinar",
          "origin": "Origen confirmado en el COA de cada lote",
          "grade": "Grado cosmético dorado sin refinar",
          "certifications": "ECOCERT Organic, ISO 22716 BPF, COA y FDS",
          "shelfLife": "36 meses o más (ésteres de cera muy estables)",
          "appearance": "Líquido amarillo dorado con un ligero olor característico"
        }
      }
    },
    {
      "slug": "tbrima-powder",
      "category": "powders",
      "image": "/image/moroccan-tabrima-herbal-powder.webp",
      "gallery": [
        "/image/moroccan-tabrima-herbal-powder.webp"
      ],
      "bestFor": "Hammam body rituals, bridal spa packages, herbal body scrubs",
      "formats": "1kg, 5kg, 25kg bulk bags, or customized retail jars/pouches (100g, 250g, 500g)",
      "moq": "5 kg (Bulk) / 50 Jars (Private Label)",
      "specs": {
        "inci": "Lavandula Angustifolia, Rosmarinus Officinalis, Matricaria Chamomilla, Rosa Damascena, Lawsonia Inermis & Herbal Blend",
        "botanicalName": "Artisanal Moroccan Hammam Multi-Herbal Complex",
        "casNumber": "N/A (Multi-Herb Botanical Blend)",
        "extraction": "Sun-dried wild Moroccan herbs, crushed and sieved into aromatic exfoliating powder",
        "origin": "Marrakesh, Atlas Mountains & Fez, Morocco",
        "grade": "100% Natural Royal Hammam Grade",
        "certifications": "ISO 22716 GMP, Lab Tested for Heavy Metals & Microbiology, COA Compliant",
        "shelfLife": "36 months stored dry in airtight packaging",
        "appearance": "Fine olive-green herbal powder with an intoxicating authentic Moroccan botanical fragrance"
      },
      "en": {
        "title": "Authentic Moroccan Hammam Tbrima Herbal Blend Wholesale",
        "metaTitle": "Moroccan Tbrima Powder Wholesale | Hammam Herbal Blend",
        "metaDescription": "Wholesale Moroccan tbrima (tabrima), a traditional hammam blend of dried herbs and flowers for body scrubs and spa rituals. Bulk from 5 kg.",
        "badge": "Traditional Hammam Blend • Dried Herbs & Flowers • Spa Grade",
        "subtitle": "Traditional Moroccan Multi-Herbal Body Peeling & Glow Complex",
        "lead": "Tbrima (or tabrima) is a traditional Moroccan blend of dried aromatic herbs and flowers used in the hammam, especially before weddings, to gently exfoliate and scent the skin.",
        "overview": "Tbrima is a fine herbal powder prepared from a mix of sun-dried aromatic plants and flowers — typically including rose petals, lavender, rosemary, chamomile and other herbs, depending on the family recipe. In the hammam it is mixed with black soap, water or rose water and massaged over warm skin before rinsing and using the kessa glove. The fine plant particles add a gentle exfoliating effect and leave a herbal scent on the skin. It is a strong product for spas and private label brands telling the story of Moroccan bridal and hammam traditions. Because recipes vary, we provide the exact botanical composition of each lot for your ingredient list.",
        "benefits": [
          {
            "title": "Gentle Herbal Exfoliation",
            "description": "Fine plant particles help smooth the skin when massaged in during the hammam."
          },
          {
            "title": "Natural Herbal Scent",
            "description": "Leaves a soft aromatic fragrance from rose, lavender and other herbs."
          },
          {
            "title": "Complements Black Soap",
            "description": "Traditionally mixed with savon beldi before the kessa glove step."
          },
          {
            "title": "Heritage Storytelling",
            "description": "Linked to Moroccan bridal hammam traditions — a strong narrative for spa menus and gift sets."
          }
        ],
        "applications": [
          "Hammam body rituals in spas",
          "Bridal and pre-wedding hammam packages",
          "Herbal body scrubs and masks",
          "Private label powder jars and pouches"
        ],
        "packagingOptions": [
          {
            "title": "Bulk Moisture-Proof Bags (5kg & 25kg)",
            "description": "Airtight lined bags for spa centers and repackagers.",
            "moq": "5 kg"
          },
          {
            "title": "Branded Cosmetic Jars & Stand-up Pouches (150g - 500g)",
            "description": "Kraft pouches or PET jars with waterproof labels and branding.",
            "moq": "50 Units"
          }
        ],
        "faq": [
          {
            "q": "What herbs are included in your authentic Tbrima blend?",
            "a": "Our formulation contains 14 hand-selected herbs: Damask rose petals, wild lavender, rosemary, chamomile, henna leaves, sidr, basil, thyme, and Atlas herbs according to ancestral recipes."
          },
          {
            "q": "Will the henna in Tbrima stain the skin permanently?",
            "a": "No! The small amount of neutral henna used in body Tbrima is specially balanced so it does not stain skin orange or brown when rinsed off with warm water after 10-15 minutes."
          },
          {
            "q": "What exactly is in your tbrima?",
            "a": "Tbrima recipes vary by region and family. We share the botanical composition of each lot so you can build an accurate INCI list for your labels."
          }
        ],
        "moq": "5 kg (Bulk) / 50 Jars (OEM)",
        "shortExtraction": "Sun-dried 14 herbs hand-blended",
        "shortOrigin": "Marrakesh & Atlas, Morocco",
        "specs": {
          "extraction": "Sun-dried wild Moroccan herbs, crushed and sieved into aromatic powder",
          "origin": "Marrakesh, Atlas Mountains & Fez, Morocco",
          "grade": "100% Natural Royal Hammam Grade",
          "certifications": "ISO 22716 GMP, Lab Tested for Heavy Metals & Microbiology, COA Compliant",
          "shelfLife": "36 months stored dry in airtight packaging",
          "appearance": "Fine olive-green herbal powder with authentic Moroccan botanical fragrance"
        },
        "usage": [
          "Mix 2–3 tablespoons with black soap, water or rose water to form a paste.",
          "Massage over warm, damp skin and leave for 5–10 minutes.",
          "Rinse, then use the kessa glove if desired. Once a week."
        ],
        "precautions": [
          "Patch-test before first use, especially if you are allergic to any plant in the blend.",
          "Some recipes contain henna leaf: check the composition of the lot if you need a henna-free blend.",
          "Avoid the face and eye area."
        ]
      },
      "fr": {
        "title": "Tbrima Marocaine Authentique pour Hammam en Gros",
        "metaTitle": "Tbrima Marocaine en Gros | Mélange d'Herbes pour Hammam",
        "metaDescription": "Tbrima (tabrima), mélange traditionnel d'herbes et de fleurs séchées pour gommages et rituels hammam. En vrac dès 5 kg ou en marque blanche.",
        "badge": "14 Plantes Marocaines • Secret de Mariée Royale • Qualité Spa",
        "subtitle": "Complexe Botanique Traditionnel de Plantes Exfoliantes pour le Corps",
        "lead": "La tbrima (ou tabrima) est un mélange marocain traditionnel d'herbes et de fleurs séchées utilisé au hammam, notamment avant le mariage, pour exfolier doucement et parfumer la peau.",
        "overview": "La tbrima est une poudre fine préparée à partir de plantes aromatiques et de fleurs séchées au soleil — souvent pétales de rose, lavande, romarin, camomille et d'autres herbes selon la recette familiale. Au hammam, on la mélange au savon noir, à l'eau ou à l'eau de rose et on la masse sur la peau chaude avant de rincer et de passer le gant de kessa. Les fines particules végétales apportent une exfoliation douce et laissent un parfum herbacé. Les recettes variant, nous fournissons la composition botanique exacte de chaque lot pour votre liste INCI.",
        "benefits": [
          {
            "title": "Exfoliation Végétale Douce",
            "description": "Les fines particules végétales aident à lisser la peau lors du massage au hammam."
          },
          {
            "title": "Parfum Herbacé Naturel",
            "description": "Laisse un doux parfum de rose, lavande et autres herbes."
          },
          {
            "title": "Complément du Savon Noir",
            "description": "Traditionnellement mélangée au savon beldi avant le gant de kessa."
          },
          {
            "title": "Récit du Patrimoine",
            "description": "Liée aux traditions du hammam de mariée — un récit fort pour les spas et coffrets."
          }
        ],
        "applications": [
          "Rituels hammam en spa",
          "Forfaits hammam de mariée",
          "Gommages et masques corps aux plantes",
          "Pots et sachets en marque blanche"
        ],
        "packagingOptions": [
          {
            "title": "Sacs Vrac Hermétiques (5kg et 25kg)",
            "description": "Conditionnement protecteur pour spas et centres de bien-être.",
            "moq": "5 kg"
          },
          {
            "title": "Pots et Sachets Marque Blanche (150g à 500g)",
            "description": "Pots ou sachets kraft zippés avec votre logo et conseils d'utilisation.",
            "moq": "50 Pièces"
          }
        ],
        "faq": [
          {
            "q": "La Tbrima colore-t-elle la peau ?",
            "a": "Non, les herbes sont rigoureusement dosées pour agir sur l'exfoliation sans laisser de coloration après rinçage à l'eau tiède."
          }
        ],
        "moq": "Dès 5 kg (Vrac) / 50 Pots (OEM)",
        "shortExtraction": "14 plantes sauvages séchées & broyées",
        "shortOrigin": "Marrakech & Atlas, Maroc",
        "specs": {
          "extraction": "Mélange artisanal de 14 plantes et fleurs sauvages séchées au soleil et tamisées",
          "origin": "Marrakech, jbel Atlas et Fès, Maroc",
          "grade": "100% Naturel Qualité Hammam Royal",
          "certifications": "Norme ISO 22716 BPF, Testé sans métaux lourds ni germes, Conforme CoA",
          "shelfLife": "36 mois dans un emballage hermétique étanche",
          "appearance": "Poudre végétale vert olive au parfum floral et aromatique envoûtant"
        },
        "usage": [
          "Mélanger 2 à 3 cuillères à soupe avec du savon noir, de l'eau ou de l'eau de rose.",
          "Masser sur la peau chaude et humide, laisser poser 5 à 10 minutes.",
          "Rincer puis passer le gant de kessa si souhaité. Une fois par semaine."
        ],
        "precautions": [
          "Faire un test cutané, notamment en cas d'allergie à l'une des plantes.",
          "Certaines recettes contiennent des feuilles de henné : vérifier la composition du lot.",
          "Éviter le visage et le contour des yeux."
        ]
      },
      "ar": {
        "title": "التبريمة المغربية الملكية للأعشاب بالجملة",
        "metaTitle": "التبريمة المغربية بالجملة | خلطة أعشاب الحمام",
        "metaDescription": "التبريمة، خليط تقليدي من الأعشاب والزهور المجففة لمقشرات وطقوس الحمام، بالجملة من 5 كغ أو بعلامة خاصة.",
        "badge": "14 عشبة مغربية • سر العروس الملكية • عطرية فاخرة للسبا",
        "subtitle": "الخلطة المغربية التراثية من الأعشاب الطبيعية لتقشير الجسم وتعطيره",
        "lead": "التبريمة خليط مغربي تقليدي من الأعشاب والزهور المجففة يُستعمل في الحمام، خاصة قبل الأعراس، لتقشير البشرة بلطف وتعطيرها.",
        "overview": "التبريمة مسحوق ناعم من نباتات عطرية وزهور مجففة تحت الشمس — غالباً بتلات الورد والخزامى وإكليل الجبل والبابونج وأعشاب أخرى حسب الوصفة العائلية. في الحمام تُمزج بالصابون البلدي أو الماء أو ماء الورد وتُدلّك على البشرة الدافئة قبل الشطف واستعمال الكيسة. تمنح الجزيئات النباتية الدقيقة تقشيراً لطيفاً ورائحة عشبية. ولأن الوصفات تختلف، نوفر التركيبة النباتية الدقيقة لكل دفعة لقائمة المكونات.",
        "benefits": [
          {
            "title": "تقشير نباتي لطيف",
            "description": "الجزيئات النباتية الدقيقة تساعد على تنعيم البشرة أثناء التدليك."
          },
          {
            "title": "رائحة عشبية طبيعية",
            "description": "تترك عطراً ناعماً من الورد والخزامى وأعشاب أخرى."
          },
          {
            "title": "مكمل للصابون البلدي",
            "description": "تُمزج تقليدياً بالصابون البلدي قبل الكيسة."
          },
          {
            "title": "حكاية من التراث",
            "description": "مرتبطة بحمام العروس المغربي، قصة قوية للمنتجعات وعلب الهدايا."
          }
        ],
        "applications": [
          "طقوس الحمام في المنتجعات",
          "باقات حمام العروس",
          "مقشرات وأقنعة الجسم بالأعشاب",
          "علب وأكياس بعلامة خاصة"
        ],
        "packagingOptions": [
          {
            "title": "أكياس عازلة للرطوبة بالجملة (5 كغ و 25 كغ)",
            "description": "تغليف محكم يحفظ الزيوت العطرية للمنتج مخصص للسبا والموزعين.",
            "moq": "5 كغ"
          },
          {
            "title": "أكياس كرافت أو علب فاخرة لعلامتكم الخاصة (150 غ إلى 500 غ)",
            "description": "أوعية أو أكياس بسحاب مجهزة بملصقات أنيقة وطريقة الاستخدام.",
            "moq": "50 عبوة"
          }
        ],
        "faq": [
          {
            "q": "ما هي الأعشاب المكونة للتبريمة المغربية الأصلية؟",
            "a": "تضم خلطتنا 14 عشبة مغربية منتقاة: الورد البلدي، الخزامى الفاسية، إكليل الجبل (الريحان)، البابونج، أوراق السدر، الحناء الطبيعية، الداد وغيرها وفق المقادير التراثية المتوازنة."
          },
          {
            "q": "هل تصبغ التبريمة لون الجلد؟",
            "a": "كلا، نسبة المكونات مدروسة بدقة لتعطي فوائد التقشير والتفتيح دون ترك أي لون على الجسم بعد الشطف بالماء والصابون."
          }
        ],
        "moq": "ابتداءً من 5 كغ (جملة) / 50 عبوة (OEM)",
        "shortExtraction": "14 عشبة وزهرة برية مجففة شمسياً ومطحونة",
        "shortOrigin": "مراكش وجبال الأطلس، المغرب",
        "specs": {
          "extraction": "خلطة تقليدية تضم 14 عشبة وزهرة أطلسية مجففة شمسياً ومطحونة بعناية وفق الوصفة الملكية",
          "origin": "مراكش، جبال الأطلس وفاس، المملكة المغربية",
          "grade": "طبيعي 100% درجة حمام ملكي وعرائس",
          "certifications": "مطابق لـ ISO 22716، فحص مخبري للميكروبيولوجيا والمعادن، شهادة COA",
          "shelfLife": "36 شهراً عند الحفظ في عبوة محكمة الإغلاق بعيداً عن الرطوبة",
          "appearance": "مسحوق عشبي بلون أخضر زيتوني ناعم برائحة عطرية زكية تملأ المكان"
        },
        "usage": [
          "امزج 2–3 ملاعق كبيرة مع الصابون البلدي أو الماء أو ماء الورد.",
          "دلّك البشرة الدافئة والمبللة واتركها 5–10 دقائق.",
          "اشطف ثم استعمل الكيسة إن رغبت. مرة في الأسبوع."
        ],
        "precautions": [
          "اختبار على الجلد مسبقاً خاصة عند الحساسية من أحد النباتات.",
          "بعض الوصفات تحتوي على أوراق الحناء؛ تحقق من تركيبة الدفعة.",
          "تجنب الوجه ومحيط العين."
        ]
      },
      "es": {
        "title": "Tbrima marroquí: mezcla de hierbas para hammam al por mayor",
        "metaTitle": "Polvo de Tbrima Marroquí al por Mayor | Hierbas de Hammam",
        "metaDescription": "Tbrima (tabrima) marroquí, mezcla tradicional de hierbas y flores secas para exfoliantes corporales y rituales de hammam. A granel desde 5 kg.",
        "badge": "Mezcla tradicional de hammam • Hierbas y flores • Calidad spa",
        "subtitle": "Mezcla tradicional de plantas aromáticas para el hammam",
        "lead": "La tbrima (o tabrima) es una mezcla tradicional marroquí de hierbas y flores secas que se usa en el hammam, sobre todo antes de las bodas, para exfoliar suavemente y perfumar la piel.",
        "overview": "La tbrima es un polvo fino preparado con plantas aromáticas y flores secadas al sol: suelen incluir pétalos de rosa, lavanda, romero, manzanilla y otras hierbas según la receta familiar. En el hammam se mezcla con jabón negro, agua o agua de rosas y se masajea sobre la piel caliente antes de aclarar y pasar el guante kessa. Las partículas vegetales aportan una exfoliación suave y un aroma herbáceo. Como las recetas varían, facilitamos la composición botánica exacta de cada lote para su lista INCI.",
        "benefits": [
          {
            "title": "Exfoliación vegetal suave",
            "description": "Las partículas vegetales ayudan a alisar la piel durante el masaje."
          },
          {
            "title": "Aroma herbáceo natural",
            "description": "Deja un suave perfume a rosa, lavanda y otras hierbas."
          },
          {
            "title": "Complemento del jabón negro",
            "description": "Se mezcla tradicionalmente con savon beldi antes del guante kessa."
          },
          {
            "title": "Relato del patrimonio",
            "description": "Vinculada a la tradición del hammam nupcial: un relato potente para spas y estuches."
          }
        ],
        "applications": [
          "Rituales de hammam en spas",
          "Paquetes de hammam nupcial",
          "Exfoliantes y mascarillas corporales de hierbas",
          "Tarros y bolsas de marca propia"
        ],
        "usage": [
          "Mezclar 2–3 cucharadas con jabón negro, agua o agua de rosas.",
          "Masajear sobre la piel caliente y húmeda y dejar 5–10 minutos.",
          "Aclarar y pasar el guante kessa si se desea. Una vez por semana."
        ],
        "precautions": [
          "Hacer una prueba cutánea, sobre todo en caso de alergia a alguna planta.",
          "Algunas recetas contienen hoja de henna: compruebe la composición del lote.",
          "Evitar el rostro y el contorno de ojos."
        ],
        "packagingOptions": [
          {
            "title": "Bolsas a granel herméticas (5 y 25 kg)",
            "description": "Bolsas con barrera a la humedad para spas y reenvasadores.",
            "moq": "5 kg"
          },
          {
            "title": "Tarros y bolsas de pie con marca (150–500 g)",
            "description": "Bolsas kraft o tarros de PET con etiqueta resistente al agua.",
            "moq": "50 unidades"
          }
        ],
        "faq": [
          {
            "q": "¿Qué contiene exactamente su tbrima?",
            "a": "Las recetas varían según la región y la familia. Compartimos la composición botánica de cada lote para que pueda elaborar una lista INCI exacta."
          },
          {
            "q": "¿La henna de la tbrima mancha la piel?",
            "a": "Si el lote contiene henna, la cantidad es pequeña y se aclara tras 5–10 minutos; si necesita una mezcla sin henna, indíquenoslo."
          }
        ],
        "moq": "Desde 5 kg (granel) / 50 tarros (OEM)",
        "shortExtraction": "Hierbas secadas al sol y mezcladas a mano",
        "shortOrigin": "Marrakech y Atlas, Marruecos",
        "specs": {
          "extraction": "Hierbas y flores aromáticas secadas al sol, molidas y tamizadas",
          "origin": "Marrakech, Atlas y Fez, Marruecos",
          "grade": "Natural, calidad hammam",
          "certifications": "ISO 22716 BPF, análisis de metales pesados y microbiología, COA",
          "shelfLife": "36 meses en envase hermético y seco",
          "appearance": "Polvo fino verde oliva con aroma herbáceo"
        }
      }
    },
    {
      "slug": "sidr-powder",
      "category": "powders",
      "image": "/image/moroccan-sidr-leaf-powder.webp",
      "gallery": [
        "/image/moroccan-sidr-leaf-powder.webp"
      ],
      "bestFor": "Natural powder shampoos, hair and scalp masks, hammam hair-care sets",
      "formats": "1kg, 5kg, 25kg bulk bags, or branded retail jars/pouches (100g, 200g)",
      "moq": "5 kg (Bulk) / 50 Units (Private Label)",
      "specs": {
        "inci": "Ziziphus Spina-Christi Leaf Powder",
        "botanicalName": "Ziziphus spina-christi (L.) Desf.",
        "casNumber": "N/A (Pure Botanical Leaf)",
        "extraction": "Sun-dried wild Moroccan Sidr leaves, finely ground and sieved into silky green powder",
        "origin": "Souss Valley & Southern Morocco",
        "grade": "100% Pure Cosmetic Botanical Grade",
        "certifications": "Lab Tested for Purity & Heavy Metals, ISO 22716, 100% Pure & Additive-Free",
        "shelfLife": "36 months stored dry in a cool, dark location",
        "appearance": "Ultra-fine vibrant green powder with a gentle earthy, herbaceous aroma; foams naturally when mixed with water"
      },
      "en": {
        "title": "Pure Moroccan Sidr Leaf Powder (Ziziphus) Wholesale",
        "metaTitle": "Moroccan Sidr Powder Wholesale | Ziziphus Leaf Powder",
        "metaDescription": "Wholesale sidr (Ziziphus spina-christi) leaf powder, a traditional saponin-rich hair wash for natural and no-poo hair care. Bulk from 5 kg.",
        "badge": "Ziziphus Leaf Powder • Natural Saponins • Traditional Hair Wash",
        "subtitle": "Natural Moroccan Ziziphus Spina-Christi Leaf Powder",
        "lead": "Sidr is the powdered leaf of the jujube tree (Ziziphus spina-christi). Whisked with warm water it releases a light, natural foam that has been used for generations to wash hair gently.",
        "overview": "Sidr leaves contain natural saponins — plant compounds that produce a light foam in water and help lift sebum and dirt. Dried and finely ground, the leaves become a green powder used across North Africa and the Middle East as a gentle hair and scalp wash, as a hair mask and occasionally as a face mask. Unlike henna, sidr does not dye the hair, so it suits light, grey and coloured hair. For brands, sidr fits natural and 'no-poo' hair care lines, sulfate-free powder shampoos and traditional hammam sets.",
        "benefits": [
          {
            "title": "Gentle Natural Cleansing",
            "description": "Natural saponins create a light foam that cleanses hair and scalp without synthetic surfactants."
          },
          {
            "title": "Softer, Shinier Hair",
            "description": "Used as a wash or mask, it leaves hair soft and with natural shine."
          },
          {
            "title": "Colour-Neutral",
            "description": "Contains no dye: suitable for blonde, grey and coloured hair."
          },
          {
            "title": "Versatile Hair Mask Base",
            "description": "Combines well with ghassoul, rose water or oils in traditional hair masks."
          }
        ],
        "applications": [
          "Powder shampoos and 'no-poo' hair washes",
          "Hair and scalp masks",
          "Traditional hammam hair-care sets",
          "Private label powder pouches"
        ],
        "packagingOptions": [
          {
            "title": "Bulk Foil Lined Sacks (5kg & 25kg)",
            "description": "Double-lined industrial bags protected from humidity and UV light.",
            "moq": "5 kg"
          },
          {
            "title": "Private Label Pouches & Jars (100g, 200g)",
            "description": "Sealed stand-up zipper pouches with customized labels and instructions.",
            "moq": "50 Units"
          }
        ],
        "faq": [
          {
            "q": "Does Sidr powder change or dye hair color like henna?",
            "a": "No. Pure Sidr contains zero color pigments and will not color or darken hair. It is completely safe for blonde, gray, bleached, and chemically dyed hair."
          },
          {
            "q": "How does Sidr create lather without synthetic sulfates?",
            "a": "Sidr leaves are naturally loaded with plant saponins—nature's biodegradable cleansing agents—which froth into a gentle foam when whisked with warm water."
          },
          {
            "q": "Does sidr help with hair loss or scalp conditions?",
            "a": "We do not make medical claims. Sidr is a traditional cosmetic hair wash. Anyone with hair loss or a scalp condition should consult a doctor or dermatologist."
          }
        ],
        "moq": "5 kg (Bulk) / 50 Units (OEM)",
        "shortExtraction": "Sun-dried wild leaves micronized",
        "shortOrigin": "Souss & South Morocco",
        "specs": {
          "extraction": "Sun-dried wild Moroccan Sidr leaves, finely ground and sieved into silky green powder",
          "origin": "Souss Valley & Southern Morocco",
          "grade": "100% Pure Cosmetic Botanical Grade",
          "certifications": "Lab Tested for Purity & Heavy Metals, ISO 22716, 100% Pure & Additive-Free",
          "shelfLife": "36 months stored dry in a cool, dark location",
          "appearance": "Ultra-fine vibrant green powder with gentle earthy aroma; foams with water"
        },
        "usage": [
          "Mix 2–3 tablespoons of sidr with warm water and whisk into a smooth, slightly foamy paste.",
          "Apply to wet hair and scalp, massage gently and leave for 5–10 minutes.",
          "Rinse thoroughly with warm water; follow with a few drops of argan oil on the ends if desired."
        ],
        "precautions": [
          "Avoid contact with eyes; rinse well if it occurs.",
          "Patch-test on the scalp before first use.",
          "Store dry, away from humidity."
        ]
      },
      "fr": {
        "title": "Poudre de Feuilles de Sidr Marocain Pur en Gros",
        "metaTitle": "Poudre de Sidr Marocaine en Gros | Feuille de Ziziphus",
        "metaDescription": "Poudre de feuilles de sidr (Ziziphus spina-christi), lavant capillaire traditionnel riche en saponines. En vrac dès 5 kg ou en marque blanche.",
        "badge": "100% Pur Jujubier • Shampoing Végétal Naturel • Fortifiant Capillaire",
        "subtitle": "Poudre de Feuilles de Ziziphus Spina-Christi Séchées au Soleil",
        "lead": "Le sidr est la feuille en poudre du jujubier (Ziziphus spina-christi). Fouetté avec de l'eau tiède, il libère une légère mousse naturelle utilisée depuis des générations pour laver les cheveux en douceur.",
        "overview": "Les feuilles de sidr contiennent des saponines naturelles — des composés végétaux qui moussent légèrement dans l'eau et aident à éliminer le sébum et les impuretés. Séchées et finement broyées, elles donnent une poudre verte utilisée en Afrique du Nord et au Moyen-Orient comme lavant doux des cheveux et du cuir chevelu, en masque capillaire et parfois en masque visage. Contrairement au henné, le sidr ne colore pas les cheveux : il convient aux cheveux clairs, gris et colorés. Idéal pour les gammes capillaires naturelles, les shampooings en poudre sans sulfates et les coffrets hammam.",
        "benefits": [
          {
            "title": "Lavage Naturel Doux",
            "description": "Les saponines naturelles produisent une légère mousse qui lave cheveux et cuir chevelu sans tensioactifs synthétiques."
          },
          {
            "title": "Cheveux plus Doux et Brillants",
            "description": "En lavage ou en masque, il laisse les cheveux doux et naturellement brillants."
          },
          {
            "title": "Neutre en Couleur",
            "description": "Ne contient pas de colorant : convient aux cheveux blonds, gris et colorés."
          },
          {
            "title": "Base de Masque Polyvalente",
            "description": "Se marie bien avec le ghassoul, l'eau de rose ou les huiles."
          }
        ],
        "applications": [
          "Shampooings en poudre et lavages « no-poo »",
          "Masques cheveux et cuir chevelu",
          "Coffrets capillaires hammam",
          "Sachets en marque blanche"
        ],
        "packagingOptions": [
          {
            "title": "Sacs Vrac Hermétiques (5kg et 25kg)",
            "description": "Pour marques de soins capillaires naturels et herboristeries.",
            "moq": "5 kg"
          },
          {
            "title": "Sachets Zippés Marque Blanche (100g et 200g)",
            "description": "Prêt pour la commercialisation avec votre charte graphique.",
            "moq": "50 Sachets"
          }
        ],
        "faq": [
          {
            "q": "Le Sidr convient-il aux cheveux décolorés ou clairs ?",
            "a": "Absolument, le Sidr pur ne colore pas les cheveux et peut être utilisé sur cheveux blonds, blancs ou colorés sans aucun risque."
          }
        ],
        "moq": "Dès 5 kg (Vrac) / 50 Sachets (OEM)",
        "shortExtraction": "Feuilles sauvages séchées & micronisées",
        "shortOrigin": "Souss & Sud Marocain",
        "specs": {
          "extraction": "Feuilles de jujubier sauvage du Maroc séchées au soleil et tamisées en poudre soyeuse",
          "origin": "Vallée du Souss et Sud marocain",
          "grade": "100% Pure & Grade Botanique Cosmétique",
          "certifications": "Testé pur sans métaux lourds, ISO 22716, 100% Pur sans additifs",
          "shelfLife": "36 mois dans un endroit sec et frais",
          "appearance": "Poudre ultra-fine vert vif qui mousse naturellement au contact de l'eau tiède"
        },
        "usage": [
          "Mélanger 2 à 3 cuillères à soupe de sidr avec de l'eau tiède et fouetter jusqu'à obtenir une pâte légèrement mousseuse.",
          "Appliquer sur cheveux mouillés et cuir chevelu, masser et laisser poser 5 à 10 minutes.",
          "Rincer abondamment ; appliquer éventuellement quelques gouttes d'huile d'argan sur les pointes."
        ],
        "precautions": [
          "Éviter le contact avec les yeux ; rincer abondamment le cas échéant.",
          "Faire un test sur le cuir chevelu avant la première utilisation.",
          "Conserver au sec."
        ]
      },
      "ar": {
        "title": "بودرة ورق السدر المغربي الطبيعي (شامبو الأعشاب) بالجملة",
        "metaTitle": "بودرة السدر المغربي بالجملة | أوراق السدر المطحونة",
        "metaDescription": "بودرة أوراق السدر، غسول شعر تقليدي غني بالصابونينات الطبيعية للعناية الطبيعية بالشعر، بالجملة من 5 كغ أو بعلامة خاصة.",
        "badge": "سدر نقي 100% • شامبو نباتي طبيعي • مقوي ومكثف للشعر",
        "subtitle": "مسحوق أوراق السدر الجبلي الطبيعي (Ziziphus Spina-Christi)",
        "lead": "السدر هو أوراق شجرة السدر (Ziziphus spina-christi) المطحونة. عند خفقه بالماء الدافئ يُطلق رغوة طبيعية خفيفة تُستعمل منذ أجيال لغسل الشعر بلطف.",
        "overview": "تحتوي أوراق السدر على صابونينات طبيعية، وهي مركبات نباتية تُحدث رغوة خفيفة في الماء وتساعد على إزالة الدهون والأوساخ. بعد تجفيفها وطحنها تصبح مسحوقاً أخضر يُستعمل في شمال إفريقيا والشرق الأوسط كغسول لطيف للشعر وفروة الرأس وكقناع للشعر وأحياناً للوجه. على عكس الحناء، لا يصبغ السدر الشعر فيناسب الشعر الفاتح والأشيب والمصبوغ. مناسب لمنتجات العناية الطبيعية بالشعر والشامبو البودرة الخالي من الكبريتات وأطقم الحمام.",
        "benefits": [
          {
            "title": "تنظيف طبيعي لطيف",
            "description": "تُحدث الصابونينات الطبيعية رغوة خفيفة تنظف الشعر وفروة الرأس دون منظفات اصطناعية."
          },
          {
            "title": "شعر أنعم وأكثر لمعاناً",
            "description": "كغسول أو قناع يترك الشعر ناعماً بلمعان طبيعي."
          },
          {
            "title": "لا يغير اللون",
            "description": "لا يحتوي على صبغة، فيناسب الشعر الأشقر والأشيب والمصبوغ."
          },
          {
            "title": "قاعدة متعددة للأقنعة",
            "description": "يمتزج جيداً مع الغاسول وماء الورد والزيوت."
          }
        ],
        "applications": [
          "الشامبو البودرة وغسول الشعر الطبيعي",
          "أقنعة الشعر وفروة الرأس",
          "أطقم العناية بالشعر للحمام",
          "أكياس بعلامة خاصة"
        ],
        "packagingOptions": [
          {
            "title": "أكياس معزولة بالجملة (5 كغ و 25 كغ)",
            "description": "تغليف محكم يحفظ جودة ولون المسحوق الأخضر مخصص للموزعين.",
            "moq": "5 كغ"
          },
          {
            "title": "أكياس سحاب أو أوعية لعلامتكم الخاصة (100 غ إلى 200 غ)",
            "description": "أكياس كرافت أنيقة مع نافذة شفافة أو علب بلاستيكية بملصقات مخصصة.",
            "moq": "50 عبوة"
          }
        ],
        "faq": [
          {
            "q": "هل يغير السدر لون الشعر مثل الحناء؟",
            "a": "كلا، السدر النقي 100% لا يصبغ الشعر أبداً ولا يؤثر على الصبغات الكيميائية، ويصلح تماماً للشعر الفاتح أو الأشقر."
          },
          {
            "q": "كيف ينتج السدر رغوة دون صابون كيميائي؟",
            "a": "تحتوي أوراق السدر بطبيعتها على مادة الصابونين (Saponins) النباتية التي تُحدث رغوة كريمية خفيفة ومنظفة عند خفق المسحوق بالماء الدافئ."
          }
        ],
        "moq": "ابتداءً من 5 كغ (جملة) / 50 عبوة (OEM)",
        "shortExtraction": "أوراق سدر برية مجففة ومطحونة ناعماً",
        "shortOrigin": "سوس وجنوب المغرب",
        "specs": {
          "extraction": "أوراق شجر السدر البري المغربي مجففة تحت أشعة الشمس ومطحونة ناعماً للحفاظ على مادة الصابونين",
          "origin": "سهل سوس ومناطق جنوب المغرب، المملكة المغربية",
          "grade": "نباتي ونقي 100% درجة تجميلية نباتية عالية الفعالية",
          "certifications": "فحص مخبري للنقاوة والمعادن الثقيلة، ISO 22716، خالٍ من أي إضافات",
          "shelfLife": "36 شهراً في مكان جاف وبارد",
          "appearance": "مسحوق أخضر حيوي فائق النعومة يُحدث رغوة كريمية منظفة عند خفقه بالماء الدافئ"
        },
        "usage": [
          "امزج 2–3 ملاعق كبيرة من السدر مع ماء دافئ واخفقها حتى تصبح عجينة رغوية خفيفة.",
          "ضعها على الشعر المبلل وفروة الرأس، دلّك بلطف واتركها 5–10 دقائق.",
          "اشطف جيداً، ويمكن وضع قطرات من زيت الأركان على الأطراف."
        ],
        "precautions": [
          "تجنب ملامسة العينين وفي حال حدوثه يُشطف جيداً.",
          "اختبار على فروة الرأس قبل أول استعمال.",
          "يُحفظ بعيداً عن الرطوبة."
        ]
      },
      "es": {
        "title": "Polvo de hoja de sidr (Ziziphus) al por mayor",
        "metaTitle": "Polvo de Sidr Marroquí al por Mayor | Hoja de Ziziphus",
        "metaDescription": "Polvo de hoja de sidr (Ziziphus spina-christi), lavado capilar tradicional rico en saponinas para cuidado capilar natural. A granel desde 5 kg.",
        "badge": "Hoja de Ziziphus en polvo • Saponinas naturales • Lavado capilar tradicional",
        "subtitle": "Hoja de Ziziphus spina-christi en polvo",
        "lead": "El sidr es la hoja en polvo del azufaifo (Ziziphus spina-christi). Batido con agua tibia libera una ligera espuma natural que se usa desde hace generaciones para lavar el cabello con suavidad.",
        "overview": "Las hojas de sidr contienen saponinas naturales, compuestos vegetales que hacen una ligera espuma en el agua y ayudan a eliminar el sebo y la suciedad. Secas y molidas, se convierten en un polvo verde que se usa en el norte de África y Oriente Medio como lavado suave del cabello y el cuero cabelludo, como mascarilla capilar y a veces como mascarilla facial. A diferencia de la henna, el sidr no tiñe el cabello, por lo que es apto para cabellos claros, canosos o teñidos. Encaja en líneas capilares naturales, champús en polvo sin sulfatos y kits de hammam.",
        "benefits": [
          {
            "title": "Limpieza natural suave",
            "description": "Las saponinas naturales generan una ligera espuma que limpia sin tensioactivos sintéticos."
          },
          {
            "title": "Cabello más suave y brillante",
            "description": "Como lavado o mascarilla, deja el cabello suave y con brillo natural."
          },
          {
            "title": "No altera el color",
            "description": "No contiene tinte: apto para cabellos rubios, canosos y teñidos."
          },
          {
            "title": "Base versátil para mascarillas",
            "description": "Combina bien con ghassoul, agua de rosas o aceites."
          }
        ],
        "applications": [
          "Champús en polvo y lavados «no-poo»",
          "Mascarillas de cabello y cuero cabelludo",
          "Kits capilares de hammam",
          "Bolsas de marca propia"
        ],
        "usage": [
          "Mezclar 2–3 cucharadas con agua tibia y batir hasta obtener una pasta ligeramente espumosa.",
          "Aplicar sobre el cabello mojado y el cuero cabelludo, masajear y dejar 5–10 minutos.",
          "Aclarar bien; si se desea, aplicar unas gotas de aceite de argán en las puntas."
        ],
        "precautions": [
          "Evitar el contacto con los ojos; en caso de contacto, aclarar con abundante agua.",
          "Hacer una prueba en el cuero cabelludo antes del primer uso.",
          "Conservar en lugar seco."
        ],
        "packagingOptions": [
          {
            "title": "Sacos forrados a granel (5 y 25 kg)",
            "description": "Bolsas industriales de doble capa protegidas de la humedad y la luz.",
            "moq": "5 kg"
          },
          {
            "title": "Bolsas y tarros de marca propia (100 y 200 g)",
            "description": "Bolsas de pie con cierre zip, etiqueta e instrucciones personalizadas.",
            "moq": "50 unidades"
          }
        ],
        "faq": [
          {
            "q": "¿El sidr tiñe el cabello como la henna?",
            "a": "No. El sidr puro no contiene pigmentos y no cambia el color del cabello."
          },
          {
            "q": "¿Cómo hace espuma sin sulfatos?",
            "a": "Las hojas contienen saponinas vegetales que generan una espuma ligera al batirlas con agua tibia."
          }
        ],
        "moq": "Desde 5 kg (granel) / 50 unidades (OEM)",
        "shortExtraction": "Hojas secadas al sol y micronizadas",
        "shortOrigin": "Souss y sur de Marruecos",
        "specs": {
          "extraction": "Hojas de sidr secadas al sol, molidas finamente y tamizadas",
          "origin": "Valle del Souss y sur de Marruecos",
          "grade": "Polvo botánico de grado cosmético",
          "certifications": "Análisis de pureza y metales pesados, ISO 22716, sin aditivos",
          "shelfLife": "36 meses en lugar seco, fresco y oscuro",
          "appearance": "Polvo verde muy fino con aroma herbáceo; hace espuma con agua"
        }
      }
    },
    {
      "slug": "handmade-pumice-stone",
      "status": "draft",
      "category": "hammam",
      "image": "/image/handmade-pumice-stone-wool.webp",
      "gallery": [
        "/image/handmade-pumice-stone-wool.webp"
      ],
      "bestFor": "Hammam kits, foot care, spa retail, gift sets",
      "formats": "Available on request",
      "moq": "Available on request",
      "specs": {
        "inci": "Not applicable (accessory)",
        "botanicalName": "Natural pumice stone with handmade crocheted cover",
        "casNumber": "Not applicable",
        "extraction": "Pumice stone hand-covered in crocheted yarn",
        "origin": "Morocco (workshop to be confirmed)",
        "grade": "Available on request",
        "certifications": "Available on request",
        "shelfLife": "Reusable; replace when worn",
        "appearance": "Pumice stone in a colourful crocheted cover with a handle"
      },
      "en": {
        "title": "Handmade Moroccan Pumice Stone (M'hakka)",
        "metaTitle": "Handmade Moroccan Pumice Stone (M'hakka) | Wholesale",
        "metaDescription": "Handmade Moroccan pumice stone with a crocheted cover, the traditional hammam foot scrubber. Wholesale and private label availability on request.",
        "badge": "Hammam Accessory • Handmade Cover • Foot Care",
        "subtitle": "Natural pumice stone in a handmade crocheted cover",
        "lead": "The m'hakka is the small pumice stone used in Moroccan hammams to smooth the heels and soles. Its handmade crocheted cover gives a firm grip and makes it a colourful addition to hammam kits.",
        "overview": "Pumice is a light, porous volcanic stone. Rubbed gently over wet, softened skin, its rough surface removes hardened skin on heels and soles. In the Moroccan hammam it is used after the steam and black soap, alongside the kessa glove for the body. The crocheted cover, made by hand in several colours, protects the hand, adds a handle for hanging the stone to dry and turns a simple tool into an attractive retail accessory for spa shops and hammam gift sets.",
        "benefits": [
          {
            "title": "Smooths Rough Heels",
            "description": "Its porous surface gently removes hardened skin from heels and soles."
          },
          {
            "title": "Comfortable Grip",
            "description": "The crocheted cover makes the stone easier to hold on wet skin."
          },
          {
            "title": "Completes the Hammam Kit",
            "description": "A natural partner to black soap and the kessa glove."
          },
          {
            "title": "Handmade, Colourful Retail Item",
            "description": "Several colours make it attractive for spa shops and gift boxes."
          }
        ],
        "applications": [
          "Foot care in hammam and spa rituals",
          "Hammam gift sets with black soap and kessa",
          "Spa and pharmacy retail",
          "Pedicure treatments"
        ],
        "usage": [
          "Soften the feet in warm water or after the hammam for at least 5 minutes.",
          "Rub the wet stone gently over heels and soles in small circles.",
          "Rinse the stone, hang it by the handle and let it dry completely."
        ],
        "precautions": [
          "Use on the feet only; do not use on broken, irritated or sensitive skin.",
          "People with diabetes or circulation problems should seek medical advice before using abrasive foot tools.",
          "Replace when the cover or stone is worn."
        ],
        "packagingOptions": [
          {
            "title": "Bulk cartons",
            "description": "Packing quantities and colour assortments available on request.",
            "moq": "Available on request"
          },
          {
            "title": "Private label packaging",
            "description": "Branded sleeves or inclusion in hammam gift boxes, on request.",
            "moq": "Available on request"
          }
        ],
        "faq": [
          {
            "q": "Is the stone natural pumice?",
            "a": "The m'hakka is traditionally made with natural pumice. Material details for each lot are confirmed on request."
          },
          {
            "q": "Can I choose the colours?",
            "a": "Colour assortments and custom colours are confirmed with each quotation."
          },
          {
            "q": "How do I clean it?",
            "a": "Rinse after each use, let it dry fully, and wash the cover regularly by hand."
          }
        ],
        "moq": "Available on request",
        "shortExtraction": "Handmade crocheted cover",
        "shortOrigin": "Morocco"
      },
      "fr": {
        "title": "Pierre Ponce Marocaine Artisanale (M'hakka)",
        "metaTitle": "Pierre Ponce Marocaine Artisanale (M'hakka) | Gros",
        "metaDescription": "Pierre ponce marocaine à housse crochetée main, l'accessoire traditionnel du hammam pour les pieds. Gros et marque blanche sur demande.",
        "badge": "Accessoire Hammam • Housse Artisanale • Soin des Pieds",
        "subtitle": "Pierre ponce naturelle dans une housse crochetée à la main",
        "lead": "La m'hakka est la petite pierre ponce utilisée au hammam marocain pour lisser talons et plantes de pieds. Sa housse crochetée à la main offre une bonne prise et colore les coffrets hammam.",
        "overview": "La pierre ponce est une roche volcanique légère et poreuse. Frottée doucement sur une peau mouillée et assouplie, elle élimine les callosités des talons et de la plante des pieds. Au hammam, elle s'utilise après la vapeur et le savon noir, avec le gant de kessa pour le corps. La housse crochetée main, en plusieurs couleurs, protège la main, sert de poignée pour faire sécher la pierre et en fait un accessoire de revente attractif.",
        "benefits": [
          {
            "title": "Lisse les Talons",
            "description": "Sa surface poreuse élimine en douceur la peau durcie des talons et des plantes."
          },
          {
            "title": "Bonne Prise en Main",
            "description": "La housse crochetée facilite la prise sur peau mouillée."
          },
          {
            "title": "Complète le Coffret Hammam",
            "description": "Partenaire naturel du savon noir et du gant de kessa."
          },
          {
            "title": "Article Artisanal et Coloré",
            "description": "Plusieurs couleurs, idéales pour les boutiques de spa et les coffrets."
          }
        ],
        "applications": [
          "Soin des pieds au hammam et en spa",
          "Coffrets hammam avec savon noir et kessa",
          "Vente en spa et pharmacie",
          "Pédicure"
        ],
        "usage": [
          "Assouplir les pieds dans l'eau chaude ou après le hammam pendant au moins 5 minutes.",
          "Frotter la pierre mouillée doucement sur talons et plantes par petits cercles.",
          "Rincer, suspendre par la poignée et laisser sécher complètement."
        ],
        "precautions": [
          "Pour les pieds uniquement ; ne pas utiliser sur une peau lésée ou sensible.",
          "Les personnes diabétiques ou ayant des troubles circulatoires doivent demander un avis médical.",
          "Remplacer lorsque la housse ou la pierre est usée."
        ],
        "packagingOptions": [
          {
            "title": "Cartons en vrac",
            "description": "Quantités par carton et assortiments de couleurs sur demande.",
            "moq": "Disponible sur demande"
          },
          {
            "title": "Marque blanche",
            "description": "Fourreaux à votre marque ou intégration dans des coffrets hammam, sur demande.",
            "moq": "Disponible sur demande"
          }
        ],
        "faq": [
          {
            "q": "La pierre est-elle de la pierre ponce naturelle ?",
            "a": "La m'hakka est traditionnellement faite de pierre ponce naturelle. Les détails de chaque lot sont confirmés sur demande."
          },
          {
            "q": "Peut-on choisir les couleurs ?",
            "a": "Assortiments et couleurs personnalisées sont confirmés sur chaque devis."
          },
          {
            "q": "Comment l'entretenir ?",
            "a": "Rincer après usage, laisser sécher et laver régulièrement la housse à la main."
          }
        ],
        "moq": "Disponible sur demande",
        "shortExtraction": "Housse crochetée main",
        "shortOrigin": "Maroc"
      },
      "ar": {
        "title": "حجرة الحمام المغربية اليدوية (المحكّة)",
        "metaTitle": "حجرة الحمام المغربية اليدوية (المحكّة) | بالجملة",
        "metaDescription": "حجرة خفاف مغربية بغطاء مصنوع يدوياً بالكروشيه، الأداة التقليدية لتنعيم القدمين في الحمام. الجملة والعلامة الخاصة عند الطلب.",
        "badge": "إكسسوار الحمام • غطاء يدوي • العناية بالقدمين",
        "subtitle": "حجر خفاف طبيعي بغطاء كروشيه يدوي",
        "lead": "المحكّة حجرة خفاف صغيرة تُستعمل في الحمام المغربي لتنعيم الكعبين وباطن القدمين. غطاؤها المصنوع يدوياً بالكروشيه يمنح قبضة جيدة ويضيف لوناً لأطقم الحمام.",
        "overview": "حجر الخفاف صخر بركاني خفيف ومسامي. عند فركه بلطف على بشرة مبللة ولينة يزيل الجلد المتصلب من الكعبين وباطن القدمين. في الحمام يُستعمل بعد البخار والصابون البلدي، مع الكيسة للجسم. الغطاء المحاك يدوياً بعدة ألوان يحمي اليد ويوفر مقبضاً لتعليق الحجر حتى يجف، ويجعل منه إكسسواراً جذاباً للبيع.",
        "benefits": [
          {
            "title": "تنعيم الكعبين",
            "description": "سطحه المسامي يزيل بلطف الجلد المتصلب من الكعبين وباطن القدمين."
          },
          {
            "title": "قبضة مريحة",
            "description": "الغطاء المحاك يسهّل الإمساك به على البشرة المبللة."
          },
          {
            "title": "يكمل طقم الحمام",
            "description": "رفيق طبيعي للصابون البلدي وقفاز الكيسة."
          },
          {
            "title": "منتج يدوي ملوّن",
            "description": "ألوان متعددة مناسبة لمتاجر المنتجعات وعلب الهدايا."
          }
        ],
        "applications": [
          "العناية بالقدمين في الحمام والمنتجعات",
          "أطقم الحمام مع الصابون البلدي والكيسة",
          "البيع في المنتجعات والصيدليات",
          "جلسات العناية بالقدمين"
        ],
        "usage": [
          "ليّن القدمين في ماء دافئ أو بعد الحمام 5 دقائق على الأقل.",
          "افرك الحجر المبلل بلطف على الكعبين وباطن القدمين بحركات دائرية صغيرة.",
          "اشطف الحجر وعلّقه من المقبض واتركه يجف تماماً."
        ],
        "precautions": [
          "للقدمين فقط، ولا يُستعمل على بشرة مجروحة أو حساسة.",
          "على مرضى السكري أو من يعانون مشاكل الدورة الدموية استشارة طبيب قبل استعمال أدوات التقشير.",
          "يُستبدل عند تآكل الغطاء أو الحجر."
        ],
        "packagingOptions": [
          {
            "title": "كراتين بالجملة",
            "description": "الكميات وتشكيلات الألوان عند الطلب.",
            "moq": "متوفر عند الطلب"
          },
          {
            "title": "تغليف بعلامة خاصة",
            "description": "أغلفة بعلامتكم أو ضمن أطقم الحمام، عند الطلب.",
            "moq": "متوفر عند الطلب"
          }
        ],
        "faq": [
          {
            "q": "هل الحجر خفاف طبيعي؟",
            "a": "تُصنع المحكّة تقليدياً من حجر الخفاف الطبيعي، وتُؤكد تفاصيل كل دفعة عند الطلب."
          },
          {
            "q": "هل يمكن اختيار الألوان؟",
            "a": "تُؤكد تشكيلات الألوان والألوان المخصصة في كل عرض سعر."
          },
          {
            "q": "كيف أنظفها؟",
            "a": "اشطفها بعد كل استعمال واتركها تجف واغسل الغطاء يدوياً بانتظام."
          }
        ],
        "moq": "متوفر عند الطلب",
        "shortExtraction": "غطاء كروشيه يدوي",
        "shortOrigin": "المغرب"
      },
      "es": {
        "title": "Piedra pómez marroquí artesanal (m'hakka)",
        "metaTitle": "Piedra Pómez Marroquí Artesanal (M'hakka) | Mayorista",
        "metaDescription": "Piedra pómez marroquí con funda de ganchillo hecha a mano, el accesorio tradicional del hammam para los pies. Mayorista y marca propia bajo petición.",
        "badge": "Accesorio de hammam • Funda artesanal • Cuidado de pies",
        "subtitle": "Piedra pómez natural en una funda de ganchillo hecha a mano",
        "lead": "La m'hakka es la pequeña piedra pómez que se usa en el hammam marroquí para alisar talones y plantas. Su funda de ganchillo hecha a mano da buen agarre y aporta color a los kits de hammam.",
        "overview": "La piedra pómez es una roca volcánica ligera y porosa. Frotada con suavidad sobre la piel húmeda y reblandecida, elimina la piel endurecida de talones y plantas. En el hammam se usa después del vapor y del jabón negro, junto al guante kessa para el cuerpo. La funda de ganchillo, hecha a mano en varios colores, protege la mano, sirve de asa para secar la piedra y la convierte en un atractivo artículo de venta.",
        "benefits": [
          {
            "title": "Alisa los talones",
            "description": "Su superficie porosa elimina suavemente la piel endurecida de talones y plantas."
          },
          {
            "title": "Agarre cómodo",
            "description": "La funda de ganchillo facilita sujetarla con la piel mojada."
          },
          {
            "title": "Completa el kit de hammam",
            "description": "Compañera natural del jabón negro y del guante kessa."
          },
          {
            "title": "Artículo artesanal y colorido",
            "description": "Varios colores, ideal para tiendas de spa y estuches."
          }
        ],
        "applications": [
          "Cuidado de pies en hammam y spa",
          "Kits de hammam con jabón negro y kessa",
          "Venta en spas y farmacias",
          "Pedicura"
        ],
        "usage": [
          "Reblandecer los pies en agua tibia o tras el hammam durante al menos 5 minutos.",
          "Frotar la piedra mojada suavemente sobre talones y plantas con pequeños círculos.",
          "Aclarar, colgar por el asa y dejar secar por completo."
        ],
        "precautions": [
          "Solo para los pies; no usar sobre piel dañada o sensible.",
          "Las personas con diabetes o problemas circulatorios deben consultar a su médico antes de usar herramientas abrasivas.",
          "Sustituir cuando la funda o la piedra estén desgastadas."
        ],
        "packagingOptions": [
          {
            "title": "Cajas a granel",
            "description": "Cantidades por caja y surtido de colores bajo petición.",
            "moq": "Disponible bajo petición"
          },
          {
            "title": "Marca propia",
            "description": "Fundas con su marca o inclusión en kits de hammam, bajo petición.",
            "moq": "Disponible bajo petición"
          }
        ],
        "faq": [
          {
            "q": "¿Es piedra pómez natural?",
            "a": "La m'hakka se fabrica tradicionalmente con piedra pómez natural. Los detalles de cada lote se confirman bajo petición."
          },
          {
            "q": "¿Puedo elegir los colores?",
            "a": "El surtido y los colores personalizados se confirman en cada presupuesto."
          },
          {
            "q": "¿Cómo se limpia?",
            "a": "Aclarar tras cada uso, dejar secar y lavar la funda a mano con regularidad."
          }
        ],
        "moq": "Disponible bajo petición",
        "shortExtraction": "Funda de ganchillo artesanal",
        "shortOrigin": "Marruecos"
      }
    },
    {
      "slug": "moroccan-red-clay",
      "status": "draft",
      "category": "clays",
      "image": "/image/red-clay-hair-mask.webp",
      "gallery": [
        "/image/red-clay-hair-mask.webp"
      ],
      "bestFor": "Face and hair masks, hammam rituals, private label clay jars",
      "formats": "Available on request",
      "moq": "Available on request",
      "specs": {
        "inci": "Available on request (depends on mineral analysis)",
        "botanicalName": "Natural Moroccan red clay (mineral composition per lot COA)",
        "casNumber": "Available on request",
        "extraction": "Natural clay, dried and ground (process details on request)",
        "origin": "Morocco (deposit to be confirmed)",
        "grade": "Available on request",
        "certifications": "Available on request",
        "shelfLife": "Available on request",
        "appearance": "Reddish-brown fine powder; smooth paste when mixed with water"
      },
      "en": {
        "title": "Moroccan Red Clay",
        "metaTitle": "Moroccan Red Clay | Face & Hair Mask Clay Wholesale",
        "metaDescription": "Natural Moroccan red clay for face masks, hair masks and hammam rituals. Bulk and private label jar availability and specifications on request.",
        "badge": "Natural Clay • Face & Hair Masks • Hammam",
        "subtitle": "Natural reddish-brown clay for masks and hammam care",
        "lead": "Moroccan red clay is a natural, reddish-brown clay used in masks for the face, body and hair. It complements ghassoul in a clay range, with a warmer colour and a softer, creamy texture once mixed.",
        "overview": "Red clays owe their colour mainly to iron oxides naturally present in the mineral. Mixed with water or rose water, the powder forms a smooth paste that absorbs excess sebum and impurities while giving masks an attractive warm tone. In Moroccan beauty routines it is used as a face mask, as a hair and scalp mask, and in the hammam alongside ghassoul. Its exact mineral composition depends on the deposit, so we provide the analysis of each lot, including heavy metals, before supply.",
        "benefits": [
          {
            "title": "Gentle Purifying Mask",
            "description": "Absorbs excess sebum and impurities from the skin surface."
          },
          {
            "title": "Hair and Scalp Masks",
            "description": "Traditionally applied to the scalp and lengths before washing."
          },
          {
            "title": "Warm Natural Colour",
            "description": "Gives masks and soaps a distinctive reddish tone without added colourant."
          },
          {
            "title": "Completes a Clay Range",
            "description": "A natural partner to ghassoul for brands building a Moroccan clay line."
          }
        ],
        "applications": [
          "Face and body masks",
          "Hair and scalp masks",
          "Hammam rituals and spa treatments",
          "Soaps and bath products"
        ],
        "usage": [
          "Mix 1–2 tablespoons with water or rose water into a smooth paste.",
          "Apply to clean skin or scalp for 5–10 minutes without letting it dry completely on the face.",
          "Rinse with lukewarm water and moisturise."
        ],
        "precautions": [
          "Avoid the eye area; do not inhale the dry powder.",
          "Patch-test before first use.",
          "Ask for the lot analysis (including heavy metals) for your product safety file."
        ],
        "packagingOptions": [
          {
            "title": "Bulk bags",
            "description": "Formats available on request.",
            "moq": "Available on request"
          },
          {
            "title": "Private label jars and pouches",
            "description": "Jar and pouch sizes confirmed on request.",
            "moq": "Available on request"
          }
        ],
        "faq": [
          {
            "q": "What is the difference between red clay and ghassoul?",
            "a": "Ghassoul is a stevensite clay from the Middle Atlas, traditionally used as a wash. Red clay is coloured by iron oxides and is mainly used as a mask; its composition depends on the deposit."
          },
          {
            "q": "Is it tested for heavy metals?",
            "a": "Lot analyses, including heavy metals, are provided on request before supply."
          },
          {
            "q": "Will it stain the skin?",
            "a": "It rinses off with lukewarm water; it may leave a slight temporary tint on very dry skin."
          }
        ],
        "moq": "Available on request",
        "shortExtraction": "Natural clay, dried and ground",
        "shortOrigin": "Morocco"
      },
      "fr": {
        "title": "Argile Rouge du Maroc",
        "metaTitle": "Argile Rouge Marocaine | Argile pour Masques en Gros",
        "metaDescription": "Argile rouge naturelle du Maroc pour masques visage, masques capillaires et rituels hammam. Vrac, marque blanche et spécifications sur demande.",
        "badge": "Argile Naturelle • Masques Visage & Cheveux • Hammam",
        "subtitle": "Argile naturelle rouge-brun pour masques et soins hammam",
        "lead": "L'argile rouge du Maroc est une argile naturelle rouge-brun utilisée en masques pour le visage, le corps et les cheveux. Elle complète le ghassoul dans une gamme d'argiles, avec une couleur plus chaude et une texture crémeuse.",
        "overview": "Les argiles rouges doivent leur couleur principalement aux oxydes de fer naturellement présents. Mélangée à l'eau ou à l'eau de rose, la poudre forme une pâte onctueuse qui absorbe l'excès de sébum et les impuretés tout en donnant aux masques une teinte chaude. Au Maroc, elle s'utilise en masque visage, en masque capillaire et au hammam avec le ghassoul. Sa composition dépendant du gisement, nous fournissons l'analyse de chaque lot, métaux lourds compris.",
        "benefits": [
          {
            "title": "Masque Purifiant Doux",
            "description": "Absorbe l'excès de sébum et les impuretés à la surface de la peau."
          },
          {
            "title": "Masques Cheveux et Cuir Chevelu",
            "description": "Appliquée traditionnellement sur le cuir chevelu et les longueurs avant le lavage."
          },
          {
            "title": "Couleur Naturelle Chaude",
            "description": "Donne une teinte rougeâtre aux masques et savons sans colorant ajouté."
          },
          {
            "title": "Complète une Gamme d'Argiles",
            "description": "Partenaire naturel du ghassoul pour une ligne d'argiles marocaines."
          }
        ],
        "applications": [
          "Masques visage et corps",
          "Masques cheveux et cuir chevelu",
          "Rituels hammam et soins spa",
          "Savons et produits de bain"
        ],
        "usage": [
          "Mélanger 1 à 2 cuillères à soupe avec de l'eau ou de l'eau de rose.",
          "Appliquer 5 à 10 minutes sur peau ou cuir chevelu propres sans laisser sécher complètement sur le visage.",
          "Rincer à l'eau tiède et hydrater."
        ],
        "precautions": [
          "Éviter le contour des yeux ; ne pas inhaler la poudre.",
          "Faire un test cutané avant la première utilisation.",
          "Demander l'analyse du lot (métaux lourds compris) pour votre dossier de sécurité."
        ],
        "packagingOptions": [
          {
            "title": "Sacs en vrac",
            "description": "Formats disponibles sur demande.",
            "moq": "Disponible sur demande"
          },
          {
            "title": "Pots et sachets marque blanche",
            "description": "Tailles confirmées sur demande.",
            "moq": "Disponible sur demande"
          }
        ],
        "faq": [
          {
            "q": "Quelle différence entre argile rouge et ghassoul ?",
            "a": "Le ghassoul est une argile de stévensite du Moyen Atlas, traditionnellement lavante. L'argile rouge est colorée par les oxydes de fer et s'utilise surtout en masque ; sa composition dépend du gisement."
          },
          {
            "q": "Est-elle analysée pour les métaux lourds ?",
            "a": "Les analyses de lot, métaux lourds compris, sont fournies sur demande avant livraison."
          },
          {
            "q": "Tache-t-elle la peau ?",
            "a": "Elle se rince à l'eau tiède ; une légère teinte temporaire peut subsister sur peau très sèche."
          }
        ],
        "moq": "Disponible sur demande",
        "shortExtraction": "Argile naturelle séchée et broyée",
        "shortOrigin": "Maroc"
      },
      "ar": {
        "title": "الطين الأحمر المغربي",
        "metaTitle": "الطين الأحمر المغربي | طين الأقنعة بالجملة",
        "metaDescription": "طين أحمر مغربي طبيعي لأقنعة الوجه والشعر وطقوس الحمام. الجملة والعلامة الخاصة والمواصفات عند الطلب.",
        "badge": "طين طبيعي • أقنعة الوجه والشعر • الحمام",
        "subtitle": "طين طبيعي بني محمر للأقنعة والعناية في الحمام",
        "lead": "الطين الأحمر المغربي طين طبيعي بني محمر يُستعمل في أقنعة الوجه والجسم والشعر، ويكمل الغاسول ضمن تشكيلة الطين بلون أدفأ وقوام كريمي.",
        "overview": "يكتسب الطين الأحمر لونه أساساً من أكاسيد الحديد الموجودة فيه طبيعياً. عند خلطه بالماء أو ماء الورد يصبح عجينة ناعمة تمتص الدهون الزائدة والشوائب وتمنح الأقنعة لوناً دافئاً. يُستعمل في المغرب قناعاً للوجه والشعر وفي الحمام مع الغاسول. ولأن تركيبته تختلف حسب المصدر، نوفر تحليل كل دفعة بما في ذلك المعادن الثقيلة.",
        "benefits": [
          {
            "title": "قناع منقٍ لطيف",
            "description": "يمتص الدهون الزائدة والشوائب من سطح البشرة."
          },
          {
            "title": "أقنعة الشعر وفروة الرأس",
            "description": "يوضع تقليدياً على فروة الرأس والخصلات قبل الغسل."
          },
          {
            "title": "لون طبيعي دافئ",
            "description": "يمنح الأقنعة والصابون لوناً محمراً دون ملونات مضافة."
          },
          {
            "title": "يكمل تشكيلة الطين",
            "description": "رفيق طبيعي للغاسول لخط طين مغربي."
          }
        ],
        "applications": [
          "أقنعة الوجه والجسم",
          "أقنعة الشعر وفروة الرأس",
          "طقوس الحمام والمنتجعات",
          "الصابون ومنتجات الاستحمام"
        ],
        "usage": [
          "امزج ملعقة أو ملعقتين مع الماء أو ماء الورد.",
          "ضعه 5–10 دقائق على بشرة أو فروة رأس نظيفة دون أن يجف تماماً على الوجه.",
          "اشطف بماء دافئ ثم رطّب."
        ],
        "precautions": [
          "تجنب محيط العين ولا تستنشق المسحوق.",
          "اختبار على الجلد قبل أول استعمال.",
          "اطلب تحليل الدفعة (بما فيه المعادن الثقيلة) لملف السلامة."
        ],
        "packagingOptions": [
          {
            "title": "أكياس بالجملة",
            "description": "الأحجام متوفرة عند الطلب.",
            "moq": "متوفر عند الطلب"
          },
          {
            "title": "علب وأكياس بعلامة خاصة",
            "description": "تُؤكد الأحجام عند الطلب.",
            "moq": "متوفر عند الطلب"
          }
        ],
        "faq": [
          {
            "q": "ما الفرق بين الطين الأحمر والغاسول؟",
            "a": "الغاسول طين ستيفنسيت من الأطلس المتوسط يُستعمل تقليدياً للغسل، أما الطين الأحمر فلونه من أكاسيد الحديد ويُستعمل أساساً كقناع، وتختلف تركيبته حسب المصدر."
          },
          {
            "q": "هل يُحلل للمعادن الثقيلة؟",
            "a": "تُقدم تحاليل الدفعات، بما فيها المعادن الثقيلة، عند الطلب قبل التوريد."
          },
          {
            "q": "هل يترك لوناً على البشرة؟",
            "a": "يُشطف بالماء الدافئ، وقد يبقى لون خفيف مؤقت على البشرة الجافة جداً."
          }
        ],
        "moq": "متوفر عند الطلب",
        "shortExtraction": "طين طبيعي مجفف ومطحون",
        "shortOrigin": "المغرب"
      },
      "es": {
        "title": "Arcilla roja marroquí",
        "metaTitle": "Arcilla Roja Marroquí | Arcilla para Mascarillas al por Mayor",
        "metaDescription": "Arcilla roja natural de Marruecos para mascarillas faciales y capilares y rituales de hammam. Granel, marca propia y especificaciones bajo petición.",
        "badge": "Arcilla natural • Mascarillas de rostro y cabello • Hammam",
        "subtitle": "Arcilla natural pardo-rojiza para mascarillas y cuidados de hammam",
        "lead": "La arcilla roja marroquí es una arcilla natural de color pardo-rojizo que se usa en mascarillas para rostro, cuerpo y cabello. Complementa al ghassoul en una gama de arcillas, con un color más cálido y una textura cremosa.",
        "overview": "Las arcillas rojas deben su color sobre todo a los óxidos de hierro presentes de forma natural. Mezclada con agua o agua de rosas, forma una pasta suave que absorbe el exceso de sebo y las impurezas y da a las mascarillas un tono cálido. En Marruecos se usa como mascarilla facial y capilar y en el hammam junto al ghassoul. Como su composición depende del yacimiento, facilitamos el análisis de cada lote, incluidos metales pesados.",
        "benefits": [
          {
            "title": "Mascarilla purificante suave",
            "description": "Absorbe el exceso de sebo y las impurezas de la superficie de la piel."
          },
          {
            "title": "Mascarillas de cabello y cuero cabelludo",
            "description": "Se aplica tradicionalmente en el cuero cabelludo y los largos antes del lavado."
          },
          {
            "title": "Color natural cálido",
            "description": "Aporta un tono rojizo a mascarillas y jabones sin colorante añadido."
          },
          {
            "title": "Completa una gama de arcillas",
            "description": "Compañera natural del ghassoul para una línea de arcillas marroquíes."
          }
        ],
        "applications": [
          "Mascarillas de rostro y cuerpo",
          "Mascarillas capilares",
          "Rituales de hammam y spa",
          "Jabones y productos de baño"
        ],
        "usage": [
          "Mezclar 1–2 cucharadas con agua o agua de rosas hasta formar una pasta.",
          "Aplicar 5–10 minutos sobre la piel o el cuero cabelludo limpios sin dejar que se seque por completo en el rostro.",
          "Aclarar con agua tibia e hidratar."
        ],
        "precautions": [
          "Evitar el contorno de ojos; no inhalar el polvo.",
          "Hacer una prueba cutánea antes del primer uso.",
          "Solicitar el análisis del lote (incluidos metales pesados) para su expediente de seguridad."
        ],
        "packagingOptions": [
          {
            "title": "Bolsas a granel",
            "description": "Formatos disponibles bajo petición.",
            "moq": "Disponible bajo petición"
          },
          {
            "title": "Tarros y bolsas de marca propia",
            "description": "Tamaños confirmados bajo petición.",
            "moq": "Disponible bajo petición"
          }
        ],
        "faq": [
          {
            "q": "¿Qué diferencia hay entre arcilla roja y ghassoul?",
            "a": "El ghassoul es una arcilla de estevensita del Atlas medio usada tradicionalmente para lavar. La arcilla roja debe su color a los óxidos de hierro y se usa sobre todo como mascarilla; su composición depende del yacimiento."
          },
          {
            "q": "¿Se analiza para metales pesados?",
            "a": "Los análisis de lote, incluidos metales pesados, se facilitan bajo petición antes del suministro."
          },
          {
            "q": "¿Mancha la piel?",
            "a": "Se aclara con agua tibia; puede quedar un ligero tono temporal en pieles muy secas."
          }
        ],
        "moq": "Disponible bajo petición",
        "shortExtraction": "Arcilla natural secada y molida",
        "shortOrigin": "Marruecos"
      }
    },
    {
      "slug": "orange-blossom-water",
      "status": "draft",
      "category": "watersToners",
      "image": "/assets/photo-pending.svg",
      "gallery": [
        "/assets/photo-pending.svg"
      ],
      "bestFor": "Toners, facial mists, mask preparation, hammam rituals",
      "formats": "Available on request",
      "moq": "Available on request",
      "specs": {
        "inci": "Citrus Aurantium Amara Flower Water",
        "botanicalName": "Citrus aurantium L. (bitter orange)",
        "casNumber": "Available on request",
        "extraction": "Steam distillation of bitter orange blossoms (to be confirmed per lot)",
        "origin": "Morocco (region to be confirmed)",
        "grade": "Available on request",
        "certifications": "Available on request",
        "shelfLife": "Available on request",
        "appearance": "Clear liquid with a fresh orange-blossom scent"
      },
      "en": {
        "title": "Moroccan Orange Blossom Water (Neroli Hydrosol)",
        "metaTitle": "Moroccan Orange Blossom Water | Wholesale Hydrosol",
        "metaDescription": "Moroccan orange blossom water (bitter orange flower hydrosol) for toners, mists and masks. Bulk and private label availability on request.",
        "badge": "Floral Water • Bitter Orange Blossom • Toner & Mist",
        "subtitle": "Hydrosol of Citrus aurantium flowers",
        "lead": "Orange blossom water — maa zhar — is the second great floral water of Morocco after rose water. Distilled from bitter orange blossoms, it has a fresh, delicate scent and is used as a gentle toner and in hammam rituals.",
        "overview": "Orange blossom water is the aromatic water obtained during steam distillation of bitter orange (Citrus aurantium) flowers, the same process that produces neroli essential oil. In Morocco it is used both in the kitchen and in beauty routines: splashed on the face as a refreshing toner, mixed with ghassoul or powders for masks, and used to scent the skin after the hammam. For brands it pairs naturally with rose water in a floral water range. As with any hydrosol, microbial quality and preservation must be documented for finished products.",
        "benefits": [
          {
            "title": "Gentle Refreshing Toner",
            "description": "Removes residues after cleansing and leaves skin feeling fresh."
          },
          {
            "title": "Delicate Natural Scent",
            "description": "A soft floral aroma appreciated in face and body care."
          },
          {
            "title": "Mask Preparation",
            "description": "A traditional liquid for mixing ghassoul and Moroccan powders."
          },
          {
            "title": "Pairs with Rose Water",
            "description": "Completes a Moroccan floral water range."
          }
        ],
        "applications": [
          "Toners and facial mists",
          "Liquid base for clay masks",
          "Hammam and spa rituals",
          "Water phase of creams and gels"
        ],
        "usage": [
          "After cleansing, spray onto the face or apply with a cotton pad.",
          "Use as a refreshing mist during the day.",
          "Mix with ghassoul or powders to prepare a mask."
        ],
        "precautions": [
          "For external use; avoid direct contact with eyes.",
          "Store in a cool, dark place and close tightly after opening.",
          "Culinary and cosmetic grades are different products — specify your use."
        ],
        "packagingOptions": [
          {
            "title": "Bulk containers",
            "description": "Formats available on request.",
            "moq": "Available on request"
          },
          {
            "title": "Private label spray bottles",
            "description": "Sizes confirmed on request.",
            "moq": "Available on request"
          }
        ],
        "faq": [
          {
            "q": "Is it the same as neroli oil?",
            "a": "No. Neroli is the essential oil; orange blossom water is the aromatic water collected during the same distillation and is much milder."
          },
          {
            "q": "Is it a true distillate?",
            "a": "We supply distilled floral water; the specification and COA of each lot are provided on request."
          },
          {
            "q": "Can it be used in food?",
            "a": "Culinary orange blossom water is a separate food-grade product. Tell us your intended use when requesting a quote."
          }
        ],
        "moq": "Available on request",
        "shortExtraction": "Steam distillation",
        "shortOrigin": "Morocco"
      },
      "fr": {
        "title": "Eau de Fleur d'Oranger du Maroc (Hydrolat de Néroli)",
        "metaTitle": "Eau de Fleur d'Oranger Marocaine | Hydrolat en Gros",
        "metaDescription": "Eau de fleur d'oranger marocaine (hydrolat de bigaradier) pour lotions, brumes et masques. Vrac et marque blanche sur demande.",
        "badge": "Eau Florale • Fleur de Bigaradier • Tonique & Brume",
        "subtitle": "Hydrolat de fleurs de Citrus aurantium",
        "lead": "L'eau de fleur d'oranger — maa zhar — est la deuxième grande eau florale du Maroc après l'eau de rose. Distillée à partir des fleurs de bigaradier, elle a un parfum frais et délicat et s'utilise en lotion douce et au hammam.",
        "overview": "L'eau de fleur d'oranger est l'eau aromatique obtenue lors de la distillation à la vapeur des fleurs de bigaradier (Citrus aurantium), procédé qui donne aussi l'huile essentielle de néroli. Au Maroc, elle sert en cuisine comme en beauté : en lotion rafraîchissante, pour délayer le ghassoul et les poudres, et pour parfumer la peau après le hammam. Pour les marques, elle complète l'eau de rose dans une gamme d'eaux florales. La qualité microbiologique et la conservation doivent être documentées pour les produits finis.",
        "benefits": [
          {
            "title": "Lotion Douce et Rafraîchissante",
            "description": "Élimine les résidus après le nettoyage et laisse la peau fraîche."
          },
          {
            "title": "Parfum Naturel Délicat",
            "description": "Un arôme floral doux apprécié en soin du visage et du corps."
          },
          {
            "title": "Préparation des Masques",
            "description": "Liquide traditionnel pour délayer le ghassoul et les poudres."
          },
          {
            "title": "Complément de l'Eau de Rose",
            "description": "Complète une gamme d'eaux florales marocaines."
          }
        ],
        "applications": [
          "Lotions et brumes visage",
          "Base liquide des masques d'argile",
          "Rituels hammam et spa",
          "Phase aqueuse des crèmes et gels"
        ],
        "usage": [
          "Après le nettoyage, vaporiser sur le visage ou appliquer avec un coton.",
          "Utiliser en brume rafraîchissante dans la journée.",
          "Mélanger au ghassoul ou aux poudres pour préparer un masque."
        ],
        "precautions": [
          "Usage externe ; éviter le contact avec les yeux.",
          "Conserver au frais, à l'abri de la lumière, et bien refermer.",
          "Les qualités alimentaire et cosmétique sont des produits distincts : précisez votre usage."
        ],
        "packagingOptions": [
          {
            "title": "Contenants en vrac",
            "description": "Formats disponibles sur demande.",
            "moq": "Disponible sur demande"
          },
          {
            "title": "Flacons spray marque blanche",
            "description": "Tailles confirmées sur demande.",
            "moq": "Disponible sur demande"
          }
        ],
        "faq": [
          {
            "q": "Est-ce la même chose que l'huile de néroli ?",
            "a": "Non. Le néroli est l'huile essentielle ; l'eau de fleur d'oranger est l'eau aromatique recueillie lors de la même distillation, beaucoup plus douce."
          },
          {
            "q": "Est-ce un véritable distillat ?",
            "a": "Nous fournissons une eau florale distillée ; la spécification et le COA de chaque lot sont communiqués sur demande."
          },
          {
            "q": "Peut-on l'utiliser en cuisine ?",
            "a": "L'eau de fleur d'oranger alimentaire est un produit distinct. Précisez votre usage lors de la demande de devis."
          }
        ],
        "moq": "Disponible sur demande",
        "shortExtraction": "Distillation à la vapeur",
        "shortOrigin": "Maroc"
      },
      "ar": {
        "title": "ماء الزهر المغربي (هيدروسول زهر النارنج)",
        "metaTitle": "ماء الزهر المغربي | هيدروسول بالجملة",
        "metaDescription": "ماء الزهر المغربي (ماء زهر النارنج) للتونر والرذاذ والأقنعة. الجملة والعلامة الخاصة عند الطلب.",
        "badge": "ماء زهري • زهر النارنج • تونر ورذاذ",
        "subtitle": "هيدروسول أزهار Citrus aurantium",
        "lead": "ماء الزهر هو ثاني أهم ماء زهري في المغرب بعد ماء الورد. يُقطَّر من أزهار النارنج، وله رائحة منعشة ورقيقة، ويُستعمل كتونر لطيف وفي طقوس الحمام.",
        "overview": "ماء الزهر هو الماء العطري الناتج عن تقطير أزهار النارنج (Citrus aurantium) بالبخار، وهي العملية نفسها التي تنتج زيت النيرولي. يُستعمل في المغرب في الطبخ والجمال: كتونر منعش، ولخلط الغاسول والمساحيق، ولتعطير البشرة بعد الحمام. وهو مكمل طبيعي لماء الورد في تشكيلة المياه الزهرية. ويجب توثيق الجودة الميكروبيولوجية والحفظ للمنتجات الجاهزة.",
        "benefits": [
          {
            "title": "تونر لطيف ومنعش",
            "description": "يزيل البقايا بعد التنظيف ويترك البشرة منتعشة."
          },
          {
            "title": "رائحة طبيعية رقيقة",
            "description": "عطر زهري ناعم محبوب في العناية بالوجه والجسم."
          },
          {
            "title": "تحضير الأقنعة",
            "description": "سائل تقليدي لخلط الغاسول والمساحيق."
          },
          {
            "title": "مكمل لماء الورد",
            "description": "يكمل تشكيلة المياه الزهرية المغربية."
          }
        ],
        "applications": [
          "التونر ورذاذ الوجه",
          "قاعدة سائلة لأقنعة الطين",
          "طقوس الحمام والمنتجعات",
          "المرحلة المائية للكريمات والجل"
        ],
        "usage": [
          "بعد التنظيف، رشّه على الوجه أو ضعه بقطنة.",
          "استعمله رذاذاً منعشاً خلال اليوم.",
          "امزجه مع الغاسول أو المساحيق لتحضير قناع."
        ],
        "precautions": [
          "للاستعمال الخارجي مع تجنب العينين.",
          "يُحفظ في مكان بارد ومظلم ويُغلق جيداً بعد الفتح.",
          "الدرجة الغذائية والتجميلية منتجان مختلفان؛ حدد استعمالك."
        ],
        "packagingOptions": [
          {
            "title": "عبوات بالجملة",
            "description": "الأحجام متوفرة عند الطلب.",
            "moq": "متوفر عند الطلب"
          },
          {
            "title": "بخاخات بعلامة خاصة",
            "description": "تُؤكد الأحجام عند الطلب.",
            "moq": "متوفر عند الطلب"
          }
        ],
        "faq": [
          {
            "q": "هل هو نفسه زيت النيرولي؟",
            "a": "لا. النيرولي هو الزيت العطري، أما ماء الزهر فهو الماء العطري الناتج عن التقطير نفسه وهو ألطف بكثير."
          },
          {
            "q": "هل هو مقطر حقيقي؟",
            "a": "نوفر ماءً زهرياً مقطراً، وتُقدم مواصفات وشهادة تحليل كل دفعة عند الطلب."
          },
          {
            "q": "هل يُستعمل في الطبخ؟",
            "a": "ماء الزهر الغذائي منتج مستقل؛ حددوا الاستعمال عند طلب عرض السعر."
          }
        ],
        "moq": "متوفر عند الطلب",
        "shortExtraction": "تقطير بالبخار",
        "shortOrigin": "المغرب"
      },
      "es": {
        "title": "Agua de azahar marroquí (hidrolato de neroli)",
        "metaTitle": "Agua de Azahar Marroquí | Hidrolato al por Mayor",
        "metaDescription": "Agua de azahar marroquí (hidrolato de flor de naranjo amargo) para tónicos, brumas y mascarillas. Granel y marca propia bajo petición.",
        "badge": "Agua floral • Flor de naranjo amargo • Tónico y bruma",
        "subtitle": "Hidrolato de flores de Citrus aurantium",
        "lead": "El agua de azahar —maa zhar— es la segunda gran agua floral de Marruecos después del agua de rosas. Destilada a partir de flores de naranjo amargo, tiene un aroma fresco y delicado y se usa como tónico suave y en el hammam.",
        "overview": "El agua de azahar es el agua aromática que se obtiene al destilar al vapor las flores del naranjo amargo (Citrus aurantium), el mismo proceso que produce el aceite esencial de neroli. En Marruecos se usa en cocina y en belleza: como tónico refrescante, para mezclar ghassoul y polvos y para perfumar la piel tras el hammam. Para las marcas, complementa al agua de rosas en una gama de aguas florales. La calidad microbiológica y la conservación deben documentarse en los productos terminados.",
        "benefits": [
          {
            "title": "Tónico suave y refrescante",
            "description": "Elimina residuos tras la limpieza y deja la piel fresca."
          },
          {
            "title": "Aroma natural delicado",
            "description": "Un suave aroma floral apreciado en el cuidado de rostro y cuerpo."
          },
          {
            "title": "Preparación de mascarillas",
            "description": "Líquido tradicional para mezclar ghassoul y polvos marroquíes."
          },
          {
            "title": "Complemento del agua de rosas",
            "description": "Completa una gama de aguas florales marroquíes."
          }
        ],
        "applications": [
          "Tónicos y brumas faciales",
          "Base líquida para mascarillas de arcilla",
          "Rituales de hammam y spa",
          "Fase acuosa de cremas y geles"
        ],
        "usage": [
          "Tras la limpieza, pulverizar sobre el rostro o aplicar con un algodón.",
          "Usar como bruma refrescante durante el día.",
          "Mezclar con ghassoul o polvos para preparar una mascarilla."
        ],
        "precautions": [
          "Uso externo; evitar el contacto con los ojos.",
          "Conservar en lugar fresco y oscuro y cerrar bien tras abrir.",
          "Los grados alimentario y cosmético son productos distintos: indique su uso."
        ],
        "packagingOptions": [
          {
            "title": "Envases a granel",
            "description": "Formatos disponibles bajo petición.",
            "moq": "Disponible bajo petición"
          },
          {
            "title": "Pulverizadores de marca propia",
            "description": "Tamaños confirmados bajo petición.",
            "moq": "Disponible bajo petición"
          }
        ],
        "faq": [
          {
            "q": "¿Es lo mismo que el aceite de neroli?",
            "a": "No. El neroli es el aceite esencial; el agua de azahar es el agua aromática recogida en la misma destilación y es mucho más suave."
          },
          {
            "q": "¿Es un destilado auténtico?",
            "a": "Suministramos agua floral destilada; la especificación y el COA de cada lote se facilitan bajo petición."
          },
          {
            "q": "¿Se puede usar en cocina?",
            "a": "El agua de azahar alimentaria es un producto distinto. Indique su uso al solicitar presupuesto."
          }
        ],
        "moq": "Disponible bajo petición",
        "shortExtraction": "Destilación al vapor",
        "shortOrigin": "Marruecos"
      }
    },
    {
      "slug": "black-seed-oil",
      "status": "draft",
      "category": "oils",
      "image": "/assets/photo-pending.svg",
      "gallery": [
        "/assets/photo-pending.svg"
      ],
      "bestFor": "Hair and scalp oils, body oils, soap making, cosmetic blends",
      "formats": "Available on request",
      "moq": "Available on request",
      "specs": {
        "inci": "Nigella Sativa Seed Oil",
        "botanicalName": "Nigella sativa L.",
        "casNumber": "Available on request",
        "extraction": "Mechanical cold-pressing of seeds (to be confirmed per lot)",
        "origin": "To be confirmed",
        "grade": "Available on request",
        "certifications": "Available on request",
        "shelfLife": "Available on request",
        "appearance": "Amber to dark amber oil with a strong, spicy characteristic odour"
      },
      "en": {
        "title": "Black Seed Oil (Nigella Sativa Oil)",
        "metaTitle": "Black Seed Oil (Nigella Sativa) | Cosmetic Oil Wholesale",
        "metaDescription": "Cold-pressed black seed oil (Nigella sativa seed oil) for hair, scalp and body care formulations. Bulk and private label availability on request.",
        "badge": "Cold-Pressed • Nigella Sativa • Hair & Body Oils",
        "subtitle": "Cosmetic Nigella sativa seed oil",
        "lead": "Black seed oil, pressed from the small black seeds of Nigella sativa, is a traditional oil across North Africa and the Middle East. In cosmetics it is used mainly in hair, scalp and body oils, usually blended with milder oils such as argan.",
        "overview": "Nigella sativa seeds — known as habba sawda or sanouj — yield a dark amber oil with a strong, spicy odour. Its fatty-acid profile is rich in linoleic acid, and it naturally contains volatile compounds, notably thymoquinone, which give it its characteristic smell. In cosmetic formulas it is mostly used at moderate levels in blends: hair and scalp oils, beard oils, body oils and soaps. Its strong aroma and potential to irritate sensitive skin mean it is rarely used pure on the face. This page covers the cosmetic grade only; food supplements are regulated separately.",
        "benefits": [
          {
            "title": "Nourishing Hair and Scalp Oils",
            "description": "A traditional ingredient in pre-wash oil treatments for hair and scalp."
          },
          {
            "title": "Linoleic-Rich Profile",
            "description": "Linoleic acid helps support the skin's lipid barrier in body oil blends."
          },
          {
            "title": "Distinctive Heritage Ingredient",
            "description": "Widely recognised in North African and Middle Eastern beauty traditions."
          },
          {
            "title": "Blends Well with Argan",
            "description": "Often combined with argan oil to soften its aroma and texture."
          }
        ],
        "applications": [
          "Hair and scalp oil blends",
          "Beard and body oils",
          "Soap making",
          "Blends with argan and other carrier oils"
        ],
        "usage": [
          "Hair: massage a few drops, ideally blended with argan oil, into the scalp and lengths 30 minutes before washing.",
          "Body: blend with a milder carrier oil before applying to damp skin.",
          "Formulation: typically used as part of a blend rather than pure."
        ],
        "precautions": [
          "Can irritate sensitive skin: patch-test and dilute; avoid the eye area.",
          "Strong odour — consider blending or fragrance in finished products.",
          "Cosmetic grade only; not sold here as a food supplement."
        ],
        "packagingOptions": [
          {
            "title": "Bulk containers",
            "description": "Formats available on request.",
            "moq": "Available on request"
          },
          {
            "title": "Private label bottles",
            "description": "Dropper or pump bottles on request.",
            "moq": "Available on request"
          }
        ],
        "faq": [
          {
            "q": "Is black seed oil the same as black cumin oil?",
            "a": "Yes, 'black cumin' is a common name for Nigella sativa, although it is not botanically related to cumin."
          },
          {
            "q": "Where does your black seed oil come from?",
            "a": "The seed origin is confirmed for each lot on the specification and COA."
          },
          {
            "q": "Can it be used on the face?",
            "a": "It is usually used diluted in blends and rarely pure on the face because of its strong aroma and irritation potential."
          }
        ],
        "moq": "Available on request",
        "shortExtraction": "Cold-pressed seeds",
        "shortOrigin": "Origin per lot"
      },
      "fr": {
        "title": "Huile de Nigelle (Huile de Graines de Nigella Sativa)",
        "metaTitle": "Huile de Nigelle (Nigella Sativa) | Huile Cosmétique en Gros",
        "metaDescription": "Huile de nigelle pressée à froid (Nigella sativa seed oil) pour soins des cheveux, du cuir chevelu et du corps. Vrac et marque blanche sur demande.",
        "badge": "Pressée à Froid • Nigella Sativa • Huiles Cheveux & Corps",
        "subtitle": "Huile cosmétique de graines de Nigella sativa",
        "lead": "L'huile de nigelle, pressée à partir des petites graines noires de Nigella sativa, est une huile traditionnelle d'Afrique du Nord et du Moyen-Orient. En cosmétique, elle entre surtout dans les huiles pour cheveux, cuir chevelu et corps, souvent mélangée à des huiles plus douces comme l'argan.",
        "overview": "Les graines de Nigella sativa — habba sawda ou sanouj — donnent une huile ambrée foncée à l'odeur forte et épicée. Riche en acide linoléique, elle contient naturellement des composés volatils, dont la thymoquinone, responsables de son odeur. En formulation, elle s'utilise surtout à doses modérées dans des mélanges : huiles capillaires, huiles à barbe, huiles corps et savons. Son arôme puissant et son potentiel irritant sur peau sensible font qu'on l'applique rarement pure sur le visage. Cette fiche concerne uniquement la qualité cosmétique.",
        "benefits": [
          {
            "title": "Huiles Nourrissantes Cheveux et Cuir Chevelu",
            "description": "Ingrédient traditionnel des bains d'huile avant shampooing."
          },
          {
            "title": "Profil Riche en Acide Linoléique",
            "description": "L'acide linoléique soutient la barrière cutanée dans les huiles corps."
          },
          {
            "title": "Ingrédient Patrimonial",
            "description": "Très connue dans les traditions de beauté du Maghreb et du Moyen-Orient."
          },
          {
            "title": "S'Associe à l'Argan",
            "description": "Souvent mélangée à l'huile d'argan pour adoucir son arôme et sa texture."
          }
        ],
        "applications": [
          "Mélanges d'huiles capillaires",
          "Huiles à barbe et huiles corps",
          "Savonnerie",
          "Assemblages avec l'argan et d'autres huiles"
        ],
        "usage": [
          "Cheveux : masser quelques gouttes, idéalement mélangées à l'argan, sur le cuir chevelu et les longueurs 30 minutes avant le shampooing.",
          "Corps : diluer dans une huile plus douce avant application sur peau humide.",
          "Formulation : généralement utilisée en mélange plutôt que pure."
        ],
        "precautions": [
          "Peut irriter les peaux sensibles : faire un test et diluer ; éviter le contour des yeux.",
          "Odeur forte : prévoir un assemblage ou un parfum dans les produits finis.",
          "Qualité cosmétique uniquement ; non vendue ici comme complément alimentaire."
        ],
        "packagingOptions": [
          {
            "title": "Contenants en vrac",
            "description": "Formats disponibles sur demande.",
            "moq": "Disponible sur demande"
          },
          {
            "title": "Flacons marque blanche",
            "description": "Compte-gouttes ou pompe sur demande.",
            "moq": "Disponible sur demande"
          }
        ],
        "faq": [
          {
            "q": "Huile de nigelle et huile de cumin noir, est-ce pareil ?",
            "a": "Oui, « cumin noir » est un nom courant de Nigella sativa, bien qu'elle ne soit pas botaniquement liée au cumin."
          },
          {
            "q": "D'où vient votre huile de nigelle ?",
            "a": "L'origine des graines est confirmée pour chaque lot sur la fiche technique et le COA."
          },
          {
            "q": "Peut-on l'utiliser sur le visage ?",
            "a": "On l'utilise généralement diluée dans un mélange et rarement pure sur le visage, en raison de son arôme fort et de son potentiel irritant."
          }
        ],
        "moq": "Disponible sur demande",
        "shortExtraction": "Graines pressées à froid",
        "shortOrigin": "Origine selon le lot"
      },
      "ar": {
        "title": "زيت الحبة السوداء (زيت بذور النيجيلا)",
        "metaTitle": "زيت الحبة السوداء (Nigella Sativa) | زيت تجميلي بالجملة",
        "metaDescription": "زيت الحبة السوداء المعصور على البارد للعناية بالشعر وفروة الرأس والجسم. الجملة والعلامة الخاصة عند الطلب.",
        "badge": "معصور على البارد • حبة البركة • زيوت الشعر والجسم",
        "subtitle": "زيت بذور Nigella sativa للاستعمال التجميلي",
        "lead": "زيت الحبة السوداء، المعصور من بذور Nigella sativa الصغيرة، زيت تقليدي في شمال إفريقيا والشرق الأوسط. يُستعمل في التجميل أساساً في زيوت الشعر وفروة الرأس والجسم، وغالباً ممزوجاً بزيوت ألطف كالأركان.",
        "overview": "تعطي بذور الحبة السوداء (السانوج) زيتاً كهرمانياً داكناً برائحة قوية وحارة. تركيبته غنية بحمض اللينوليك، ويحتوي طبيعياً على مركبات متطايرة أبرزها الثيموكينون المسؤول عن رائحته. يُستعمل في التركيبات بنسب معتدلة ضمن خلطات: زيوت الشعر واللحية والجسم والصابون. ولقوة رائحته واحتمال تهييجه للبشرة الحساسة نادراً ما يُستعمل نقياً على الوجه. تخص هذه الصفحة الدرجة التجميلية فقط.",
        "benefits": [
          {
            "title": "زيوت مغذية للشعر وفروة الرأس",
            "description": "مكوّن تقليدي في حمامات الزيت قبل غسل الشعر."
          },
          {
            "title": "غني بحمض اللينوليك",
            "description": "يدعم حاجز البشرة ضمن خلطات زيوت الجسم."
          },
          {
            "title": "مكوّن تراثي",
            "description": "معروف على نطاق واسع في تقاليد الجمال المغاربية والمشرقية."
          },
          {
            "title": "يمتزج جيداً مع الأركان",
            "description": "يُمزج غالباً بزيت الأركان لتلطيف رائحته وقوامه."
          }
        ],
        "applications": [
          "خلطات زيوت الشعر",
          "زيوت اللحية والجسم",
          "صناعة الصابون",
          "خلطات مع الأركان وزيوت أخرى"
        ],
        "usage": [
          "الشعر: دلّك بضع قطرات ممزوجة بزيت الأركان على فروة الرأس والخصلات قبل الغسل بـ30 دقيقة.",
          "الجسم: يُخفف بزيت ألطف قبل وضعه على بشرة رطبة.",
          "التصنيع: يُستعمل عادة ضمن خلطة لا نقياً."
        ],
        "precautions": [
          "قد يهيج البشرة الحساسة: اختبره وخففه وتجنب محيط العين.",
          "رائحته قوية؛ يُنصح بالخلط أو التعطير في المنتجات الجاهزة.",
          "الدرجة التجميلية فقط، ولا يُباع هنا كمكمل غذائي."
        ],
        "packagingOptions": [
          {
            "title": "عبوات بالجملة",
            "description": "الأحجام متوفرة عند الطلب.",
            "moq": "متوفر عند الطلب"
          },
          {
            "title": "قوارير بعلامة خاصة",
            "description": "قطارة أو مضخة عند الطلب.",
            "moq": "متوفر عند الطلب"
          }
        ],
        "faq": [
          {
            "q": "هل زيت الحبة السوداء هو زيت الكمون الأسود؟",
            "a": "نعم، «الكمون الأسود» اسم شائع لنبات Nigella sativa رغم أنه لا يمت للكمون بصلة نباتية."
          },
          {
            "q": "من أين يأتي زيتكم؟",
            "a": "يُؤكد منشأ البذور لكل دفعة في المواصفات وشهادة التحليل."
          },
          {
            "q": "هل يُستعمل على الوجه؟",
            "a": "يُستعمل عادة مخففاً ضمن خلطة، ونادراً نقياً على الوجه لقوة رائحته واحتمال تهييجه."
          }
        ],
        "moq": "متوفر عند الطلب",
        "shortExtraction": "بذور معصورة على البارد",
        "shortOrigin": "المنشأ حسب الدفعة"
      },
      "es": {
        "title": "Aceite de semilla negra (aceite de Nigella sativa)",
        "metaTitle": "Aceite de Nigella Sativa | Aceite Cosmético al por Mayor",
        "metaDescription": "Aceite de semilla negra prensado en frío (Nigella sativa seed oil) para cuidado de cabello, cuero cabelludo y cuerpo. Granel y marca propia bajo petición.",
        "badge": "Prensado en frío • Nigella sativa • Aceites capilares y corporales",
        "subtitle": "Aceite cosmético de semilla de Nigella sativa",
        "lead": "El aceite de semilla negra, prensado a partir de las pequeñas semillas de Nigella sativa, es un aceite tradicional del norte de África y Oriente Medio. En cosmética se usa sobre todo en aceites para cabello, cuero cabelludo y cuerpo, normalmente mezclado con aceites más suaves como el argán.",
        "overview": "Las semillas de Nigella sativa —habba sawda o sanouj— dan un aceite ámbar oscuro de olor intenso y especiado. Rico en ácido linoleico, contiene de forma natural compuestos volátiles, sobre todo timoquinona, responsables de su olor. En formulación se usa a dosis moderadas en mezclas: aceites capilares, de barba, corporales y jabones. Por su aroma intenso y su posible efecto irritante en pieles sensibles, rara vez se aplica puro en el rostro. Esta ficha se refiere solo al grado cosmético.",
        "benefits": [
          {
            "title": "Aceites nutritivos para cabello y cuero cabelludo",
            "description": "Ingrediente tradicional de los baños de aceite previos al lavado."
          },
          {
            "title": "Rico en ácido linoleico",
            "description": "El ácido linoleico apoya la barrera cutánea en aceites corporales."
          },
          {
            "title": "Ingrediente de tradición",
            "description": "Muy conocido en las tradiciones de belleza del Magreb y Oriente Medio."
          },
          {
            "title": "Combina con el argán",
            "description": "Suele mezclarse con aceite de argán para suavizar su aroma y textura."
          }
        ],
        "applications": [
          "Mezclas de aceites capilares",
          "Aceites de barba y corporales",
          "Jabonería",
          "Mezclas con argán y otros aceites"
        ],
        "usage": [
          "Cabello: masajear unas gotas, idealmente mezcladas con argán, en cuero cabelludo y largos 30 minutos antes del lavado.",
          "Cuerpo: diluir en un aceite más suave antes de aplicar sobre la piel húmeda.",
          "Formulación: suele usarse en mezcla y no puro."
        ],
        "precautions": [
          "Puede irritar las pieles sensibles: hacer una prueba y diluir; evitar el contorno de ojos.",
          "Olor intenso: prever mezcla o perfume en productos terminados.",
          "Solo grado cosmético; no se vende aquí como complemento alimenticio."
        ],
        "packagingOptions": [
          {
            "title": "Envases a granel",
            "description": "Formatos disponibles bajo petición.",
            "moq": "Disponible bajo petición"
          },
          {
            "title": "Frascos de marca propia",
            "description": "Cuentagotas o dosificador bajo petición.",
            "moq": "Disponible bajo petición"
          }
        ],
        "faq": [
          {
            "q": "¿Es lo mismo que el aceite de comino negro?",
            "a": "Sí, «comino negro» es un nombre común de Nigella sativa, aunque botánicamente no está emparentada con el comino."
          },
          {
            "q": "¿De dónde procede su aceite?",
            "a": "El origen de la semilla se confirma para cada lote en la especificación y el COA."
          },
          {
            "q": "¿Se puede usar en el rostro?",
            "a": "Suele usarse diluido en mezclas y rara vez puro en el rostro por su aroma intenso y su potencial irritante."
          }
        ],
        "moq": "Disponible bajo petición",
        "shortExtraction": "Semillas prensadas en frío",
        "shortOrigin": "Origen según lote"
      }
    },
    {
      "slug": "face-cleanser",
      "category": "skincare",
      "image": "/image/face-cleanser.webp",
      "gallery": ["/image/face-cleanser.webp"],
      "bestFor": "Daily facial cleansing for normal to oily skin, private label skincare lines",
      "formats": "200ml pump bottles (OEM), 5L & 25L bulk jerrycans",
      "moq": "50 Units (OEM) / 5 Liters (Bulk)",
      "specs": {
        "inci": "Aqua, Glycerin, Coco-Glucoside, Cocamidopropyl Betaine, Salicylic Acid, Panthenol",
        "botanicalName": "Formulated Cosmetic Gel Cleanser",
        "casNumber": "Mixture / Finished Formulation",
        "extraction": "Cold-process gentle surfactant blending",
        "origin": "Formulated & Manufactured in Morocco",
        "grade": "Finished Cosmetic Grade (Normal to Oily Skin)",
        "certifications": "Batch COA and SDS; certification documents on request",
        "shelfLife": "24 months unopened in cool, dry storage",
        "appearance": "Clear translucent amber-orange gel with mild fresh scent"
      },
      "en": {
        "title": "Face Cleanser (Normal to Oily Skin)",
        "metaTitle": "Private Label Face Cleanser Wholesale | Moroccan Skin Care",
        "metaDescription": "Wholesale gentle foaming face cleanser for normal to oily skin. Available in 200ml OEM pump bottles or bulk drums for skincare brands.",
        "badge": "Facial Care · OEM & Bulk",
        "subtitle": "Penetrating, thorough facial cleanser for normal to oily skin",
        "lead": "A balanced, non-stripping facial gel cleanser formulated for normal to oily skin. Removes excess sebum and daily impurities while leaving the complexion fresh and comfortable.",
        "overview": "Our Face Cleanser is developed for skincare brands, spas, and distributors looking for a ready-to-brand daily facial wash. Supplied in 200ml pump bottles or bulk containers for custom filling.",
        "moq": "50 Units (OEM) / 5 Liters (Bulk)",
        "shortExtraction": "Gentle surfactant blend",
        "shortOrigin": "Morocco",
        "specs": {
          "extraction": "Cold-process gentle surfactant blending",
          "origin": "Formulated & Manufactured in Morocco",
          "grade": "Cosmetic Grade — Normal to Oily Skin",
          "certifications": "Batch COA and SDS; certification documents on request",
          "shelfLife": "24 months unopened",
          "appearance": "Clear translucent amber-orange gel"
        },
        "benefits": [
          { "title": "Balanced Sebum Control", "description": "Clears excess surface oil and pore buildup without leaving skin tight or dry." },
          { "title": "Gentle Daily Formula", "description": "Mild plant-derived surfactants suitable for morning and evening cleansing routines." },
          { "title": "Private Label Ready", "description": "Supplied in 200ml pump bottles with custom label options or bulk 5L/25L jerrycans." }
        ],
        "applications": [
          "Daily facial cleansing for normal, combination, and oily skin types",
          "Private label and OEM skincare brand launches",
          "Spa facial prep before clay masks and serums"
        ],
        "packagingOptions": [
          { "title": "200ml Pump Bottle (OEM)", "description": "Ready-to-label 200ml (6.7 fl. oz.) bottle with white dispenser pump.", "moq": "50 Units" },
          { "title": "Bulk Jerrycans (5L / 25L)", "description": "HDPE containers for local filling and spa back-bar refilling.", "moq": "5 Liters" }
        ],
        "faq": [
          { "q": "Can we customize the label and bottle size?", "a": "Yes, we offer custom labeling on 200ml pump bottles starting at 50 units, as well as bulk supply for your own packaging." },
          { "q": "What skin types is this cleanser formulated for?", "a": "It is formulated specifically for normal, combination, and oily skin." }
        ]
      },
      "fr": {
        "title": "Nettoyant Visage (Peaux Normales à Grasses)",
        "metaTitle": "Nettoyant Visage Marque Blanche & Vrac | Moroccan Skin Care",
        "metaDescription": "Gel nettoyant visage doux pour peaux normales à grasses en gros et marque blanche. Flacons pompe 200ml ou bidons vrac.",
        "badge": "Soin Visage · OEM & Vrac",
        "subtitle": "Gel nettoyant purifiant doux pour peaux normales à grasses",
        "lead": "Un gel nettoyant visage équilibré conçu pour les peaux normales à grasses. Élimine l'excès de sébum et les impuretés quotidiennes tout en respectant la barrière cutanée.",
        "overview": "Notre Nettoyant Visage est destiné aux marques cosmétiques, spas et distributeurs recherchant un soin lavant prêt à commercialiser en marque blanche ou en vrac.",
        "moq": "50 Unités (OEM) / 5 Litres (Vrac)",
        "shortExtraction": "Base lavante douce",
        "shortOrigin": "Maroc",
        "specs": {
          "extraction": "Mélange à froid de tensioactifs doux",
          "origin": "Formulé et fabriqué au Maroc",
          "grade": "Grade Cosmétique — Peaux Normales à Grasses",
          "certifications": "COA et FDS par lot ; documents sur demande",
          "shelfLife": "24 mois fermé",
          "appearance": "Gel translucide ambré"
        },
        "benefits": [
          { "title": "Régulation du Sébum", "description": "Nettoie les pores et l'excès de sébum sans dessécher la peau." },
          { "title": "Formule Douce Quotidienne", "description": "Tensioactifs doux d'origine végétale adaptés à un usage matin et soir." },
          { "title": "Prêt pour Marque Blanche", "description": "Disponible en flacon pompe 200ml personnalisé ou en bidons vrac 5L/25L." }
        ],
        "applications": [
          "Nettoyage quotidien des peaux normales, mixtes et grasses",
          "Lancement de gammes cosmétiques en marque blanche",
          "Préparation du visage en spa avant les masques à l'argile"
        ],
        "packagingOptions": [
          { "title": "Flacon Pompe 200ml (OEM)", "description": "Flacon 200ml prêt à étiqueter avec pompe distributrice blanche.", "moq": "50 Unités" },
          { "title": "Bidons Vrac (5L / 25L)", "description": "Bidons PEHD pour conditionnement local ou usage cabine.", "moq": "5 Litres" }
        ],
        "faq": [
          { "q": "Pouvons-nous personnaliser l'étiquette ?", "a": "Oui, l'étiquetage personnalisé est disponible dès 50 unités en format 200ml." },
          { "q": "Pour quel type de peau est-il adapté ?", "a": "Il est formulé pour les peaux normales, mixtes et grasses." }
        ]
      },
      "ar": {
        "title": "غسول الوجه (للبشرة العادية إلى الدهنية)",
        "metaTitle": "غسول الوجه بالجملة والعلامة الخاصة | Moroccan Skin Care",
        "metaDescription": "غسول وجه لطيف للبشرة العادية إلى الدهنية متوفر بالجملة أو بعبوات 200 مل للعلامة الخاصة.",
        "badge": "العناية بالوجه · علامة خاصة وجملة",
        "subtitle": "جل منظف عميق ولطيف للبشرة العادية إلى الدهنية",
        "lead": "غسول وجه متوازن ينظف البشرة العادية إلى الدهنية بعمق، ويزيل الدهون الزائدة والشوائب اليومية دون أن يسبب جفافاً أو شداً للبشرة.",
        "overview": "تم تطوير غسول الوجه للعلامات التجارية والمنتجعات الصحية والموزعين الباحثين عن منتج يومي جاهز للتعبئة أو للعلامة الخاصة.",
        "moq": "50 وحدة (علامة خاصة) / 5 لتر (جملة)",
        "shortExtraction": "مزيج منظفات لطيفة",
        "shortOrigin": "المغرب",
        "specs": {
          "extraction": "مزج بارد لمكونات منظفة لطيفة",
          "origin": "مصنع في المغرب",
          "grade": "درجة تجميلية — للبشرة العادية إلى الدهنية",
          "certifications": "شهادة التحليل COA و SDS حسب الطلب",
          "shelfLife": "24 شهراً قبل الفتح",
          "appearance": "جل شفاف بلون برتقالي عنبري"
        },
        "benefits": [
          { "title": "تنظيف متوازن للدهون", "description": "يزيل الدهون الزائدة وينقي المسام دون التسبب في جفاف البشرة." },
          { "title": "تركيبة يومية لطيفة", "description": "مناسب للاستخدام الصباحي والمسائي بفضل مكوناته اللطيفة." },
          { "title": "جاهز للعلامة الخاصة", "description": "متوفر في عبوات بمضخة سعة 200 مل أو عبوات جملة 5 و25 لتر." }
        ],
        "applications": [
          "التنظيف اليومي للبشرة العادية والمختلطة والدهنية",
          "إطلاق خطوط العناية بالبشرة بالعلامة الخاصة",
          "تحضير البشرة في السبا قبل أقنعة الغاسول"
        ],
        "packagingOptions": [
          { "title": "عبوة بمضخة 200 مل (OEM)", "description": "عبوة 200 مل جاهزة لوضع ملصق علامتك التجارية.", "moq": "50 وحدة" },
          { "title": "عبوات الجملة (5 لتر / 25 لتر)", "description": "عبوات مخصصة للتعبئة المحلية أو استخدام الصالونات.", "moq": "5 لتر" }
        ],
        "faq": [
          { "q": "هل يمكن تخصيص الملصق التجاري؟", "a": "نعم، نوفر خدمة العلامة الخاصة ابتداءً من 50 عبوة سعة 200 مل." },
          { "q": "لأي نوع بشرة يناسب هذا الغسول؟", "a": "مصمم خصيصاً للبشرة العادية والمختلطة والدهنية." }
        ]
      },
      "es": {
        "title": "Limpiador Facial (Piel Normal a Grasa)",
        "metaTitle": "Limpiador Facial al por Mayor y Marca Blanca | Moroccan Skin Care",
        "metaDescription": "Gel limpiador facial suave para piel normal a grasa al por mayor y marca propia. Envases de 200ml o bidones a granel.",
        "badge": "Cuidado Facial · OEM y Granel",
        "subtitle": "Limpiador facial profundo y suave para piel normal a grasa",
        "lead": "Gel limpiador facial equilibrado formulado para piel normal a grasa. Elimina el exceso de sebo y las impurezas diarias manteniendo la piel fresca y confortable.",
        "overview": "Nuestro limpiador facial está pensado para marcas cosméticas, spas y distribuidores que buscan un producto diario listo para marca propia o suministro a granel.",
        "moq": "50 Unidades (OEM) / 5 Litros (Granel)",
        "shortExtraction": "Mezcla suave de tensioactivos",
        "shortOrigin": "Marruecos",
        "specs": {
          "extraction": "Mezcla en frío de tensioactivos suaves",
          "origin": "Formulado y fabricado en Marruecos",
          "grade": "Grado Cosmético — Piel Normal a Grasa",
          "certifications": "COA y FDS por lote; documentos bajo petición",
          "shelfLife": "24 meses cerrado",
          "appearance": "Gel translúcido ámbar"
        },
        "benefits": [
          { "title": "Control Equilibrado del Sebo", "description": "Limpia los poros y el exceso de grasa sin resecar la piel." },
          { "title": "Fórmula Diaria Suave", "description": "Apto para uso diario de mañana y noche." },
          { "title": "Listo para Marca Blanca", "description": "Disponible en frascos con dosificador de 200ml o garrafas de 5L/25L." }
        ],
        "applications": [
          "Limpieza facial diaria para pieles normales, mixtas y grasas",
          "Lanzamientos de líneas de cuidado facial en marca propia",
          "Preparación facial en spa antes de mascarillas de arcilla"
        ],
        "packagingOptions": [
          { "title": "Frasco Dosificador 200ml (OEM)", "description": "Envase de 200ml listo para etiquetar con dosificador.", "moq": "50 Unidades" },
          { "title": "Garrafas a Granel (5L / 25L)", "description": "Envases HDPE para envasado local o uso profesional en spa.", "moq": "5 Litros" }
        ],
        "faq": [
          { "q": "¿Se puede personalizar la etiqueta?", "a": "Sí, ofrecemos etiquetado personalizado desde 50 unidades en formato 200ml." },
          { "q": "¿Para qué tipo de piel es adecuado?", "a": "Está formulado para piel normal, mixta y grasa." }
        ]
      }
    },
    {
      "slug": "body-milk-lotion",
      "category": "skincare",
      "image": "/image/body-milk-lotion.webp",
      "gallery": ["/image/body-milk-lotion.webp"],
      "bestFor": "Daily body hydration, soothing plant-based milk care, spa & private label lines",
      "formats": "75ml & 250ml bottles (OEM), 5L & 25L bulk jerrycans",
      "moq": "50 Units (OEM) / 5 Liters (Bulk)",
      "specs": {
        "inci": "Aqua, Caprylic/Capric Triglyceride, Glycerin, Oryza Sativa Bran Extract, Linum Usitatissimum Seed Extract, Centella Asiatica Extract",
        "botanicalName": "Plant-Based Milk Body Emulsion",
        "casNumber": "Mixture / Finished Formulation",
        "extraction": "Emulsified plant-milk skincare formulation",
        "origin": "Formulated & Manufactured in Morocco",
        "grade": "Finished Cosmetic Body Care Grade",
        "certifications": "Batch COA and SDS; certification documents on request",
        "shelfLife": "24 months unopened in cool, dry storage",
        "appearance": "Smooth ivory-white fluid body milk emulsion"
      },
      "en": {
        "title": "Body Milk Lotion (Soothing Plant-Based Milks)",
        "metaTitle": "Body Milk Lotion Wholesale & Private Label | Moroccan Skin Care",
        "metaDescription": "Soothing plant-based body milk lotion with centella, rice & linseed extracts. Wholesale bulk and OEM private label bottles.",
        "badge": "Body Care · OEM & Bulk",
        "subtitle": "Soothing plant-based body milk with centella, rice & linseed",
        "lead": "A lightweight, fast-absorbing body milk lotion enriched with soothing plant-based milks of centella, rice, and linseed to soften and hydrate skin after bath or hammam.",
        "overview": "Our Body Milk Lotion combines botanical comfort with a silky, non-greasy finish. Ideal for hotel amenities, spa retail, and private label body care collections.",
        "moq": "50 Units (OEM) / 5 Liters (Bulk)",
        "shortExtraction": "Plant-milk emulsion",
        "shortOrigin": "Morocco",
        "specs": {
          "extraction": "Emulsified plant-milk skincare formulation",
          "origin": "Formulated & Manufactured in Morocco",
          "grade": "Cosmetic Body Care Grade",
          "certifications": "Batch COA and SDS; certification documents on request",
          "shelfLife": "24 months unopened",
          "appearance": "Smooth ivory-white body milk"
        },
        "benefits": [
          { "title": "Soothing Plant Milks", "description": "Formulated with centella, rice, and linseed extracts to comfort dry or post-exfoliation skin." },
          { "title": "Lightweight Absorption", "description": "Fluid milky texture absorbs quickly without leaving a sticky or heavy residue." },
          { "title": "Amenity & Retail Sizes", "description": "Available in 75ml travel/hotel bottles, 250ml retail bottles, or 5L/25L bulk." }
        ],
        "applications": [
          "Daily full-body moisturizing after shower or hammam rituals",
          "Boutique hotel and spa amenity collections",
          "Private label body care product lines"
        ],
        "packagingOptions": [
          { "title": "75ml / 250ml Bottles (OEM)", "description": "Ready-to-brand apothecary bottles with tamper-evident seal.", "moq": "50 Units" },
          { "title": "Bulk Jerrycans (5L / 25L)", "description": "Bulk emulsion for spa dispensers and custom filling.", "moq": "5 Liters" }
        ],
        "faq": [
          { "q": "Is the body milk suitable for post-hammam use?", "a": "Yes, its soothing centella, rice, and linseed formula calms and hydrates skin right after exfoliation." },
          { "q": "What bottle sizes are available for private label?", "a": "We supply 75ml travel/amenity bottles and 250ml retail bottles starting at 50 units." }
        ]
      },
      "fr": {
        "title": "Lait Corporel Hydratant (Laits Végétaux)",
        "metaTitle": "Lait Corporel Grossiste & Marque Blanche | Moroccan Skin Care",
        "metaDescription": "Lait corporel apaisant aux laits végétaux de centella, riz et lin. Disponible en gros et marque blanche.",
        "badge": "Soin Corps · OEM & Vrac",
        "subtitle": "Lait corporel apaisant aux laits végétaux de centella, riz et lin",
        "lead": "Un lait corporel fluide à absorption rapide enrichi aux extraits végétaux de centella, riz et lin pour adoucir et hydrater la peau après le bain ou le hammam.",
        "overview": "Notre Lait Corporel associe confort botanique et fini soyeux non gras. Idéal pour l'hôtellerie, les spas et les gammes de soins corporels en marque blanche.",
        "moq": "50 Unités (OEM) / 5 Litres (Vrac)",
        "shortExtraction": "Émulsion aux laits végétaux",
        "shortOrigin": "Maroc",
        "specs": {
          "extraction": "Émulsion cosmétique aux extraits végétaux",
          "origin": "Formulé et fabriqué au Maroc",
          "grade": "Grade Cosmétique Soin Corps",
          "certifications": "COA et FDS par lot ; documents sur demande",
          "shelfLife": "24 mois fermé",
          "appearance": "Lait fluide blanc ivoire"
        },
        "benefits": [
          { "title": "Extraits Végétaux Apaisants", "description": "Centella, riz et lin pour nourrir et apaiser la peau après le gommage." },
          { "title": "Texture Légère Non Grasse", "description": "Pénètre rapidement sans film collant." },
          { "title": "Formats Hôtellerie & Vente", "description": "Disponible en 75ml, 250ml marque blanche ou bidons vrac 5L/25L." }
        ],
        "applications": [
          "Hydratation corporelle quotidienne après la douche ou le hammam",
          "Gammes d'accueil pour hôtels et spas",
          "Lignes de soins corporels en marque blanche"
        ],
        "packagingOptions": [
          { "title": "Flacons 75ml / 250ml (OEM)", "description": "Flacons prêts à étiqueter avec bande de garantie.", "moq": "50 Unités" },
          { "title": "Bidons Vrac (5L / 25L)", "description": "Vrac pour cabines de spa et conditionnement local.", "moq": "5 Litres" }
        ],
        "faq": [
          { "q": "Convient-il après un gommage au hammam ?", "a": "Oui, il apaise et réhydrate immédiatement la peau après l'exfoliation." },
          { "q": "Quels formats proposez-vous en OEM ?", "a": "Formats 75ml et 250ml à partir de 50 unités." }
        ]
      },
      "ar": {
        "title": "لوشن حليب الجسم (بمستخلصات نباتية مهدئة)",
        "metaTitle": "لوشن حليب الجسم بالجملة والعلامة الخاصة | Moroccan Skin Care",
        "metaDescription": "لوشن حليب للجسم بمستخلصات السنتيلا والأرز وبذور الكتان للترطيب اليومي، متوفر بالجملة والعلامة الخاصة.",
        "badge": "العناية بالجسم · علامة خاصة وجملة",
        "subtitle": "حليب مرطب ومهدئ للجسم بخلاصة السنتيلا والأرز وبذور الكتان",
        "lead": "لوشن خفيف وسريع الامتصاص غني بمستخلصات السنتيلا والأرز وبذور الكتان لتنعيم وترطيب البشرة بعد الاستحمام أو الحمام المغربي.",
        "overview": "يجمع لوشن حليب الجسم بين الراحة النباتية والملمس الحريري غير الدهني، مما يجعله مثالياً للفنادق والمنتجعات الصحية والعلامات التجارية الخاصة.",
        "moq": "50 وحدة (علامة خاصة) / 5 لتر (جملة)",
        "shortExtraction": "مستحلب حليب نباتي",
        "shortOrigin": "المغرب",
        "specs": {
          "extraction": "تركيبة مستحلب نباتي مرطب",
          "origin": "مصنع في المغرب",
          "grade": "درجة تجميلية للعناية بالجسم",
          "certifications": "شهادة التحليل COA و SDS حسب الطلب",
          "shelfLife": "24 شهراً قبل الفتح",
          "appearance": "حليب أبيض عاجي ناعم"
        },
        "benefits": [
          { "title": "ترطيب وتهدئة نباتية", "description": "غني بخلاصة السنتيلا والأرز والكتان لتهدئة البشرة بعد التقشير." },
          { "title": "امتصاص سريع", "description": "قوام خفيف يمتص بسرعة دون ترك أثر دهني أو لزج." },
          { "title": "أحجام متعددة", "description": "متوفر بعبوات 75 مل و250 مل للعلامة الخاصة أو عبوات جملة 5 و25 لتر." }
        ],
        "applications": [
          "الترطيب اليومي للجسم بعد الاستحمام أو الحمام المغربي",
          "مستلزمات الفنادق الفاخرة والمنتجعات الصحية",
          "إطلاق خطوط العناية بالجسم بالعلامة الخاصة"
        ],
        "packagingOptions": [
          { "title": "عبوات 75 مل / 250 مل (OEM)", "description": "عبوات جاهزة لوضع علامتك التجارية.", "moq": "50 وحدة" },
          { "title": "عبوات الجملة (5 لتر / 25 لتر)", "description": "للاستخدام في السبا أو إعادة التعبئة.", "moq": "5 لتر" }
        ],
        "faq": [
          { "q": "هل يناسب الاستخدام بعد الحمام المغربي؟", "a": "نعم، تركيبته المهدئة ترطب البشرة وتلطفها مباشرة بعد التقشير." },
          { "q": "ما هي الأحجام المتوفرة للعلامة الخاصة؟", "a": "نوفر عبوات 75 مل و250 مل ابتداءً من 50 وحدة." }
        ]
      },
      "es": {
        "title": "Loción Corporal de Leche Vegetal",
        "metaTitle": "Loción Corporal al por Mayor y Marca Blanca | Moroccan Skin Care",
        "metaDescription": "Leche corporal calmante con centella, arroz y lino. Disponible al por mayor y en envases de marca blanca.",
        "badge": "Cuidado Corporal · OEM y Granel",
        "subtitle": "Leche corporal calmante con extractos de centella, arroz y lino",
        "lead": "Una loción corporal ligera de rápida absorción enriquecida con leches vegetales calmantes de centella, arroz y lino para suavizar e hidratar la piel tras la ducha o el hammam.",
        "overview": "Nuestra Loción Corporal combina confort botánico con un acabado sedoso no graso. Ideal para hoteles, spas y líneas de cuidado corporal de marca propia.",
        "moq": "50 Unidades (OEM) / 5 Litros (Granel)",
        "shortExtraction": "Emulsión vegetal",
        "shortOrigin": "Marruecos",
        "specs": {
          "extraction": "Emulsión cosmética con extractos vegetales",
          "origin": "Formulado y fabricado en Marruecos",
          "grade": "Grado Cosmético Corporal",
          "certifications": "COA y FDS por lote; documentos bajo petición",
          "shelfLife": "24 meses cerrado",
          "appearance": "Leche fluida blanco marfil"
        },
        "benefits": [
          { "title": "Leches Vegetales Calmantes", "description": "Con centella, arroz y lino para hidratar y calmar la piel tras la exfoliación." },
          { "title": "Absorción Ligera", "description": "Textura fluida que se absorbe rápidamente sin sensación grasa." },
          { "title": "Formatos OEM y Granel", "description": "Disponible en 75ml, 250ml o garrafas a granel de 5L y 25L." }
        ],
        "applications": [
          "Hidratación corporal diaria tras la ducha o el hammam",
          "Amenities para hoteles boutique y spas",
          "Líneas de cuidado corporal en marca blanca"
        ],
        "packagingOptions": [
          { "title": "Frascos 75ml / 250ml (OEM)", "description": "Envases listos para etiquetar con precinto de seguridad.", "moq": "50 Unidades" },
          { "title": "Garrafas a Granel (5L / 25L)", "description": "Formato profesional para spas y envasado local.", "moq": "5 Litros" }
        ],
        "faq": [
          { "q": "¿Es adecuada después del hammam?", "a": "Sí, su fórmula con centella, arroz y lino calma e hidrata la piel tras la exfoliación." },
          { "q": "¿Qué tamaños OEM ofrecen?", "a": "Frascos de 75ml y 250ml desde 50 unidades." }
        ]
      }
    },
    {
      "slug": "rosemary-shampoo",
      "category": "haircare",
      "image": "/image/rosemary-shampoo.webp",
      "gallery": ["/image/rosemary-shampoo.webp"],
      "bestFor": "Scalp cleansing, nourishing hair care, volume & private label haircare lines",
      "formats": "200ml bottles (OEM), 5L & 25L bulk jerrycans",
      "moq": "50 Units (OEM) / 5 Liters (Bulk)",
      "specs": {
        "inci": "Aqua, Sodium Lauroyl Methyl Isethionate, Cocamidopropyl Betaine, Rosmarinus Officinalis Leaf Extract, Hydrolyzed Keratin, Panthenol",
        "botanicalName": "Rosmarinus officinalis + Hydrolyzed Keratin",
        "casNumber": "Mixture / Finished Formulation",
        "extraction": "Botanical rosemary infusion with hydrolyzed keratin",
        "origin": "Formulated & Manufactured in Morocco",
        "grade": "Finished Cosmetic Hair Care Grade",
        "certifications": "Batch COA and SDS; certification documents on request",
        "shelfLife": "24 months unopened in cool, dry storage",
        "appearance": "Creamy pearl-tinted shampoo with fresh herbal rosemary aroma"
      },
      "en": {
        "title": "Rosemary Hydrolyzed Keratin Shampoo",
        "metaTitle": "Rosemary Keratin Shampoo Wholesale & OEM | Moroccan Skin Care",
        "metaDescription": "Wholesale rosemary and hydrolyzed keratin shampoo for cleansing, nourishing, and adding volume. Available in 200ml OEM bottles or bulk.",
        "badge": "Hair Care · OEM & Bulk",
        "subtitle": "Cleansing, nourishing & volumizing rosemary keratin shampoo",
        "lead": "A revitalizing herbal shampoo combining Moroccan rosemary extract with hydrolyzed keratin to gently cleanse the scalp, nourish hair strands, and support natural body and volume.",
        "overview": "Formulated for haircare brands, salons, and spas, our Rosemary Shampoo delivers a clean, balanced wash without harsh buildup. Available in 200ml retail bottles or bulk containers.",
        "moq": "50 Units (OEM) / 5 Liters (Bulk)",
        "shortExtraction": "Rosemary & keratin blend",
        "shortOrigin": "Morocco",
        "specs": {
          "extraction": "Botanical rosemary infusion with hydrolyzed keratin",
          "origin": "Formulated & Manufactured in Morocco",
          "grade": "Cosmetic Hair Care Grade",
          "certifications": "Batch COA and SDS; certification documents on request",
          "shelfLife": "24 months unopened",
          "appearance": "Creamy shampoo with fresh rosemary aroma"
        },
        "benefits": [
          { "title": "Scalp Cleansing & Freshness", "description": "Removes product buildup and excess oil while keeping the scalp balanced." },
          { "title": "Hydrolyzed Keratin Support", "description": "Helps smooth hair cuticles, improve manageability, and reduce breakage from brushing." },
          { "title": "Natural Volume & Shine", "description": "Leaves fine to medium hair feeling fuller, lighter, and easy to detangle." }
        ],
        "applications": [
          "Daily or frequent scalp and hair cleansing",
          "Private label haircare collections paired with our Hair Oil",
          "Salon back-bar and hammam hair care rituals"
        ],
        "packagingOptions": [
          { "title": "200ml Retail Bottle (OEM)", "description": "200ml (6.76 fl. oz.) bottle with flip-top cap and custom label.", "moq": "50 Units" },
          { "title": "Bulk Jerrycans (5L / 25L)", "description": "Bulk salon and refilling containers.", "moq": "5 Liters" }
        ],
        "faq": [
          { "q": "Does this shampoo contain hydrolyzed keratin?", "a": "Yes, it pairs rosemary leaf extract with hydrolyzed keratin for smoother, fuller-feeling hair." },
          { "q": "Can we pair it with the Hair Oil in a private label set?", "a": "Yes, both are available with matching custom labels starting at 50 units." }
        ]
      },
      "fr": {
        "title": "Shampoing au Romarin & Kératine Hydrolysée",
        "metaTitle": "Shampoing Romarin Kératine Grossiste & OEM | Moroccan Skin Care",
        "metaDescription": "Shampoing au romarin et kératine hydrolysée en gros et marque blanche. Nettoie, nourrit et apporte du volume. Flacons 200ml ou vrac.",
        "badge": "Soin Cheveux · OEM & Vrac",
        "subtitle": "Shampoing purifiant, nourrissant et volumateur au romarin",
        "lead": "Un shampoing revitalisant associant l'extrait de romarin marocain à la kératine hydrolysée pour nettoyer le cuir chevelu en douceur, nourrir la fibre et apporter du volume.",
        "overview": "Conçu pour les marques capillaires, salons et spas, notre Shampoing au Romarin offre un lavage équilibré sans alourdir. Disponible en flacons de 200ml ou en vrac.",
        "moq": "50 Unités (OEM) / 5 Litres (Vrac)",
        "shortExtraction": "Infusion romarin & kératine",
        "shortOrigin": "Maroc",
        "specs": {
          "extraction": "Infusion de romarin avec kératine hydrolysée",
          "origin": "Formulé et fabriqué au Maroc",
          "grade": "Grade Cosmétique Capillaire",
          "certifications": "COA et FDS par lot ; documents sur demande",
          "shelfLife": "24 mois fermé",
          "appearance": "Shampoing crémeux au parfum frais de romarin"
        },
        "benefits": [
          { "title": "Cuir Chevelu Purifié", "description": "Élimine les résidus et l'excès de sébum tout en respectant l'équilibre du cuir chevelu." },
          { "title": "Apport en Kératine", "description": "Lisse les écailles, facilite le démêlage et renforce la souplesse du cheveu." },
          { "title": "Volume Naturel", "description": "Laisse les cheveux légers, brillants et pleins de vitalité." }
        ],
        "applications": [
          "Lavage régulier des cheveux et du cuir chevelu",
          "Gammes capillaires marque blanche en duo avec notre Huile Capillaire",
          "Rituels capillaires en salon et hammam"
        ],
        "packagingOptions": [
          { "title": "Flacon 200ml (OEM)", "description": "Flacon 200ml avec bouchon clapet et étiquette personnalisée.", "moq": "50 Unités" },
          { "title": "Bidons Vrac (5L / 25L)", "description": "Format professionnel pour salons et remplissage.", "moq": "5 Litres" }
        ],
        "faq": [
          { "q": "Contient-il de la kératine hydrolysée ?", "a": "Oui, il associe extrait de romarin et kératine hydrolysée pour nourrir et gainer la fibre." },
          { "q": "Peut-on le proposer en coffret avec l'Huile Capillaire ?", "a": "Oui, les deux produits sont disponibles en marque blanche dès 50 unités." }
        ]
      },
      "ar": {
        "title": "شامبو إكليل الجبل والكيراتين المتحلل",
        "metaTitle": "شامبو إكليل الجبل والكيراتين بالجملة والعلامة الخاصة | Moroccan Skin Care",
        "metaDescription": "شامبو إكليل الجبل مع الكيراتين المتحلل لتنظيف وتغذية الشعر وزيادة حجمه، متوفر بعبوات 200 مل أو بالجملة.",
        "badge": "العناية بالشعر · علامة خاصة وجملة",
        "subtitle": "شامبو منظف ومغذي ومعزز لحجم الشعر بخلاصة إكليل الجبل",
        "lead": "شامبو عشبي منعش يجمع بين خلاصة إكليل الجبل المغربي والكيراتين المتحلل لتنظيف فروة الرأس بلطف وتغذية الشعر ومنحه حجماً وحيوية طبيعية.",
        "overview": "مصمم لعلامات العناية بالشعر والصالونات والمنتجعات، يوفر تنظيفاً متوازناً دون إثقال الشعر. متوفر بعبوات 200 مل أو عبوات جملة.",
        "moq": "50 وحدة (علامة خاصة) / 5 لتر (جملة)",
        "shortExtraction": "مزيج إكليل الجبل والكيراتين",
        "shortOrigin": "المغرب",
        "specs": {
          "extraction": "مستخلص إكليل الجبل مع الكيراتين المتحلل",
          "origin": "مصنع في المغرب",
          "grade": "درجة تجميلية للعناية بالشعر",
          "certifications": "شهادة التحليل COA و SDS حسب الطلب",
          "shelfLife": "24 شهراً قبل الفتح",
          "appearance": "شامبو كريمي برائحة إكليل الجبل المنعشة"
        },
        "benefits": [
          { "title": "تنظيف فروة الرأس", "description": "يزيل الشوائب والدهون الزائدة مع الحفاظ على توازن فروة الرأس." },
          { "title": "تغذية بالكيراتين", "description": "يساعد على تنعيم الشعر وتسهيل تصفيفه وتقليل التقصف." },
          { "title": "حجم ولمعان طبيعي", "description": "يترك الشعر خفيفاً ولامعاً وأكثر كثافة." }
        ],
        "applications": [
          "الغسيل اليومي أو المنتظم للشعر وفروة الرأس",
          "مجموعات العناية بالشعر بالعلامة الخاصة مع زيت الشعر",
          "الاستخدام الاحترافي في الصالونات والسبا"
        ],
        "packagingOptions": [
          { "title": "عبوة 200 مل (OEM)", "description": "عبوة 200 مل جاهزة بملصق علامتك التجارية.", "moq": "50 وحدة" },
          { "title": "عبوات الجملة (5 لتر / 25 لتر)", "description": "عبوات مخصصة للصالونات وإعادة التعبئة.", "moq": "5 لتر" }
        ],
        "faq": [
          { "q": "هل يحتوي الشامبو على الكيراتين؟", "a": "نعم، يحتوي على الكيراتين المتحلل مع مستخلص إكليل الجبل." },
          { "q": "هل يمكن دمجه في مجموعة مع زيت الشعر؟", "a": "نعم، كلاهما متوفر للعلامة الخاصة ابتداءً من 50 وحدة." }
        ]
      },
      "es": {
        "title": "Champú de Romero y Queratina Hidrolizada",
        "metaTitle": "Champú de Romero y Queratina al por Mayor | Moroccan Skin Care",
        "metaDescription": "Champú de romero con queratina hidrolizada para limpiar, nutrir y dar volumen. Envases de 200ml OEM o a granel.",
        "badge": "Cuidado Capilar · OEM y Granel",
        "subtitle": "Champú limpiador, nutritivo y voluminizador de romero",
        "lead": "Champú revitalizante que combina extracto de romero marroquí con queratina hidrolizada para limpiar suavemente el cuero cabelludo, nutrir la fibra y aportar volumen natural.",
        "overview": "Formulado para marcas capilares, salones y spas, nuestro Champú de Romero limpia con suavidad sin apelmazar. Disponible en frascos de 200ml o a granel.",
        "moq": "50 Unidades (OEM) / 5 Litros (Granel)",
        "shortExtraction": "Romero y queratina",
        "shortOrigin": "Marruecos",
        "specs": {
          "extraction": "Infusión de romero con queratina hidrolizada",
          "origin": "Formulado y fabricado en Marruecos",
          "grade": "Grado Cosmético Capilar",
          "certifications": "COA y FDS por lote; documentos bajo petición",
          "shelfLife": "24 meses cerrado",
          "appearance": "Champú cremoso con aroma fresco a romero"
        },
        "benefits": [
          { "title": "Limpieza del Cuero Cabelludo", "description": "Elimina impurezas y exceso de grasa manteniendo el equilibrio natural." },
          { "title": "Nutrición con Queratina", "description": "Suaviza la cutícula, mejora el desenredado y protege la fibra capilar." },
          { "title": "Volumen y Brillo", "description": "Deja el cabello suelto, ligero y con aspecto más denso." }
        ],
        "applications": [
          "Lavado frecuente del cabello y cuero cabelludo",
          "Líneas capilares en marca blanca junto con nuestro Aceite Capilar",
          "Uso profesional en salones y spas"
        ],
        "packagingOptions": [
          { "title": "Frasco 200ml (OEM)", "description": "Envase de 200ml con tapón dosificador y etiqueta personalizada.", "moq": "50 Unidades" },
          { "title": "Garrafas a Granel (5L / 25L)", "description": "Formato profesional para salones y reenvasado.", "moq": "5 Litros" }
        ],
        "faq": [
          { "q": "¿Contiene queratina hidrolizada?", "a": "Sí, combina extracto de romero con queratina hidrolizada." },
          { "q": "¿Se puede vender en pack con el Aceite Capilar?", "a": "Sí, ambos están disponibles con etiqueta personalizada desde 50 unidades." }
        ]
      }
    },
    {
      "slug": "hair-oil",
      "category": "oils",
      "image": "/image/hair-oil.webp",
      "gallery": ["/image/hair-oil.webp"],
      "bestFor": "Scalp massage, dry ends repair, hair growth & nourishment rituals",
      "formats": "50ml & 100ml amber dropper bottles (OEM), 1L & 5L bulk",
      "moq": "50 Units (OEM) / 5 Liters (Bulk)",
      "specs": {
        "inci": "Argania Spinosa Kernel Oil, Ricinus Communis Seed Oil, Rosmarinus Officinalis Leaf Oil, Tocopherol",
        "botanicalName": "Botanical Hair Oil Blend",
        "casNumber": "Mixture / Natural Oil Blend",
        "extraction": "Cold-pressed carrier oils infused with rosemary essential oil",
        "origin": "Formulated & Bottled in Morocco",
        "grade": "100% Natural Ingredient Blend",
        "certifications": "Batch COA and SDS; certification documents on request",
        "shelfLife": "24 months in amber UV-protected glass away from heat",
        "appearance": "Clear golden-amber botanical oil with herbal aroma"
      },
      "en": {
        "title": "Botanical Hair Oil (Growth & Repair)",
        "metaTitle": "Natural Hair Oil Growth & Repair Wholesale | Moroccan Skin Care",
        "metaDescription": "100% natural botanical hair oil blend for growth & repair in 50ml amber dropper bottles (OEM) or bulk liters.",
        "badge": "Hair Care · Oils & OEM",
        "subtitle": "100% natural botanical oil blend for scalp & strand care",
        "lead": "A concentrated botanical hair oil blending cold-pressed Moroccan argan, castor, and rosemary oils in UV-protective amber dropper bottles to nourish roots and smooth dry ends.",
        "overview": "Designed for scalp oiling and split-end care, our Hair Oil uses 100% natural plant oils without silicones or mineral oil. Available in 50ml/100ml dropper bottles or bulk.",
        "moq": "50 Units (OEM) / 5 Liters (Bulk)",
        "shortExtraction": "Cold-pressed botanical blend",
        "shortOrigin": "Morocco",
        "specs": {
          "extraction": "Cold-pressed oils with rosemary infusion",
          "origin": "Formulated & Bottled in Morocco",
          "grade": "100% Natural Ingredients",
          "certifications": "Batch COA and SDS; certification documents on request",
          "shelfLife": "24 months in amber glass",
          "appearance": "Golden-amber botanical oil"
        },
        "benefits": [
          { "title": "Root & Scalp Nourishment", "description": "Ideal for pre-wash scalp massages to condition dry skin and support healthy-looking hair." },
          { "title": "Dry Ends Repair", "description": "Seals moisture into dry, brittle tips without synthetic silicones." },
          { "title": "Amber Dropper Packaging", "description": "UV-protective amber glass with precision pipette for clean dosing." }
        ],
        "applications": [
          "Pre-shampoo scalp oil treatments",
          "Leave-in serum for dry or frizzy ends",
          "Private label haircare sets with Rosemary Shampoo"
        ],
        "packagingOptions": [
          { "title": "50ml / 100ml Amber Dropper (OEM)", "description": "UV-protected amber glass bottle with black dropper pipette.", "moq": "50 Units" },
          { "title": "Bulk Containers (1L / 5L)", "description": "Bulk oil blend for custom bottling and salon treatments.", "moq": "5 Liters" }
        ],
        "faq": [
          { "q": "Is this hair oil silicone-free?", "a": "Yes, it is formulated with 100% natural plant oils and vitamin E, with no silicones or mineral oil." },
          { "q": "How is it typically used?", "a": "Apply a few drops to the scalp for a pre-wash massage or smooth 1–2 drops onto damp ends." }
        ]
      },
      "fr": {
        "title": "Huile Capillaire Botanique (Pousse & Réparation)",
        "metaTitle": "Huile Capillaire Naturelle Grossiste & OEM | Moroccan Skin Care",
        "metaDescription": "Huile capillaire 100% naturelle pour la pousse et la réparation des cheveux en flacon pipette ambré 50ml ou en vrac.",
        "badge": "Soin Cheveux · Huiles & OEM",
        "subtitle": "Soin huileux 100% naturel pour le cuir chevelu et les pointes",
        "lead": "Une synergie d'huiles végétales pressées à froid (argan, ricin et romarin) en flacon pipette en verre ambré pour nourrir les racines et réparer les pointes sèches.",
        "overview": "Conçue pour les bains d'huile et le soin des pointes, notre Huile Capillaire est formulée à 100% d'ingrédients naturels sans silicones. Disponible en flacons pipette 50ml/100ml ou en vrac.",
        "moq": "50 Unités (OEM) / 5 Litres (Vrac)",
        "shortExtraction": "Pressage à froid botanique",
        "shortOrigin": "Maroc",
        "specs": {
          "extraction": "Huiles pressées à froid infusées au romarin",
          "origin": "Formulé et embouteillé au Maroc",
          "grade": "100% Ingrédients Naturels",
          "certifications": "COA et FDS par lot ; documents sur demande",
          "shelfLife": "24 mois en flacon ambré",
          "appearance": "Huile dorée ambrée"
        },
        "benefits": [
          { "title": "Nutrition du Cuir Chevelu", "description": "Idéale en massage avant-shampoing pour nourrir les racines." },
          { "title": "Réparation des Pointes", "description": "Protège et assouplit les longueurs sèches sans silicones." },
          { "title": "Flacon Pipette Ambré", "description": "Verre ambré anti-UV avec pipette compte-gouttes précise." }
        ],
        "applications": [
          "Bain d'huile avant-shampoing sur le cuir chevelu",
          "Sérum sans rinçage sur les pointes sèches",
          "Coffret marque blanche avec le Shampoing au Romarin"
        ],
        "packagingOptions": [
          { "title": "Flacon Pipette 50ml / 100ml (OEM)", "description": "Verre ambré anti-UV avec pipette noire.", "moq": "50 Unités" },
          { "title": "Bidons Vrac (1L / 5L)", "description": "Huile prête pour conditionnement ou usage salon.", "moq": "5 Litres" }
        ],
        "faq": [
          { "q": "Est-elle formulée sans silicones ?", "a": "Oui, 100% d'huiles végétales naturelles et vitamine E, sans silicones ni huiles minérales." },
          { "q": "Comment s'utilise-t-elle ?", "a": "En massage sur le cuir chevelu avant le shampoing, ou 1 à 2 gouttes sur les pointes." }
        ]
      },
      "ar": {
        "title": "زيت الشعر النباتي (للنمو والإصلاح)",
        "metaTitle": "زيت الشعر الطبيعي بالجملة والعلامة الخاصة | Moroccan Skin Care",
        "metaDescription": "زيت شعر طبيعي 100% للنمو والإصلاح في عبوات زجاجية بالقطارة 50 مل أو بالجملة.",
        "badge": "العناية بالشعر · زيوت وعلامة خاصة",
        "subtitle": "مزيج زيوت نباتية طبيعية 100% لتغذية فروة الرأس والأطراف",
        "lead": "زيت شعر مركز يمزج بين زيت الأركان المغربي وزيت الخروع وإكليل الجبل المعصور على البارد في عبوة زجاجية كهرمانية بالقطارة لتغذية الجذور وترطيب الأطراف الجافة.",
        "overview": "مصمم لحمامات الزيت والعناية بالأطراف المتقصفة، خالٍ تماماً من السيليكون والزيوت المعدنية. متوفر بعبوات 50 و100 مل بالقطارة أو بالجملة.",
        "moq": "50 وحدة (علامة خاصة) / 5 لتر (جملة)",
        "shortExtraction": "مزيج زيوت معصورة على البارد",
        "shortOrigin": "المغرب",
        "specs": {
          "extraction": "زيوت معصورة على البارد مع خلاصة إكليل الجبل",
          "origin": "مصنع ومعبأ في المغرب",
          "grade": "مكونات طبيعية 100%",
          "certifications": "شهادة التحليل COA و SDS حسب الطلب",
          "shelfLife": "24 شهراً في الزجاج الكهرماني",
          "appearance": "زيت ذهبي عنبري صافي"
        },
        "benefits": [
          { "title": "تغذية الجذور والفروة", "description": "مثالي لتدليك فروة الرأس قبل غسل الشعر." },
          { "title": "ترميم الأطراف الجافة", "description": "يرطب الأطراف الجافة والمتقصفة دون سيليكون اصطناعي." },
          { "title": "عبوة قطارة احترافية", "description": "زجاج كهرماني واقٍ من الضوء مع قطارة دقيقة." }
        ],
        "applications": [
          "حمام زيت لفروة الرأس قبل الشامبو",
          "سيروم يومي للأطراف الجافة والمتقصفة",
          "مجموعة عناية بالشعر بالعلامة الخاصة مع شامبو إكليل الجبل"
        ],
        "packagingOptions": [
          { "title": "عبوة قطارة 50 / 100 مل (OEM)", "description": "زجاج كهرماني بقطارة سوداء جاهز للعلامة الخاصة.", "moq": "50 وحدة" },
          { "title": "عبوات الجملة (1 لتر / 5 لتر)", "description": "لإعادة التعبئة أو الاستخدام في الصالونات.", "moq": "5 لتر" }
        ],
        "faq": [
          { "q": "هل الزيت خالٍ من السيليكون؟", "a": "نعم، مكون من زيوت نباتية طبيعية 100% وفيتامين E دون سيليكون." },
          { "q": "كيف يتم استخدامه؟", "a": "توضع بضع قطرات لتدليك فروة الرأس قبل الغسل أو قطرة إلى قطرتين على الأطراف." }
        ]
      },
      "es": {
        "title": "Aceite Capilar Botánico (Crecimiento y Reparación)",
        "metaTitle": "Aceite Capilar Natural al por Mayor y OEM | Moroccan Skin Care",
        "metaDescription": "Aceite capilar 100% natural para crecimiento y reparación en frasco gotero ámbar de 50ml o a granel.",
        "badge": "Cuidado Capilar · Aceites y OEM",
        "subtitle": "Mezcla 100% natural para cuero cabelludo y puntas",
        "lead": "Un aceite capilar concentrado que combina aceites prensados en frío de argán, ricino y romero en frasco gotero de vidrio ámbar para nutrir las raíces y reparar las puntas secas.",
        "overview": "Pensado para masajes capilares y cuidado de puntas, nuestro Aceite Capilar está formulado con ingredientes 100% naturales sin siliconas. Disponible en frascos de 50ml/100ml o a granel.",
        "moq": "50 Unidades (OEM) / 5 Litros (Granel)",
        "shortExtraction": "Prensado en frío botánico",
        "shortOrigin": "Marruecos",
        "specs": {
          "extraction": "Aceites prensados en frío con infusión de romero",
          "origin": "Formulado y envasado en Marruecos",
          "grade": "100% Ingredientes Naturales",
          "certifications": "COA y FDS por lote; documentos bajo petición",
          "shelfLife": "24 meses en vidrio ámbar",
          "appearance": "Aceite dorado ámbar"
        },
        "benefits": [
          { "title": "Nutrición de Raíces", "description": "Ideal para masajes en el cuero cabelludo antes del lavado." },
          { "title": "Reparación de Puntas", "description": "Suaviza y protege las puntas secas sin siliconas." },
          { "title": "Frasco Gotero Ámbar", "description": "Vidrio ámbar con protección UV y pipeta de precisión." }
        ],
        "applications": [
          "Tratamiento prelavado para cuero cabelludo",
          "Sérum sin aclarado para puntas secas",
          "Pack de marca blanca junto al Champú de Romero"
        ],
        "packagingOptions": [
          { "title": "Gotero Ámbar 50ml / 100ml (OEM)", "description": "Frasco de vidrio ámbar con pipeta negra.", "moq": "50 Unidades" },
          { "title": "Envases a Granel (1L / 5L)", "description": "Formato a granel para envasado propio o salones.", "moq": "5 Litros" }
        ],
        "faq": [
          { "q": "¿Está libre de siliconas?", "a": "Sí, 100% aceites vegetales naturales y vitamina E, sin siliconas ni aceites minerales." },
          { "q": "¿Cómo se aplica?", "a": "Masajear unas gotas en el cuero cabelludo antes del champú o aplicar 1–2 gotas en las puntas." }
        ]
      }
    }
];;;;

export function isPublished(product: ProductData): boolean {
  return product.status !== "draft";
}

export function getProductBySlug(slug: string): ProductData | undefined {
  return PRODUCTS_DATA.find((p) => p.slug === slug);
}

export function getAllProductSlugs(): string[] {
  return PRODUCTS_DATA.map((p) => p.slug);
}

export function getProductsByCategory(category: string): ProductData[] {
  if (category === "all") return PRODUCTS_DATA;
  return PRODUCTS_DATA.filter((p) => p.category === category);
}

/**
 * Curated "used together" relationships (hammam ritual, mask preparation, oil blends).
 * Falls back to same-category products, then to the rest of the catalog.
 */
const RELATED_MAP: Record<string, string[]> = {
  "organic-argan-oil": ["prickly-pear-seed-oil", "organic-jojoba-oil", "moroccan-rose-water", "moroccan-ghassoul-clay"],
  "food-grade-argan-oil": ["organic-argan-oil", "prickly-pear-seed-oil", "organic-jojoba-oil", "moroccan-rose-water"],
  "prickly-pear-seed-oil": ["organic-argan-oil", "moroccan-rose-water", "organic-jojoba-oil", "aker-fassi-powder"],
  "organic-jojoba-oil": ["organic-argan-oil", "prickly-pear-seed-oil", "moroccan-rose-water", "sidr-powder"],
  "moroccan-black-soap": ["kessa-exfoliating-glove", "moroccan-ghassoul-clay", "tbrima-powder", "organic-argan-oil"],
  "kessa-exfoliating-glove": ["moroccan-black-soap", "moroccan-ghassoul-clay", "tbrima-powder", "blue-nila-powder"],
  "moroccan-ghassoul-clay": ["moroccan-rose-water", "moroccan-black-soap", "kessa-exfoliating-glove", "sidr-powder"],
  "moroccan-rose-water": ["moroccan-ghassoul-clay", "blue-nila-powder", "aker-fassi-powder", "organic-argan-oil"],
  "blue-nila-powder": ["moroccan-black-soap", "moroccan-rose-water", "moroccan-ghassoul-clay", "kessa-exfoliating-glove"],
  "aker-fassi-powder": ["moroccan-ghassoul-clay", "moroccan-rose-water", "blue-nila-powder", "prickly-pear-seed-oil"],
  "tbrima-powder": ["moroccan-black-soap", "kessa-exfoliating-glove", "moroccan-rose-water", "moroccan-ghassoul-clay"],
  "sidr-powder": ["moroccan-ghassoul-clay", "organic-argan-oil", "moroccan-rose-water", "organic-jojoba-oil"],
};

export function getRelatedProducts(currentSlug: string, limit = 4): ProductData[] {
  const current = getProductBySlug(currentSlug);
  const picked: ProductData[] = [];
  const add = (p?: ProductData) => {
    if (p && p.slug !== currentSlug && !picked.includes(p) && picked.length < limit) picked.push(p);
  };
  const published = PRODUCTS_DATA.filter(isPublished);
  (RELATED_MAP[currentSlug] ?? []).forEach((slug) => {
    const p = getProductBySlug(slug);
    if (p && isPublished(p)) add(p);
  });
  if (current) published.filter((p) => p.category === current.category).forEach(add);
  published.forEach(add);
  return picked;
}

/** Locales for which a product has its own localized content (drives static params + hreflang). */
export function getProductLocales(product: ProductData): Locale[] {
  return locales.filter((l) => Boolean(product[l]));
}

/** Localized content; callers only request locales returned by getProductLocales. */
export function getProductContent(product: ProductData, locale: Locale): ProductLocalizedContent {
  return product[locale] ?? product.en;
}
