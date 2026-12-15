import { locales, type Locale } from "@/i18n/config";

// app/lib/blog-data.ts
// Comprehensive B2B Wholesale Blog & Guide System for Moroccan Skin Care

export interface BlogArticleSection {
  id: string;
  title: string;
  content: string[];
  takeaways?: string[];
  callout?: { title: string; text: string };
  /** Optional illustrative photo (authentic product photography only). */
  image?: { src: string; alt: string };
  /** Contextual internal links, locale-less paths such as "/products/organic-argan-oil/". */
  links?: { label: string; href: string }[];
}

export interface B2BWholesaleGuide {
  title: string;
  moq: string;
  packagingFormats: string[];
  shelfLife: string;
  certifications: string;
  exportDocs: string[];
}

export interface BlogLocalizedContent {
  title: string;
  metaTitle: string;
  metaDescription: string;
  badge: string;
  lead: string;
  excerpt: string;
  readTime: string;
  date: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  tableOfContents: { id: string; title: string }[];
  sections: BlogArticleSection[];
  b2bGuide: B2BWholesaleGuide;
  faq: { q: string; a: string }[];
}

export interface BlogArticle {
  slug: string;
  category: string;
  image: string;
  productSlug: string;
  readTime: string;
  date: string;
  relatedArticles: string[];
  /** Sources cited in the article (shared across languages). */
  references?: { title: string; url: string }[];
  /** Date of the last substantial update (ISO). */
  updated?: string;
  en: BlogLocalizedContent;
  fr: BlogLocalizedContent;
  ar: BlogLocalizedContent;
  es?: BlogLocalizedContent;
}

export const BLOG_ARTICLES: BlogArticle[] = [
    {
      "slug": "cosmetic-argan-oil",
      "category": "botanical-oils",
      "image": "/image/cosmetic-argan-oil-handmade.webp",
      "productSlug": "organic-argan-oil",
      "readTime": "9 min read",
      "date": "2026-10-15",
      "updated": "2026-12-08",
      "relatedArticles": [
        "food-grade-argan-oil",
        "prickly-pear-seed-oil",
        "moroccan-hammam-spa-protocol"
      ],
      "references": [
        {
          "title": "Gharby S, Charrouf Z. Argan Oil: Chemical Composition, Extraction Process, and Quality Control. Front Nutr. 2022",
          "url": "https://www.frontiersin.org/articles/10.3389/fnut.2021.804587/full"
        },
        {
          "title": "Qiraouani Boucetta K, et al. The effect of dietary and/or cosmetic argan oil on postmenopausal skin elasticity. Clin Interv Aging. 2015",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4321565"
        },
        {
          "title": "Qiraouani Boucetta K, et al. Skin hydration in postmenopausal women: argan oil benefit with oral and/or topical use. Prz Menopauzalny. 2014",
          "url": "https://pubmed.ncbi.nlm.nih.gov/26327867/"
        },
        {
          "title": "UNESCO. Argan, practices and know-how concerning the argan tree (Intangible Cultural Heritage, 2014)",
          "url": "https://ich.unesco.org/en/RL/argan-practices-and-know-how-concerning-the-argan-tree-00955"
        },
        {
          "title": "Commission Regulation (EU) No 655/2013 — common criteria for cosmetic claims",
          "url": "https://eur-lex.europa.eu/eli/reg/2013/655/oj"
        }
      ],
      "en": {
        "title": "Cosmetic Argan Oil: What It Is, What It Does and How to Source It in Bulk",
        "metaTitle": "Cosmetic Argan Oil Guide: Benefits, Quality & Bulk Sourcing",
        "metaDescription": "What cosmetic argan oil is, what the evidence says about its skin and hair benefits, how to check quality on a COA, and how to source it in bulk.",
        "badge": "Sourcing Guide",
        "lead": "Cosmetic argan oil is a cold-pressed oil made from unroasted kernels of the argan tree, which grows only in south-western Morocco. It is mainly oleic and linoleic acid, with tocopherols, sterols and squalene, and it is used in face oils, hair serums, body care and soap. This guide explains what it does, how to judge quality and what to ask a bulk supplier.",
        "excerpt": "A practical guide to cosmetic argan oil: composition, evidence, quality parameters on the COA, formats and private label options.",
        "readTime": "9 min read",
        "date": "Updated December 2026",
        "author": {
          "name": "Moroccan Skin Care Editorial Team",
          "role": "Product & Sourcing Team",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "What cosmetic argan oil is"
          },
          {
            "id": "composition",
            "title": "Composition and what it means for skin and hair"
          },
          {
            "id": "evidence",
            "title": "What the research shows"
          },
          {
            "id": "quality",
            "title": "How to judge quality: the COA"
          },
          {
            "id": "uses",
            "title": "Formulation and product ideas"
          },
          {
            "id": "sourcing",
            "title": "Bulk and private label sourcing"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. What cosmetic argan oil is",
            "content": [
              "The argan tree (Argania spinosa) is endemic to south-western Morocco. Its fruit contains a hard nut, and inside the nut are one to three kernels. Cosmetic argan oil is pressed from these kernels without roasting them; culinary argan oil comes from roasted kernels and has a darker colour and toasted taste. The two are not interchangeable.",
              "The argan forest is protected as the Arganeraie Biosphere Reserve, and the traditional know-how around the tree is inscribed by UNESCO as intangible cultural heritage. Today most oil is produced by mechanical pressing, often through cooperatives that employ rural women for kernel cracking — the step that is still largely manual."
            ],
            "image": {
              "src": "/image/cosmetic-argan-oil-handmade.webp",
              "alt": "Cracked argan kernels ready for pressing"
            },
            "links": [
              {
                "label": "Cosmetic argan oil specifications",
                "href": "/products/organic-argan-oil/"
              },
              {
                "label": "Culinary argan oil",
                "href": "/blog/food-grade-argan-oil/"
              }
            ]
          },
          {
            "id": "composition",
            "title": "2. Composition and what it means for skin and hair",
            "content": [
              "Argan oil is dominated by two unsaturated fatty acids: oleic acid (omega-9) and linoleic acid (omega-6), which together make up roughly four-fifths of the oil, with palmitic and stearic acids making up most of the rest. Its minor fraction contains tocopherols (mainly gamma-tocopherol), plant sterols such as schottenol and spinasterol, squalene and polyphenols.",
              "In practical terms, this profile gives a medium-weight oil that spreads easily and absorbs without a heavy film. Linoleic acid is a component of the skin's own barrier lipids, which is why argan oil is valued in dry-skin and barrier-care routines. On hair, a few drops smooth the cuticle, reduce frizz and add shine. The tocopherols also help protect the oil itself from oxidation, extending shelf life."
            ],
            "takeaways": [
              "Mainly oleic + linoleic acids (about 80% combined)",
              "Natural tocopherols, sterols and squalene",
              "Light enough for face oils, rich enough for hair and body"
            ]
          },
          {
            "id": "evidence",
            "title": "3. What the research shows",
            "content": [
              "Most published work on argan oil concerns its composition and its food use. For skin, two small randomised studies in postmenopausal women are often cited: after 60 days, women applying cosmetic argan oil on the forearm showed improved measures of skin elasticity and hydration (lower transepidermal water loss) compared with baseline. These are useful signals, but the studies are small and specific, so they do not justify medical or 'anti-wrinkle' claims on their own.",
              "For brands, EU rules require cosmetic claims to be supported by adequate and verifiable evidence. Safe, well-supported wording includes 'nourishes dry skin', 'helps reduce the feeling of dryness', 'adds shine to hair'. Stronger claims — such as visibly reducing wrinkles — should be backed by testing of your finished product."
            ],
            "callout": {
              "title": "Claims to avoid",
              "text": "Healing scars or stretch marks, curing acne, 'stimulating collagen' or 'repairing split ends' are not supported for argan oil and should not appear on labels or listings."
            }
          },
          {
            "id": "quality",
            "title": "4. How to judge quality: the COA",
            "content": [
              "A Certificate of Analysis (COA) should come with every batch. The most useful parameters are acidity (free fatty acids), peroxide value (early oxidation), the fatty-acid profile (to confirm identity) and sensory notes. Fresh, well-made cosmetic oil is pale gold with a light, slightly nutty smell; a strong roasted smell indicates culinary oil, and a rancid note indicates oxidation.",
              "Adulteration with cheaper oils is the main market risk. A fatty-acid profile and sterol analysis make it detectable, because argan oil contains characteristic sterols (schottenol, spinasterol) rarely found in common vegetable oils. Ask also for the harvest year and recommended storage — cool, dark and tightly closed."
            ],
            "takeaways": [
              "Ask for acidity, peroxide value and fatty-acid profile",
              "Sterol analysis helps detect adulteration",
              "Store cool, dark and sealed"
            ]
          },
          {
            "id": "uses",
            "title": "5. Formulation and product ideas",
            "content": [
              "Argan oil works at 100% as a face, hair or body oil, and at lower levels in creams, balms and serums. Popular product ideas include a pure face oil in a 30 ml dropper bottle, a hair serum blended with lighter oils, a body oil after the hammam, and a beard oil. In a Moroccan-themed range it pairs naturally with prickly pear seed oil for a premium facial oil, rose water as a toner and ghassoul for masks.",
              "For spas, argan oil is the last step of the hammam ritual: after black soap, kessa exfoliation and a ghassoul mask, a short massage with argan oil leaves the skin soft."
            ],
            "image": {
              "src": "/image/liquid-gold-argan-oil.webp",
              "alt": "Argan oil dropper bottle for retail"
            },
            "links": [
              {
                "label": "Prickly pear seed oil",
                "href": "/products/prickly-pear-seed-oil/"
              },
              {
                "label": "Hammam spa protocol",
                "href": "/blog/moroccan-hammam-spa-protocol/"
              },
              {
                "label": "Ingredient benefits guide",
                "href": "/benefits/"
              }
            ]
          },
          {
            "id": "sourcing",
            "title": "6. Bulk and private label sourcing",
            "content": [
              "In bulk, cosmetic argan oil is supplied in HDPE jerrycans (5 and 25 L), drums and IBCs; our minimum is 5 litres. For private label, the oil is filled into amber or frosted glass dropper bottles of 30, 50 or 100 ml with your label, from 50 units per reference. Each order includes the batch COA and safety data sheet on request, and export documents for customs.",
              "When comparing suppliers, compare like for like: same grade (cosmetic, unroasted), same documentation, same packaging. Very low prices usually mean dilution, old stock or roasted oil sold as cosmetic."
            ],
            "links": [
              {
                "label": "Private label service",
                "href": "/private-label/"
              },
              {
                "label": "Request a quote",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Cosmetic Argan Oil — Commercial Overview",
          "moq": "5 L bulk / 50 units private label",
          "packagingFormats": [
            "HDPE jerrycans 5 L and 25 L",
            "Drums and IBC for large volumes",
            "Glass dropper bottles 30, 50, 100 ml (private label)"
          ],
          "shelfLife": "24 months, cool, dark, tightly closed",
          "certifications": "Batch COA and SDS; certificates on request",
          "exportDocs": [
            "Certificate of Analysis (COA)",
            "Safety Data Sheet (SDS)",
            "Certificate of Origin",
            "Commercial invoice and packing list"
          ]
        },
        "faq": [
          {
            "q": "Is cosmetic argan oil the same as culinary argan oil?",
            "a": "No. Cosmetic oil is pressed from unroasted kernels and has a light smell; culinary oil is pressed from roasted kernels and tastes toasted."
          },
          {
            "q": "Is argan oil suitable for oily skin?",
            "a": "Many people with combination skin use it sparingly. For very oily skin, lighter jojoba oil or a ghassoul mask routine may be preferable."
          },
          {
            "q": "How can I detect diluted argan oil?",
            "a": "Ask for the fatty-acid profile and sterol analysis on the COA; argan oil has characteristic sterols that most other oils lack."
          },
          {
            "q": "What is the minimum order?",
            "a": "5 litres in bulk or 50 units in private label dropper bottles."
          }
        ]
      },
      "fr": {
        "title": "Huile d'Argan Cosmétique : Définition, Bienfaits et Approvisionnement en Vrac",
        "metaTitle": "Huile d'Argan Cosmétique : Bienfaits, Qualité et Achat en Vrac",
        "metaDescription": "Ce qu'est l'huile d'argan cosmétique, ce que disent les études, comment lire un COA et comment s'approvisionner en vrac ou en marque blanche.",
        "badge": "Guide d'Approvisionnement",
        "lead": "L'huile d'argan cosmétique est une huile pressée à froid à partir d'amandons non torréfiés de l'arganier, arbre endémique du sud-ouest marocain. Composée surtout d'acides oléique et linoléique, avec tocophérols, stérols et squalène, elle sert en huiles visage, sérums capillaires, soins du corps et savonnerie. Ce guide explique ses effets, comment juger sa qualité et quoi demander à un fournisseur.",
        "excerpt": "Guide pratique de l'huile d'argan cosmétique : composition, preuves, paramètres du COA, formats et marque blanche.",
        "readTime": "9 min de lecture",
        "date": "Mis à jour en décembre 2026",
        "author": {
          "name": "Équipe éditoriale Moroccan Skin Care",
          "role": "Équipe produit et sourcing",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Qu'est-ce que l'huile d'argan cosmétique"
          },
          {
            "id": "composition",
            "title": "Composition et effets sur peau et cheveux"
          },
          {
            "id": "evidence",
            "title": "Ce que montrent les études"
          },
          {
            "id": "quality",
            "title": "Juger la qualité : le COA"
          },
          {
            "id": "uses",
            "title": "Formulation et idées produits"
          },
          {
            "id": "sourcing",
            "title": "Vrac et marque blanche"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Qu'est-ce que l'huile d'argan cosmétique",
            "content": [
              "L'arganier (Argania spinosa) est endémique du sud-ouest marocain. Son fruit contient une noix très dure renfermant un à trois amandons. L'huile cosmétique est pressée à partir de ces amandons non torréfiés ; l'huile alimentaire provient d'amandons torréfiés, plus foncée et au goût grillé. Les deux ne sont pas interchangeables.",
              "La forêt d'arganiers est protégée en tant que Réserve de biosphère de l'Arganeraie, et le savoir-faire lié à l'arganier est inscrit par l'UNESCO au patrimoine culturel immatériel. Aujourd'hui, l'huile est surtout obtenue par pression mécanique, souvent via des coopératives employant des femmes rurales pour le concassage, étape encore largement manuelle."
            ],
            "image": {
              "src": "/image/cosmetic-argan-oil-handmade.webp",
              "alt": "Amandons d'argan concassés prêts pour la pression"
            },
            "links": [
              {
                "label": "Fiche huile d'argan cosmétique",
                "href": "/products/organic-argan-oil/"
              },
              {
                "label": "Huile d'argan alimentaire",
                "href": "/blog/food-grade-argan-oil/"
              }
            ]
          },
          {
            "id": "composition",
            "title": "2. Composition et effets sur peau et cheveux",
            "content": [
              "L'huile d'argan est dominée par deux acides gras insaturés : l'acide oléique (oméga-9) et l'acide linoléique (oméga-6), qui représentent environ les quatre cinquièmes de l'huile, l'essentiel du reste étant de l'acide palmitique et stéarique. Sa fraction mineure contient des tocophérols (surtout gamma), des stérols comme le schottenol et le spinastérol, du squalène et des polyphénols.",
              "Concrètement, ce profil donne une huile de poids moyen, qui s'étale facilement et pénètre sans film lourd. L'acide linoléique fait partie des lipides de la barrière cutanée, d'où son intérêt dans les soins des peaux sèches. Sur les cheveux, quelques gouttes lissent la fibre, réduisent les frisottis et apportent de la brillance. Les tocophérols protègent aussi l'huile de l'oxydation."
            ],
            "takeaways": [
              "Surtout acides oléique et linoléique (environ 80 %)",
              "Tocophérols, stérols et squalène naturels",
              "Assez légère pour le visage, assez riche pour cheveux et corps"
            ]
          },
          {
            "id": "evidence",
            "title": "3. Ce que montrent les études",
            "content": [
              "La plupart des publications portent sur la composition de l'huile et son usage alimentaire. Pour la peau, deux petites études randomisées chez des femmes ménopausées sont souvent citées : après 60 jours d'application d'huile d'argan cosmétique sur l'avant-bras, l'élasticité et l'hydratation (perte insensible en eau réduite) se sont améliorées par rapport au départ. Ce sont des signaux utiles, mais limités, qui ne justifient pas à eux seuls des allégations médicales ou « anti-rides ».",
              "Dans l'UE, les allégations cosmétiques doivent être étayées par des preuves adéquates et vérifiables. Des formulations sûres : « nourrit les peaux sèches », « aide à réduire la sensation de sécheresse », « fait briller les cheveux ». Des allégations plus fortes doivent s'appuyer sur des tests de votre produit fini."
            ],
            "callout": {
              "title": "Allégations à éviter",
              "text": "Cicatriser, effacer les vergetures, soigner l'acné, « stimuler le collagène » ou « réparer les pointes fourchues » ne sont pas démontrés pour l'huile d'argan."
            }
          },
          {
            "id": "quality",
            "title": "4. Juger la qualité : le COA",
            "content": [
              "Un certificat d'analyse (COA) doit accompagner chaque lot. Les paramètres les plus utiles sont l'acidité, l'indice de peroxyde (oxydation), le profil d'acides gras (identité) et l'analyse sensorielle. Une huile cosmétique fraîche est dorée pâle avec une légère odeur de noisette ; une forte odeur grillée signale une huile alimentaire, une note rance une oxydation.",
              "Le principal risque est le coupage avec des huiles moins chères. Un profil d'acides gras et une analyse des stérols permettent de le détecter, car l'huile d'argan contient des stérols caractéristiques rares dans les autres huiles. Demandez aussi l'année de récolte et les conditions de stockage : au frais, à l'abri de la lumière, bien fermée."
            ],
            "takeaways": [
              "Demander acidité, indice de peroxyde et profil d'acides gras",
              "L'analyse des stérols aide à détecter les coupages",
              "Stocker au frais, à l'abri de la lumière"
            ]
          },
          {
            "id": "uses",
            "title": "5. Formulation et idées produits",
            "content": [
              "L'huile d'argan s'utilise pure en huile visage, cheveux ou corps, ou à plus faible dose dans les crèmes, baumes et sérums. Idées produits : huile visage pure en compte-gouttes de 30 ml, sérum capillaire avec des huiles plus légères, huile corps après le hammam, huile à barbe. Dans une gamme marocaine, elle s'associe à l'huile de figue de Barbarie, à l'eau de rose et au ghassoul.",
              "En spa, l'huile d'argan conclut le rituel du hammam : après le savon noir, le gant de kessa et le masque au ghassoul, un court massage laisse la peau douce."
            ],
            "image": {
              "src": "/image/liquid-gold-argan-oil.webp",
              "alt": "Flacon compte-gouttes d'huile d'argan"
            },
            "links": [
              {
                "label": "Huile de figue de Barbarie",
                "href": "/products/prickly-pear-seed-oil/"
              },
              {
                "label": "Protocole hammam pour spa",
                "href": "/blog/moroccan-hammam-spa-protocol/"
              },
              {
                "label": "Guide des bienfaits",
                "href": "/benefits/"
              }
            ]
          },
          {
            "id": "sourcing",
            "title": "6. Vrac et marque blanche",
            "content": [
              "En vrac, l'huile d'argan cosmétique est livrée en bidons PEHD de 5 et 25 L, en fûts et en IBC ; notre minimum est de 5 litres. En marque blanche, elle est conditionnée en flacons compte-gouttes de 30, 50 ou 100 ml à votre étiquette, dès 50 unités par référence. Chaque commande inclut sur demande le COA du lot, la FDS et les documents d'export.",
              "Pour comparer des fournisseurs, comparez à l'identique : même qualité (cosmétique, non torréfiée), mêmes documents, même conditionnement. Un prix très bas signale souvent un coupage, un vieux stock ou une huile torréfiée vendue comme cosmétique."
            ],
            "links": [
              {
                "label": "Service marque blanche",
                "href": "/private-label/"
              },
              {
                "label": "Demander un devis",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Huile d'Argan Cosmétique — Synthèse Commerciale",
          "moq": "5 L en vrac / 50 unités en marque blanche",
          "packagingFormats": [
            "Bidons PEHD 5 L et 25 L",
            "Fûts et IBC pour gros volumes",
            "Flacons compte-gouttes 30, 50, 100 ml (marque blanche)"
          ],
          "shelfLife": "24 mois, au frais, à l'abri de la lumière",
          "certifications": "COA et FDS par lot ; certificats sur demande",
          "exportDocs": [
            "Certificat d'Analyse (COA)",
            "Fiche de Données de Sécurité (FDS)",
            "Certificat d'Origine",
            "Facture commerciale et liste de colisage"
          ]
        },
        "faq": [
          {
            "q": "L'huile d'argan cosmétique est-elle la même que l'alimentaire ?",
            "a": "Non. La cosmétique est pressée à partir d'amandons non torréfiés et sent peu ; l'alimentaire vient d'amandons torréfiés et a un goût grillé."
          },
          {
            "q": "Convient-elle aux peaux grasses ?",
            "a": "Utilisée en petite quantité, elle convient à beaucoup de peaux mixtes. Pour les peaux très grasses, l'huile de jojoba ou un masque au ghassoul peuvent être préférables."
          },
          {
            "q": "Comment détecter une huile d'argan coupée ?",
            "a": "Demandez le profil d'acides gras et l'analyse des stérols sur le COA : l'huile d'argan contient des stérols caractéristiques."
          },
          {
            "q": "Quel est le minimum de commande ?",
            "a": "5 litres en vrac ou 50 unités en flacons marque blanche."
          }
        ]
      },
      "ar": {
        "title": "زيت الأركان التجميلي: ما هو، وماذا يقدّم، وكيف يُورَّد بالجملة",
        "metaTitle": "دليل زيت الأركان التجميلي: الفوائد والجودة والتوريد بالجملة",
        "metaDescription": "ما هو زيت الأركان التجميلي، وماذا تقول الدراسات عن فوائده، وكيف تقرأ شهادة التحليل، وكيف تشتريه بالجملة أو بعلامتك الخاصة.",
        "badge": "دليل التوريد",
        "lead": "زيت الأركان التجميلي زيت معصور على البارد من لوز غير محمص لشجرة الأركان التي لا تنمو إلا في جنوب غرب المغرب. يتكون أساساً من حمضي الأوليك واللينوليك مع التوكوفيرولات والستيرولات والسكوالين، ويُستعمل في زيوت الوجه وسيرومات الشعر والعناية بالجسم والصابون. يشرح هذا الدليل فوائده وكيف تُقيَّم جودته وما تطلبه من المورد.",
        "excerpt": "دليل عملي لزيت الأركان التجميلي: التركيبة والأدلة ومؤشرات شهادة التحليل والأحجام والعلامة الخاصة.",
        "readTime": "9 دقائق قراءة",
        "date": "حُدّث في دجنبر 2026",
        "author": {
          "name": "فريق تحرير Moroccan Skin Care",
          "role": "فريق المنتجات والتوريد",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "ما هو زيت الأركان التجميلي"
          },
          {
            "id": "composition",
            "title": "التركيبة وتأثيرها على البشرة والشعر"
          },
          {
            "id": "evidence",
            "title": "ماذا تقول الدراسات"
          },
          {
            "id": "quality",
            "title": "تقييم الجودة: شهادة التحليل"
          },
          {
            "id": "uses",
            "title": "التصنيع وأفكار المنتجات"
          },
          {
            "id": "sourcing",
            "title": "الجملة والعلامة الخاصة"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. ما هو زيت الأركان التجميلي",
            "content": [
              "شجرة الأركان (Argania spinosa) مستوطنة في جنوب غرب المغرب. تحتوي ثمرتها على نواة صلبة جداً بداخلها لوزة إلى ثلاث لوزات. يُعصر الزيت التجميلي من هذه اللوزات دون تحميص، أما الزيت الغذائي فمن لوز محمص فيكون أدكن وبنكهة محمصة، ولا يُستبدل أحدهما بالآخر.",
              "غابة الأركان محمية بوصفها محمية المحيط الحيوي لشجر الأركان، والمعارف المرتبطة بالشجرة مسجلة لدى اليونسكو تراثاً ثقافياً غير مادي. يُنتج الزيت اليوم غالباً بالعصر الميكانيكي، وكثيراً عبر تعاونيات تشغّل نساء قرويات في كسر النوى، وهي مرحلة ما زالت يدوية في معظمها."
            ],
            "image": {
              "src": "/image/cosmetic-argan-oil-handmade.webp",
              "alt": "لوز الأركان المكسور الجاهز للعصر"
            },
            "links": [
              {
                "label": "مواصفات زيت الأركان التجميلي",
                "href": "/products/organic-argan-oil/"
              },
              {
                "label": "زيت الأركان الغذائي",
                "href": "/blog/food-grade-argan-oil/"
              }
            ]
          },
          {
            "id": "composition",
            "title": "2. التركيبة وتأثيرها على البشرة والشعر",
            "content": [
              "يغلب على زيت الأركان حمضان دهنيان غير مشبعين: الأوليك (أوميغا 9) واللينوليك (أوميغا 6)، ويشكلان معاً نحو أربعة أخماس الزيت، ومعظم الباقي حمضا البالمتيك والستياريك. ويحتوي الجزء الثانوي على التوكوفيرولات (خاصة غاما) وستيرولات مثل الشوتينول والسبيناستيرول والسكوالين والبوليفينولات.",
              "عملياً، تمنح هذه التركيبة زيتاً متوسط القوام ينتشر بسهولة ويمتص دون طبقة ثقيلة. حمض اللينوليك جزء من دهون حاجز البشرة، لذا يُقدَّر الزيت في روتين البشرة الجافة. وعلى الشعر، تنعّم بضع قطرات الخصلات وتقلل التجعد وتمنح لمعاناً. كما تحمي التوكوفيرولات الزيت نفسه من التأكسد."
            ],
            "takeaways": [
              "أساساً حمضا الأوليك واللينوليك (نحو 80%)",
              "توكوفيرولات وستيرولات وسكوالين طبيعية",
              "خفيف للوجه وغني بما يكفي للشعر والجسم"
            ]
          },
          {
            "id": "evidence",
            "title": "3. ماذا تقول الدراسات",
            "content": [
              "تتناول أغلب الأبحاث تركيبة الزيت واستعماله الغذائي. أما للبشرة، فكثيراً ما تُذكر دراستان عشوائيتان صغيرتان على نساء بعد سن اليأس: بعد 60 يوماً من وضع زيت الأركان التجميلي على الساعد تحسنت مؤشرات مرونة البشرة وترطيبها مقارنة بالبداية. هذه مؤشرات مفيدة لكنها محدودة ولا تبرر وحدها ادعاءات طبية أو «مضادة للتجاعيد».",
              "تشترط قوانين الاتحاد الأوروبي أن تكون الادعاءات التجميلية مدعومة بأدلة كافية وقابلة للتحقق. من العبارات الآمنة: «يغذي البشرة الجافة»، «يساعد على تخفيف الإحساس بالجفاف»، «يمنح الشعر لمعاناً». أما الادعاءات الأقوى فتتطلب اختبار منتجكم النهائي."
            ],
            "callout": {
              "title": "ادعاءات يجب تجنبها",
              "text": "علاج الندوب أو علامات التمدد أو حب الشباب، و«تحفيز الكولاجين» أو «إصلاح الأطراف المتقصفة» ادعاءات غير مثبتة لزيت الأركان."
            }
          },
          {
            "id": "quality",
            "title": "4. تقييم الجودة: شهادة التحليل",
            "content": [
              "يجب أن ترافق شهادة التحليل كل دفعة. أهم المؤشرات: الحموضة، ومؤشر البيروكسيد (التأكسد)، وتركيبة الأحماض الدهنية (الهوية)، والتقييم الحسي. الزيت التجميلي الطازج ذهبي فاتح برائحة خفيفة تشبه البندق؛ الرائحة المحمصة القوية تدل على زيت غذائي، والرائحة الزنخة على التأكسد.",
              "الخطر الرئيسي هو الغش بزيوت أرخص، ويمكن كشفه بتحليل الأحماض الدهنية والستيرولات لأن زيت الأركان يحتوي على ستيرولات مميزة نادرة في الزيوت الأخرى. اطلبوا أيضاً سنة الحصاد وشروط التخزين: مكان بارد ومظلم وعبوة مغلقة."
            ],
            "takeaways": [
              "اطلب الحموضة ومؤشر البيروكسيد وتركيبة الأحماض الدهنية",
              "تحليل الستيرولات يكشف الغش",
              "التخزين في مكان بارد ومظلم"
            ]
          },
          {
            "id": "uses",
            "title": "5. التصنيع وأفكار المنتجات",
            "content": [
              "يُستعمل زيت الأركان نقياً للوجه أو الشعر أو الجسم، أو بنسب أقل في الكريمات والمراهم والسيرومات. من أفكار المنتجات: زيت وجه نقي في قطارة 30 مل، سيروم شعر مع زيوت أخف، زيت جسم بعد الحمام، وزيت لحية. وفي تشكيلة مغربية يتكامل مع زيت التين الشوكي وماء الورد والغاسول.",
              "في المنتجعات، يختم زيت الأركان طقس الحمام: بعد الصابون البلدي والكيسة وقناع الغاسول، يترك تدليك قصير البشرة ناعمة."
            ],
            "image": {
              "src": "/image/liquid-gold-argan-oil.webp",
              "alt": "قارورة قطارة لزيت الأركان"
            },
            "links": [
              {
                "label": "زيت بذور التين الشوكي",
                "href": "/products/prickly-pear-seed-oil/"
              },
              {
                "label": "بروتوكول الحمام للمنتجعات",
                "href": "/blog/moroccan-hammam-spa-protocol/"
              },
              {
                "label": "دليل الفوائد",
                "href": "/benefits/"
              }
            ]
          },
          {
            "id": "sourcing",
            "title": "6. الجملة والعلامة الخاصة",
            "content": [
              "بالجملة، يُورد زيت الأركان التجميلي في عبوات HDPE سعة 5 و25 لتراً وبراميل وحاويات IBC، والحد الأدنى لدينا 5 لترات. وللعلامة الخاصة يُعبأ في قطارات 30 أو 50 أو 100 مل بملصقكم ابتداءً من 50 عبوة لكل مرجع. ترافق كل طلبية عند الطلب شهادة تحليل الدفعة وصحيفة السلامة ووثائق التصدير.",
              "عند المقارنة بين الموردين قارنوا بين المتماثل: نفس الدرجة (تجميلي غير محمص)، نفس الوثائق، نفس التعبئة. السعر المنخفض جداً يعني غالباً خلطاً أو مخزوناً قديماً أو زيتاً محمصاً يُباع كتجميلي."
            ],
            "links": [
              {
                "label": "خدمة العلامة الخاصة",
                "href": "/private-label/"
              },
              {
                "label": "اطلب عرض سعر",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "زيت الأركان التجميلي — نظرة تجارية",
          "moq": "5 لترات بالجملة / 50 عبوة للعلامة الخاصة",
          "packagingFormats": [
            "عبوات HDPE سعة 5 و25 لتراً",
            "براميل وحاويات IBC للكميات الكبيرة",
            "قطارات زجاجية 30 و50 و100 مل (علامة خاصة)"
          ],
          "shelfLife": "24 شهراً في مكان بارد ومظلم ومغلق",
          "certifications": "شهادة تحليل وصحيفة سلامة لكل دفعة؛ الشهادات عند الطلب",
          "exportDocs": [
            "شهادة التحليل (COA)",
            "صحيفة بيانات السلامة (SDS)",
            "شهادة المنشأ",
            "الفاتورة التجارية وقائمة التعبئة"
          ]
        },
        "faq": [
          {
            "q": "هل زيت الأركان التجميلي هو نفسه الغذائي؟",
            "a": "لا. التجميلي من لوز غير محمص ورائحته خفيفة، والغذائي من لوز محمص بنكهة محمصة."
          },
          {
            "q": "هل يناسب البشرة الدهنية؟",
            "a": "يستعمله كثيرون بكمية قليلة على البشرة المختلطة. وللبشرة الدهنية جداً قد يكون الجوجوبا أو قناع الغاسول أنسب."
          },
          {
            "q": "كيف أكشف زيت الأركان المغشوش؟",
            "a": "اطلب تحليل الأحماض الدهنية والستيرولات في شهادة التحليل، فلزيت الأركان ستيرولات مميزة."
          },
          {
            "q": "ما هو الحد الأدنى للطلب؟",
            "a": "5 لترات بالجملة أو 50 عبوة بعلامة خاصة."
          }
        ]
      },
      "es": {
        "title": "Aceite de argán cosmético: qué es, qué hace y cómo comprarlo a granel",
        "metaTitle": "Aceite de Argán Cosmético: Beneficios, Calidad y Compra a Granel",
        "metaDescription": "Qué es el aceite de argán cosmético, qué dicen los estudios sobre piel y cabello, cómo leer un COA y cómo comprarlo a granel o en marca propia.",
        "badge": "Guía de compra",
        "lead": "El aceite de argán cosmético es un aceite prensado en frío a partir de almendras sin tostar del argán, un árbol que solo crece en el suroeste de Marruecos. Está compuesto sobre todo por ácidos oleico y linoleico, con tocoferoles, esteroles y escualeno, y se usa en aceites faciales, sérums capilares, cuidado corporal y jabonería. Esta guía explica qué hace, cómo juzgar su calidad y qué pedir a un proveedor.",
        "excerpt": "Guía práctica del aceite de argán cosmético: composición, evidencia, parámetros del COA, formatos y marca propia.",
        "readTime": "9 min de lectura",
        "date": "Actualizado en diciembre de 2026",
        "author": {
          "name": "Equipo editorial de Moroccan Skin Care",
          "role": "Equipo de producto y abastecimiento",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Qué es el aceite de argán cosmético"
          },
          {
            "id": "composition",
            "title": "Composición y efectos en piel y cabello"
          },
          {
            "id": "evidence",
            "title": "Qué muestran los estudios"
          },
          {
            "id": "quality",
            "title": "Cómo juzgar la calidad: el COA"
          },
          {
            "id": "uses",
            "title": "Formulación e ideas de producto"
          },
          {
            "id": "sourcing",
            "title": "Granel y marca propia"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Qué es el aceite de argán cosmético",
            "content": [
              "El argán (Argania spinosa) es endémico del suroeste de Marruecos. Su fruto contiene una nuez muy dura con una a tres almendras en su interior. El aceite cosmético se prensa a partir de estas almendras sin tostar; el alimentario procede de almendras tostadas, es más oscuro y tiene sabor tostado. No son intercambiables.",
              "El bosque de argán está protegido como Reserva de la Biosfera del Arganeral, y los conocimientos ligados al árbol están inscritos por la UNESCO como patrimonio cultural inmaterial. Hoy el aceite se obtiene sobre todo por prensado mecánico, a menudo a través de cooperativas que emplean a mujeres rurales para partir las nueces, una etapa todavía muy manual."
            ],
            "image": {
              "src": "/image/cosmetic-argan-oil-handmade.webp",
              "alt": "Almendras de argán partidas listas para el prensado"
            },
            "links": [
              {
                "label": "Ficha del aceite de argán cosmético",
                "href": "/products/organic-argan-oil/"
              },
              {
                "label": "Aceite de argán alimentario",
                "href": "/blog/food-grade-argan-oil/"
              }
            ]
          },
          {
            "id": "composition",
            "title": "2. Composición y efectos en piel y cabello",
            "content": [
              "El aceite de argán está dominado por dos ácidos grasos insaturados: el oleico (omega-9) y el linoleico (omega-6), que suman alrededor de cuatro quintas partes del aceite; la mayor parte del resto son ácidos palmítico y esteárico. Su fracción menor contiene tocoferoles (sobre todo gamma), esteroles como el schottenol y el espinasterol, escualeno y polifenoles.",
              "En la práctica, este perfil da un aceite de peso medio que se extiende fácilmente y se absorbe sin dejar película pesada. El ácido linoleico forma parte de los lípidos de la barrera cutánea, de ahí su valor en el cuidado de pieles secas. En el cabello, unas gotas alisan la fibra, reducen el encrespamiento y aportan brillo. Los tocoferoles también protegen el propio aceite de la oxidación."
            ],
            "takeaways": [
              "Sobre todo ácidos oleico y linoleico (alrededor del 80 %)",
              "Tocoferoles, esteroles y escualeno naturales",
              "Ligero para el rostro, rico para cabello y cuerpo"
            ]
          },
          {
            "id": "evidence",
            "title": "3. Qué muestran los estudios",
            "content": [
              "La mayoría de las publicaciones se centran en la composición y el uso alimentario. Para la piel suelen citarse dos pequeños estudios aleatorizados en mujeres posmenopáusicas: tras 60 días aplicando aceite de argán cosmético en el antebrazo, mejoraron los indicadores de elasticidad e hidratación respecto al inicio. Son señales útiles pero limitadas, que por sí solas no justifican declaraciones médicas o «antiarrugas».",
              "En la UE, las declaraciones cosméticas deben estar respaldadas por pruebas adecuadas y verificables. Formulaciones seguras: «nutre la piel seca», «ayuda a reducir la sensación de sequedad», «aporta brillo al cabello». Las declaraciones más fuertes deben apoyarse en ensayos de su producto terminado."
            ],
            "callout": {
              "title": "Declaraciones que conviene evitar",
              "text": "Curar cicatrices o estrías, tratar el acné, «estimular el colágeno» o «reparar las puntas abiertas» no están demostrados para el aceite de argán."
            }
          },
          {
            "id": "quality",
            "title": "4. Cómo juzgar la calidad: el COA",
            "content": [
              "Cada lote debe ir acompañado de un certificado de análisis (COA). Los parámetros más útiles son la acidez, el índice de peróxidos (oxidación), el perfil de ácidos grasos (identidad) y la evaluación sensorial. Un aceite cosmético fresco es dorado pálido con un ligero olor a fruto seco; un olor tostado intenso indica aceite alimentario y una nota rancia, oxidación.",
              "El principal riesgo es la adulteración con aceites más baratos. El perfil de ácidos grasos y el análisis de esteroles permiten detectarla, porque el argán contiene esteroles característicos poco habituales en otros aceites. Pida también el año de cosecha y las condiciones de almacenamiento: lugar fresco, oscuro y envase bien cerrado."
            ],
            "takeaways": [
              "Pedir acidez, índice de peróxidos y perfil de ácidos grasos",
              "El análisis de esteroles ayuda a detectar mezclas",
              "Conservar en lugar fresco y oscuro"
            ]
          },
          {
            "id": "uses",
            "title": "5. Formulación e ideas de producto",
            "content": [
              "El aceite de argán se usa puro como aceite facial, capilar o corporal, o en menor proporción en cremas, bálsamos y sérums. Ideas de producto: aceite facial puro en cuentagotas de 30 ml, sérum capilar con aceites más ligeros, aceite corporal tras el hammam y aceite de barba. En una gama marroquí combina con el aceite de chumbera, el agua de rosas y el ghassoul.",
              "En el spa, el aceite de argán cierra el ritual del hammam: tras el jabón negro, la kessa y la mascarilla de ghassoul, un breve masaje deja la piel suave."
            ],
            "image": {
              "src": "/image/liquid-gold-argan-oil.webp",
              "alt": "Frasco cuentagotas de aceite de argán"
            },
            "links": [
              {
                "label": "Aceite de semilla de chumbera",
                "href": "/products/prickly-pear-seed-oil/"
              },
              {
                "label": "Protocolo de hammam para spas",
                "href": "/blog/moroccan-hammam-spa-protocol/"
              },
              {
                "label": "Guía de beneficios",
                "href": "/benefits/"
              }
            ]
          },
          {
            "id": "sourcing",
            "title": "6. Granel y marca propia",
            "content": [
              "A granel, el aceite de argán cosmético se suministra en garrafas de HDPE de 5 y 25 L, bidones e IBC; nuestro mínimo es de 5 litros. En marca propia se envasa en cuentagotas de 30, 50 o 100 ml con su etiqueta desde 50 unidades por referencia. Bajo petición, cada pedido incluye el COA del lote, la FDS y los documentos de exportación.",
              "Para comparar proveedores, compare lo comparable: mismo grado (cosmético, sin tostar), misma documentación y mismo envase. Un precio muy bajo suele indicar mezcla, stock antiguo o aceite tostado vendido como cosmético."
            ],
            "links": [
              {
                "label": "Servicio de marca propia",
                "href": "/private-label/"
              },
              {
                "label": "Solicitar presupuesto",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Aceite de argán cosmético: resumen comercial",
          "moq": "5 L a granel / 50 unidades en marca propia",
          "packagingFormats": [
            "Garrafas de HDPE de 5 y 25 L",
            "Bidones e IBC para grandes volúmenes",
            "Cuentagotas de vidrio de 30, 50 y 100 ml (marca propia)"
          ],
          "shelfLife": "24 meses en lugar fresco, oscuro y cerrado",
          "certifications": "COA y FDS por lote; certificados bajo petición",
          "exportDocs": [
            "Certificado de análisis (COA)",
            "Ficha de datos de seguridad (FDS)",
            "Certificado de origen",
            "Factura comercial y lista de embalaje"
          ]
        },
        "faq": [
          {
            "q": "¿El aceite de argán cosmético es igual que el alimentario?",
            "a": "No. El cosmético se prensa con almendras sin tostar y huele poco; el alimentario procede de almendras tostadas y sabe a tostado."
          },
          {
            "q": "¿Sirve para pieles grasas?",
            "a": "Usado en poca cantidad, muchas pieles mixtas lo toleran bien. Para pieles muy grasas pueden ser preferibles el jojoba o una mascarilla de ghassoul."
          },
          {
            "q": "¿Cómo detectar un aceite de argán adulterado?",
            "a": "Pida el perfil de ácidos grasos y el análisis de esteroles en el COA: el argán contiene esteroles característicos."
          },
          {
            "q": "¿Cuál es el pedido mínimo?",
            "a": "5 litros a granel o 50 unidades en cuentagotas de marca propia."
          }
        ]
      }
    },
    {
      "slug": "food-grade-argan-oil",
      "category": "culinary-wellness",
      "image": "/image/organic-argan-oil-jerrycan-25l.webp",
      "productSlug": "food-grade-argan-oil",
      "readTime": "8 min read",
      "date": "2026-10-18",
      "updated": "2026-12-08",
      "relatedArticles": [
        "cosmetic-argan-oil",
        "prickly-pear-seed-oil",
        "moroccan-clays-and-powders-compared"
      ],
      "references": [
        {
          "title": "Gharby S, Charrouf Z. Argan Oil: Chemical Composition, Extraction Process, and Quality Control. Front Nutr. 2022",
          "url": "https://www.frontiersin.org/articles/10.3389/fnut.2021.804587/full"
        },
        {
          "title": "Guillaume D, Charrouf Z. Argan oil and other argan products: use in dermocosmetology. Eur J Lipid Sci Technol. 2011 (review)",
          "url": "https://pubmed.ncbi.nlm.nih.gov/21054392/"
        },
        {
          "title": "UNESCO. Argan, practices and know-how concerning the argan tree",
          "url": "https://ich.unesco.org/en/RL/argan-practices-and-know-how-concerning-the-argan-tree-00955"
        },
        {
          "title": "European Commission. EU Register of nutrition and health claims made on foods",
          "url": "https://food.ec.europa.eu/food-safety/labelling-and-nutrition/nutrition-and-health-claims/eu-register-health-claims_en"
        }
      ],
      "en": {
        "title": "Culinary Argan Oil: Taste, Uses and What Buyers Should Check",
        "metaTitle": "Culinary Argan Oil Guide: Taste, Uses & Bulk Buying Checklist",
        "metaDescription": "How culinary argan oil is made from roasted kernels, how it tastes, how chefs use it, what to check on the COA and how to buy it in bulk.",
        "badge": "Food Ingredient Guide",
        "lead": "Culinary argan oil is pressed from argan kernels that are lightly roasted first. Roasting gives it an amber colour and a toasted, hazelnut-like flavour that defines dishes such as amlou. It is a finishing oil rather than a frying oil. This guide covers how it is made, how to use it, how to check quality and how to buy it in bulk.",
        "excerpt": "Roasted-kernel argan oil for kitchens, delis and food brands: flavour, uses, quality checks and packaging.",
        "readTime": "8 min read",
        "date": "Updated December 2026",
        "author": {
          "name": "Moroccan Skin Care Editorial Team",
          "role": "Product & Sourcing Team",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Culinary vs cosmetic argan oil"
          },
          {
            "id": "making",
            "title": "How it is made"
          },
          {
            "id": "kitchen",
            "title": "How to use it in the kitchen"
          },
          {
            "id": "quality",
            "title": "Quality checks for buyers"
          },
          {
            "id": "claims",
            "title": "Labelling and nutrition claims"
          },
          {
            "id": "compare",
            "title": "Culinary argan oil compared with other premium oils"
          },
          {
            "id": "sourcing",
            "title": "Packaging and ordering"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Culinary vs cosmetic argan oil",
            "content": [
              "Both oils come from the kernels of the argan tree, which grows in south-western Morocco. The difference is one step: for culinary oil the kernels are roasted before pressing. Roasting develops flavour and colour, so culinary oil is darker and tastes of toasted nuts, while cosmetic oil is pale and almost neutral in smell.",
              "Because of this, the two are not substitutes. Cosmetic oil tastes flat in food, and culinary oil smells too strongly for skin care. When buying, always confirm which grade is offered and ask for the corresponding food documentation."
            ],
            "image": {
              "src": "/image/organic-argan-oil-jerrycan-5l.webp",
              "alt": "Culinary argan oil in bulk containers"
            },
            "links": [
              {
                "label": "Cosmetic argan oil guide",
                "href": "/blog/cosmetic-argan-oil/"
              },
              {
                "label": "Culinary argan oil product page",
                "href": "/products/food-grade-argan-oil/"
              }
            ]
          },
          {
            "id": "making",
            "title": "2. How it is made",
            "content": [
              "The argan fruit is dried, the pulp removed, and the hard nut cracked — mostly by hand — to release the kernels. For culinary oil the kernels are roasted, then cold-pressed mechanically. The oil is left to settle and is filtered before bottling.",
              "Roasting time and temperature set the flavour: lighter roasting gives a softer, nutty oil; deeper roasting gives a more intense toasted note. Consistency between batches therefore depends on controlled roasting, which is a good question to raise with any supplier."
            ],
            "takeaways": [
              "Kernels roasted before pressing",
              "Mechanical pressing, settling and filtration",
              "Roasting level determines flavour intensity"
            ]
          },
          {
            "id": "kitchen",
            "title": "3. How to use it in the kitchen",
            "content": [
              "Use culinary argan oil raw or added at the end of cooking, where its aroma survives. Classic uses include drizzling over couscous, tagines and grilled vegetables, dressing salads, and dipping bread for breakfast. Amlou — a spread of roasted almonds, argan oil and honey — is the best-known traditional preparation.",
              "Chefs use it in vinaigrettes, on goat cheese, with grilled fish and over soups. In food products it suits premium spreads, dressings and gift sets. It is not suited to high-heat frying, which destroys its aroma and is a poor use of an expensive oil."
            ],
            "image": {
              "src": "/image/organic-argan-oil-jerrycan-25l.webp",
              "alt": "25-litre jerrycan of argan oil for food service"
            },
            "callout": {
              "title": "Best practice",
              "text": "Add the oil after cooking or just before serving. A teaspoon is often enough to flavour a dish."
            }
          },
          {
            "id": "quality",
            "title": "4. Quality checks for buyers",
            "content": [
              "Ask for a Certificate of Analysis for each batch, covering acidity, peroxide value and the fatty-acid profile. A fresh culinary oil has a clean toasted aroma; bitterness, a burnt note or rancidity are defects. Taste a sample before committing to a large order and keep a reference sample from each batch.",
              "Ask also about the roasting process, the harvest year and the best-before date. Store the oil cool, dark and tightly closed; once opened, use it within a few months for best flavour."
            ],
            "takeaways": [
              "COA with acidity, peroxide value and fatty acids",
              "Taste and keep reference samples",
              "Check best-before date and storage"
            ]
          },
          {
            "id": "claims",
            "title": "5. Labelling and nutrition claims",
            "content": [
              "Argan oil is rich in unsaturated fatty acids and contains natural tocopherols, which can be described factually on a label. Health claims, however, are regulated: in the EU, only claims listed in the official register may be used on foods, and most traditional 'heart' or 'cholesterol' claims for specific oils are not authorised.",
              "If you sell into the EU, UK or US, have your label checked against local rules. Mention the allergen information required in your market — argan kernels are tree-nut-like seeds and some buyers will expect a nut warning."
            ],
            "callout": {
              "title": "Avoid",
              "text": "Disease-prevention or cholesterol-lowering claims unless they are authorised for your exact product and market."
            }
          },
          {
            "id": "compare",
            "title": "6. Culinary argan oil compared with other premium oils",
            "content": [
              "Buyers often place culinary argan oil next to extra-virgin olive oil, toasted sesame oil and walnut oil. Like extra-virgin olive oil it is mostly unsaturated, but its flavour is closer to toasted nuts than to fruit or grass. Toasted sesame oil is stronger and more bitter, and walnut oil is softer and more delicate. Argan oil sits between them: distinctive, but not overpowering when used in small quantities.",
              "Price is the other difference. Culinary argan oil costs several times more than olive oil because of the low yield of the kernels and the hand-cracking stage. That is why food businesses use it as a finishing touch or signature ingredient rather than a base oil, and why retail formats are usually 100–500 ml bottles."
            ],
            "takeaways": [
              "Nutty, toasted profile — not fruity",
              "Use small amounts as a finishing oil",
              "Premium price driven by low yield and hand work"
            ]
          },
          {
            "id": "sourcing",
            "title": "7. Packaging and ordering",
            "content": [
              "We supply culinary argan oil in food-grade jerrycans of 5 and 25 litres for restaurants, delis and food manufacturers, and in dark glass bottles of 250 and 500 ml with your label for retail. The minimum order is 5 litres in bulk or 50 bottles in private label.",
              "Each shipment travels with the batch COA, a certificate of origin, commercial invoice and packing list. Other documents required by your importer can be discussed when you request a quote."
            ],
            "links": [
              {
                "label": "Request a quote",
                "href": "/contact/"
              },
              {
                "label": "Private label options",
                "href": "/private-label/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Culinary Argan Oil — Commercial Overview",
          "moq": "5 L bulk / 50 bottles private label",
          "packagingFormats": [
            "Food-grade jerrycans 5 L and 25 L",
            "Dark glass bottles 250 ml and 500 ml (private label)"
          ],
          "shelfLife": "See best-before date; store cool, dark, closed",
          "certifications": "Batch COA; other documents on request",
          "exportDocs": [
            "Certificate of Analysis (COA)",
            "Certificate of Origin",
            "Commercial invoice",
            "Packing list"
          ]
        },
        "faq": [
          {
            "q": "Can I fry with culinary argan oil?",
            "a": "It is best used raw or added at the end of cooking. High heat destroys its aroma."
          },
          {
            "q": "What is amlou?",
            "a": "A traditional Moroccan spread made from roasted almonds, culinary argan oil and honey."
          },
          {
            "q": "Can I use culinary argan oil on skin?",
            "a": "It is not designed for skin care; its roasted smell is strong. Use cosmetic argan oil for skin and hair."
          },
          {
            "q": "What is the minimum order?",
            "a": "5 litres in bulk or 50 bottles under your own label."
          }
        ]
      },
      "fr": {
        "title": "Huile d'Argan Alimentaire : Goût, Usages et Points de Contrôle pour les Acheteurs",
        "metaTitle": "Huile d'Argan Alimentaire : Goût, Usages et Achat en Vrac",
        "metaDescription": "Comment l'huile d'argan alimentaire est obtenue à partir d'amandons torréfiés, son goût, ses usages en cuisine, le COA et l'achat en vrac.",
        "badge": "Guide Ingrédient Alimentaire",
        "lead": "L'huile d'argan alimentaire est pressée à partir d'amandons légèrement torréfiés. La torréfaction lui donne une couleur ambrée et une saveur grillée de noisette, indissociable de l'amlou. C'est une huile de finition plutôt que de friture. Ce guide explique sa fabrication, ses usages, les contrôles qualité et l'achat en vrac.",
        "excerpt": "L'huile d'argan torréfiée pour la restauration, l'épicerie fine et les marques alimentaires : saveur, usages, qualité et conditionnement.",
        "readTime": "8 min de lecture",
        "date": "Mis à jour en décembre 2026",
        "author": {
          "name": "Équipe éditoriale Moroccan Skin Care",
          "role": "Équipe produit et sourcing",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Alimentaire ou cosmétique"
          },
          {
            "id": "making",
            "title": "Fabrication"
          },
          {
            "id": "kitchen",
            "title": "Usages en cuisine"
          },
          {
            "id": "quality",
            "title": "Contrôles qualité"
          },
          {
            "id": "claims",
            "title": "Étiquetage et allégations"
          },
          {
            "id": "compare",
            "title": "Comparaison avec d'autres huiles fines"
          },
          {
            "id": "sourcing",
            "title": "Conditionnement et commande"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Alimentaire ou cosmétique",
            "content": [
              "Les deux huiles proviennent des amandons de l'arganier, arbre du sud-ouest marocain. Une seule étape les distingue : pour l'huile alimentaire, les amandons sont torréfiés avant pression. La torréfaction développe arômes et couleur ; l'huile alimentaire est donc plus foncée et a un goût de noisette grillée, tandis que l'huile cosmétique est pâle et presque neutre.",
              "Elles ne sont donc pas interchangeables : l'huile cosmétique est fade en cuisine, l'huile alimentaire sent trop fort pour la peau. À l'achat, confirmez toujours la qualité proposée et demandez la documentation alimentaire correspondante."
            ],
            "image": {
              "src": "/image/organic-argan-oil-jerrycan-5l.webp",
              "alt": "Huile d'argan alimentaire en vrac"
            },
            "links": [
              {
                "label": "Guide de l'huile d'argan cosmétique",
                "href": "/blog/cosmetic-argan-oil/"
              },
              {
                "label": "Fiche huile d'argan alimentaire",
                "href": "/products/food-grade-argan-oil/"
              }
            ]
          },
          {
            "id": "making",
            "title": "2. Fabrication",
            "content": [
              "Le fruit est séché, la pulpe retirée et la noix concassée, surtout à la main, pour libérer les amandons. Pour l'huile alimentaire, ceux-ci sont torréfiés puis pressés mécaniquement à froid. L'huile décante puis est filtrée avant embouteillage.",
              "Le temps et la température de torréfaction déterminent la saveur : une torréfaction légère donne une huile douce, une torréfaction plus poussée une note grillée intense. La régularité d'un lot à l'autre dépend donc d'une torréfaction maîtrisée, une bonne question à poser au fournisseur."
            ],
            "takeaways": [
              "Amandons torréfiés avant pression",
              "Pression mécanique, décantation, filtration",
              "Le degré de torréfaction fixe l'intensité"
            ]
          },
          {
            "id": "kitchen",
            "title": "3. Usages en cuisine",
            "content": [
              "Utilisez-la crue ou en fin de cuisson pour préserver son arôme : sur le couscous, les tajines et les légumes grillés, en vinaigrette, ou pour tremper le pain au petit-déjeuner. L'amlou, pâte d'amandes grillées, d'huile d'argan et de miel, en est la préparation traditionnelle la plus connue.",
              "Les chefs l'emploient en vinaigrette, sur le fromage de chèvre, le poisson grillé ou les soupes. En produits alimentaires, elle convient aux pâtes à tartiner haut de gamme, sauces et coffrets. Elle ne convient pas à la friture, qui détruit son arôme."
            ],
            "image": {
              "src": "/image/organic-argan-oil-jerrycan-25l.webp",
              "alt": "Bidon de 25 litres d'huile d'argan pour la restauration"
            },
            "callout": {
              "title": "Bonne pratique",
              "text": "Ajoutez l'huile après cuisson ou juste avant de servir ; une cuillère à café suffit souvent."
            }
          },
          {
            "id": "quality",
            "title": "4. Contrôles qualité",
            "content": [
              "Demandez un certificat d'analyse par lot : acidité, indice de peroxyde et profil d'acides gras. Une huile fraîche a un arôme grillé net ; amertume, goût de brûlé ou rancissement sont des défauts. Goûtez un échantillon avant toute grosse commande et conservez un échantillon témoin de chaque lot.",
              "Interrogez aussi le fournisseur sur la torréfaction, l'année de récolte et la date de durabilité. Conservez l'huile au frais, à l'abri de la lumière, bien fermée ; une fois ouverte, consommez-la en quelques mois."
            ],
            "takeaways": [
              "COA : acidité, peroxyde, acides gras",
              "Dégustation et échantillons témoins",
              "Vérifier la DDM et le stockage"
            ]
          },
          {
            "id": "claims",
            "title": "5. Étiquetage et allégations",
            "content": [
              "L'huile d'argan est riche en acides gras insaturés et contient des tocophérols naturels, ce qui peut être indiqué factuellement. Les allégations de santé sont en revanche encadrées : dans l'UE, seules celles inscrites au registre officiel sont autorisées, et la plupart des allégations « cœur » ou « cholestérol » attribuées à des huiles ne le sont pas.",
              "Si vous vendez dans l'UE, au Royaume-Uni ou aux États-Unis, faites vérifier votre étiquette selon les règles locales et indiquez les informations allergènes attendues : certains acheteurs exigeront une mention relative aux fruits à coque."
            ],
            "callout": {
              "title": "À éviter",
              "text": "Les allégations de prévention de maladies ou de baisse du cholestérol non autorisées pour votre produit et votre marché."
            }
          },
          {
            "id": "compare",
            "title": "6. Comparaison avec d'autres huiles fines",
            "content": [
              "Les acheteurs comparent souvent l'huile d'argan alimentaire à l'huile d'olive vierge extra, à l'huile de sésame grillé et à l'huile de noix. Comme l'olive vierge extra, elle est surtout insaturée, mais sa saveur évoque la noisette grillée plutôt que le fruité ou l'herbe. L'huile de sésame grillé est plus puissante et plus amère, l'huile de noix plus douce et délicate. L'argan se situe entre les deux : typée, sans écraser le plat en petite quantité.",
              "L'autre différence est le prix : l'huile d'argan alimentaire coûte plusieurs fois plus que l'huile d'olive, en raison du faible rendement des amandons et du concassage manuel. C'est pourquoi la restauration l'utilise en finition ou comme ingrédient signature plutôt qu'en huile de base, et que les formats de détail vont généralement de 100 à 500 ml."
            ],
            "takeaways": [
              "Profil grillé de noisette, non fruité",
              "En petite quantité, en finition",
              "Prix élevé lié au rendement et au travail manuel"
            ]
          },
          {
            "id": "sourcing",
            "title": "7. Conditionnement et commande",
            "content": [
              "Nous fournissons l'huile d'argan alimentaire en bidons alimentaires de 5 et 25 litres pour la restauration et l'industrie, et en bouteilles de verre foncé de 250 et 500 ml à votre marque. Minimum : 5 litres en vrac ou 50 bouteilles en marque blanche.",
              "Chaque expédition est accompagnée du COA du lot, d'un certificat d'origine, de la facture commerciale et de la liste de colisage. Les autres documents exigés par votre importateur peuvent être étudiés lors du devis."
            ],
            "links": [
              {
                "label": "Demander un devis",
                "href": "/contact/"
              },
              {
                "label": "Options marque blanche",
                "href": "/private-label/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Huile d'Argan Alimentaire — Synthèse Commerciale",
          "moq": "5 L en vrac / 50 bouteilles en marque blanche",
          "packagingFormats": [
            "Bidons alimentaires 5 L et 25 L",
            "Bouteilles en verre foncé 250 et 500 ml (marque blanche)"
          ],
          "shelfLife": "Voir la DDM ; au frais, à l'abri de la lumière",
          "certifications": "COA par lot ; autres documents sur demande",
          "exportDocs": [
            "Certificat d'Analyse (COA)",
            "Certificat d'Origine",
            "Facture commerciale",
            "Liste de colisage"
          ]
        },
        "faq": [
          {
            "q": "Peut-on frire avec l'huile d'argan alimentaire ?",
            "a": "Elle s'utilise plutôt crue ou en fin de cuisson ; la forte chaleur détruit son arôme."
          },
          {
            "q": "Qu'est-ce que l'amlou ?",
            "a": "Une pâte marocaine traditionnelle d'amandes grillées, d'huile d'argan alimentaire et de miel."
          },
          {
            "q": "Peut-on l'utiliser sur la peau ?",
            "a": "Elle n'est pas conçue pour cela et son odeur grillée est forte. Préférez l'huile d'argan cosmétique."
          },
          {
            "q": "Quel est le minimum de commande ?",
            "a": "5 litres en vrac ou 50 bouteilles à votre marque."
          }
        ]
      },
      "ar": {
        "title": "زيت الأركان الغذائي: النكهة والاستعمالات وما يجب على المشتري التحقق منه",
        "metaTitle": "دليل زيت الأركان الغذائي: النكهة والاستعمال والشراء بالجملة",
        "metaDescription": "كيف يُصنع زيت الأركان الغذائي من لوز محمص، وما نكهته، وكيف يستعمله الطهاة، وما يجب التحقق منه في شهادة التحليل وكيف يُشترى بالجملة.",
        "badge": "دليل المكونات الغذائية",
        "lead": "يُعصر زيت الأركان الغذائي من لوز الأركان بعد تحميصه قليلاً. يمنحه التحميص لوناً كهرمانياً ونكهة محمصة تشبه البندق، وهي أساس أطباق مثل أملو. إنه زيت للتتبيل النهائي لا للقلي. يشرح هذا الدليل طريقة صنعه واستعماله ومراقبة جودته وشراءه بالجملة.",
        "excerpt": "زيت الأركان المحمص للمطاعم ومحلات المنتجات الراقية والعلامات الغذائية: النكهة والاستعمال والجودة والتعبئة.",
        "readTime": "8 دقائق قراءة",
        "date": "حُدّث في دجنبر 2026",
        "author": {
          "name": "فريق تحرير Moroccan Skin Care",
          "role": "فريق المنتجات والتوريد",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "الغذائي مقابل التجميلي"
          },
          {
            "id": "making",
            "title": "طريقة الصنع"
          },
          {
            "id": "kitchen",
            "title": "الاستعمال في المطبخ"
          },
          {
            "id": "quality",
            "title": "مراقبة الجودة"
          },
          {
            "id": "claims",
            "title": "الملصق والادعاءات الغذائية"
          },
          {
            "id": "compare",
            "title": "مقارنة مع زيوت فاخرة أخرى"
          },
          {
            "id": "sourcing",
            "title": "التعبئة والطلب"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. الغذائي مقابل التجميلي",
            "content": [
              "يأتي الزيتان من لوز شجرة الأركان في جنوب غرب المغرب، ويفصل بينهما خطوة واحدة: في الزيت الغذائي يُحمص اللوز قبل العصر. يطوّر التحميص النكهة واللون، فيكون الزيت الغذائي أدكن بطعم البندق المحمص، بينما الزيت التجميلي فاتح وشبه محايد الرائحة.",
              "لذلك لا يُستبدل أحدهما بالآخر: التجميلي باهت في الطعام، والغذائي قوي الرائحة للعناية بالبشرة. عند الشراء تأكدوا دائماً من الدرجة المعروضة واطلبوا الوثائق الغذائية المناسبة."
            ],
            "image": {
              "src": "/image/organic-argan-oil-jerrycan-5l.webp",
              "alt": "زيت الأركان الغذائي بالجملة"
            },
            "links": [
              {
                "label": "دليل زيت الأركان التجميلي",
                "href": "/blog/cosmetic-argan-oil/"
              },
              {
                "label": "صفحة زيت الأركان الغذائي",
                "href": "/products/food-grade-argan-oil/"
              }
            ]
          },
          {
            "id": "making",
            "title": "2. طريقة الصنع",
            "content": [
              "تُجفف الثمار وتُزال اللبّة وتُكسر النواة، غالباً يدوياً، لاستخراج اللوز. في الزيت الغذائي يُحمص اللوز ثم يُعصر ميكانيكياً على البارد، ويُترك الزيت ليركد ثم يُصفّى قبل التعبئة.",
              "تحدد مدة التحميص وحرارته النكهة: التحميص الخفيف يعطي زيتاً لطيفاً والأعمق يعطي نكهة محمصة قوية. ولذا يعتمد ثبات الجودة بين الدفعات على التحكم في التحميص، وهو سؤال مهم للمورد."
            ],
            "takeaways": [
              "تحميص اللوز قبل العصر",
              "عصر ميكانيكي ثم ترسيب وتصفية",
              "درجة التحميص تحدد قوة النكهة"
            ]
          },
          {
            "id": "kitchen",
            "title": "3. الاستعمال في المطبخ",
            "content": [
              "يُستعمل نيئاً أو في نهاية الطهي ليحافظ على عبيره: على الكسكس والطواجن والخضر المشوية، وفي السلطات، وللتغميس بالخبز في الفطور. وأملو، المكون من اللوز المحمص وزيت الأركان والعسل، أشهر تحضيراته التقليدية.",
              "يستعمله الطهاة في الصلصات ومع جبن الماعز والسمك المشوي والحساء، ويناسب في المنتجات الغذائية الدهون القابلة للدهن الفاخرة والصلصات وعلب الهدايا. ولا يناسب القلي بحرارة عالية لأنها تُفقده عبيره."
            ],
            "image": {
              "src": "/image/organic-argan-oil-jerrycan-25l.webp",
              "alt": "عبوة 25 لتراً من زيت الأركان للمطاعم"
            },
            "callout": {
              "title": "أفضل ممارسة",
              "text": "أضيفوا الزيت بعد الطهي أو قبل التقديم مباشرة؛ ملعقة صغيرة تكفي غالباً."
            }
          },
          {
            "id": "quality",
            "title": "4. مراقبة الجودة",
            "content": [
              "اطلبوا شهادة تحليل لكل دفعة تشمل الحموضة ومؤشر البيروكسيد وتركيبة الأحماض الدهنية. للزيت الطازج رائحة محمصة نظيفة؛ أما المرارة أو طعم الاحتراق أو الزنخ فعيوب. تذوقوا عينة قبل أي طلبية كبيرة واحتفظوا بعينة مرجعية من كل دفعة.",
              "اسألوا أيضاً عن التحميص وسنة الحصاد وتاريخ الصلاحية. يُحفظ الزيت في مكان بارد ومظلم ومغلق، ويُستهلك بعد الفتح خلال بضعة أشهر."
            ],
            "takeaways": [
              "شهادة تحليل: حموضة وبيروكسيد وأحماض دهنية",
              "التذوق والعينات المرجعية",
              "التحقق من تاريخ الصلاحية والتخزين"
            ]
          },
          {
            "id": "claims",
            "title": "5. الملصق والادعاءات الغذائية",
            "content": [
              "زيت الأركان غني بالأحماض الدهنية غير المشبعة ويحتوي على توكوفيرولات طبيعية، ويمكن ذكر ذلك بشكل واقعي. أما الادعاءات الصحية فمنظمة: في الاتحاد الأوروبي لا يُسمح إلا بالادعاءات المسجلة في السجل الرسمي، ومعظم ادعاءات «القلب» أو «الكوليسترول» المنسوبة لزيوت بعينها غير مرخصة.",
              "إن كنتم تبيعون في الاتحاد الأوروبي أو المملكة المتحدة أو الولايات المتحدة، فراجعوا الملصق وفق القوانين المحلية وأدرجوا معلومات الحساسية المطلوبة، إذ يتوقع بعض المشترين تنبيهاً متعلقاً بالمكسرات."
            ],
            "callout": {
              "title": "تجنبوا",
              "text": "ادعاءات الوقاية من الأمراض أو خفض الكوليسترول غير المرخصة لمنتجكم وسوقكم."
            }
          },
          {
            "id": "compare",
            "title": "6. مقارنة مع زيوت فاخرة أخرى",
            "content": [
              "كثيراً ما يقارن المشترون زيت الأركان الغذائي بزيت الزيتون البكر الممتاز وزيت السمسم المحمص وزيت الجوز. فهو مثل زيت الزيتون غالباً غير مشبع، لكن نكهته أقرب إلى المكسرات المحمصة منها إلى الفاكهة أو العشب. زيت السمسم المحمص أقوى وأكثر مرارة، وزيت الجوز ألطف وأرق، ويقع الأركان بينهما: مميز دون أن يطغى على الطبق بكميات صغيرة.",
              "والفرق الآخر هو السعر، إذ يكلف زيت الأركان الغذائي أضعاف زيت الزيتون بسبب ضعف مردود اللوز وكسر النوى يدوياً. لذلك تستعمله المطاعم لمسة نهائية أو مكوناً مميزاً لا زيتاً أساسياً، وتتراوح أحجام البيع بالتقسيط عادة بين 100 و500 مل."
            ],
            "takeaways": [
              "نكهة محمصة كالبندق لا فاكهية",
              "كميات صغيرة كزيت نهائي",
              "سعر مرتفع بسبب المردود والعمل اليدوي"
            ]
          },
          {
            "id": "sourcing",
            "title": "7. التعبئة والطلب",
            "content": [
              "نورد زيت الأركان الغذائي في عبوات غذائية سعة 5 و25 لتراً للمطاعم والمصنعين، وفي قوارير زجاج داكن 250 و500 مل بعلامتكم للبيع بالتقسيط. الحد الأدنى 5 لترات بالجملة أو 50 قارورة بعلامة خاصة.",
              "ترافق كل شحنة شهادة تحليل الدفعة وشهادة المنشأ والفاتورة التجارية وقائمة التعبئة، ويمكن مناقشة الوثائق الأخرى التي يطلبها المستورد عند طلب عرض السعر."
            ],
            "links": [
              {
                "label": "اطلب عرض سعر",
                "href": "/contact/"
              },
              {
                "label": "خيارات العلامة الخاصة",
                "href": "/private-label/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "زيت الأركان الغذائي — نظرة تجارية",
          "moq": "5 لترات بالجملة / 50 قارورة بعلامة خاصة",
          "packagingFormats": [
            "عبوات غذائية 5 و25 لتراً",
            "قوارير زجاج داكن 250 و500 مل (علامة خاصة)"
          ],
          "shelfLife": "حسب تاريخ الصلاحية؛ مكان بارد ومظلم ومغلق",
          "certifications": "شهادة تحليل لكل دفعة؛ الوثائق الأخرى عند الطلب",
          "exportDocs": [
            "شهادة التحليل (COA)",
            "شهادة المنشأ",
            "الفاتورة التجارية",
            "قائمة التعبئة"
          ]
        },
        "faq": [
          {
            "q": "هل يمكن القلي بزيت الأركان الغذائي؟",
            "a": "يُفضل استعماله نيئاً أو في آخر الطهي، فالحرارة العالية تُفقده عبيره."
          },
          {
            "q": "ما هو أملو؟",
            "a": "دهن مغربي تقليدي من اللوز المحمص وزيت الأركان الغذائي والعسل."
          },
          {
            "q": "هل يُستعمل على البشرة؟",
            "a": "ليس مصمماً لذلك ورائحته المحمصة قوية؛ استعملوا زيت الأركان التجميلي للبشرة والشعر."
          },
          {
            "q": "ما الحد الأدنى للطلب؟",
            "a": "5 لترات بالجملة أو 50 قارورة بعلامتكم."
          }
        ]
      },
      "es": {
        "title": "Aceite de argán culinario: sabor, usos y qué debe comprobar el comprador",
        "metaTitle": "Aceite de Argán Culinario: Sabor, Usos y Compra a Granel",
        "metaDescription": "Cómo se elabora el aceite de argán culinario con almendras tostadas, su sabor, sus usos en cocina, qué revisar en el COA y cómo comprarlo a granel.",
        "badge": "Guía de ingrediente alimentario",
        "lead": "El aceite de argán culinario se prensa a partir de almendras de argán ligeramente tostadas. El tostado le da un color ámbar y un sabor tostado parecido a la avellana, base de preparaciones como el amlou. Es un aceite de acabado, no de fritura. Esta guía explica cómo se elabora, cómo usarlo, cómo controlar su calidad y cómo comprarlo a granel.",
        "excerpt": "Aceite de argán tostado para restauración, tiendas gourmet y marcas alimentarias: sabor, usos, calidad y envase.",
        "readTime": "8 min de lectura",
        "date": "Actualizado en diciembre de 2026",
        "author": {
          "name": "Equipo editorial de Moroccan Skin Care",
          "role": "Equipo de producto y abastecimiento",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Culinario frente a cosmético"
          },
          {
            "id": "making",
            "title": "Cómo se elabora"
          },
          {
            "id": "kitchen",
            "title": "Usos en cocina"
          },
          {
            "id": "quality",
            "title": "Controles de calidad"
          },
          {
            "id": "claims",
            "title": "Etiquetado y declaraciones"
          },
          {
            "id": "compare",
            "title": "Comparación con otros aceites premium"
          },
          {
            "id": "sourcing",
            "title": "Envase y pedidos"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Culinario frente a cosmético",
            "content": [
              "Ambos aceites proceden de las almendras del argán, árbol del suroeste de Marruecos. Los separa un solo paso: para el aceite culinario las almendras se tuestan antes del prensado. El tostado desarrolla aroma y color, por lo que el culinario es más oscuro y sabe a fruto seco tostado, mientras que el cosmético es pálido y casi neutro.",
              "Por eso no son sustitutos: el cosmético resulta insípido en cocina y el culinario huele demasiado para el cuidado de la piel. Al comprar, confirme siempre el grado ofrecido y pida la documentación alimentaria correspondiente."
            ],
            "image": {
              "src": "/image/organic-argan-oil-jerrycan-5l.webp",
              "alt": "Aceite de argán culinario a granel"
            },
            "links": [
              {
                "label": "Guía del aceite de argán cosmético",
                "href": "/blog/cosmetic-argan-oil/"
              },
              {
                "label": "Ficha del aceite de argán culinario",
                "href": "/products/food-grade-argan-oil/"
              }
            ]
          },
          {
            "id": "making",
            "title": "2. Cómo se elabora",
            "content": [
              "El fruto se seca, se retira la pulpa y la nuez se parte, sobre todo a mano, para liberar las almendras. Para el aceite culinario estas se tuestan y luego se prensan mecánicamente en frío. El aceite reposa para decantar y se filtra antes de envasarse.",
              "El tiempo y la temperatura de tostado determinan el sabor: un tostado suave da un aceite delicado y uno más intenso, notas tostadas marcadas. La regularidad entre lotes depende de un tostado controlado, buena pregunta para cualquier proveedor."
            ],
            "takeaways": [
              "Almendras tostadas antes del prensado",
              "Prensado mecánico, decantación y filtrado",
              "El grado de tostado define la intensidad"
            ]
          },
          {
            "id": "kitchen",
            "title": "3. Usos en cocina",
            "content": [
              "Úselo crudo o al final de la cocción para conservar su aroma: sobre cuscús, tajines y verduras a la brasa, en ensaladas o para mojar pan en el desayuno. El amlou, crema de almendras tostadas, aceite de argán y miel, es la preparación tradicional más conocida.",
              "Los chefs lo emplean en vinagretas, con queso de cabra, pescado a la plancha o sopas. En producto alimentario encaja en cremas untables premium, aliños y cajas regalo. No es adecuado para freír a alta temperatura, que destruye su aroma."
            ],
            "image": {
              "src": "/image/organic-argan-oil-jerrycan-25l.webp",
              "alt": "Garrafa de 25 litros de aceite de argán para restauración"
            },
            "callout": {
              "title": "Buena práctica",
              "text": "Añada el aceite después de cocinar o justo antes de servir; una cucharadita suele bastar."
            }
          },
          {
            "id": "quality",
            "title": "4. Controles de calidad",
            "content": [
              "Pida un certificado de análisis por lote con acidez, índice de peróxidos y perfil de ácidos grasos. Un aceite fresco tiene un aroma tostado limpio; el amargor, el sabor a quemado o la rancidez son defectos. Pruebe una muestra antes de un pedido grande y guarde una muestra de referencia de cada lote.",
              "Pregunte también por el tostado, el año de cosecha y la fecha de consumo preferente. Consérvelo en lugar fresco, oscuro y bien cerrado; una vez abierto, consúmalo en pocos meses."
            ],
            "takeaways": [
              "COA con acidez, peróxidos y ácidos grasos",
              "Cata y muestras de referencia",
              "Revisar fecha y almacenamiento"
            ]
          },
          {
            "id": "claims",
            "title": "5. Etiquetado y declaraciones",
            "content": [
              "El aceite de argán es rico en ácidos grasos insaturados y contiene tocoferoles naturales, lo que puede indicarse de forma objetiva. Las declaraciones de salud, en cambio, están reguladas: en la UE solo se permiten las incluidas en el registro oficial, y la mayoría de las declaraciones de «corazón» o «colesterol» atribuidas a aceites concretos no están autorizadas.",
              "Si vende en la UE, el Reino Unido o EE. UU., revise la etiqueta según la normativa local e incluya la información sobre alérgenos esperada; algunos compradores exigirán una advertencia relativa a frutos de cáscara."
            ],
            "callout": {
              "title": "Evite",
              "text": "Declaraciones de prevención de enfermedades o reducción del colesterol no autorizadas para su producto y mercado."
            }
          },
          {
            "id": "compare",
            "title": "6. Comparación con otros aceites premium",
            "content": [
              "Los compradores suelen comparar el aceite de argán culinario con el aceite de oliva virgen extra, el de sésamo tostado y el de nuez. Como el oliva virgen extra, es mayoritariamente insaturado, pero su sabor recuerda más al fruto seco tostado que a la fruta o la hierba. El sésamo tostado es más intenso y amargo, y el de nuez más suave y delicado. El argán queda en medio: con carácter, pero sin dominar el plato en pequeñas cantidades.",
              "La otra diferencia es el precio: el argán culinario cuesta varias veces más que el aceite de oliva por el bajo rendimiento de las almendras y el partido manual de las nueces. Por eso la restauración lo usa como toque final o ingrediente distintivo y no como aceite base, y los formatos de venta al público suelen ir de 100 a 500 ml."
            ],
            "takeaways": [
              "Perfil tostado de fruto seco, no afrutado",
              "Poca cantidad, como aceite de acabado",
              "Precio alto por rendimiento y trabajo manual"
            ]
          },
          {
            "id": "sourcing",
            "title": "7. Envase y pedidos",
            "content": [
              "Suministramos aceite de argán culinario en garrafas alimentarias de 5 y 25 litros para restauración e industria, y en botellas de vidrio oscuro de 250 y 500 ml con su marca para venta al público. Mínimo: 5 litros a granel o 50 botellas en marca propia.",
              "Cada envío incluye el COA del lote, certificado de origen, factura comercial y lista de embalaje. Otros documentos que exija su importador pueden estudiarse al solicitar presupuesto."
            ],
            "links": [
              {
                "label": "Solicitar presupuesto",
                "href": "/contact/"
              },
              {
                "label": "Opciones de marca propia",
                "href": "/private-label/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Aceite de argán culinario: resumen comercial",
          "moq": "5 L a granel / 50 botellas en marca propia",
          "packagingFormats": [
            "Garrafas alimentarias de 5 y 25 L",
            "Botellas de vidrio oscuro de 250 y 500 ml (marca propia)"
          ],
          "shelfLife": "Según fecha de consumo preferente; lugar fresco y oscuro",
          "certifications": "COA por lote; otros documentos bajo petición",
          "exportDocs": [
            "Certificado de análisis (COA)",
            "Certificado de origen",
            "Factura comercial",
            "Lista de embalaje"
          ]
        },
        "faq": [
          {
            "q": "¿Se puede freír con aceite de argán culinario?",
            "a": "Es mejor usarlo crudo o al final de la cocción; el calor intenso destruye su aroma."
          },
          {
            "q": "¿Qué es el amlou?",
            "a": "Una crema tradicional marroquí de almendras tostadas, aceite de argán culinario y miel."
          },
          {
            "q": "¿Se puede usar en la piel?",
            "a": "No está pensado para ello y su olor tostado es intenso. Para piel y cabello use aceite de argán cosmético."
          },
          {
            "q": "¿Cuál es el pedido mínimo?",
            "a": "5 litros a granel o 50 botellas con su marca."
          }
        ]
      }
    },
    {
      "slug": "prickly-pear-seed-oil",
      "category": "botanical-oils",
      "image": "/image/prickly-pear-seed-oil-dropper-bottle.webp",
      "productSlug": "prickly-pear-seed-oil",
      "readTime": "8 min read",
      "date": "2026-10-20",
      "updated": "2026-12-08",
      "relatedArticles": [
        "cosmetic-argan-oil",
        "moroccan-hammam-spa-protocol",
        "moroccan-clays-and-powders-compared"
      ],
      "references": [
        {
          "title": "Review: Opuntia ficus-indica seed oil — composition and applications (PMC8401162)",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8401162"
        },
        {
          "title": "Fatty acid and tocopherol composition of Opuntia seed oils (PMC9240404)",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9240404"
        },
        {
          "title": "Chemical composition of Moroccan cactus (Opuntia ficus-indica) seed oil. Mediterr J Nutr Metab. 2015",
          "url": "https://dx.doi.org/10.3233/mnm-150036"
        },
        {
          "title": "Commission Regulation (EU) No 655/2013 — common criteria for cosmetic claims",
          "url": "https://eur-lex.europa.eu/eli/reg/2013/655/oj"
        }
      ],
      "en": {
        "title": "Prickly Pear Seed Oil: Composition, Uses and Why It Costs More",
        "metaTitle": "Prickly Pear Seed Oil Guide: Benefits, Price & Bulk Sourcing",
        "metaDescription": "What prickly pear (Opuntia) seed oil is, its linoleic acid and tocopherol profile, how to use it in skincare, why it is expensive and how to buy it.",
        "badge": "Premium Oil Guide",
        "lead": "Prickly pear seed oil is cold-pressed from the tiny seeds of the Opuntia ficus-indica cactus fruit. It is rich in linoleic acid and gamma-tocopherol, light in texture and absorbs quickly, which makes it a favourite for premium face oils and serums. Because a very large quantity of fruit is needed for each litre, it is one of the most expensive cosmetic oils.",
        "excerpt": "Linoleic-rich cactus seed oil for premium face care: composition, evidence, price drivers and formats.",
        "readTime": "8 min read",
        "date": "Updated December 2026",
        "author": {
          "name": "Moroccan Skin Care Editorial Team",
          "role": "Product & Sourcing Team",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "What prickly pear seed oil is"
          },
          {
            "id": "composition",
            "title": "Composition"
          },
          {
            "id": "uses",
            "title": "How it is used"
          },
          {
            "id": "price",
            "title": "Why it is expensive"
          },
          {
            "id": "quality",
            "title": "Quality and storage"
          },
          {
            "id": "compare",
            "title": "Prickly pear seed oil vs argan oil"
          },
          {
            "id": "sourcing",
            "title": "Formats and ordering"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. What prickly pear seed oil is",
            "content": [
              "The prickly pear or Barbary fig (Opuntia ficus-indica) is a cactus widely grown in southern Morocco, notably around Sidi Ifni. Its fruit is eaten fresh; the small hard seeds inside are collected, dried and cold-pressed to obtain the oil.",
              "The oil is pale yellow to greenish, with a light, slightly green smell. It is used almost exclusively in skincare — face oils, serums, eye-area products and premium blends."
            ],
            "image": {
              "src": "/image/prickly-pear-seed-oil-dropper-bottle.webp",
              "alt": "Prickly pear seed oil in a glass dropper bottle"
            },
            "links": [
              {
                "label": "Prickly pear seed oil specifications",
                "href": "/products/prickly-pear-seed-oil/"
              }
            ]
          },
          {
            "id": "composition",
            "title": "2. Composition",
            "content": [
              "Analyses of Moroccan cactus seed oil report linoleic acid (omega-6) as the dominant fatty acid, typically around 60% or more, followed by oleic and palmitic acids. Its tocopherol fraction is dominated by gamma-tocopherol, and it contains sterols and small amounts of other antioxidants.",
              "This makes it a lighter, 'drier' oil than argan, which is richer in oleic acid. Linoleic acid is a component of skin barrier lipids, which is why linoleic-rich oils are commonly chosen for combination skin and for face products that should not feel greasy."
            ],
            "takeaways": [
              "Linoleic acid dominant (around 60%+)",
              "Gamma-tocopherol is the main tocopherol",
              "Lighter feel than argan oil"
            ]
          },
          {
            "id": "uses",
            "title": "3. How it is used",
            "content": [
              "Prickly pear seed oil is used pure as a night face oil (2–3 drops), blended with argan oil in a facial elixir, or at 1–10% in serums and creams to add a premium ingredient. It is also used around the eyes in eye serums and balms, where a light texture matters.",
              "Claims should stay cosmetic and evidence-based: 'nourishes', 'softens', 'helps the skin feel less dry'. Clinical evidence specific to anti-ageing effects of this oil is limited, so stronger claims need testing of the finished product, as required by EU claim rules."
            ],
            "callout": {
              "title": "Formulation tip",
              "text": "Because it is rich in polyunsaturated fatty acids, add an antioxidant such as tocopherol and use opaque or amber packaging."
            }
          },
          {
            "id": "price",
            "title": "4. Why it is expensive",
            "content": [
              "Each fruit contains only a few grams of seeds, and the seeds contain relatively little oil. Separating, washing and drying the seeds is labour-intensive, and pressing yields a small volume. As a result, a large quantity of fruit is needed for each litre of oil.",
              "This is why prices are several times higher than argan oil and why adulteration with cheaper linoleic oils is a real risk. Very low prices should be treated with caution."
            ],
            "image": {
              "src": "/image/prickly-pear-seed-oil-jerrycan-5l.webp",
              "alt": "5-litre container of prickly pear seed oil"
            }
          },
          {
            "id": "quality",
            "title": "5. Quality and storage",
            "content": [
              "Ask for a COA with acidity, peroxide value and fatty-acid profile. The profile should show a high linoleic content consistent with Opuntia oil; an unusual profile can indicate blending. A sterol analysis gives extra confidence for large orders.",
              "Store in a cool, dark place in full, tightly closed containers. Once opened, use within the indicated shelf life; polyunsaturated oils oxidise faster than argan oil."
            ],
            "takeaways": [
              "Check fatty-acid profile against Opuntia references",
              "Keep cool, dark and sealed",
              "Prefer small containers once opened"
            ]
          },
          {
            "id": "compare",
            "title": "6. Prickly pear seed oil vs argan oil",
            "content": [
              "The two Moroccan oils are complementary rather than competing. Argan oil is richer in oleic acid, feels more nourishing and is versatile across face, hair and body at a moderate price. Prickly pear seed oil is richer in linoleic acid, lighter and faster-absorbing, and is positioned as a luxury facial ingredient at a much higher price.",
              "In practice, brands use argan oil as the base of a range and prickly pear seed oil as its premium reference — or blend the two, for example 80% argan and 20% prickly pear, to combine nourishment, a light finish and a strong ingredient story at a controlled cost. Whatever the blend, list each oil under its correct INCI name and keep claims to what your finished product has been tested for."
            ],
            "takeaways": [
              "Argan: nourishing, versatile, moderate price",
              "Prickly pear: light, linoleic-rich, luxury price",
              "Blends balance cost and story"
            ]
          },
          {
            "id": "sourcing",
            "title": "7. Formats and ordering",
            "content": [
              "We supply prickly pear seed oil in bulk from 500 ml, in amber glass or aluminium containers of 500 ml, 1 L and 5 L, and in private label dropper bottles of 15 or 30 ml from 30 units. Each batch comes with its COA; export documents are provided with the shipment.",
              "Many brands launch a small premium reference first — a 15 ml face oil — then add a blended argan-prickly pear elixir."
            ],
            "links": [
              {
                "label": "Private label service",
                "href": "/private-label/"
              },
              {
                "label": "Cosmetic argan oil guide",
                "href": "/blog/cosmetic-argan-oil/"
              },
              {
                "label": "Request a quote",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Prickly Pear Seed Oil — Commercial Overview",
          "moq": "500 ml bulk / 30 units private label",
          "packagingFormats": [
            "Amber glass or aluminium 500 ml, 1 L, 5 L",
            "Dropper bottles 15 ml and 30 ml (private label)"
          ],
          "shelfLife": "Store cool and dark; see batch COA",
          "certifications": "Batch COA; certificates on request",
          "exportDocs": [
            "Certificate of Analysis (COA)",
            "Safety Data Sheet (SDS)",
            "Certificate of Origin",
            "Commercial invoice and packing list"
          ]
        },
        "faq": [
          {
            "q": "Is prickly pear seed oil better than argan oil?",
            "a": "It is different: lighter and richer in linoleic acid. Many brands use both, alone or blended."
          },
          {
            "q": "Why is it so expensive?",
            "a": "A large quantity of fruit is needed to obtain a small volume of seeds and oil, and the process is labour-intensive."
          },
          {
            "q": "Can it be used around the eyes?",
            "a": "It is commonly used in eye-area products thanks to its light texture; finished products still require a safety assessment."
          },
          {
            "q": "What is the minimum order?",
            "a": "500 ml in bulk or 30 dropper bottles in private label."
          }
        ]
      },
      "fr": {
        "title": "Huile de Pépins de Figue de Barbarie : Composition, Usages et Prix",
        "metaTitle": "Huile de Figue de Barbarie : Bienfaits, Prix et Achat en Vrac",
        "metaDescription": "Ce qu'est l'huile de pépins de figue de Barbarie, son profil en acide linoléique et tocophérols, son usage en cosmétique, son prix et son achat en vrac.",
        "badge": "Guide Huile Précieuse",
        "lead": "L'huile de pépins de figue de Barbarie est pressée à froid à partir des minuscules graines du fruit du cactus Opuntia ficus-indica. Riche en acide linoléique et en gamma-tocophérol, légère et rapidement absorbée, elle est appréciée dans les huiles et sérums visage haut de gamme. Comme il faut une très grande quantité de fruits par litre, c'est l'une des huiles cosmétiques les plus chères.",
        "excerpt": "L'huile de cactus riche en acide linoléique pour les soins visage premium : composition, preuves, prix et formats.",
        "readTime": "8 min de lecture",
        "date": "Mis à jour en décembre 2026",
        "author": {
          "name": "Équipe éditoriale Moroccan Skin Care",
          "role": "Équipe produit et sourcing",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Qu'est-ce que cette huile"
          },
          {
            "id": "composition",
            "title": "Composition"
          },
          {
            "id": "uses",
            "title": "Utilisations"
          },
          {
            "id": "price",
            "title": "Pourquoi elle est chère"
          },
          {
            "id": "quality",
            "title": "Qualité et stockage"
          },
          {
            "id": "compare",
            "title": "Figue de Barbarie ou argan ?"
          },
          {
            "id": "sourcing",
            "title": "Formats et commande"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Qu'est-ce que cette huile",
            "content": [
              "Le figuier de Barbarie (Opuntia ficus-indica) est un cactus très cultivé dans le sud du Maroc, notamment autour de Sidi Ifni. Son fruit se consomme frais ; les petites graines dures qu'il contient sont récupérées, séchées puis pressées à froid.",
              "L'huile est jaune pâle à verdâtre, avec une légère odeur végétale. Elle est presque exclusivement utilisée en cosmétique : huiles visage, sérums, contour des yeux et mélanges haut de gamme."
            ],
            "image": {
              "src": "/image/prickly-pear-seed-oil-dropper-bottle.webp",
              "alt": "Huile de figue de Barbarie en flacon compte-gouttes"
            },
            "links": [
              {
                "label": "Fiche huile de figue de Barbarie",
                "href": "/products/prickly-pear-seed-oil/"
              }
            ]
          },
          {
            "id": "composition",
            "title": "2. Composition",
            "content": [
              "Les analyses d'huile de graines de cactus marocain indiquent que l'acide linoléique (oméga-6) est majoritaire, généralement autour de 60 % ou plus, suivi des acides oléique et palmitique. Ses tocophérols sont dominés par le gamma-tocophérol, et elle contient des stérols et d'autres antioxydants en petites quantités.",
              "C'est donc une huile plus légère et plus « sèche » que l'argan, plus riche en acide oléique. L'acide linoléique entre dans la composition des lipides de la barrière cutanée, d'où le choix fréquent d'huiles riches en linoléique pour les peaux mixtes et les soins non gras."
            ],
            "takeaways": [
              "Acide linoléique majoritaire (~60 % et plus)",
              "Gamma-tocophérol principal",
              "Toucher plus léger que l'argan"
            ]
          },
          {
            "id": "uses",
            "title": "3. Utilisations",
            "content": [
              "Elle s'utilise pure en huile de nuit (2 à 3 gouttes), mélangée à l'argan dans un élixir visage, ou à 1–10 % dans des sérums et crèmes. On la retrouve aussi dans les sérums et baumes contour des yeux, où la légèreté compte.",
              "Les allégations doivent rester cosmétiques et étayées : « nourrit », « adoucit », « aide à réduire la sensation de sécheresse ». Les preuves cliniques spécifiques d'effets anti-âge sont limitées ; des allégations plus fortes exigent des tests du produit fini, conformément aux règles européennes."
            ],
            "callout": {
              "title": "Conseil de formulation",
              "text": "Riche en acides gras polyinsaturés, elle gagne à être associée à un antioxydant (tocophérol) et conditionnée en verre ambré ou opaque."
            }
          },
          {
            "id": "price",
            "title": "4. Pourquoi elle est chère",
            "content": [
              "Chaque fruit ne contient que quelques grammes de graines, elles-mêmes peu riches en huile. Séparer, laver et sécher les graines demande beaucoup de main-d'œuvre, et le pressage donne de faibles volumes. Il faut donc une grande quantité de fruits par litre.",
              "C'est pourquoi son prix est plusieurs fois supérieur à celui de l'argan et pourquoi le coupage avec des huiles linoléiques moins chères est un risque réel. Méfiez-vous des prix très bas."
            ],
            "image": {
              "src": "/image/prickly-pear-seed-oil-jerrycan-5l.webp",
              "alt": "Bidon de 5 litres d'huile de figue de Barbarie"
            }
          },
          {
            "id": "quality",
            "title": "5. Qualité et stockage",
            "content": [
              "Demandez un COA avec acidité, indice de peroxyde et profil d'acides gras. Le profil doit montrer une teneur en acide linoléique cohérente avec l'Opuntia ; un profil inhabituel peut signaler un mélange. Une analyse des stérols rassure pour les grosses commandes.",
              "Stockez au frais, à l'abri de la lumière, dans des contenants pleins et bien fermés. Une fois ouverte, utilisez-la dans la durée indiquée : elle s'oxyde plus vite que l'argan."
            ],
            "takeaways": [
              "Comparer le profil d'acides gras aux références",
              "Au frais, à l'abri de la lumière",
              "Petits contenants une fois ouverts"
            ]
          },
          {
            "id": "compare",
            "title": "6. Figue de Barbarie ou argan ?",
            "content": [
              "Ces deux huiles marocaines sont complémentaires plutôt que concurrentes. L'huile d'argan, plus riche en acide oléique, est plus nourrissante et polyvalente (visage, cheveux, corps) pour un prix modéré. L'huile de figue de Barbarie, plus riche en acide linoléique, est plus légère, pénètre plus vite et se positionne comme ingrédient de luxe pour le visage, à un prix bien supérieur.",
              "En pratique, les marques utilisent l'argan comme base de gamme et la figue de Barbarie comme référence premium, ou les mélangent — par exemple 80 % argan et 20 % figue de Barbarie — pour allier nutrition, fini léger et histoire forte à coût maîtrisé. Quel que soit le mélange, indiquez chaque huile sous sa dénomination INCI correcte et limitez les allégations à ce qui a été testé sur le produit fini."
            ],
            "takeaways": [
              "Argan : nourrissante, polyvalente, prix modéré",
              "Figue de Barbarie : légère, linoléique, prix de luxe",
              "Les mélanges équilibrent coût et histoire"
            ]
          },
          {
            "id": "sourcing",
            "title": "7. Formats et commande",
            "content": [
              "Nous fournissons l'huile de figue de Barbarie en vrac dès 500 ml, en verre ambré ou aluminium de 500 ml, 1 L et 5 L, et en marque blanche en compte-gouttes de 15 ou 30 ml dès 30 unités. Chaque lot est livré avec son COA et les documents d'export.",
              "Beaucoup de marques lancent d'abord une petite référence premium (huile visage de 15 ml), puis ajoutent un élixir argan-figue de Barbarie."
            ],
            "links": [
              {
                "label": "Service marque blanche",
                "href": "/private-label/"
              },
              {
                "label": "Guide huile d'argan cosmétique",
                "href": "/blog/cosmetic-argan-oil/"
              },
              {
                "label": "Demander un devis",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Huile de Figue de Barbarie — Synthèse Commerciale",
          "moq": "500 ml en vrac / 30 unités en marque blanche",
          "packagingFormats": [
            "Verre ambré ou aluminium 500 ml, 1 L, 5 L",
            "Compte-gouttes 15 et 30 ml (marque blanche)"
          ],
          "shelfLife": "Au frais et à l'abri de la lumière ; voir COA",
          "certifications": "COA par lot ; certificats sur demande",
          "exportDocs": [
            "Certificat d'Analyse (COA)",
            "Fiche de Données de Sécurité (FDS)",
            "Certificat d'Origine",
            "Facture commerciale et liste de colisage"
          ]
        },
        "faq": [
          {
            "q": "Est-elle meilleure que l'huile d'argan ?",
            "a": "Elle est différente : plus légère et plus riche en acide linoléique. Beaucoup de marques utilisent les deux, seules ou en mélange."
          },
          {
            "q": "Pourquoi est-elle si chère ?",
            "a": "Il faut beaucoup de fruits pour obtenir peu de graines et d'huile, et le travail est long."
          },
          {
            "q": "Peut-on l'utiliser autour des yeux ?",
            "a": "Elle est courante dans les soins contour des yeux grâce à sa légèreté ; le produit fini doit toutefois faire l'objet d'une évaluation de sécurité."
          },
          {
            "q": "Quel est le minimum de commande ?",
            "a": "500 ml en vrac ou 30 flacons compte-gouttes en marque blanche."
          }
        ]
      },
      "ar": {
        "title": "زيت بذور التين الشوكي: التركيبة والاستعمالات وسبب ارتفاع سعره",
        "metaTitle": "دليل زيت بذور التين الشوكي: الفوائد والسعر والتوريد",
        "metaDescription": "ما هو زيت بذور التين الشوكي، وتركيبته الغنية بحمض اللينوليك والتوكوفيرول، واستعماله في العناية بالبشرة، وسبب غلائه وكيفية شرائه.",
        "badge": "دليل الزيوت النفيسة",
        "lead": "يُعصر زيت بذور التين الشوكي على البارد من البذور الصغيرة لثمار صبار Opuntia ficus-indica. هو غني بحمض اللينوليك وغاما توكوفيرول، خفيف القوام وسريع الامتصاص، لذا يُفضل في زيوت الوجه والسيرومات الفاخرة. ولأن كل لتر يتطلب كمية كبيرة جداً من الثمار، فهو من أغلى الزيوت التجميلية.",
        "excerpt": "زيت الصبار الغني باللينوليك للعناية الفاخرة بالوجه: التركيبة والأدلة وأسباب السعر والأحجام.",
        "readTime": "8 دقائق قراءة",
        "date": "حُدّث في دجنبر 2026",
        "author": {
          "name": "فريق تحرير Moroccan Skin Care",
          "role": "فريق المنتجات والتوريد",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "ما هو هذا الزيت"
          },
          {
            "id": "composition",
            "title": "التركيبة"
          },
          {
            "id": "uses",
            "title": "الاستعمالات"
          },
          {
            "id": "price",
            "title": "لماذا هو غالٍ"
          },
          {
            "id": "quality",
            "title": "الجودة والتخزين"
          },
          {
            "id": "compare",
            "title": "التين الشوكي أم الأركان؟"
          },
          {
            "id": "sourcing",
            "title": "الأحجام والطلب"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. ما هو هذا الزيت",
            "content": [
              "التين الشوكي أو «الهندية» (Opuntia ficus-indica) صبار يُزرع بكثرة في جنوب المغرب، خاصة حول سيدي إفني. تؤكل ثماره طازجة، وتُجمع بذورها الصغيرة الصلبة وتُجفف ثم تُعصر على البارد.",
              "الزيت أصفر فاتح إلى مخضر برائحة نباتية خفيفة، ويُستعمل حصرياً تقريباً في العناية بالبشرة: زيوت الوجه والسيرومات ومحيط العين والخلطات الفاخرة."
            ],
            "image": {
              "src": "/image/prickly-pear-seed-oil-dropper-bottle.webp",
              "alt": "زيت بذور التين الشوكي في قارورة قطارة"
            },
            "links": [
              {
                "label": "مواصفات زيت التين الشوكي",
                "href": "/products/prickly-pear-seed-oil/"
              }
            ]
          },
          {
            "id": "composition",
            "title": "2. التركيبة",
            "content": [
              "تُظهر تحاليل زيت بذور الصبار المغربي أن حمض اللينوليك (أوميغا 6) هو الغالب، عادة نحو 60% أو أكثر، يليه الأوليك والبالمتيك. ويغلب غاما توكوفيرول على التوكوفيرولات، كما يحتوي على ستيرولات ومضادات أكسدة أخرى بكميات صغيرة.",
              "لذا فهو أخف و«أجف» من زيت الأركان الأغنى بحمض الأوليك. وبما أن حمض اللينوليك من مكونات دهون حاجز البشرة، تُختار الزيوت الغنية به عادة للبشرة المختلطة ولمنتجات الوجه غير الدهنية."
            ],
            "takeaways": [
              "حمض اللينوليك غالب (نحو 60% فأكثر)",
              "غاما توكوفيرول هو الأساسي",
              "ملمس أخف من الأركان"
            ]
          },
          {
            "id": "uses",
            "title": "3. الاستعمالات",
            "content": [
              "يُستعمل نقياً كزيت ليلي للوجه (2–3 قطرات)، أو ممزوجاً بالأركان في إكسير للوجه، أو بنسبة 1–10% في السيرومات والكريمات. ويدخل كذلك في سيرومات ومراهم محيط العين حيث يهم القوام الخفيف.",
              "يجب أن تبقى الادعاءات تجميلية ومدعومة: «يغذي»، «ينعّم»، «يساعد على تخفيف الإحساس بالجفاف». الأدلة السريرية الخاصة بمكافحة الشيخوخة لهذا الزيت محدودة، والادعاءات الأقوى تتطلب اختبار المنتج النهائي."
            ],
            "callout": {
              "title": "نصيحة تصنيع",
              "text": "لغناه بالأحماض الدهنية المتعددة غير المشبعة، يُستحسن إضافة مضاد أكسدة كالتوكوفيرول واستعمال زجاج كهرماني أو معتم."
            }
          },
          {
            "id": "price",
            "title": "4. لماذا هو غالٍ",
            "content": [
              "لا تحتوي الثمرة إلا على بضعة غرامات من البذور، وهذه البذور قليلة الزيت. فصلها وغسلها وتجفيفها عمل يدوي كثيف، والعصر يعطي كميات صغيرة، لذا يلزم قدر كبير من الثمار لكل لتر.",
              "ولهذا يفوق سعره سعر الأركان بعدة مرات، ويبقى الغش بزيوت لينوليكية أرخص خطراً حقيقياً. احذروا الأسعار المنخفضة جداً."
            ],
            "image": {
              "src": "/image/prickly-pear-seed-oil-jerrycan-5l.webp",
              "alt": "عبوة 5 لترات من زيت التين الشوكي"
            }
          },
          {
            "id": "quality",
            "title": "5. الجودة والتخزين",
            "content": [
              "اطلبوا شهادة تحليل تشمل الحموضة ومؤشر البيروكسيد وتركيبة الأحماض الدهنية. يجب أن تُظهر نسبة لينوليك متوافقة مع زيت الأوبونتيا، والتركيبة غير المعتادة قد تدل على الخلط. وتحليل الستيرولات يزيد الثقة في الطلبيات الكبيرة.",
              "يُخزن في مكان بارد ومظلم في عبوات ممتلئة ومحكمة الإغلاق، ويُستعمل بعد الفتح خلال المدة المحددة لأنه يتأكسد أسرع من الأركان."
            ],
            "takeaways": [
              "مقارنة تركيبة الأحماض الدهنية بالمراجع",
              "مكان بارد ومظلم",
              "عبوات صغيرة بعد الفتح"
            ]
          },
          {
            "id": "compare",
            "title": "6. التين الشوكي أم الأركان؟",
            "content": [
              "هذان الزيتان المغربيان متكاملان لا متنافسان. زيت الأركان الأغنى بحمض الأوليك أكثر تغذية ومتعدد الاستعمالات للوجه والشعر والجسم بسعر معتدل. أما زيت التين الشوكي الأغنى بحمض اللينوليك فأخف وأسرع امتصاصاً، ويُقدَّم مكوناً فاخراً للوجه بسعر أعلى بكثير.",
              "عملياً تعتمد العلامات الأركان أساساً لتشكيلتها والتين الشوكي مرجعاً فاخراً، أو تمزجهما — مثلاً 80% أركان و20% تين شوكي — للجمع بين التغذية والملمس الخفيف وقصة قوية بتكلفة مضبوطة. ومهما كانت الخلطة، اذكروا كل زيت باسمه الصحيح في قائمة INCI واقتصروا في الادعاءات على ما اختُبر في المنتج النهائي."
            ],
            "takeaways": [
              "الأركان: مغذٍّ ومتعدد الاستعمالات وبسعر معتدل",
              "التين الشوكي: خفيف وغني باللينوليك وفاخر",
              "الخلطات توازن بين التكلفة والقصة"
            ]
          },
          {
            "id": "sourcing",
            "title": "7. الأحجام والطلب",
            "content": [
              "نورد زيت التين الشوكي بالجملة ابتداءً من 500 مل في زجاج كهرماني أو ألمنيوم سعة 500 مل و1 و5 لترات، وبعلامة خاصة في قطارات 15 أو 30 مل ابتداءً من 30 عبوة. ترافق كل دفعة شهادة تحليلها ووثائق التصدير.",
              "تبدأ علامات كثيرة بمرجع فاخر صغير (زيت وجه 15 مل) ثم تضيف إكسيراً يمزج الأركان والتين الشوكي."
            ],
            "links": [
              {
                "label": "خدمة العلامة الخاصة",
                "href": "/private-label/"
              },
              {
                "label": "دليل زيت الأركان التجميلي",
                "href": "/blog/cosmetic-argan-oil/"
              },
              {
                "label": "اطلب عرض سعر",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "زيت بذور التين الشوكي — نظرة تجارية",
          "moq": "500 مل بالجملة / 30 عبوة بعلامة خاصة",
          "packagingFormats": [
            "زجاج كهرماني أو ألمنيوم 500 مل و1 و5 لترات",
            "قطارات 15 و30 مل (علامة خاصة)"
          ],
          "shelfLife": "مكان بارد ومظلم؛ انظر شهادة التحليل",
          "certifications": "شهادة تحليل لكل دفعة؛ الشهادات عند الطلب",
          "exportDocs": [
            "شهادة التحليل (COA)",
            "صحيفة بيانات السلامة (SDS)",
            "شهادة المنشأ",
            "الفاتورة التجارية وقائمة التعبئة"
          ]
        },
        "faq": [
          {
            "q": "هل هو أفضل من زيت الأركان؟",
            "a": "هو مختلف: أخف وأغنى بحمض اللينوليك، وتستعمل علامات كثيرة الاثنين منفردين أو ممزوجين."
          },
          {
            "q": "لماذا هو غالٍ جداً؟",
            "a": "يلزم الكثير من الثمار للحصول على قليل من البذور والزيت، والعمل طويل."
          },
          {
            "q": "هل يُستعمل حول العينين؟",
            "a": "يشيع في منتجات محيط العين لخفته، مع ضرورة تقييم سلامة المنتج النهائي."
          },
          {
            "q": "ما الحد الأدنى للطلب؟",
            "a": "500 مل بالجملة أو 30 قطارة بعلامة خاصة."
          }
        ]
      },
      "es": {
        "title": "Aceite de semilla de chumbera: composición, usos y por qué es más caro",
        "metaTitle": "Aceite de Semilla de Chumbera: Beneficios, Precio y Compra",
        "metaDescription": "Qué es el aceite de semilla de chumbera (Opuntia), su perfil de ácido linoleico y tocoferoles, cómo usarlo en cosmética, por qué es caro y cómo comprarlo.",
        "badge": "Guía de aceite premium",
        "lead": "El aceite de semilla de chumbera se prensa en frío a partir de las diminutas semillas del fruto del cactus Opuntia ficus-indica. Rico en ácido linoleico y gamma-tocoferol, ligero y de rápida absorción, es muy apreciado en aceites y sérums faciales premium. Como se necesita una enorme cantidad de fruta por litro, es uno de los aceites cosméticos más caros.",
        "excerpt": "Aceite de cactus rico en linoleico para el cuidado facial premium: composición, evidencia, precio y formatos.",
        "readTime": "8 min de lectura",
        "date": "Actualizado en diciembre de 2026",
        "author": {
          "name": "Equipo editorial de Moroccan Skin Care",
          "role": "Equipo de producto y abastecimiento",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Qué es este aceite"
          },
          {
            "id": "composition",
            "title": "Composición"
          },
          {
            "id": "uses",
            "title": "Usos"
          },
          {
            "id": "price",
            "title": "Por qué es caro"
          },
          {
            "id": "quality",
            "title": "Calidad y conservación"
          },
          {
            "id": "compare",
            "title": "¿Chumbera o argán?"
          },
          {
            "id": "sourcing",
            "title": "Formatos y pedidos"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Qué es este aceite",
            "content": [
              "La chumbera o higuera de Berbería (Opuntia ficus-indica) es un cactus muy cultivado en el sur de Marruecos, sobre todo en torno a Sidi Ifni. Su fruto se come fresco; las pequeñas semillas duras de su interior se recogen, se secan y se prensan en frío.",
              "El aceite es amarillo pálido o verdoso, con un ligero olor vegetal, y se usa casi exclusivamente en cosmética: aceites faciales, sérums, contorno de ojos y mezclas premium."
            ],
            "image": {
              "src": "/image/prickly-pear-seed-oil-dropper-bottle.webp",
              "alt": "Aceite de semilla de chumbera en frasco cuentagotas"
            },
            "links": [
              {
                "label": "Ficha del aceite de chumbera",
                "href": "/products/prickly-pear-seed-oil/"
              }
            ]
          },
          {
            "id": "composition",
            "title": "2. Composición",
            "content": [
              "Los análisis del aceite de semilla de cactus marroquí indican que el ácido linoleico (omega-6) es el mayoritario, normalmente alrededor del 60 % o más, seguido del oleico y el palmítico. Sus tocoferoles están dominados por el gamma-tocoferol, y contiene esteroles y pequeñas cantidades de otros antioxidantes.",
              "Por eso es un aceite más ligero y «seco» que el argán, más rico en ácido oleico. El ácido linoleico forma parte de los lípidos de la barrera cutánea, y los aceites ricos en él suelen elegirse para pieles mixtas y productos faciales que no deben resultar grasos."
            ],
            "takeaways": [
              "Predomina el ácido linoleico (~60 % o más)",
              "El gamma-tocoferol es el principal",
              "Tacto más ligero que el argán"
            ]
          },
          {
            "id": "uses",
            "title": "3. Usos",
            "content": [
              "Se usa puro como aceite facial de noche (2–3 gotas), mezclado con argán en un elixir facial o al 1–10 % en sérums y cremas. También aparece en sérums y bálsamos de contorno de ojos, donde importa la ligereza.",
              "Las declaraciones deben ser cosméticas y respaldadas: «nutre», «suaviza», «ayuda a reducir la sensación de sequedad». La evidencia clínica específica de efectos antiedad es limitada; las declaraciones más fuertes requieren ensayos del producto terminado, según las normas de la UE."
            ],
            "callout": {
              "title": "Consejo de formulación",
              "text": "Al ser rico en ácidos grasos poliinsaturados, conviene añadir un antioxidante como el tocoferol y usar vidrio ámbar u opaco."
            }
          },
          {
            "id": "price",
            "title": "4. Por qué es caro",
            "content": [
              "Cada fruto contiene solo unos gramos de semillas, que a su vez tienen poco aceite. Separarlas, lavarlas y secarlas exige mucha mano de obra, y el prensado da volúmenes pequeños, de modo que se necesita mucha fruta por litro.",
              "Por eso su precio multiplica el del argán y la adulteración con aceites linoleicos baratos es un riesgo real. Desconfíe de los precios muy bajos."
            ],
            "image": {
              "src": "/image/prickly-pear-seed-oil-jerrycan-5l.webp",
              "alt": "Envase de 5 litros de aceite de chumbera"
            }
          },
          {
            "id": "quality",
            "title": "5. Calidad y conservación",
            "content": [
              "Pida un COA con acidez, índice de peróxidos y perfil de ácidos grasos. El perfil debe mostrar un contenido de linoleico coherente con el aceite de Opuntia; un perfil inusual puede indicar mezcla. Un análisis de esteroles da más seguridad en pedidos grandes.",
              "Consérvelo en lugar fresco y oscuro, en envases llenos y bien cerrados. Una vez abierto, úselo en el plazo indicado: se oxida antes que el argán."
            ],
            "takeaways": [
              "Comparar el perfil de ácidos grasos con referencias",
              "Lugar fresco y oscuro",
              "Envases pequeños una vez abierto"
            ]
          },
          {
            "id": "compare",
            "title": "6. ¿Chumbera o argán?",
            "content": [
              "Estos dos aceites marroquíes son complementarios, no rivales. El argán, más rico en ácido oleico, es más nutritivo y versátil para rostro, cabello y cuerpo a un precio moderado. El de chumbera, más rico en ácido linoleico, es más ligero, se absorbe antes y se posiciona como ingrediente facial de lujo a un precio mucho mayor.",
              "En la práctica, las marcas usan el argán como base de la gama y la chumbera como referencia premium, o los mezclan — por ejemplo 80 % argán y 20 % chumbera — para combinar nutrición, acabado ligero y una historia potente con un coste controlado. Sea cual sea la mezcla, indique cada aceite con su nombre INCI correcto y limite las declaraciones a lo ensayado en el producto terminado."
            ],
            "takeaways": [
              "Argán: nutritivo, versátil, precio moderado",
              "Chumbera: ligero, rico en linoleico, precio de lujo",
              "Las mezclas equilibran coste e historia"
            ]
          },
          {
            "id": "sourcing",
            "title": "7. Formatos y pedidos",
            "content": [
              "Suministramos aceite de chumbera a granel desde 500 ml, en vidrio ámbar o aluminio de 500 ml, 1 L y 5 L, y en marca propia en cuentagotas de 15 o 30 ml desde 30 unidades. Cada lote incluye su COA y los documentos de exportación.",
              "Muchas marcas lanzan primero una pequeña referencia premium (aceite facial de 15 ml) y después un elixir de argán y chumbera."
            ],
            "links": [
              {
                "label": "Servicio de marca propia",
                "href": "/private-label/"
              },
              {
                "label": "Guía del aceite de argán cosmético",
                "href": "/blog/cosmetic-argan-oil/"
              },
              {
                "label": "Solicitar presupuesto",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Aceite de semilla de chumbera: resumen comercial",
          "moq": "500 ml a granel / 30 unidades en marca propia",
          "packagingFormats": [
            "Vidrio ámbar o aluminio de 500 ml, 1 L y 5 L",
            "Cuentagotas de 15 y 30 ml (marca propia)"
          ],
          "shelfLife": "Lugar fresco y oscuro; ver COA",
          "certifications": "COA por lote; certificados bajo petición",
          "exportDocs": [
            "Certificado de análisis (COA)",
            "Ficha de datos de seguridad (FDS)",
            "Certificado de origen",
            "Factura comercial y lista de embalaje"
          ]
        },
        "faq": [
          {
            "q": "¿Es mejor que el aceite de argán?",
            "a": "Es diferente: más ligero y más rico en ácido linoleico. Muchas marcas usan ambos, solos o mezclados."
          },
          {
            "q": "¿Por qué es tan caro?",
            "a": "Se necesita mucha fruta para obtener pocas semillas y poco aceite, y el proceso es muy manual."
          },
          {
            "q": "¿Se puede usar en el contorno de ojos?",
            "a": "Es habitual en productos de contorno de ojos por su ligereza; el producto final necesita una evaluación de seguridad."
          },
          {
            "q": "¿Cuál es el pedido mínimo?",
            "a": "500 ml a granel o 30 cuentagotas en marca propia."
          }
        ]
      }
    },
    {
      "slug": "moroccan-black-soap",
      "category": "hammam-cleansers",
      "image": "/image/moroccan-black-soap-beldi-paste.webp",
      "productSlug": "moroccan-black-soap",
      "readTime": "9 min read",
      "date": "2026-10-22",
      "updated": "2026-12-08",
      "relatedArticles": [
        "moroccan-hammam-spa-protocol",
        "moroccan-ghassoul-clay",
        "cosmetic-argan-oil"
      ],
      "references": [
        {
          "title": "Regulation (EC) No 1223/2009 on cosmetic products — EUR-Lex summary",
          "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=LEGISSUM:co0013"
        },
        {
          "title": "Commission Regulation (EU) No 655/2013 — common criteria for cosmetic claims",
          "url": "https://eur-lex.europa.eu/eli/reg/2013/655/oj"
        },
        {
          "title": "FDA — Modernization of Cosmetics Regulation Act of 2022 (MoCRA)",
          "url": "https://www.fda.gov/cosmetics/cosmetics-laws-regulations/modernization-cosmetics-regulation-act-2022-mocra"
        }
      ],
      "en": {
        "title": "Moroccan Black Soap (Beldi): How It Is Made, How to Use It and What to Ask Your Supplier",
        "metaTitle": "Moroccan Black Soap Guide: Uses, Variants & Bulk Supply",
        "metaDescription": "What Moroccan black soap (savon beldi) is, how it is made from olives, how to use it in the hammam with a kessa glove, its variants and bulk formats.",
        "badge": "Hammam Essentials",
        "lead": "Moroccan black soap, or savon beldi, is a soft paste soap made by saponifying olive oil and olive pulp with potassium hydroxide. It is the first step of the hammam ritual: applied to damp skin, left for a few minutes, then rinsed before exfoliating with a kessa glove. This guide explains how it is made, how to use it, the main variants and what to check when buying in bulk.",
        "excerpt": "Savon beldi explained: production, hammam use, variants (olive, argan, eucalyptus) and bulk or private label supply.",
        "readTime": "9 min read",
        "date": "Updated December 2026",
        "author": {
          "name": "Moroccan Skin Care Editorial Team",
          "role": "Product & Sourcing Team",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "What black soap is"
          },
          {
            "id": "making",
            "title": "How it is made"
          },
          {
            "id": "use",
            "title": "How to use it"
          },
          {
            "id": "variants",
            "title": "Variants"
          },
          {
            "id": "safety",
            "title": "Safety and compliance"
          },
          {
            "id": "mistakes",
            "title": "Common mistakes when buying black soap"
          },
          {
            "id": "sourcing",
            "title": "Bulk and private label"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. What black soap is",
            "content": [
              "Savon beldi ('traditional soap') is a dark, gel-like paste with a mild olive smell. Unlike a hard bar soap, it is a potassium soap, which is why it stays soft. Its dark colour comes from olive pulp and oil rather than from charcoal — it is different from West African black soap, which is made from plant ashes and shea butter.",
              "In Moroccan homes and hammams it is used as a body cleanser before exfoliation. Spas and wellness brands use it to recreate the hammam ritual."
            ],
            "image": {
              "src": "/image/moroccan-black-soap-beldi-paste.webp",
              "alt": "Moroccan black soap paste"
            },
            "links": [
              {
                "label": "Black soap product page",
                "href": "/products/moroccan-black-soap/"
              }
            ]
          },
          {
            "id": "making",
            "title": "2. How it is made",
            "content": [
              "Olive oil, often together with crushed olive pulp, is heated and saponified with potassium hydroxide. The mixture is cooked and stirred until it forms a thick paste, then rested. Water content and cure time influence texture: well-made soap is smooth and holds its shape on a spoon.",
              "Botanical additions — eucalyptus essential oil, argan oil, rose or nila — are blended in at the end to make the variants."
            ],
            "takeaways": [
              "Potassium soap of olive oil and olive pulp",
              "Soft paste, not a bar",
              "Variants are made by adding botanicals at the end"
            ]
          },
          {
            "id": "use",
            "title": "3. How to use it",
            "content": [
              "Step 1: in a warm shower or steam room, let the skin soften for 5–10 minutes. Step 2: apply a thin layer of black soap to damp skin, avoiding the eyes. Step 3: leave on for 3–5 minutes, then rinse. Step 4: with a wet kessa glove, exfoliate in long strokes; dead skin rolls away. Step 5: rinse and follow with a ghassoul mask or argan oil.",
              "Once or twice a week is enough for most people. A small spoonful covers the whole body."
            ],
            "image": {
              "src": "/image/kessa-exfoliating-glove.webp",
              "alt": "Kessa exfoliating glove used after black soap"
            },
            "links": [
              {
                "label": "Kessa glove",
                "href": "/products/kessa-exfoliating-glove/"
              },
              {
                "label": "Hammam spa protocol",
                "href": "/blog/moroccan-hammam-spa-protocol/"
              },
              {
                "label": "Ghassoul clay guide",
                "href": "/blog/moroccan-ghassoul-clay/"
              }
            ]
          },
          {
            "id": "variants",
            "title": "4. Variants",
            "content": [
              "Natural olive is the classic, unscented version. Eucalyptus is the most requested by spas for its fresh smell in steam rooms. Argan adds a small amount of argan oil for a softer feel. Rose, nila and aker fassi variants exist for themed rituals and gift sets.",
              "For a private label range, many brands start with two references — natural and eucalyptus — then add a seasonal scent. The exact composition of each variant is confirmed in writing with the quote."
            ],
            "image": {
              "src": "/image/black-soap-eucalyptus-pumice.webp",
              "alt": "Eucalyptus black soap with pumice stone"
            },
            "callout": {
              "title": "Sensitive skin",
              "text": "Variants with essential oils may not suit very sensitive skin. Offer an unscented option and recommend a patch test."
            }
          },
          {
            "id": "safety",
            "title": "5. Safety and compliance",
            "content": [
              "Black soap is alkaline like all soaps, so it should not be used on broken or sunburnt skin and must be kept away from the eyes. Over-exfoliation after the soap can irritate; once or twice a week is sufficient.",
              "If you sell black soap under your brand in the EU, you need a responsible person, a safety assessment and notification of the product; in the US, MoCRA introduced facility registration and product listing. Your supplier provides the raw-material information; the finished-product file belongs to the brand."
            ],
            "callout": {
              "title": "Claims to avoid",
              "text": "'Detox', 'cures eczema' or 'removes toxins' are not cosmetic claims and should not be used."
            }
          },
          {
            "id": "mistakes",
            "title": "6. Common mistakes when buying black soap",
            "content": [
              "The first mistake is buying on colour alone. A very dark, shiny soap is not necessarily better; colour depends on the olives and the recipe. Texture, smell and consistency between batches matter more. The second is ignoring water content: a very runny soap may simply contain more water, which means you pay for water and get a shorter shelf life once opened.",
              "The third is unclear variant composition. 'Eucalyptus black soap' can mean an essential oil, a fragrance or crushed leaves. For labelling and allergen declarations you need to know exactly which. Finally, compare total landed cost — packaging, freight and documents — not only the price per kilo."
            ],
            "takeaways": [
              "Judge texture and consistency, not colour",
              "Ask about water content",
              "Get written variant composition"
            ]
          },
          {
            "id": "sourcing",
            "title": "7. Bulk and private label",
            "content": [
              "We supply black soap in airtight buckets of 5 and 25 kg for spas and repackagers (minimum 10 kg), and in retail jars of 200–500 g with your label from 50 jars. Variants are available on the same terms.",
              "Ask for a sample of each variant, the batch documentation and the recommended shelf life. Keep the lid closed to avoid drying."
            ],
            "image": {
              "src": "/image/moroccan-black-soap-eucalyptus-25kg.webp",
              "alt": "25 kg bucket of eucalyptus black soap"
            },
            "links": [
              {
                "label": "Private label service",
                "href": "/private-label/"
              },
              {
                "label": "Request a quote",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Moroccan Black Soap — Commercial Overview",
          "moq": "10 kg bulk / 50 jars private label",
          "packagingFormats": [
            "Airtight buckets 5 kg and 25 kg",
            "Retail jars 200–500 g (private label)"
          ],
          "shelfLife": "Keep closed, cool and dry; see batch documents",
          "certifications": "Batch documentation; certificates on request",
          "exportDocs": [
            "Product specification",
            "Safety Data Sheet (SDS)",
            "Certificate of Origin",
            "Commercial invoice and packing list"
          ]
        },
        "faq": [
          {
            "q": "Is Moroccan black soap the same as African black soap?",
            "a": "No. Moroccan savon beldi is an olive-based potassium soap paste; West African black soap is made from plant ashes and shea butter."
          },
          {
            "q": "Can I use it on the face?",
            "a": "Some people do, briefly and avoiding the eyes. It is mainly a body product; sensitive skin should patch-test first."
          },
          {
            "q": "How often should it be used?",
            "a": "Once or twice a week with a kessa glove."
          },
          {
            "q": "What is the minimum order?",
            "a": "10 kg in bulk or 50 jars in private label."
          }
        ]
      },
      "fr": {
        "title": "Savon Noir Beldi : Fabrication, Utilisation et Questions à Poser au Fournisseur",
        "metaTitle": "Savon Noir Marocain : Usages, Variantes et Vrac",
        "metaDescription": "Ce qu'est le savon noir beldi, comment il est fabriqué à partir d'olives, comment l'utiliser au hammam avec le gant kessa, ses variantes et le vrac.",
        "badge": "Essentiels du Hammam",
        "lead": "Le savon noir marocain, ou savon beldi, est une pâte obtenue par saponification d'huile et de pulpe d'olive à la potasse. C'est la première étape du hammam : appliqué sur peau humide, laissé quelques minutes, puis rincé avant le gommage au gant kessa. Ce guide explique sa fabrication, son utilisation, ses variantes et les points à vérifier en vrac.",
        "excerpt": "Le savon beldi expliqué : fabrication, usage au hammam, variantes (olive, argan, eucalyptus) et vrac ou marque blanche.",
        "readTime": "9 min de lecture",
        "date": "Mis à jour en décembre 2026",
        "author": {
          "name": "Équipe éditoriale Moroccan Skin Care",
          "role": "Équipe produit et sourcing",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Qu'est-ce que le savon noir"
          },
          {
            "id": "making",
            "title": "Fabrication"
          },
          {
            "id": "use",
            "title": "Utilisation"
          },
          {
            "id": "variants",
            "title": "Variantes"
          },
          {
            "id": "safety",
            "title": "Sécurité et réglementation"
          },
          {
            "id": "mistakes",
            "title": "Erreurs fréquentes à l'achat"
          },
          {
            "id": "sourcing",
            "title": "Vrac et marque blanche"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Qu'est-ce que le savon noir",
            "content": [
              "Le savon beldi (« traditionnel ») est une pâte sombre et gélifiée à l'odeur douce d'olive. Contrairement au savon dur, c'est un savon de potassium, d'où sa texture molle. Sa couleur vient de l'olive et non du charbon ; il diffère du savon noir d'Afrique de l'Ouest, fait de cendres végétales et de karité.",
              "Dans les foyers et hammams marocains, il sert à laver le corps avant le gommage. Spas et marques bien-être l'utilisent pour recréer le rituel du hammam."
            ],
            "image": {
              "src": "/image/moroccan-black-soap-beldi-paste.webp",
              "alt": "Pâte de savon noir marocain"
            },
            "links": [
              {
                "label": "Fiche savon noir",
                "href": "/products/moroccan-black-soap/"
              }
            ]
          },
          {
            "id": "making",
            "title": "2. Fabrication",
            "content": [
              "L'huile d'olive, souvent avec de la pulpe d'olive écrasée, est chauffée et saponifiée à la potasse. Le mélange cuit en étant remué jusqu'à former une pâte épaisse, puis repose. La teneur en eau et le temps de repos déterminent la texture : un bon savon est lisse et se tient sur une cuillère.",
              "Les ajouts — huile essentielle d'eucalyptus, huile d'argan, rose ou nila — sont incorporés en fin de fabrication pour créer les variantes."
            ],
            "takeaways": [
              "Savon de potassium d'huile et de pulpe d'olive",
              "Pâte molle, pas un pain",
              "Variantes par ajout de plantes en fin de cuisson"
            ]
          },
          {
            "id": "use",
            "title": "3. Utilisation",
            "content": [
              "Étape 1 : sous une douche chaude ou au hammam, laissez la peau se ramollir 5 à 10 minutes. Étape 2 : appliquez une fine couche sur peau humide, en évitant les yeux. Étape 3 : laissez poser 3 à 5 minutes puis rincez. Étape 4 : avec le gant kessa mouillé, frottez par longs mouvements. Étape 5 : rincez et poursuivez avec un masque au ghassoul ou de l'huile d'argan.",
              "Une à deux fois par semaine suffisent. Une petite cuillerée couvre tout le corps."
            ],
            "image": {
              "src": "/image/kessa-exfoliating-glove.webp",
              "alt": "Gant kessa utilisé après le savon noir"
            },
            "links": [
              {
                "label": "Gant kessa",
                "href": "/products/kessa-exfoliating-glove/"
              },
              {
                "label": "Protocole hammam pour spa",
                "href": "/blog/moroccan-hammam-spa-protocol/"
              },
              {
                "label": "Guide du ghassoul",
                "href": "/blog/moroccan-ghassoul-clay/"
              }
            ]
          },
          {
            "id": "variants",
            "title": "4. Variantes",
            "content": [
              "La version olive nature, sans parfum, est la classique. L'eucalyptus est la plus demandée par les spas pour sa fraîcheur au hammam. L'argan ajoute un peu d'huile d'argan pour plus de douceur. Les variantes rose, nila et aker fassi servent aux rituels thématiques et coffrets.",
              "En marque blanche, beaucoup de marques démarrent avec deux références — nature et eucalyptus — puis ajoutent un parfum saisonnier. La composition exacte de chaque variante est confirmée par écrit avec le devis."
            ],
            "image": {
              "src": "/image/black-soap-eucalyptus-pumice.webp",
              "alt": "Savon noir à l'eucalyptus et pierre ponce"
            },
            "callout": {
              "title": "Peaux sensibles",
              "text": "Les variantes aux huiles essentielles peuvent ne pas convenir aux peaux très sensibles : proposez une version sans parfum et un test préalable."
            }
          },
          {
            "id": "safety",
            "title": "5. Sécurité et réglementation",
            "content": [
              "Comme tout savon, le savon noir est alcalin : à éviter sur peau lésée ou brûlée par le soleil et loin des yeux. Un gommage trop fréquent peut irriter ; une à deux fois par semaine suffisent.",
              "Pour vendre sous votre marque dans l'UE, il faut une personne responsable, une évaluation de la sécurité et une notification du produit ; aux États-Unis, le MoCRA a instauré l'enregistrement des sites et le listing des produits. Le fournisseur fournit les informations sur la matière première ; le dossier du produit fini relève de la marque."
            ],
            "callout": {
              "title": "Allégations à éviter",
              "text": "« Détox », « soigne l'eczéma » ou « élimine les toxines » ne sont pas des allégations cosmétiques."
            }
          },
          {
            "id": "mistakes",
            "title": "6. Erreurs fréquentes à l'achat",
            "content": [
              "La première erreur est d'acheter sur la seule couleur : un savon très foncé et brillant n'est pas forcément meilleur, la couleur dépend des olives et de la recette. Texture, odeur et régularité entre lots comptent davantage. La deuxième est d'ignorer la teneur en eau : un savon très liquide peut simplement contenir plus d'eau, ce qui revient à payer de l'eau et à réduire la conservation après ouverture.",
              "La troisième est une composition de variante floue : « savon noir eucalyptus » peut désigner une huile essentielle, un parfum ou des feuilles broyées, et l'étiquetage des allergènes exige de savoir lequel. Enfin, comparez le coût rendu total — emballage, fret, documents — et pas seulement le prix au kilo."
            ],
            "takeaways": [
              "Juger texture et régularité, pas la couleur",
              "Interroger sur la teneur en eau",
              "Obtenir la composition écrite des variantes"
            ]
          },
          {
            "id": "sourcing",
            "title": "7. Vrac et marque blanche",
            "content": [
              "Nous fournissons le savon noir en seaux hermétiques de 5 et 25 kg pour spas et reconditionneurs (minimum 10 kg), et en pots de 200 à 500 g à votre marque dès 50 pots. Les variantes sont disponibles aux mêmes conditions.",
              "Demandez un échantillon de chaque variante, la documentation du lot et la durée de conservation conseillée. Gardez le couvercle fermé pour éviter le dessèchement."
            ],
            "image": {
              "src": "/image/moroccan-black-soap-eucalyptus-25kg.webp",
              "alt": "Seau de 25 kg de savon noir à l'eucalyptus"
            },
            "links": [
              {
                "label": "Service marque blanche",
                "href": "/private-label/"
              },
              {
                "label": "Demander un devis",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Savon Noir Marocain — Synthèse Commerciale",
          "moq": "10 kg en vrac / 50 pots en marque blanche",
          "packagingFormats": [
            "Seaux hermétiques 5 et 25 kg",
            "Pots 200–500 g (marque blanche)"
          ],
          "shelfLife": "Fermé, au frais et au sec ; voir documents du lot",
          "certifications": "Documentation par lot ; certificats sur demande",
          "exportDocs": [
            "Fiche technique",
            "Fiche de Données de Sécurité (FDS)",
            "Certificat d'Origine",
            "Facture commerciale et liste de colisage"
          ]
        },
        "faq": [
          {
            "q": "Le savon noir marocain est-il le même que le savon noir africain ?",
            "a": "Non. Le savon beldi est une pâte de savon de potassium à l'olive ; le savon noir d'Afrique de l'Ouest est fait de cendres végétales et de karité."
          },
          {
            "q": "Peut-on l'utiliser sur le visage ?",
            "a": "Certains le font brièvement en évitant les yeux. C'est surtout un soin du corps ; testez d'abord sur peau sensible."
          },
          {
            "q": "À quelle fréquence l'utiliser ?",
            "a": "Une à deux fois par semaine avec le gant kessa."
          },
          {
            "q": "Quel est le minimum de commande ?",
            "a": "10 kg en vrac ou 50 pots en marque blanche."
          }
        ]
      },
      "ar": {
        "title": "الصابون البلدي المغربي: صنعه واستعماله وما تسأل عنه المورد",
        "metaTitle": "دليل الصابون البلدي المغربي: الاستعمال والأنواع والجملة",
        "metaDescription": "ما هو الصابون البلدي، وكيف يُصنع من الزيتون، وكيف يُستعمل في الحمام مع الكيسة، وأنواعه وأحجام البيع بالجملة.",
        "badge": "أساسيات الحمام",
        "lead": "الصابون المغربي الأسود أو «الصابون البلدي» عجينة ناتجة عن تصبين زيت الزيتون ولبّه بهيدروكسيد البوتاسيوم. وهو أول خطوة في طقس الحمام: يوضع على البشرة الرطبة لبضع دقائق ثم يُشطف قبل التقشير بالكيسة. يشرح هذا الدليل صنعه واستعماله وأنواعه وما يجب التحقق منه عند الشراء بالجملة.",
        "excerpt": "الصابون البلدي: الصنع والاستعمال في الحمام والأنواع (زيتون، أركان، أوكالبتوس) والتوريد بالجملة أو بعلامة خاصة.",
        "readTime": "9 دقائق قراءة",
        "date": "حُدّث في دجنبر 2026",
        "author": {
          "name": "فريق تحرير Moroccan Skin Care",
          "role": "فريق المنتجات والتوريد",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "ما هو الصابون البلدي"
          },
          {
            "id": "making",
            "title": "طريقة الصنع"
          },
          {
            "id": "use",
            "title": "طريقة الاستعمال"
          },
          {
            "id": "variants",
            "title": "الأنواع"
          },
          {
            "id": "safety",
            "title": "السلامة والتنظيم"
          },
          {
            "id": "mistakes",
            "title": "أخطاء شائعة عند الشراء"
          },
          {
            "id": "sourcing",
            "title": "الجملة والعلامة الخاصة"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. ما هو الصابون البلدي",
            "content": [
              "الصابون البلدي عجينة داكنة هلامية برائحة زيتون خفيفة. وخلافاً للصابون الصلب، فهو صابون بوتاسيوم، ولذلك يبقى ليناً. لونه الداكن من الزيتون لا من الفحم، وهو مختلف عن الصابون الأسود في غرب إفريقيا المصنوع من رماد النباتات وزبدة الشيا.",
              "يُستعمل في البيوت والحمامات المغربية لغسل الجسم قبل التقشير، وتستعمله المنتجعات وعلامات العناية لإعادة إحياء طقس الحمام."
            ],
            "image": {
              "src": "/image/moroccan-black-soap-beldi-paste.webp",
              "alt": "عجينة الصابون البلدي المغربي"
            },
            "links": [
              {
                "label": "صفحة الصابون البلدي",
                "href": "/products/moroccan-black-soap/"
              }
            ]
          },
          {
            "id": "making",
            "title": "2. طريقة الصنع",
            "content": [
              "يُسخن زيت الزيتون، غالباً مع لب الزيتون المهروس، ويُصبّن بهيدروكسيد البوتاسيوم. يُطهى الخليط مع التحريك حتى يصير عجينة كثيفة ثم يُترك ليرتاح. تحدد نسبة الماء ومدة الراحة القوام: الصابون الجيد ناعم ويتماسك على الملعقة.",
              "تُضاف المكونات النباتية — زيت الأوكالبتوس العطري أو زيت الأركان أو الورد أو النيلة — في النهاية لصنع الأنواع المختلفة."
            ],
            "takeaways": [
              "صابون بوتاسيوم من زيت الزيتون ولبه",
              "عجينة لينة لا قالب صلب",
              "الأنواع بإضافة النباتات في النهاية"
            ]
          },
          {
            "id": "use",
            "title": "3. طريقة الاستعمال",
            "content": [
              "الخطوة 1: في دش ساخن أو حمام بخاري، اتركوا البشرة تلين 5–10 دقائق. الخطوة 2: ضعوا طبقة رقيقة على البشرة الرطبة بعيداً عن العينين. الخطوة 3: اتركوه 3–5 دقائق ثم اشطفوه. الخطوة 4: بالكيسة المبللة دلّكوا بحركات طويلة. الخطوة 5: اشطفوا وأكملوا بقناع الغاسول أو زيت الأركان.",
              "مرة أو مرتان في الأسبوع تكفي لمعظم الناس، وملعقة صغيرة تغطي الجسم كله."
            ],
            "image": {
              "src": "/image/kessa-exfoliating-glove.webp",
              "alt": "الكيسة المستعملة بعد الصابون البلدي"
            },
            "links": [
              {
                "label": "الكيسة",
                "href": "/products/kessa-exfoliating-glove/"
              },
              {
                "label": "بروتوكول الحمام للمنتجعات",
                "href": "/blog/moroccan-hammam-spa-protocol/"
              },
              {
                "label": "دليل الغاسول",
                "href": "/blog/moroccan-ghassoul-clay/"
              }
            ]
          },
          {
            "id": "variants",
            "title": "4. الأنواع",
            "content": [
              "نوع الزيتون الطبيعي غير المعطر هو الكلاسيكي. والأوكالبتوس الأكثر طلباً في المنتجعات لانتعاشه في الحمام البخاري. ويضيف نوع الأركان قليلاً من زيت الأركان لملمس أنعم. وأنواع الورد والنيلة والعكر الفاسي للطقوس الموضوعاتية وعلب الهدايا.",
              "في العلامة الخاصة تبدأ علامات كثيرة بمرجعين — طبيعي وأوكالبتوس — ثم تضيف عطراً موسمياً. وتُؤكد التركيبة الدقيقة لكل نوع كتابياً مع عرض السعر."
            ],
            "image": {
              "src": "/image/black-soap-eucalyptus-pumice.webp",
              "alt": "صابون بلدي بالأوكالبتوس مع حجر الخفاف"
            },
            "callout": {
              "title": "البشرة الحساسة",
              "text": "قد لا تناسب الأنواع المحتوية على زيوت عطرية البشرة الحساسة جداً؛ اقترحوا نوعاً غير معطر واختبار حساسية مسبقاً."
            }
          },
          {
            "id": "safety",
            "title": "5. السلامة والتنظيم",
            "content": [
              "الصابون البلدي قلوي كسائر أنواع الصابون، فلا يُستعمل على البشرة المجروحة أو المحروقة بالشمس ويُبعد عن العينين. والإفراط في التقشير قد يسبب تهيجاً؛ مرة أو مرتان أسبوعياً كافية.",
              "للبيع بعلامتكم في الاتحاد الأوروبي يلزم شخص مسؤول وتقييم سلامة وإشعار بالمنتج؛ وفي الولايات المتحدة فرض قانون MoCRA تسجيل المنشآت وإدراج المنتجات. يقدم المورد معلومات المادة الخام، أما ملف المنتج النهائي فمسؤولية العلامة."
            ],
            "callout": {
              "title": "ادعاءات يجب تجنبها",
              "text": "«ديتوكس» أو «يعالج الإكزيما» أو «يزيل السموم» ليست ادعاءات تجميلية."
            }
          },
          {
            "id": "mistakes",
            "title": "6. أخطاء شائعة عند الشراء",
            "content": [
              "الخطأ الأول هو الشراء بناءً على اللون وحده، فالصابون الداكن اللامع ليس بالضرورة أفضل، إذ يتوقف اللون على الزيتون والوصفة. القوام والرائحة وثبات الجودة بين الدفعات أهم. والثاني تجاهل نسبة الماء: فالصابون السائل جداً قد يحتوي ببساطة على ماء أكثر، أي أنكم تدفعون ثمن الماء وتقل مدة صلاحيته بعد الفتح.",
              "والثالث غموض تركيبة الأنواع: فعبارة «صابون بلدي بالأوكالبتوس» قد تعني زيتاً عطرياً أو عطراً أو أوراقاً مطحونة، ويتطلب وسم مسببات الحساسية معرفة ذلك بدقة. وأخيراً قارنوا التكلفة الإجمالية حتى الوصول — التعبئة والشحن والوثائق — لا سعر الكيلو فقط."
            ],
            "takeaways": [
              "قيّموا القوام والثبات لا اللون",
              "اسألوا عن نسبة الماء",
              "احصلوا على تركيبة الأنواع كتابياً"
            ]
          },
          {
            "id": "sourcing",
            "title": "7. الجملة والعلامة الخاصة",
            "content": [
              "نورد الصابون البلدي في دلاء محكمة سعة 5 و25 كغ للمنتجعات وإعادة التعبئة (الحد الأدنى 10 كغ)، وفي برطمانات 200–500 غ بعلامتكم ابتداءً من 50 برطماناً. والأنواع متوفرة بالشروط نفسها.",
              "اطلبوا عينة من كل نوع ووثائق الدفعة ومدة الصلاحية الموصى بها، وأبقوا الغطاء مغلقاً لتجنب الجفاف."
            ],
            "image": {
              "src": "/image/moroccan-black-soap-eucalyptus-25kg.webp",
              "alt": "دلو 25 كغ من الصابون البلدي بالأوكالبتوس"
            },
            "links": [
              {
                "label": "خدمة العلامة الخاصة",
                "href": "/private-label/"
              },
              {
                "label": "اطلب عرض سعر",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "الصابون البلدي المغربي — نظرة تجارية",
          "moq": "10 كغ بالجملة / 50 برطماناً بعلامة خاصة",
          "packagingFormats": [
            "دلاء محكمة 5 و25 كغ",
            "برطمانات 200–500 غ (علامة خاصة)"
          ],
          "shelfLife": "مغلق في مكان بارد وجاف؛ انظر وثائق الدفعة",
          "certifications": "وثائق لكل دفعة؛ الشهادات عند الطلب",
          "exportDocs": [
            "البطاقة التقنية",
            "صحيفة بيانات السلامة (SDS)",
            "شهادة المنشأ",
            "الفاتورة التجارية وقائمة التعبئة"
          ]
        },
        "faq": [
          {
            "q": "هل الصابون البلدي هو الصابون الأسود الإفريقي؟",
            "a": "لا. البلدي عجينة صابون بوتاسيوم من الزيتون، أما صابون غرب إفريقيا فمن رماد النباتات وزبدة الشيا."
          },
          {
            "q": "هل يُستعمل على الوجه؟",
            "a": "يستعمله البعض لفترة قصيرة بعيداً عن العينين، لكنه أساساً للجسم؛ اختبروا البشرة الحساسة أولاً."
          },
          {
            "q": "كم مرة يُستعمل؟",
            "a": "مرة أو مرتين في الأسبوع مع الكيسة."
          },
          {
            "q": "ما الحد الأدنى للطلب؟",
            "a": "10 كغ بالجملة أو 50 برطماناً بعلامة خاصة."
          }
        ]
      },
      "es": {
        "title": "Jabón negro marroquí (beldi): cómo se elabora, cómo se usa y qué preguntar al proveedor",
        "metaTitle": "Jabón Negro Marroquí: Usos, Variantes y Venta a Granel",
        "metaDescription": "Qué es el jabón negro beldi, cómo se elabora con aceitunas, cómo usarlo en el hammam con el guante kessa, sus variantes y formatos a granel.",
        "badge": "Esenciales del hammam",
        "lead": "El jabón negro marroquí, o savon beldi, es una pasta obtenida saponificando aceite y pulpa de oliva con hidróxido de potasio. Es el primer paso del ritual del hammam: se aplica sobre la piel húmeda, se deja unos minutos y se aclara antes de exfoliar con el guante kessa. Esta guía explica cómo se elabora, cómo usarlo, sus variantes y qué revisar al comprarlo a granel.",
        "excerpt": "El jabón beldi explicado: elaboración, uso en el hammam, variantes (oliva, argán, eucalipto) y granel o marca propia.",
        "readTime": "9 min de lectura",
        "date": "Actualizado en diciembre de 2026",
        "author": {
          "name": "Equipo editorial de Moroccan Skin Care",
          "role": "Equipo de producto y abastecimiento",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Qué es el jabón negro"
          },
          {
            "id": "making",
            "title": "Cómo se elabora"
          },
          {
            "id": "use",
            "title": "Cómo se usa"
          },
          {
            "id": "variants",
            "title": "Variantes"
          },
          {
            "id": "safety",
            "title": "Seguridad y normativa"
          },
          {
            "id": "mistakes",
            "title": "Errores frecuentes al comprar"
          },
          {
            "id": "sourcing",
            "title": "Granel y marca propia"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Qué es el jabón negro",
            "content": [
              "El savon beldi («tradicional») es una pasta oscura y gelatinosa con un suave olor a oliva. A diferencia de una pastilla dura, es un jabón de potasio, por eso se mantiene blando. Su color procede de la oliva y no del carbón; es distinto del jabón negro de África occidental, elaborado con cenizas vegetales y manteca de karité.",
              "En los hogares y hammams marroquíes se usa para lavar el cuerpo antes de exfoliar. Spas y marcas de bienestar lo emplean para recrear el ritual del hammam."
            ],
            "image": {
              "src": "/image/moroccan-black-soap-beldi-paste.webp",
              "alt": "Pasta de jabón negro marroquí"
            },
            "links": [
              {
                "label": "Ficha del jabón negro",
                "href": "/products/moroccan-black-soap/"
              }
            ]
          },
          {
            "id": "making",
            "title": "2. Cómo se elabora",
            "content": [
              "El aceite de oliva, a menudo junto con pulpa de aceituna triturada, se calienta y se saponifica con hidróxido de potasio. La mezcla se cuece removiendo hasta formar una pasta espesa y luego reposa. El contenido de agua y el tiempo de reposo definen la textura: un buen jabón es liso y se sostiene en una cuchara.",
              "Los añadidos botánicos — aceite esencial de eucalipto, aceite de argán, rosa o nila — se incorporan al final para crear las variantes."
            ],
            "takeaways": [
              "Jabón de potasio de aceite y pulpa de oliva",
              "Pasta blanda, no pastilla",
              "Variantes con botánicos añadidos al final"
            ]
          },
          {
            "id": "use",
            "title": "3. Cómo se usa",
            "content": [
              "Paso 1: en una ducha caliente o baño de vapor, deje que la piel se ablande 5–10 minutos. Paso 2: aplique una capa fina sobre la piel húmeda, evitando los ojos. Paso 3: déjelo actuar 3–5 minutos y aclare. Paso 4: con el guante kessa mojado, frote en pasadas largas. Paso 5: aclare y continúe con una mascarilla de ghassoul o aceite de argán.",
              "Una o dos veces por semana es suficiente. Una cucharadita cubre todo el cuerpo."
            ],
            "image": {
              "src": "/image/kessa-exfoliating-glove.webp",
              "alt": "Guante kessa usado tras el jabón negro"
            },
            "links": [
              {
                "label": "Guante kessa",
                "href": "/products/kessa-exfoliating-glove/"
              },
              {
                "label": "Protocolo de hammam para spas",
                "href": "/blog/moroccan-hammam-spa-protocol/"
              },
              {
                "label": "Guía del ghassoul",
                "href": "/blog/moroccan-ghassoul-clay/"
              }
            ]
          },
          {
            "id": "variants",
            "title": "4. Variantes",
            "content": [
              "La versión de oliva natural, sin perfume, es la clásica. La de eucalipto es la más pedida por los spas por su frescor en el vapor. La de argán incorpora un poco de aceite de argán para un tacto más suave. Las de rosa, nila y aker fassi sirven para rituales temáticos y cajas regalo.",
              "En marca propia, muchas marcas empiezan con dos referencias — natural y eucalipto — y añaden después un aroma de temporada. La composición exacta de cada variante se confirma por escrito con el presupuesto."
            ],
            "image": {
              "src": "/image/black-soap-eucalyptus-pumice.webp",
              "alt": "Jabón negro de eucalipto con piedra pómez"
            },
            "callout": {
              "title": "Piel sensible",
              "text": "Las variantes con aceites esenciales pueden no ser adecuadas para pieles muy sensibles: ofrezca una opción sin perfume y recomiende una prueba previa."
            }
          },
          {
            "id": "safety",
            "title": "5. Seguridad y normativa",
            "content": [
              "Como todo jabón, es alcalino: no debe usarse sobre piel dañada o quemada por el sol y debe mantenerse lejos de los ojos. Exfoliar en exceso puede irritar; una o dos veces por semana bastan.",
              "Para venderlo con su marca en la UE necesita una persona responsable, una evaluación de seguridad y la notificación del producto; en EE. UU., la MoCRA introdujo el registro de instalaciones y el listado de productos. El proveedor aporta la información de la materia prima; el expediente del producto terminado corresponde a la marca."
            ],
            "callout": {
              "title": "Declaraciones que conviene evitar",
              "text": "«Detox», «cura el eccema» o «elimina toxinas» no son declaraciones cosméticas."
            }
          },
          {
            "id": "mistakes",
            "title": "6. Errores frecuentes al comprar",
            "content": [
              "El primer error es comprar solo por el color: un jabón muy oscuro y brillante no es necesariamente mejor, ya que el color depende de las aceitunas y la receta. Importan más la textura, el olor y la regularidad entre lotes. El segundo es ignorar el contenido de agua: un jabón muy líquido puede contener simplemente más agua, lo que significa pagar agua y acortar su duración una vez abierto.",
              "El tercero es una composición poco clara de las variantes: «jabón negro de eucalipto» puede significar aceite esencial, fragancia u hojas trituradas, y para declarar alérgenos hay que saber cuál. Por último, compare el coste total puesto en destino — envase, flete y documentos — y no solo el precio por kilo."
            ],
            "takeaways": [
              "Valorar textura y regularidad, no el color",
              "Preguntar por el contenido de agua",
              "Obtener por escrito la composición de las variantes"
            ]
          },
          {
            "id": "sourcing",
            "title": "7. Granel y marca propia",
            "content": [
              "Suministramos jabón negro en cubos herméticos de 5 y 25 kg para spas y reenvasadores (mínimo 10 kg) y en tarros de 200–500 g con su marca desde 50 tarros. Las variantes están disponibles en las mismas condiciones.",
              "Pida una muestra de cada variante, la documentación del lote y la vida útil recomendada. Mantenga la tapa cerrada para evitar que se seque."
            ],
            "image": {
              "src": "/image/moroccan-black-soap-eucalyptus-25kg.webp",
              "alt": "Cubo de 25 kg de jabón negro de eucalipto"
            },
            "links": [
              {
                "label": "Servicio de marca propia",
                "href": "/private-label/"
              },
              {
                "label": "Solicitar presupuesto",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Jabón negro marroquí: resumen comercial",
          "moq": "10 kg a granel / 50 tarros en marca propia",
          "packagingFormats": [
            "Cubos herméticos de 5 y 25 kg",
            "Tarros de 200–500 g (marca propia)"
          ],
          "shelfLife": "Cerrado, fresco y seco; ver documentos del lote",
          "certifications": "Documentación por lote; certificados bajo petición",
          "exportDocs": [
            "Ficha técnica",
            "Ficha de datos de seguridad (FDS)",
            "Certificado de origen",
            "Factura comercial y lista de embalaje"
          ]
        },
        "faq": [
          {
            "q": "¿El jabón negro marroquí es el mismo que el africano?",
            "a": "No. El beldi es una pasta de jabón de potasio de oliva; el de África occidental se hace con cenizas vegetales y karité."
          },
          {
            "q": "¿Se puede usar en la cara?",
            "a": "Algunas personas lo hacen brevemente evitando los ojos, pero es sobre todo un producto corporal; pruebe antes en piel sensible."
          },
          {
            "q": "¿Con qué frecuencia se usa?",
            "a": "Una o dos veces por semana con el guante kessa."
          },
          {
            "q": "¿Cuál es el pedido mínimo?",
            "a": "10 kg a granel o 50 tarros en marca propia."
          }
        ]
      }
    },
    {
      "slug": "moroccan-ghassoul-clay",
      "category": "botanical-clays",
      "image": "/image/moroccan-ghassoul-clay-powder.webp",
      "productSlug": "moroccan-ghassoul-clay",
      "readTime": "8 min read",
      "date": "2026-10-24",
      "updated": "2026-12-08",
      "relatedArticles": [
        "moroccan-clays-and-powders-compared",
        "moroccan-black-soap",
        "moroccan-hammam-spa-protocol"
      ],
      "references": [
        {
          "title": "Benhammou A, et al. Characterization of Moroccan ghassoul (stevensite). Clays and Clay Minerals. 2009",
          "url": "https://link.springer.com/article/10.1346/CCMN.2009.0570212"
        },
        {
          "title": "Rhouta B, et al. Stevensite from Jbel Rhassoul, Morocco (HAL archive)",
          "url": "https://hal.archives-ouvertes.fr/hal-00376895"
        },
        {
          "title": "Amakrane J, et al. Mineralogy of Jbel Rhassoul clay deposits (ORBi, University of Liège)",
          "url": "https://orbi.uliege.be/handle/2268/228939"
        },
        {
          "title": "Commission Regulation (EU) No 655/2013 — common criteria for cosmetic claims",
          "url": "https://eur-lex.europa.eu/eli/reg/2013/655/oj"
        }
      ],
      "en": {
        "title": "Ghassoul (Rhassoul) Clay: What It Is, How It Cleanses and How to Use It",
        "metaTitle": "Ghassoul Clay Guide: Mineralogy, Uses & Bulk Supply",
        "metaDescription": "Ghassoul (rhassoul) is a Moroccan stevensite clay from the Middle Atlas. Learn how it cleanses, how to prepare a mask, how it compares with other clays and bulk formats.",
        "badge": "Clay Guide",
        "lead": "Ghassoul, also spelled rhassoul, is a natural clay mined only in Morocco, in the Jbel Rhassoul area of the Moulouya plain at the edge of the Middle Atlas. Mineralogically it is a magnesium-rich smectite called stevensite. Mixed with water it forms a smooth paste that cleanses skin and hair without foaming, which is why it has been used for centuries in the hammam.",
        "excerpt": "Moroccan stevensite clay for masks and hair washes: origin, properties, preparation and bulk supply.",
        "readTime": "8 min read",
        "date": "Updated December 2026",
        "author": {
          "name": "Moroccan Skin Care Editorial Team",
          "role": "Product & Sourcing Team",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Origin and mineralogy"
          },
          {
            "id": "how",
            "title": "How it cleanses"
          },
          {
            "id": "use",
            "title": "How to prepare and use it"
          },
          {
            "id": "compare",
            "title": "Ghassoul vs other clays"
          },
          {
            "id": "formulation",
            "title": "Using ghassoul in finished products"
          },
          {
            "id": "sourcing",
            "title": "Quality and bulk formats"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Origin and mineralogy",
            "content": [
              "Ghassoul comes from deposits around Jbel Rhassoul, near Missour and Ksabi in the Moulouya basin. Studies of these deposits identify stevensite — a trioctahedral, magnesium-rich smectite — as the main clay mineral, making up most of the clay fraction, with small amounts of quartz, dolomite and other minerals.",
              "The raw clay is extracted, sun-dried, crushed and sieved. Traditionally it was also macerated with herbs such as rose, orange blossom or myrtle before drying."
            ],
            "image": {
              "src": "/image/moroccan-ghassoul-clay-powder.webp",
              "alt": "Moroccan ghassoul clay powder"
            },
            "links": [
              {
                "label": "Ghassoul product page",
                "href": "/products/moroccan-ghassoul-clay/"
              }
            ]
          },
          {
            "id": "how",
            "title": "2. How it cleanses",
            "content": [
              "Like other smectites, ghassoul has a layered structure with a large surface area and a capacity to exchange ions. A laboratory characterisation reported a cation exchange capacity around 75 meq/100 g and a specific surface area around 133 m²/g. In practice this means the hydrated clay can hold oil and impurities and be rinsed away with them.",
              "It cleanses without detergents, so it does not foam. Users describe skin and hair as clean and soft rather than squeaky. It is popular for combination and oily skin, as a no-poo hair wash and as the mask step of the hammam."
            ],
            "takeaways": [
              "Magnesium-rich smectite (stevensite)",
              "High surface area and ion exchange",
              "Cleanses without foaming"
            ]
          },
          {
            "id": "use",
            "title": "3. How to prepare and use it",
            "content": [
              "Face mask: mix one tablespoon of powder with two to three tablespoons of water or rose water into a smooth paste. Apply in a thin layer, leave 5–10 minutes without letting it dry completely, then rinse with warm water. Body: after black soap and kessa, apply a thicker layer and rinse. Hair: dilute into a fluid cream, massage into wet scalp and lengths, leave a few minutes and rinse thoroughly.",
              "What matters most is a smooth, lump-free paste. For dry skin, add a few drops of argan oil to the paste and shorten contact time."
            ],
            "image": {
              "src": "/image/ghassoul-clay-paste-rose.webp",
              "alt": "Ghassoul paste prepared with rose water"
            },
            "links": [
              {
                "label": "Rose water",
                "href": "/products/moroccan-rose-water/"
              },
              {
                "label": "Black soap guide",
                "href": "/blog/moroccan-black-soap/"
              }
            ],
            "callout": {
              "title": "Precautions",
              "text": "Avoid the eye area and do not inhale the dry powder. Store dry and tightly closed."
            }
          },
          {
            "id": "compare",
            "title": "4. Ghassoul vs other clays",
            "content": [
              "Compared with kaolin (white clay), ghassoul is more absorbent and cleansing; kaolin is milder. Compared with green illite or montmorillonite clays, ghassoul has a softer, silkier feel and is traditionally used for both skin and hair. Moroccan red clay is used for colour and mild cleansing masks.",
              "For a full comparison of Moroccan clays and botanical powders, see our dedicated guide."
            ],
            "links": [
              {
                "label": "Moroccan clays and powders compared",
                "href": "/blog/moroccan-clays-and-powders-compared/"
              },
              {
                "label": "Hammam spa protocol",
                "href": "/blog/moroccan-hammam-spa-protocol/"
              }
            ]
          },
          {
            "id": "formulation",
            "title": "5. Using ghassoul in finished products",
            "content": [
              "Beyond the pure powder, ghassoul is used as an ingredient in ready-to-use masks, cleansing creams, powder shampoos and solid cleansing bars. In emulsions and pastes it adds absorbency and a soft, matte after-feel. Because it is a natural mineral, formulators check its pH in suspension, its behaviour with preservatives and its microbiological quality before scaling up.",
              "Water-containing products made with clay need a robust preservation system, while anhydrous formats — powder masks to mix at home, powder shampoos — avoid that issue and travel well. Many brands therefore launch with a pure powder or a powder blend (ghassoul with rose petals or sidr) and only later develop a ready-to-use paste.",
              "For spas, ghassoul is bought in bulk and prepared fresh in each treatment room with water or rose water, which keeps costs low and the experience authentic."
            ],
            "takeaways": [
              "Used in masks, cleansers and powder shampoos",
              "Water-based formats need careful preservation",
              "Powder formats are simple and travel well"
            ]
          },
          {
            "id": "sourcing",
            "title": "6. Quality and bulk formats",
            "content": [
              "Good ghassoul is fine, uniform and free of grit, with a neutral earthy smell. Ask for the particle size (sieve mesh), moisture, and microbiological results — clays are natural materials and brands usually require a microbiological specification. Heavy-metal results are also commonly requested for cosmetics.",
              "We supply ghassoul in lined bags of 5 and 25 kg and larger sacks for industry (minimum 10 kg), and in jars or pouches of 200 g to 1 kg with your label from 50 units. Ready-to-use pastes with floral waters can be discussed."
            ],
            "image": {
              "src": "/image/rhassoul-rose-face-mask.webp",
              "alt": "Ghassoul and rose face mask"
            },
            "links": [
              {
                "label": "Private label service",
                "href": "/private-label/"
              },
              {
                "label": "Request a quote",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Ghassoul Clay — Commercial Overview",
          "moq": "10 kg bulk / 50 jars private label",
          "packagingFormats": [
            "Lined bags 5 kg and 25 kg",
            "Large sacks for industry",
            "Jars and pouches 200 g – 1 kg (private label)"
          ],
          "shelfLife": "Long when kept dry and closed; see batch documents",
          "certifications": "Batch documentation; analyses on request",
          "exportDocs": [
            "Product specification",
            "Certificate of Analysis on request",
            "Certificate of Origin",
            "Commercial invoice and packing list"
          ]
        },
        "faq": [
          {
            "q": "Is ghassoul the same as rhassoul?",
            "a": "Yes. Both are transliterations of the same Arabic word for the clay."
          },
          {
            "q": "Can ghassoul be used on hair?",
            "a": "Yes. Diluted into a fluid paste, it is used as a non-foaming hair wash."
          },
          {
            "q": "How long should a ghassoul mask stay on?",
            "a": "About 5–10 minutes; rinse before it dries completely."
          },
          {
            "q": "How often can I use a ghassoul mask?",
            "a": "Once or twice a week suits most skin types. Dry or sensitive skin may prefer once a week with a shorter contact time."
          },
          {
            "q": "Does ghassoul need to be mixed with metal-free tools?",
            "a": "It is a tradition, not a technical requirement. What matters is clean tools and a smooth paste without lumps."
          },
          {
            "q": "What is the minimum order?",
            "a": "10 kg in bulk or 50 jars in private label."
          }
        ]
      },
      "fr": {
        "title": "Ghassoul (Rhassoul) : Origine, Action Lavante et Mode d'Emploi",
        "metaTitle": "Ghassoul : Minéralogie, Utilisations et Vrac",
        "metaDescription": "Le ghassoul (rhassoul) est une argile marocaine de stévensite du Moyen Atlas. Comment elle lave, comment préparer un masque, comparaison et formats en vrac.",
        "badge": "Guide des Argiles",
        "lead": "Le ghassoul, ou rhassoul, est une argile naturelle extraite uniquement au Maroc, dans la région du Jbel Rhassoul, dans la plaine de la Moulouya en bordure du Moyen Atlas. Sur le plan minéralogique, c'est une smectite magnésienne appelée stévensite. Mélangé à l'eau, il forme une pâte onctueuse qui lave peau et cheveux sans mousser, d'où son usage séculaire au hammam.",
        "excerpt": "L'argile de stévensite marocaine pour masques et lavages capillaires : origine, propriétés, préparation et vrac.",
        "readTime": "8 min de lecture",
        "date": "Mis à jour en décembre 2026",
        "author": {
          "name": "Équipe éditoriale Moroccan Skin Care",
          "role": "Équipe produit et sourcing",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Origine et minéralogie"
          },
          {
            "id": "how",
            "title": "Comment il lave"
          },
          {
            "id": "use",
            "title": "Préparation et utilisation"
          },
          {
            "id": "compare",
            "title": "Ghassoul et autres argiles"
          },
          {
            "id": "formulation",
            "title": "Le ghassoul dans les produits finis"
          },
          {
            "id": "sourcing",
            "title": "Qualité et vrac"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Origine et minéralogie",
            "content": [
              "Le ghassoul provient de gisements autour du Jbel Rhassoul, près de Missour et Ksabi, dans le bassin de la Moulouya. Les études de ces gisements identifient la stévensite — une smectite trioctaédrique riche en magnésium — comme minéral argileux principal, accompagnée de faibles quantités de quartz, de dolomite et d'autres minéraux.",
              "L'argile brute est extraite, séchée au soleil, concassée et tamisée. Traditionnellement, elle était aussi macérée avec des plantes (rose, fleur d'oranger, myrte) avant séchage."
            ],
            "image": {
              "src": "/image/moroccan-ghassoul-clay-powder.webp",
              "alt": "Poudre de ghassoul marocain"
            },
            "links": [
              {
                "label": "Fiche ghassoul",
                "href": "/products/moroccan-ghassoul-clay/"
              }
            ]
          },
          {
            "id": "how",
            "title": "2. Comment il lave",
            "content": [
              "Comme les autres smectites, le ghassoul a une structure en feuillets, une grande surface et une capacité d'échange d'ions. Une caractérisation en laboratoire rapporte une capacité d'échange cationique d'environ 75 meq/100 g et une surface spécifique d'environ 133 m²/g. Concrètement, l'argile hydratée retient sébum et impuretés, éliminés au rinçage.",
              "Il lave sans détergent, donc sans mousse. La peau et les cheveux sont décrits comme propres et doux. Il est apprécié pour les peaux mixtes à grasses, en shampooing sans tensioactif et comme étape masque du hammam."
            ],
            "takeaways": [
              "Smectite magnésienne (stévensite)",
              "Grande surface et échange d'ions",
              "Lave sans mousser"
            ]
          },
          {
            "id": "use",
            "title": "3. Préparation et utilisation",
            "content": [
              "Masque visage : mélangez une cuillère à soupe de poudre avec deux à trois cuillères d'eau ou d'eau de rose. Appliquez en couche fine, laissez 5 à 10 minutes sans laisser sécher complètement, puis rincez à l'eau tiède. Corps : après savon noir et kessa, appliquez une couche plus épaisse et rincez. Cheveux : diluez en crème fluide, massez sur cuir chevelu et longueurs mouillés, laissez quelques minutes et rincez abondamment.",
              "L'essentiel est une pâte sans grumeaux. Pour les peaux sèches, ajoutez quelques gouttes d'huile d'argan et réduisez le temps de pose."
            ],
            "image": {
              "src": "/image/ghassoul-clay-paste-rose.webp",
              "alt": "Pâte de ghassoul à l'eau de rose"
            },
            "links": [
              {
                "label": "Eau de rose",
                "href": "/products/moroccan-rose-water/"
              },
              {
                "label": "Guide du savon noir",
                "href": "/blog/moroccan-black-soap/"
              }
            ],
            "callout": {
              "title": "Précautions",
              "text": "Évitez le contour des yeux et n'inhalez pas la poudre sèche. Conservez au sec, bien fermé."
            }
          },
          {
            "id": "compare",
            "title": "4. Ghassoul et autres argiles",
            "content": [
              "Par rapport au kaolin (argile blanche), le ghassoul est plus absorbant et lavant ; le kaolin est plus doux. Par rapport aux argiles vertes (illite, montmorillonite), il a un toucher plus soyeux et s'utilise traditionnellement pour la peau comme pour les cheveux. L'argile rouge marocaine sert aux masques colorés et doux.",
              "Pour une comparaison complète des argiles et poudres marocaines, consultez notre guide dédié."
            ],
            "links": [
              {
                "label": "Comparatif des argiles et poudres",
                "href": "/blog/moroccan-clays-and-powders-compared/"
              },
              {
                "label": "Protocole hammam pour spa",
                "href": "/blog/moroccan-hammam-spa-protocol/"
              }
            ]
          },
          {
            "id": "formulation",
            "title": "5. Le ghassoul dans les produits finis",
            "content": [
              "Au-delà de la poudre pure, le ghassoul entre dans des masques prêts à l'emploi, crèmes lavantes, shampooings en poudre et pains nettoyants solides. Dans les émulsions et pâtes, il apporte pouvoir absorbant et toucher doux et mat. Matière minérale naturelle, il fait l'objet de vérifications par les formulateurs — pH en suspension, comportement avec les conservateurs, qualité microbiologique — avant passage à l'échelle.",
              "Les produits aqueux à base d'argile exigent un système de conservation robuste, tandis que les formats anhydres — masques en poudre à préparer, shampooings en poudre — évitent ce problème et voyagent bien. Beaucoup de marques lancent donc d'abord une poudre pure ou un mélange (ghassoul et pétales de rose ou sidr), puis développent une pâte prête à l'emploi.",
              "Les spas achètent le ghassoul en vrac et le préparent frais en cabine avec de l'eau ou de l'eau de rose, ce qui limite les coûts et préserve l'authenticité."
            ],
            "takeaways": [
              "Masques, nettoyants et shampooings en poudre",
              "Formats aqueux : conservation soignée",
              "Formats poudre : simples et faciles à expédier"
            ]
          },
          {
            "id": "sourcing",
            "title": "6. Qualité et vrac",
            "content": [
              "Un bon ghassoul est fin, homogène et sans grains, avec une odeur neutre de terre. Demandez la granulométrie, l'humidité et les résultats microbiologiques — les argiles sont des matières naturelles et les marques exigent généralement une spécification microbiologique. Les teneurs en métaux lourds sont aussi souvent demandées.",
              "Nous fournissons le ghassoul en sacs doublés de 5 et 25 kg et en gros sacs pour l'industrie (minimum 10 kg), ainsi qu'en pots ou sachets de 200 g à 1 kg à votre marque dès 50 unités. Des pâtes prêtes à l'emploi aux eaux florales peuvent être étudiées."
            ],
            "image": {
              "src": "/image/rhassoul-rose-face-mask.webp",
              "alt": "Masque visage ghassoul et rose"
            },
            "links": [
              {
                "label": "Service marque blanche",
                "href": "/private-label/"
              },
              {
                "label": "Demander un devis",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Ghassoul — Synthèse Commerciale",
          "moq": "10 kg en vrac / 50 pots en marque blanche",
          "packagingFormats": [
            "Sacs doublés 5 et 25 kg",
            "Gros sacs pour l'industrie",
            "Pots et sachets 200 g – 1 kg (marque blanche)"
          ],
          "shelfLife": "Longue au sec et fermé ; voir documents du lot",
          "certifications": "Documentation par lot ; analyses sur demande",
          "exportDocs": [
            "Fiche technique",
            "Certificat d'Analyse sur demande",
            "Certificat d'Origine",
            "Facture commerciale et liste de colisage"
          ]
        },
        "faq": [
          {
            "q": "Ghassoul et rhassoul, est-ce la même chose ?",
            "a": "Oui, ce sont deux transcriptions du même mot arabe."
          },
          {
            "q": "Peut-on l'utiliser sur les cheveux ?",
            "a": "Oui, dilué en pâte fluide, comme lavage sans mousse."
          },
          {
            "q": "Combien de temps laisser poser un masque ?",
            "a": "Environ 5 à 10 minutes ; rincez avant qu'il ne sèche complètement."
          },
          {
            "q": "À quelle fréquence faire un masque au ghassoul ?",
            "a": "Une à deux fois par semaine convient à la plupart des peaux ; les peaux sèches ou sensibles préféreront une fois, avec un temps de pose réduit."
          },
          {
            "q": "Faut-il éviter les ustensiles en métal ?",
            "a": "C'est une tradition, pas une exigence technique. L'important est d'utiliser des ustensiles propres et d'obtenir une pâte lisse."
          },
          {
            "q": "Quel est le minimum de commande ?",
            "a": "10 kg en vrac ou 50 pots en marque blanche."
          }
        ]
      },
      "ar": {
        "title": "الغاسول المغربي: ما هو، وكيف ينظف، وكيف يُستعمل",
        "metaTitle": "دليل الغاسول: التركيب المعدني والاستعمالات والجملة",
        "metaDescription": "الغاسول طين مغربي من الستيفنسيت مصدره الأطلس المتوسط. تعرّف على طريقة تنظيفه وتحضير القناع ومقارنته بأنواع الطين الأخرى وأحجام الجملة.",
        "badge": "دليل الطين",
        "lead": "الغاسول طين طبيعي لا يُستخرج إلا في المغرب، في منطقة جبل الغاسول بسهل ملوية على حافة الأطلس المتوسط. من الناحية المعدنية هو سمكتيت غني بالمغنيسيوم يُسمى الستيفنسيت. يكوّن مع الماء عجينة ناعمة تنظف البشرة والشعر دون رغوة، ولذلك استُعمل في الحمام منذ قرون.",
        "excerpt": "طين الستيفنسيت المغربي للأقنعة وغسل الشعر: المصدر والخصائص والتحضير والتوريد بالجملة.",
        "readTime": "8 دقائق قراءة",
        "date": "حُدّث في دجنبر 2026",
        "author": {
          "name": "فريق تحرير Moroccan Skin Care",
          "role": "فريق المنتجات والتوريد",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "المصدر والتركيب المعدني"
          },
          {
            "id": "how",
            "title": "كيف ينظف"
          },
          {
            "id": "use",
            "title": "التحضير والاستعمال"
          },
          {
            "id": "compare",
            "title": "الغاسول وأنواع الطين الأخرى"
          },
          {
            "id": "formulation",
            "title": "الغاسول في المنتجات النهائية"
          },
          {
            "id": "sourcing",
            "title": "الجودة والجملة"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. المصدر والتركيب المعدني",
            "content": [
              "يأتي الغاسول من رواسب حول جبل الغاسول قرب ميسور وقصابي في حوض ملوية. وتحدد الدراسات الستيفنسيت — وهو سمكتيت ثلاثي الثمانيات غني بالمغنيسيوم — معدناً طينياً رئيسياً، مع كميات صغيرة من الكوارتز والدولوميت ومعادن أخرى.",
              "يُستخرج الطين الخام ويُجفف في الشمس ويُطحن ويُغربل. وتقليدياً كان يُنقع أيضاً مع أعشاب كالورد وزهر البرتقال والريحان قبل تجفيفه."
            ],
            "image": {
              "src": "/image/moroccan-ghassoul-clay-powder.webp",
              "alt": "مسحوق الغاسول المغربي"
            },
            "links": [
              {
                "label": "صفحة الغاسول",
                "href": "/products/moroccan-ghassoul-clay/"
              }
            ]
          },
          {
            "id": "how",
            "title": "2. كيف ينظف",
            "content": [
              "مثل أنواع السمكتيت الأخرى، للغاسول بنية طبقية ومساحة سطح كبيرة وقدرة على تبادل الأيونات. وقد أفاد توصيف مخبري بسعة تبادل كاتيوني تقارب 75 ملي مكافئ/100 غ ومساحة سطح نوعية تقارب 133 م²/غ. عملياً، يحتجز الطين المرطب الدهون والشوائب فتزول معه عند الشطف.",
              "ينظف دون منظفات صناعية فلا يرغو، وتوصف البشرة والشعر بعده بالنظافة والنعومة. ويُفضل للبشرة المختلطة والدهنية، وكغسول للشعر دون شامبو، وكخطوة القناع في الحمام."
            ],
            "takeaways": [
              "سمكتيت مغنيسي (ستيفنسيت)",
              "مساحة سطح كبيرة وتبادل أيوني",
              "ينظف دون رغوة"
            ]
          },
          {
            "id": "use",
            "title": "3. التحضير والاستعمال",
            "content": [
              "قناع الوجه: اخلطوا ملعقة كبيرة من المسحوق مع ملعقتين إلى ثلاث من الماء أو ماء الورد حتى تتكون عجينة ناعمة. ضعوا طبقة رقيقة 5–10 دقائق دون أن تجف تماماً ثم اشطفوا بماء فاتر. للجسم: بعد الصابون البلدي والكيسة ضعوا طبقة أسمك واشطفوا. للشعر: خففوه ليصير كريماً سائلاً، ودلكوا به فروة الرأس والخصلات المبللة، واتركوه دقائق ثم اشطفوا جيداً.",
              "الأهم عجينة بلا كتل. وللبشرة الجافة أضيفوا قطرات من زيت الأركان وقللوا مدة الوضع."
            ],
            "image": {
              "src": "/image/ghassoul-clay-paste-rose.webp",
              "alt": "عجينة الغاسول بماء الورد"
            },
            "links": [
              {
                "label": "ماء الورد",
                "href": "/products/moroccan-rose-water/"
              },
              {
                "label": "دليل الصابون البلدي",
                "href": "/blog/moroccan-black-soap/"
              }
            ],
            "callout": {
              "title": "احتياطات",
              "text": "تجنبوا محيط العينين ولا تستنشقوا المسحوق الجاف، واحفظوه جافاً ومغلقاً."
            }
          },
          {
            "id": "compare",
            "title": "4. الغاسول وأنواع الطين الأخرى",
            "content": [
              "مقارنة بالكاولين (الطين الأبيض) فالغاسول أكثر امتصاصاً وتنظيفاً، والكاولين ألطف. ومقارنة بالطين الأخضر (الإيليت والمونتموريلونيت) فملمسه أنعم ويُستعمل تقليدياً للبشرة والشعر معاً. أما الطين الأحمر المغربي فيُستعمل في الأقنعة الملونة اللطيفة.",
              "للمقارنة الكاملة بين أنواع الطين والمساحيق المغربية اطلعوا على دليلنا المخصص."
            ],
            "links": [
              {
                "label": "مقارنة الطين والمساحيق المغربية",
                "href": "/blog/moroccan-clays-and-powders-compared/"
              },
              {
                "label": "بروتوكول الحمام للمنتجعات",
                "href": "/blog/moroccan-hammam-spa-protocol/"
              }
            ]
          },
          {
            "id": "formulation",
            "title": "5. الغاسول في المنتجات النهائية",
            "content": [
              "إلى جانب المسحوق النقي، يدخل الغاسول في أقنعة جاهزة وكريمات منظفة وشامبو بودرة وقوالب تنظيف صلبة. وفي المستحلبات والعجائن يضيف قدرة امتصاص وملمساً ناعماً غير لامع. ولأنه مادة معدنية طبيعية، يتحقق المصنعون من درجة حموضته في المعلق وسلوكه مع المواد الحافظة وجودته الميكروبيولوجية قبل الإنتاج الواسع.",
              "تحتاج المنتجات المائية المحتوية على الطين إلى نظام حفظ متين، بينما تتجنب الأشكال الخالية من الماء — أقنعة البودرة التي تُحضَّر في البيت والشامبو البودرة — هذه المشكلة وتتحمل الشحن جيداً. لذا تبدأ علامات كثيرة بمسحوق نقي أو خلطة (غاسول مع بتلات الورد أو السدر) ثم تطور عجينة جاهزة لاحقاً.",
              "أما المنتجعات فتشتري الغاسول بالجملة وتحضّره طازجاً في كل غرفة علاج بالماء أو ماء الورد، مما يخفض التكلفة ويحافظ على أصالة التجربة."
            ],
            "takeaways": [
              "أقنعة ومنظفات وشامبو بودرة",
              "الأشكال المائية تتطلب حفظاً دقيقاً",
              "أشكال البودرة بسيطة وسهلة الشحن"
            ]
          },
          {
            "id": "sourcing",
            "title": "6. الجودة والجملة",
            "content": [
              "الغاسول الجيد ناعم ومتجانس وخالٍ من الحبيبات برائحة ترابية محايدة. اطلبوا حجم الحبيبات والرطوبة والنتائج الميكروبيولوجية، فالطين مادة طبيعية والعلامات تشترط عادة مواصفات ميكروبيولوجية، كما تُطلب نتائج المعادن الثقيلة كثيراً.",
              "نورد الغاسول في أكياس مبطنة 5 و25 كغ وأكياس كبيرة للصناعة (الحد الأدنى 10 كغ)، وفي برطمانات أو أكياس 200 غ إلى 1 كغ بعلامتكم ابتداءً من 50 وحدة، ويمكن دراسة عجائن جاهزة بماء الزهر."
            ],
            "image": {
              "src": "/image/rhassoul-rose-face-mask.webp",
              "alt": "قناع الغاسول بالورد"
            },
            "links": [
              {
                "label": "خدمة العلامة الخاصة",
                "href": "/private-label/"
              },
              {
                "label": "اطلب عرض سعر",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "الغاسول — نظرة تجارية",
          "moq": "10 كغ بالجملة / 50 برطماناً بعلامة خاصة",
          "packagingFormats": [
            "أكياس مبطنة 5 و25 كغ",
            "أكياس كبيرة للصناعة",
            "برطمانات وأكياس 200 غ – 1 كغ (علامة خاصة)"
          ],
          "shelfLife": "طويلة في مكان جاف ومغلق؛ انظر وثائق الدفعة",
          "certifications": "وثائق لكل دفعة؛ التحاليل عند الطلب",
          "exportDocs": [
            "البطاقة التقنية",
            "شهادة التحليل عند الطلب",
            "شهادة المنشأ",
            "الفاتورة التجارية وقائمة التعبئة"
          ]
        },
        "faq": [
          {
            "q": "هل الغاسول والرسول شيء واحد؟",
            "a": "نعم، هما كتابتان لاسم الطين نفسه."
          },
          {
            "q": "هل يُستعمل للشعر؟",
            "a": "نعم، مخففاً كعجينة سائلة يُستعمل غسولاً للشعر بلا رغوة."
          },
          {
            "q": "كم يُترك قناع الغاسول؟",
            "a": "نحو 5–10 دقائق، ويُشطف قبل أن يجف تماماً."
          },
          {
            "q": "كم مرة يُستعمل قناع الغاسول؟",
            "a": "مرة أو مرتان في الأسبوع تناسب معظم البشرات، وقد تفضل البشرة الجافة أو الحساسة مرة واحدة مع مدة أقصر."
          },
          {
            "q": "هل يجب تجنب الأدوات المعدنية؟",
            "a": "هذه عادة تقليدية لا شرط تقني، والمهم أدوات نظيفة وعجينة ناعمة بلا كتل."
          },
          {
            "q": "ما الحد الأدنى للطلب؟",
            "a": "10 كغ بالجملة أو 50 برطماناً بعلامة خاصة."
          }
        ]
      },
      "es": {
        "title": "Arcilla ghassoul (rhassoul): qué es, cómo limpia y cómo se usa",
        "metaTitle": "Arcilla Ghassoul: Mineralogía, Usos y Venta a Granel",
        "metaDescription": "El ghassoul (rhassoul) es una arcilla marroquí de estevensita del Atlas Medio. Cómo limpia, cómo preparar una mascarilla, comparación con otras arcillas y formatos a granel.",
        "badge": "Guía de arcillas",
        "lead": "El ghassoul, también escrito rhassoul, es una arcilla natural que solo se extrae en Marruecos, en la zona del Jbel Rhassoul, en la llanura del Moulouya junto al Atlas Medio. Mineralógicamente es una esmectita rica en magnesio llamada estevensita. Mezclado con agua forma una pasta suave que limpia piel y cabello sin hacer espuma, por eso se usa desde hace siglos en el hammam.",
        "excerpt": "Arcilla de estevensita marroquí para mascarillas y lavado capilar: origen, propiedades, preparación y granel.",
        "readTime": "8 min de lectura",
        "date": "Actualizado en diciembre de 2026",
        "author": {
          "name": "Equipo editorial de Moroccan Skin Care",
          "role": "Equipo de producto y abastecimiento",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Origen y mineralogía"
          },
          {
            "id": "how",
            "title": "Cómo limpia"
          },
          {
            "id": "use",
            "title": "Preparación y uso"
          },
          {
            "id": "compare",
            "title": "Ghassoul frente a otras arcillas"
          },
          {
            "id": "formulation",
            "title": "El ghassoul en productos terminados"
          },
          {
            "id": "sourcing",
            "title": "Calidad y granel"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Origen y mineralogía",
            "content": [
              "El ghassoul procede de yacimientos en torno al Jbel Rhassoul, cerca de Missour y Ksabi, en la cuenca del Moulouya. Los estudios de estos yacimientos identifican la estevensita — una esmectita trioctaédrica rica en magnesio — como mineral arcilloso principal, con pequeñas cantidades de cuarzo, dolomita y otros minerales.",
              "La arcilla bruta se extrae, se seca al sol, se tritura y se tamiza. Tradicionalmente también se maceraba con plantas como rosa, azahar o mirto antes de secarla."
            ],
            "image": {
              "src": "/image/moroccan-ghassoul-clay-powder.webp",
              "alt": "Arcilla ghassoul marroquí en polvo"
            },
            "links": [
              {
                "label": "Ficha del ghassoul",
                "href": "/products/moroccan-ghassoul-clay/"
              }
            ]
          },
          {
            "id": "how",
            "title": "2. Cómo limpia",
            "content": [
              "Como otras esmectitas, el ghassoul tiene una estructura laminar con gran superficie y capacidad de intercambio iónico. Una caracterización de laboratorio indicó una capacidad de intercambio catiónico de unos 75 meq/100 g y una superficie específica de unos 133 m²/g. En la práctica, la arcilla hidratada retiene grasa e impurezas y se elimina con ellas al aclarar.",
              "Limpia sin detergentes, por lo que no hace espuma. La piel y el cabello quedan limpios y suaves. Es muy apreciado en pieles mixtas y grasas, como lavado capilar sin champú y como paso de mascarilla en el hammam."
            ],
            "takeaways": [
              "Esmectita magnésica (estevensita)",
              "Gran superficie e intercambio iónico",
              "Limpia sin espuma"
            ]
          },
          {
            "id": "use",
            "title": "3. Preparación y uso",
            "content": [
              "Mascarilla facial: mezcle una cucharada de polvo con dos o tres de agua o agua de rosas hasta obtener una pasta lisa. Aplique una capa fina 5–10 minutos sin dejar que se seque del todo y aclare con agua tibia. Cuerpo: tras el jabón negro y la kessa, aplique una capa más gruesa y aclare. Cabello: dilúyalo hasta una crema fluida, masajee el cuero cabelludo y las puntas húmedos, deje unos minutos y aclare bien.",
              "Lo importante es una pasta sin grumos. Para piel seca, añada unas gotas de aceite de argán y reduzca el tiempo de exposición."
            ],
            "image": {
              "src": "/image/ghassoul-clay-paste-rose.webp",
              "alt": "Pasta de ghassoul con agua de rosas"
            },
            "links": [
              {
                "label": "Agua de rosas",
                "href": "/products/moroccan-rose-water/"
              },
              {
                "label": "Guía del jabón negro",
                "href": "/blog/moroccan-black-soap/"
              }
            ],
            "callout": {
              "title": "Precauciones",
              "text": "Evite el contorno de ojos y no inhale el polvo seco. Consérvelo seco y bien cerrado."
            }
          },
          {
            "id": "compare",
            "title": "4. Ghassoul frente a otras arcillas",
            "content": [
              "Frente al caolín (arcilla blanca), el ghassoul es más absorbente y limpiador; el caolín es más suave. Frente a las arcillas verdes (illita, montmorillonita), tiene un tacto más sedoso y se usa tradicionalmente tanto en piel como en cabello. La arcilla roja marroquí se usa para mascarillas suaves y con color.",
              "Para una comparación completa de arcillas y polvos marroquíes, consulte nuestra guía específica."
            ],
            "links": [
              {
                "label": "Arcillas y polvos marroquíes comparados",
                "href": "/blog/moroccan-clays-and-powders-compared/"
              },
              {
                "label": "Protocolo de hammam para spas",
                "href": "/blog/moroccan-hammam-spa-protocol/"
              }
            ]
          },
          {
            "id": "formulation",
            "title": "5. El ghassoul en productos terminados",
            "content": [
              "Además del polvo puro, el ghassoul se usa como ingrediente en mascarillas listas para usar, cremas limpiadoras, champús en polvo y pastillas limpiadoras sólidas. En emulsiones y pastas aporta capacidad absorbente y un tacto suave y mate. Al ser un mineral natural, los formuladores comprueban su pH en suspensión, su comportamiento con los conservantes y su calidad microbiológica antes de escalar.",
              "Los productos acuosos con arcilla necesitan un sistema de conservación sólido, mientras que los formatos anhidros — mascarillas en polvo para preparar en casa, champús en polvo — evitan ese problema y viajan bien. Por eso muchas marcas empiezan con un polvo puro o una mezcla (ghassoul con pétalos de rosa o sidr) y desarrollan después una pasta lista para usar.",
              "Los spas compran el ghassoul a granel y lo preparan al momento en cada cabina con agua o agua de rosas, lo que reduce costes y mantiene la autenticidad."
            ],
            "takeaways": [
              "Mascarillas, limpiadores y champús en polvo",
              "Formatos acuosos: conservación cuidadosa",
              "Formatos en polvo: sencillos y fáciles de enviar"
            ]
          },
          {
            "id": "sourcing",
            "title": "6. Calidad y granel",
            "content": [
              "Un buen ghassoul es fino, homogéneo y sin arenilla, con olor neutro a tierra. Pida la granulometría, la humedad y los resultados microbiológicos: las arcillas son materias naturales y las marcas suelen exigir una especificación microbiológica. También se piden a menudo los metales pesados.",
              "Suministramos ghassoul en sacos forrados de 5 y 25 kg y sacos grandes para la industria (mínimo 10 kg), y en tarros o bolsas de 200 g a 1 kg con su marca desde 50 unidades. Pueden estudiarse pastas listas para usar con aguas florales."
            ],
            "image": {
              "src": "/image/rhassoul-rose-face-mask.webp",
              "alt": "Mascarilla facial de ghassoul y rosa"
            },
            "links": [
              {
                "label": "Servicio de marca propia",
                "href": "/private-label/"
              },
              {
                "label": "Solicitar presupuesto",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Arcilla ghassoul: resumen comercial",
          "moq": "10 kg a granel / 50 tarros en marca propia",
          "packagingFormats": [
            "Sacos forrados de 5 y 25 kg",
            "Sacos grandes para la industria",
            "Tarros y bolsas de 200 g a 1 kg (marca propia)"
          ],
          "shelfLife": "Larga si se mantiene seco y cerrado; ver documentos del lote",
          "certifications": "Documentación por lote; análisis bajo petición",
          "exportDocs": [
            "Ficha técnica",
            "Certificado de análisis bajo petición",
            "Certificado de origen",
            "Factura comercial y lista de embalaje"
          ]
        },
        "faq": [
          {
            "q": "¿Ghassoul y rhassoul son lo mismo?",
            "a": "Sí, son dos transcripciones de la misma palabra árabe."
          },
          {
            "q": "¿Se puede usar en el cabello?",
            "a": "Sí, diluido en pasta fluida se usa como lavado sin espuma."
          },
          {
            "q": "¿Cuánto tiempo se deja la mascarilla?",
            "a": "Unos 5–10 minutos; aclare antes de que se seque por completo."
          },
          {
            "q": "¿Con qué frecuencia se usa la mascarilla de ghassoul?",
            "a": "Una o dos veces por semana sirve para la mayoría de pieles; las secas o sensibles pueden preferir una vez, con menos tiempo de exposición."
          },
          {
            "q": "¿Hay que evitar los utensilios de metal?",
            "a": "Es una tradición, no un requisito técnico. Lo importante es usar utensilios limpios y obtener una pasta lisa."
          },
          {
            "q": "¿Cuál es el pedido mínimo?",
            "a": "10 kg a granel o 50 tarros en marca propia."
          }
        ]
      }
    },
    {
      "slug": "blue-nila-powder",
      "category": "botanical-powders",
      "image": "/image/blue-nila-powder.webp",
      "productSlug": "blue-nila-powder",
      "readTime": "7 min read",
      "date": "2026-10-26",
      "updated": "2026-12-08",
      "relatedArticles": [
        "moroccan-clays-and-powders-compared",
        "moroccan-black-soap",
        "aker-fassi-powder"
      ],
      "references": [
        {
          "title": "Regulation (EC) No 1223/2009 on cosmetic products — Annexes (incl. Annex IV colourants), legislation.gov.uk",
          "url": "https://legislation.gov.uk/eur/2009/1223/contents/2020-05-01"
        },
        {
          "title": "Commission Regulation (EU) No 655/2013 — common criteria for cosmetic claims",
          "url": "https://eur-lex.europa.eu/eli/reg/2013/655/oj"
        },
        {
          "title": "EUR-Lex summary — Regulation (EC) No 1223/2009 (safety report, responsible person, CPNP)",
          "url": "https://eur-lex.europa.eu/EN/legal-content/summary/safer-cosmetics-for-people-in-the-eu.html"
        }
      ],
      "en": {
        "title": "Blue Nila Powder: What It Is, How It Is Used in the Hammam and What Brands Must Check",
        "metaTitle": "Blue Nila Powder Guide: Traditional Use & Bulk Sourcing",
        "metaDescription": "What Moroccan blue nila is, how it is used with black soap and masks, realistic claims, regulatory checks for colourants and bulk or private label formats.",
        "badge": "Botanical Powder Guide",
        "lead": "Blue nila is a deep-blue indigo powder sold in southern Moroccan markets and used in the hammam, usually mixed with black soap or into masks. It is prized for its colour and its place in traditional beauty rituals. Because it is a colourant, brands must check its regulatory status in their market and keep claims modest — this guide explains how.",
        "excerpt": "Moroccan indigo powder for hammam rituals: origin, traditional use, safe claims, regulatory checks and formats.",
        "readTime": "7 min read",
        "date": "Updated December 2026",
        "author": {
          "name": "Moroccan Skin Care Editorial Team",
          "role": "Product & Sourcing Team",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "What blue nila is"
          },
          {
            "id": "use",
            "title": "Traditional use"
          },
          {
            "id": "claims",
            "title": "Realistic claims"
          },
          {
            "id": "regulatory",
            "title": "Regulatory checks"
          },
          {
            "id": "ritual",
            "title": "Building a blue hammam treatment or product"
          },
          {
            "id": "sourcing",
            "title": "Quality and formats"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. What blue nila is",
            "content": [
              "Nila is an indigo-based powder obtained from indigo-producing plants (Indigofera species). The leaves are fermented to release the blue pigment, which is dried into lumps and ground into a fine powder. In Morocco it is traded in the south, around Zagora and the Saharan routes, and is associated with Tuareg and Saharan traditions.",
              "Real nila is an intense blue that stains readily. Be cautious of very pale or bright synthetic-looking powders: ask for the botanical origin and the composition of the lot."
            ],
            "image": {
              "src": "/image/moroccan-blue-nila-raw-powder.webp",
              "alt": "Raw blue nila powder"
            },
            "links": [
              {
                "label": "Blue nila product page",
                "href": "/products/blue-nila-powder/"
              }
            ]
          },
          {
            "id": "use",
            "title": "2. Traditional use",
            "content": [
              "In the hammam, a pinch of nila is mixed into black soap or into a ghassoul or yoghurt mask and applied to the body or face for a few minutes before rinsing. It is part of pre-wedding and festive beauty rituals in Morocco. Spas use it to offer a distinctive 'blue hammam' treatment.",
              "A light blue tint can remain on very dry skin; it rinses off with soap and warm water. Always start with a small quantity."
            ],
            "image": {
              "src": "/image/blue-nila-powder.webp",
              "alt": "Blue nila powder in a bowl"
            },
            "links": [
              {
                "label": "Black soap guide",
                "href": "/blog/moroccan-black-soap/"
              },
              {
                "label": "Hammam spa protocol",
                "href": "/blog/moroccan-hammam-spa-protocol/"
              }
            ]
          },
          {
            "id": "claims",
            "title": "3. Realistic claims",
            "content": [
              "Nila is often marketed online as 'whitening', 'brightening' or 'anti-spot'. These effects are not supported by published clinical evidence, and skin-whitening claims are sensitive or restricted in many markets. EU rules require that every cosmetic claim be supported by adequate and verifiable evidence.",
              "Safe wording focuses on tradition and experience: 'inspired by Saharan beauty rituals', 'adds colour to your hammam ritual', 'used with black soap and clay masks'."
            ],
            "callout": {
              "title": "Avoid",
              "text": "'Whitening', 'removes dark spots', 'treats acne' or any medical claim."
            }
          },
          {
            "id": "regulatory",
            "title": "4. Regulatory checks",
            "content": [
              "In the EU, substances used to colour cosmetic products must be listed in the colourants annex of the Cosmetics Regulation, with any conditions of use. A brand using nila for its colour must therefore confirm, with its safety assessor, under which name and conditions it can be used, and include it in the product safety report.",
              "Other markets have their own colour-additive rules, which are often strict. Discuss your target market before ordering so we can provide the right composition information."
            ],
            "callout": {
              "title": "Brand responsibility",
              "text": "The finished-product safety assessment and labelling remain the responsibility of the brand placing the product on the market."
            }
          },
          {
            "id": "ritual",
            "title": "5. Building a blue hammam treatment or product",
            "content": [
              "For spas, the simplest offer is a 'blue hammam': steam, black soap mixed with a small amount of nila, kessa exfoliation, then a ghassoul mask and argan oil. The colour gives the treatment a strong visual identity in photos and menus, while the steps remain the classic Moroccan sequence that therapists already know.",
              "For retail, nila is usually sold in small quantities — 25 to 100 g — because only a pinch is used each time. It works well in a themed gift set with black soap and a kessa glove, with a printed card explaining the ritual. Clear instructions matter: tell users to start with a very small amount, to avoid the eye area and to rinse with soap if a light tint remains.",
              "When building a product rather than selling the raw powder, discuss your formula with your safety assessor early. The amount of nila, the product type (rinse-off or leave-on) and the target market all influence what is acceptable."
            ],
            "image": {
              "src": "/image/black-soap-eucalyptus-pumice.webp",
              "alt": "Hammam set with black soap and pumice"
            },
            "takeaways": [
              "Blue hammam: steam, soap + nila, kessa, mask, oil",
              "Retail in small sizes with clear instructions",
              "Rinse-off formats are simpler to assess"
            ]
          },
          {
            "id": "sourcing",
            "title": "6. Quality and formats",
            "content": [
              "Ask for the botanical origin, particle size, moisture and microbiological results of the lot. Store nila dry and away from light in sealed packaging; humidity causes lumps.",
              "We supply blue nila in sealed bags of 1, 5 and 25 kg (minimum 5 kg) and in jars or pouches of 50–200 g with your label from 50 units."
            ],
            "links": [
              {
                "label": "Clays and powders compared",
                "href": "/blog/moroccan-clays-and-powders-compared/"
              },
              {
                "label": "Request a quote",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Blue Nila Powder — Commercial Overview",
          "moq": "5 kg bulk / 50 jars private label",
          "packagingFormats": [
            "Sealed bags 1, 5 and 25 kg",
            "Jars and pouches 50–200 g (private label)"
          ],
          "shelfLife": "Keep dry and away from light; see batch documents",
          "certifications": "Batch documentation; analyses on request",
          "exportDocs": [
            "Product specification",
            "Certificate of Origin",
            "Commercial invoice",
            "Packing list"
          ]
        },
        "faq": [
          {
            "q": "Does blue nila lighten the skin?",
            "a": "There is no published clinical evidence for this, and such claims should not be made."
          },
          {
            "q": "Will it stain the skin blue?",
            "a": "A light tint may remain on very dry skin; it washes off with soap and warm water."
          },
          {
            "q": "Is nila the same as indigo hair dye?",
            "a": "Both come from indigo plants, but nila sold for the hammam is prepared and used differently; check the composition of each lot."
          },
          {
            "q": "How much nila should be used?",
            "a": "Only a pinch — roughly the tip of a teaspoon — mixed into a spoonful of black soap or mask paste. More does not improve the ritual and increases the chance of a temporary tint."
          },
          {
            "q": "Can nila be used on the face?",
            "a": "Traditionally it is, in masks, but keep away from the eyes, patch-test first and rinse well. Brands should follow their safety assessor's conclusions for face products."
          },
          {
            "q": "What is the minimum order?",
            "a": "5 kg in bulk or 50 jars in private label."
          }
        ]
      },
      "fr": {
        "title": "Poudre de Nila Bleue : Origine, Usage au Hammam et Vérifications pour les Marques",
        "metaTitle": "Nila Bleue : Usage Traditionnel et Achat en Vrac",
        "metaDescription": "Ce qu'est la nila bleue marocaine, son usage avec le savon noir et les masques, les allégations réalistes, la réglementation des colorants et le vrac.",
        "badge": "Guide des Poudres",
        "lead": "La nila bleue est une poudre d'indigo bleu profond vendue dans les souks du sud marocain et utilisée au hammam, généralement mélangée au savon noir ou aux masques. Elle est appréciée pour sa couleur et sa place dans les rituels de beauté traditionnels. Comme c'est un colorant, les marques doivent vérifier son statut réglementaire et rester mesurées dans leurs allégations.",
        "excerpt": "La poudre d'indigo marocaine pour le hammam : origine, usage, allégations sûres, réglementation et formats.",
        "readTime": "7 min de lecture",
        "date": "Mis à jour en décembre 2026",
        "author": {
          "name": "Équipe éditoriale Moroccan Skin Care",
          "role": "Équipe produit et sourcing",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Qu'est-ce que la nila"
          },
          {
            "id": "use",
            "title": "Usage traditionnel"
          },
          {
            "id": "claims",
            "title": "Allégations réalistes"
          },
          {
            "id": "regulatory",
            "title": "Vérifications réglementaires"
          },
          {
            "id": "ritual",
            "title": "Créer un soin ou un produit « hammam bleu »"
          },
          {
            "id": "sourcing",
            "title": "Qualité et formats"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Qu'est-ce que la nila",
            "content": [
              "La nila est une poudre à base d'indigo obtenue à partir de plantes indigofères (genre Indigofera). Les feuilles sont fermentées pour libérer le pigment bleu, séché en blocs puis broyé en poudre fine. Au Maroc, elle est commercialisée dans le sud, autour de Zagora et des routes sahariennes, et associée aux traditions touarègues et sahariennes.",
              "La vraie nila est d'un bleu intense qui tache facilement. Méfiez-vous des poudres très pâles ou d'aspect synthétique : demandez l'origine botanique et la composition du lot."
            ],
            "image": {
              "src": "/image/moroccan-blue-nila-raw-powder.webp",
              "alt": "Poudre de nila bleue brute"
            },
            "links": [
              {
                "label": "Fiche nila bleue",
                "href": "/products/blue-nila-powder/"
              }
            ]
          },
          {
            "id": "use",
            "title": "2. Usage traditionnel",
            "content": [
              "Au hammam, une pincée de nila est mélangée au savon noir ou à un masque de ghassoul ou de yaourt, appliquée quelques minutes sur le corps ou le visage puis rincée. Elle fait partie des rituels de beauté avant le mariage et des fêtes. Les spas l'utilisent pour proposer un « hammam bleu » distinctif.",
              "Une légère teinte bleue peut rester sur peau très sèche ; elle part au savon et à l'eau tiède. Commencez toujours par une petite quantité."
            ],
            "image": {
              "src": "/image/blue-nila-powder.webp",
              "alt": "Poudre de nila bleue dans un bol"
            },
            "links": [
              {
                "label": "Guide du savon noir",
                "href": "/blog/moroccan-black-soap/"
              },
              {
                "label": "Protocole hammam pour spa",
                "href": "/blog/moroccan-hammam-spa-protocol/"
              }
            ]
          },
          {
            "id": "claims",
            "title": "3. Allégations réalistes",
            "content": [
              "La nila est souvent vendue en ligne comme « éclaircissante » ou « anti-taches ». Ces effets ne sont pas étayés par des preuves cliniques publiées, et les allégations d'éclaircissement sont sensibles ou restreintes dans de nombreux marchés. Les règles européennes exigent que toute allégation soit étayée par des preuves adéquates et vérifiables.",
              "Les formulations sûres s'appuient sur la tradition : « inspiré des rituels de beauté sahariens », « apporte de la couleur à votre rituel hammam », « s'utilise avec le savon noir et les masques d'argile »."
            ],
            "callout": {
              "title": "À éviter",
              "text": "« Blanchissant », « efface les taches », « soigne l'acné » ou toute allégation médicale."
            }
          },
          {
            "id": "regulatory",
            "title": "4. Vérifications réglementaires",
            "content": [
              "Dans l'UE, les substances destinées à colorer un cosmétique doivent figurer à l'annexe des colorants du règlement cosmétique, avec leurs conditions d'utilisation. Une marque qui utilise la nila pour sa couleur doit donc confirmer avec son évaluateur de sécurité sous quel nom et à quelles conditions elle peut l'employer, et l'intégrer au rapport de sécurité.",
              "Les autres marchés ont leurs propres règles, souvent strictes, pour les colorants. Indiquez votre marché cible avant de commander afin que nous fournissions les bonnes informations de composition."
            ],
            "callout": {
              "title": "Responsabilité de la marque",
              "text": "L'évaluation de la sécurité et l'étiquetage du produit fini relèvent de la marque qui le met sur le marché."
            }
          },
          {
            "id": "ritual",
            "title": "5. Créer un soin ou un produit « hammam bleu »",
            "content": [
              "Pour un spa, l'offre la plus simple est un « hammam bleu » : vapeur, savon noir mélangé à un peu de nila, gommage au kessa, puis masque au ghassoul et huile d'argan. La couleur donne au soin une identité visuelle forte sur les photos et les cartes de soins, tandis que les étapes restent la séquence marocaine classique que les praticiens maîtrisent déjà.",
              "En détail, la nila se vend en petites quantités — 25 à 100 g — car on n'en utilise qu'une pincée à la fois. Elle s'intègre bien dans un coffret thématique avec savon noir et gant kessa, accompagné d'une carte expliquant le rituel. Des instructions claires sont essentielles : commencer par une très petite quantité, éviter les yeux, rincer au savon si une légère teinte subsiste.",
              "Si vous développez un produit plutôt que de vendre la poudre brute, discutez tôt de la formule avec votre évaluateur de sécurité : quantité de nila, type de produit (rincé ou non) et marché cible influencent ce qui est acceptable."
            ],
            "image": {
              "src": "/image/black-soap-eucalyptus-pumice.webp",
              "alt": "Coffret hammam avec savon noir et pierre ponce"
            },
            "takeaways": [
              "Hammam bleu : vapeur, savon + nila, kessa, masque, huile",
              "Petits formats avec instructions claires",
              "Les produits rincés sont plus simples à évaluer"
            ]
          },
          {
            "id": "sourcing",
            "title": "6. Qualité et formats",
            "content": [
              "Demandez l'origine botanique, la granulométrie, l'humidité et les résultats microbiologiques du lot. Conservez la nila au sec et à l'abri de la lumière, en emballage scellé ; l'humidité crée des grumeaux.",
              "Nous fournissons la nila en sachets scellés de 1, 5 et 25 kg (minimum 5 kg) et en pots ou sachets de 50 à 200 g à votre marque dès 50 unités."
            ],
            "links": [
              {
                "label": "Comparatif argiles et poudres",
                "href": "/blog/moroccan-clays-and-powders-compared/"
              },
              {
                "label": "Demander un devis",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Nila Bleue — Synthèse Commerciale",
          "moq": "5 kg en vrac / 50 pots en marque blanche",
          "packagingFormats": [
            "Sachets scellés 1, 5 et 25 kg",
            "Pots et sachets 50–200 g (marque blanche)"
          ],
          "shelfLife": "Au sec, à l'abri de la lumière ; voir documents du lot",
          "certifications": "Documentation par lot ; analyses sur demande",
          "exportDocs": [
            "Fiche technique",
            "Certificat d'Origine",
            "Facture commerciale",
            "Liste de colisage"
          ]
        },
        "faq": [
          {
            "q": "La nila éclaircit-elle la peau ?",
            "a": "Aucune preuve clinique publiée ne le montre, et ce type d'allégation ne doit pas être utilisé."
          },
          {
            "q": "Teinte-t-elle la peau en bleu ?",
            "a": "Une légère teinte peut rester sur peau très sèche ; elle part au savon et à l'eau tiède."
          },
          {
            "q": "La nila est-elle la même chose que l'indigo capillaire ?",
            "a": "Les deux viennent de plantes indigofères, mais la nila du hammam est préparée et utilisée différemment ; vérifiez la composition de chaque lot."
          },
          {
            "q": "Quelle quantité de nila utiliser ?",
            "a": "Une simple pincée — environ la pointe d'une cuillère à café — dans une cuillerée de savon noir ou de pâte de masque. Davantage n'améliore pas le rituel et augmente le risque de teinte passagère."
          },
          {
            "q": "Peut-on l'utiliser sur le visage ?",
            "a": "Traditionnellement oui, en masque, mais loin des yeux, après un test et avec un bon rinçage. Les marques suivent les conclusions de leur évaluateur pour les produits visage."
          },
          {
            "q": "Quel est le minimum de commande ?",
            "a": "5 kg en vrac ou 50 pots en marque blanche."
          }
        ]
      },
      "ar": {
        "title": "مسحوق النيلة الزرقاء: ما هو، وكيف يُستعمل في الحمام، وما يجب على العلامات التحقق منه",
        "metaTitle": "دليل النيلة الزرقاء: الاستعمال التقليدي والتوريد بالجملة",
        "metaDescription": "ما هي النيلة الزرقاء المغربية، واستعمالها مع الصابون البلدي والأقنعة، والادعاءات الواقعية، وقواعد الملونات، والأحجام بالجملة أو بعلامة خاصة.",
        "badge": "دليل المساحيق النباتية",
        "lead": "النيلة الزرقاء مسحوق نيلي أزرق داكن يُباع في أسواق الجنوب المغربي ويُستعمل في الحمام، غالباً ممزوجاً بالصابون البلدي أو في الأقنعة. تُقدَّر للونها ومكانتها في طقوس الجمال التقليدية. ولأنها مادة ملونة، يجب على العلامات التحقق من وضعها التنظيمي في سوقها والاعتدال في الادعاءات.",
        "excerpt": "مسحوق النيلة المغربي لطقوس الحمام: المصدر والاستعمال والادعاءات الآمنة والتنظيم والأحجام.",
        "readTime": "7 دقائق قراءة",
        "date": "حُدّث في دجنبر 2026",
        "author": {
          "name": "فريق تحرير Moroccan Skin Care",
          "role": "فريق المنتجات والتوريد",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "ما هي النيلة"
          },
          {
            "id": "use",
            "title": "الاستعمال التقليدي"
          },
          {
            "id": "claims",
            "title": "ادعاءات واقعية"
          },
          {
            "id": "regulatory",
            "title": "التحقق التنظيمي"
          },
          {
            "id": "ritual",
            "title": "إعداد علاج أو منتج «الحمام الأزرق»"
          },
          {
            "id": "sourcing",
            "title": "الجودة والأحجام"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. ما هي النيلة",
            "content": [
              "النيلة مسحوق أساسه النيلة الصبغية المستخرجة من نباتات النيل (جنس Indigofera). تُخمَّر الأوراق لتحرير الصبغة الزرقاء التي تُجفف كتلاً ثم تُطحن مسحوقاً ناعماً. وفي المغرب تُتداول في الجنوب حول زاكورة وطرق الصحراء، وترتبط بتقاليد الطوارق والصحراء.",
              "النيلة الحقيقية زرقاء قوية تصبغ بسهولة. احذروا المساحيق الباهتة جداً أو ذات المظهر الصناعي، واطلبوا الأصل النباتي وتركيبة الدفعة."
            ],
            "image": {
              "src": "/image/moroccan-blue-nila-raw-powder.webp",
              "alt": "مسحوق النيلة الزرقاء الخام"
            },
            "links": [
              {
                "label": "صفحة النيلة الزرقاء",
                "href": "/products/blue-nila-powder/"
              }
            ]
          },
          {
            "id": "use",
            "title": "2. الاستعمال التقليدي",
            "content": [
              "في الحمام تُخلط رشة من النيلة مع الصابون البلدي أو مع قناع الغاسول أو الزبادي، وتوضع على الجسم أو الوجه لبضع دقائق ثم تُشطف. وهي جزء من طقوس التجميل قبل الأعراس وفي المناسبات، وتستعملها المنتجعات لتقديم «حمام أزرق» مميز.",
              "قد يبقى أثر أزرق خفيف على البشرة الجافة جداً ويزول بالصابون والماء الفاتر. ابدأوا دائماً بكمية صغيرة."
            ],
            "image": {
              "src": "/image/blue-nila-powder.webp",
              "alt": "مسحوق النيلة الزرقاء في وعاء"
            },
            "links": [
              {
                "label": "دليل الصابون البلدي",
                "href": "/blog/moroccan-black-soap/"
              },
              {
                "label": "بروتوكول الحمام للمنتجعات",
                "href": "/blog/moroccan-hammam-spa-protocol/"
              }
            ]
          },
          {
            "id": "claims",
            "title": "3. ادعاءات واقعية",
            "content": [
              "كثيراً ما تُسوَّق النيلة على الإنترنت بأنها «مبيضة» أو «مزيلة للبقع». هذه التأثيرات غير مدعومة بأدلة سريرية منشورة، وادعاءات التبييض حساسة أو مقيدة في أسواق كثيرة. وتشترط قوانين الاتحاد الأوروبي دعم كل ادعاء بأدلة كافية وقابلة للتحقق.",
              "العبارات الآمنة تركز على التقاليد: «مستوحاة من طقوس الجمال الصحراوية»، «تضفي لوناً على طقس الحمام»، «تُستعمل مع الصابون البلدي وأقنعة الطين»."
            ],
            "callout": {
              "title": "تجنبوا",
              "text": "«مبيض» أو «يزيل البقع الداكنة» أو «يعالج حب الشباب» أو أي ادعاء طبي."
            }
          },
          {
            "id": "regulatory",
            "title": "4. التحقق التنظيمي",
            "content": [
              "في الاتحاد الأوروبي يجب أن تكون المواد المستعملة لتلوين مستحضرات التجميل مدرجة في ملحق الملونات من لائحة مستحضرات التجميل مع شروط استعمالها. لذا على العلامة التي تستعمل النيلة للونها أن تتأكد مع مقيّم السلامة من الاسم والشروط المسموح بها وأن تدرجها في تقرير السلامة.",
              "ولأسواق أخرى قواعدها الخاصة والصارمة غالباً للملونات. أخبرونا بسوقكم المستهدف قبل الطلب لنقدم معلومات التركيبة المناسبة."
            ],
            "callout": {
              "title": "مسؤولية العلامة",
              "text": "تقييم سلامة المنتج النهائي ووسمه من مسؤولية العلامة التي تطرحه في السوق."
            }
          },
          {
            "id": "ritual",
            "title": "5. إعداد علاج أو منتج «الحمام الأزرق»",
            "content": [
              "أبسط عرض للمنتجعات هو «الحمام الأزرق»: بخار، ثم صابون بلدي ممزوج بقليل من النيلة، فتقشير بالكيسة، ثم قناع الغاسول وزيت الأركان. يمنح اللون العلاج هوية بصرية قوية في الصور وقوائم الخدمات، بينما تبقى الخطوات هي التسلسل المغربي الكلاسيكي الذي يتقنه المعالجون.",
              "وللبيع بالتقسيط تُباع النيلة بكميات صغيرة — من 25 إلى 100 غ — لأن رشة واحدة تكفي في كل مرة. وتندمج جيداً في علبة هدايا موضوعاتية مع الصابون البلدي والكيسة وبطاقة تشرح الطقس. والتعليمات الواضحة أساسية: البدء بكمية صغيرة جداً، وتجنب العينين، والشطف بالصابون إن بقي أثر خفيف.",
              "وإن كنتم تطورون منتجاً بدل بيع المسحوق الخام، فناقشوا التركيبة مبكراً مع مقيّم السلامة، فكمية النيلة ونوع المنتج (يُشطف أو يُترك) والسوق المستهدف كلها تؤثر فيما هو مقبول."
            ],
            "image": {
              "src": "/image/black-soap-eucalyptus-pumice.webp",
              "alt": "طقم حمام بالصابون البلدي وحجر الخفاف"
            },
            "takeaways": [
              "الحمام الأزرق: بخار، صابون مع نيلة، كيسة، قناع، زيت",
              "أحجام صغيرة مع تعليمات واضحة",
              "المنتجات التي تُشطف أسهل تقييماً"
            ]
          },
          {
            "id": "sourcing",
            "title": "6. الجودة والأحجام",
            "content": [
              "اطلبوا الأصل النباتي وحجم الحبيبات والرطوبة والنتائج الميكروبيولوجية للدفعة، واحفظوا النيلة جافة بعيداً عن الضوء في تغليف محكم لأن الرطوبة تسبب التكتل.",
              "نورد النيلة في أكياس محكمة 1 و5 و25 كغ (الحد الأدنى 5 كغ) وفي برطمانات أو أكياس 50–200 غ بعلامتكم ابتداءً من 50 وحدة."
            ],
            "links": [
              {
                "label": "مقارنة الطين والمساحيق",
                "href": "/blog/moroccan-clays-and-powders-compared/"
              },
              {
                "label": "اطلب عرض سعر",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "النيلة الزرقاء — نظرة تجارية",
          "moq": "5 كغ بالجملة / 50 برطماناً بعلامة خاصة",
          "packagingFormats": [
            "أكياس محكمة 1 و5 و25 كغ",
            "برطمانات وأكياس 50–200 غ (علامة خاصة)"
          ],
          "shelfLife": "مكان جاف بعيد عن الضوء؛ انظر وثائق الدفعة",
          "certifications": "وثائق لكل دفعة؛ التحاليل عند الطلب",
          "exportDocs": [
            "البطاقة التقنية",
            "شهادة المنشأ",
            "الفاتورة التجارية",
            "قائمة التعبئة"
          ]
        },
        "faq": [
          {
            "q": "هل تفتح النيلة لون البشرة؟",
            "a": "لا توجد أدلة سريرية منشورة على ذلك، ولا ينبغي استعمال هذا الادعاء."
          },
          {
            "q": "هل تصبغ البشرة بالأزرق؟",
            "a": "قد يبقى أثر خفيف على البشرة الجافة جداً ويزول بالصابون والماء الفاتر."
          },
          {
            "q": "هل النيلة هي صبغة النيلة للشعر؟",
            "a": "كلاهما من نباتات النيل، لكن نيلة الحمام تُحضَّر وتُستعمل بشكل مختلف؛ تحققوا من تركيبة كل دفعة."
          },
          {
            "q": "ما الكمية المناسبة من النيلة؟",
            "a": "رشة فقط — قدر طرف ملعقة صغيرة — في ملعقة من الصابون البلدي أو عجينة القناع. الزيادة لا تحسن الطقس بل تزيد احتمال بقاء أثر مؤقت."
          },
          {
            "q": "هل تُستعمل على الوجه؟",
            "a": "تقليدياً نعم في الأقنعة، مع إبعادها عن العينين واختبار الحساسية والشطف الجيد. وتتبع العلامات خلاصات مقيّم السلامة لمنتجات الوجه."
          },
          {
            "q": "ما الحد الأدنى للطلب؟",
            "a": "5 كغ بالجملة أو 50 برطماناً بعلامة خاصة."
          }
        ]
      },
      "es": {
        "title": "Polvo de nila azul: qué es, cómo se usa en el hammam y qué deben comprobar las marcas",
        "metaTitle": "Nila Azul: Uso Tradicional y Compra a Granel",
        "metaDescription": "Qué es la nila azul marroquí, su uso con jabón negro y mascarillas, declaraciones realistas, normativa de colorantes y formatos a granel o marca propia.",
        "badge": "Guía de polvos botánicos",
        "lead": "La nila azul es un polvo de índigo azul intenso que se vende en los zocos del sur de Marruecos y se usa en el hammam, normalmente mezclado con jabón negro o en mascarillas. Se valora por su color y por su lugar en los rituales de belleza tradicionales. Al ser un colorante, las marcas deben comprobar su situación normativa y mantener declaraciones prudentes.",
        "excerpt": "Polvo de índigo marroquí para rituales de hammam: origen, uso, declaraciones seguras, normativa y formatos.",
        "readTime": "7 min de lectura",
        "date": "Actualizado en diciembre de 2026",
        "author": {
          "name": "Equipo editorial de Moroccan Skin Care",
          "role": "Equipo de producto y abastecimiento",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Qué es la nila"
          },
          {
            "id": "use",
            "title": "Uso tradicional"
          },
          {
            "id": "claims",
            "title": "Declaraciones realistas"
          },
          {
            "id": "regulatory",
            "title": "Comprobaciones normativas"
          },
          {
            "id": "ritual",
            "title": "Crear un tratamiento o producto de «hammam azul»"
          },
          {
            "id": "sourcing",
            "title": "Calidad y formatos"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Qué es la nila",
            "content": [
              "La nila es un polvo a base de índigo obtenido de plantas índigo (género Indigofera). Las hojas se fermentan para liberar el pigmento azul, que se seca en bloques y se muele en polvo fino. En Marruecos se comercializa en el sur, en torno a Zagora y las rutas saharianas, y se asocia a las tradiciones tuareg y saharianas.",
              "La nila auténtica es de un azul intenso que mancha con facilidad. Desconfíe de polvos muy pálidos o de aspecto sintético y pida el origen botánico y la composición del lote."
            ],
            "image": {
              "src": "/image/moroccan-blue-nila-raw-powder.webp",
              "alt": "Polvo de nila azul en bruto"
            },
            "links": [
              {
                "label": "Ficha de la nila azul",
                "href": "/products/blue-nila-powder/"
              }
            ]
          },
          {
            "id": "use",
            "title": "2. Uso tradicional",
            "content": [
              "En el hammam se mezcla una pizca de nila con jabón negro o con una mascarilla de ghassoul o yogur, se aplica unos minutos en el cuerpo o el rostro y se aclara. Forma parte de los rituales de belleza previos a las bodas y de las fiestas. Los spas la usan para ofrecer un «hammam azul» diferenciado.",
              "Puede quedar un leve tono azul en pieles muy secas, que se elimina con jabón y agua tibia. Empiece siempre con poca cantidad."
            ],
            "image": {
              "src": "/image/blue-nila-powder.webp",
              "alt": "Polvo de nila azul en un cuenco"
            },
            "links": [
              {
                "label": "Guía del jabón negro",
                "href": "/blog/moroccan-black-soap/"
              },
              {
                "label": "Protocolo de hammam para spas",
                "href": "/blog/moroccan-hammam-spa-protocol/"
              }
            ]
          },
          {
            "id": "claims",
            "title": "3. Declaraciones realistas",
            "content": [
              "La nila se promociona a menudo en internet como «blanqueadora» o «antimanchas». Estos efectos no están respaldados por evidencia clínica publicada, y las declaraciones de aclarado de la piel son delicadas o están restringidas en muchos mercados. Las normas de la UE exigen que toda declaración se apoye en pruebas adecuadas y verificables.",
              "Las formulaciones seguras se basan en la tradición: «inspirada en los rituales de belleza saharianos», «aporta color a su ritual de hammam», «se usa con jabón negro y mascarillas de arcilla»."
            ],
            "callout": {
              "title": "Evite",
              "text": "«Blanqueadora», «elimina manchas», «trata el acné» o cualquier declaración médica."
            }
          },
          {
            "id": "regulatory",
            "title": "4. Comprobaciones normativas",
            "content": [
              "En la UE, las sustancias usadas para colorear un cosmético deben figurar en el anexo de colorantes del Reglamento de cosméticos, con sus condiciones de uso. Una marca que use la nila por su color debe confirmar con su evaluador de seguridad con qué nombre y condiciones puede emplearla e incluirla en el informe de seguridad.",
              "Otros mercados tienen sus propias normas sobre colorantes, a menudo estrictas. Indíquenos su mercado de destino antes de pedir para facilitarle la información de composición adecuada."
            ],
            "callout": {
              "title": "Responsabilidad de la marca",
              "text": "La evaluación de seguridad y el etiquetado del producto terminado corresponden a la marca que lo comercializa."
            }
          },
          {
            "id": "ritual",
            "title": "5. Crear un tratamiento o producto de «hammam azul»",
            "content": [
              "Para un spa, la oferta más sencilla es un «hammam azul»: vapor, jabón negro mezclado con un poco de nila, exfoliación con kessa y, después, mascarilla de ghassoul y aceite de argán. El color da al tratamiento una identidad visual fuerte en fotos y cartas de servicios, mientras los pasos siguen siendo la secuencia marroquí clásica que los terapeutas ya dominan.",
              "Para la venta al público, la nila se vende en cantidades pequeñas — de 25 a 100 g — porque solo se usa una pizca cada vez. Encaja bien en una caja temática con jabón negro y guante kessa, con una tarjeta que explique el ritual. Las instrucciones claras son esenciales: empezar con muy poca cantidad, evitar los ojos y aclarar con jabón si queda un leve tono.",
              "Si desarrolla un producto en lugar de vender el polvo en bruto, hable pronto de la fórmula con su evaluador de seguridad: la cantidad de nila, el tipo de producto (con o sin aclarado) y el mercado de destino influyen en lo que es aceptable."
            ],
            "image": {
              "src": "/image/black-soap-eucalyptus-pumice.webp",
              "alt": "Set de hammam con jabón negro y piedra pómez"
            },
            "takeaways": [
              "Hammam azul: vapor, jabón + nila, kessa, mascarilla, aceite",
              "Formatos pequeños con instrucciones claras",
              "Los productos con aclarado son más fáciles de evaluar"
            ]
          },
          {
            "id": "sourcing",
            "title": "6. Calidad y formatos",
            "content": [
              "Pida el origen botánico, la granulometría, la humedad y los resultados microbiológicos del lote. Conserve la nila seca y protegida de la luz en envase sellado; la humedad forma grumos.",
              "Suministramos nila en bolsas selladas de 1, 5 y 25 kg (mínimo 5 kg) y en tarros o bolsas de 50–200 g con su marca desde 50 unidades."
            ],
            "links": [
              {
                "label": "Arcillas y polvos comparados",
                "href": "/blog/moroccan-clays-and-powders-compared/"
              },
              {
                "label": "Solicitar presupuesto",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Nila azul: resumen comercial",
          "moq": "5 kg a granel / 50 tarros en marca propia",
          "packagingFormats": [
            "Bolsas selladas de 1, 5 y 25 kg",
            "Tarros y bolsas de 50–200 g (marca propia)"
          ],
          "shelfLife": "Seco y protegido de la luz; ver documentos del lote",
          "certifications": "Documentación por lote; análisis bajo petición",
          "exportDocs": [
            "Ficha técnica",
            "Certificado de origen",
            "Factura comercial",
            "Lista de embalaje"
          ]
        },
        "faq": [
          {
            "q": "¿La nila aclara la piel?",
            "a": "No hay evidencia clínica publicada que lo demuestre y no debe hacerse esa declaración."
          },
          {
            "q": "¿Tiñe la piel de azul?",
            "a": "Puede quedar un leve tono en pieles muy secas que se elimina con jabón y agua tibia."
          },
          {
            "q": "¿La nila es lo mismo que el índigo para el cabello?",
            "a": "Ambos proceden de plantas índigo, pero la nila del hammam se prepara y se usa de forma distinta; compruebe la composición de cada lote."
          },
          {
            "q": "¿Cuánta nila hay que usar?",
            "a": "Solo una pizca — más o menos la punta de una cucharadita — en una cucharada de jabón negro o pasta de mascarilla. Más cantidad no mejora el ritual y aumenta la posibilidad de un tono pasajero."
          },
          {
            "q": "¿Se puede usar en la cara?",
            "a": "Tradicionalmente sí, en mascarillas, pero lejos de los ojos, con prueba previa y buen aclarado. Las marcas deben seguir las conclusiones de su evaluador para productos faciales."
          },
          {
            "q": "¿Cuál es el pedido mínimo?",
            "a": "5 kg a granel o 50 tarros en marca propia."
          }
        ]
      }
    },
    {
      "slug": "aker-fassi-powder",
      "category": "botanical-powders",
      "image": "/image/aker-fassi-powder.webp",
      "productSlug": "aker-fassi-powder",
      "readTime": "7 min read",
      "date": "2026-10-28",
      "updated": "2026-12-08",
      "relatedArticles": [
        "blue-nila-powder",
        "moroccan-clays-and-powders-compared",
        "moroccan-hammam-spa-protocol"
      ],
      "references": [
        {
          "title": "Anthocyanin pigments of corn poppy (Papaver rhoeas) petals — Studia UBB Chemia",
          "url": "https://studia.reviste.ubbcluj.ro/index.php/chemia/article/view/8012"
        },
        {
          "title": "Papaver rhoeas — phytochemical study (MDPI)",
          "url": "https://mdpi.com/2037-0164/16/3/99"
        },
        {
          "title": "Regulation (EC) No 1223/2009 — Annexes incl. colourants (legislation.gov.uk)",
          "url": "https://legislation.gov.uk/eur/2009/1223/contents/2020-05-01"
        },
        {
          "title": "Commission Regulation (EU) No 655/2013 — common criteria for cosmetic claims",
          "url": "https://eur-lex.europa.eu/eli/reg/2013/655/oj"
        }
      ],
      "en": {
        "title": "Aker Fassi: Morocco's Traditional Lip and Cheek Tint Explained",
        "metaTitle": "Aker Fassi Guide: Traditional Natural Tint & Bulk Supply",
        "metaDescription": "What aker fassi is, how the poppy-and-pomegranate tint from Fez is made and used, colourant rules for lips and cheeks, and bulk or private label formats.",
        "badge": "Botanical Powder Guide",
        "lead": "Aker fassi ('the colour of Fez') is a traditional Moroccan tint made from dried red poppy petals and pomegranate peel. Sold as a powder or soaked into small terracotta pots, it is moistened and dabbed on the lips and cheeks for a natural rosy colour. This guide explains its origin, how to use it and the regulatory checks needed before selling it as a lip or cheek product.",
        "excerpt": "The poppy-and-pomegranate tint from Fez: tradition, use, colourant rules and formats.",
        "readTime": "7 min read",
        "date": "Updated December 2026",
        "author": {
          "name": "Moroccan Skin Care Editorial Team",
          "role": "Product & Sourcing Team",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "What aker fassi is"
          },
          {
            "id": "use",
            "title": "How it is used"
          },
          {
            "id": "colour",
            "title": "Where the colour comes from"
          },
          {
            "id": "regulatory",
            "title": "Regulatory checks for lips and cheeks"
          },
          {
            "id": "products",
            "title": "Product ideas and storytelling"
          },
          {
            "id": "sourcing",
            "title": "Formats and ordering"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. What aker fassi is",
            "content": [
              "Aker fassi is associated with Fez, where it has long been prepared by herbalists and sold in the medina. The main ingredients are petals of wild red poppy and pomegranate peel, dried in the sun and ground. Traditionally the powder was also soaked into the inside of small glazed clay pots, which are rubbed with a wet finger to release the colour.",
              "It belongs to the same family of Moroccan beauty traditions as kohl, black soap and ghassoul, and is often included in gift sets and hammam boxes."
            ],
            "image": {
              "src": "/image/moroccan-aker-fassi-clay-pot.webp",
              "alt": "Traditional aker fassi clay pot"
            },
            "links": [
              {
                "label": "Aker fassi product page",
                "href": "/products/aker-fassi-powder/"
              }
            ]
          },
          {
            "id": "use",
            "title": "2. How it is used",
            "content": [
              "Moisten a fingertip or small brush with water, rub it on the powder or inside the pot, and dab onto the lips or cheeks. Build the colour gradually; it gives a translucent rosy-red stain rather than an opaque lipstick finish. It can also be mixed with a little argan oil or a neutral balm.",
              "Some users add a pinch to a clay mask for a warm-toned mask. Patch-test before first use and avoid irritated or cracked lips."
            ],
            "image": {
              "src": "/image/aker-fassi-powder.webp",
              "alt": "Aker fassi powder"
            },
            "links": [
              {
                "label": "Cosmetic argan oil",
                "href": "/blog/cosmetic-argan-oil/"
              }
            ]
          },
          {
            "id": "colour",
            "title": "3. Where the colour comes from",
            "content": [
              "Red poppy petals contain anthocyanin pigments, the same family of compounds that colours many red and purple flowers and fruits. Studies of corn poppy (Papaver rhoeas) petals have identified cyanidin-based anthocyanins as the main colouring compounds. Pomegranate peel contributes tannins and a warmer tone.",
              "Anthocyanins are sensitive to light, humidity and pH, so the shade can vary slightly between batches and fades if stored badly. Keep the product dry and away from light."
            ],
            "takeaways": [
              "Colour from poppy anthocyanins",
              "Pomegranate peel adds warmth",
              "Natural shade varies slightly between batches"
            ]
          },
          {
            "id": "regulatory",
            "title": "4. Regulatory checks for lips and cheeks",
            "content": [
              "When a product is applied to colour the lips or cheeks, its colouring ingredients are regulated as colourants. In the EU, colourants must appear in the dedicated annex of the Cosmetics Regulation, with conditions that can differ for products used near the mouth. A brand must confirm, with a qualified safety assessor, how aker fassi can be named and used and include it in the product safety report.",
              "Other markets — the US in particular — have their own strict colour-additive rules. Tell us your target market so we can provide composition details for your assessor."
            ],
            "callout": {
              "title": "Before launch",
              "text": "Have the finished lip or cheek product assessed for your market. Do not describe it as 'chemical-free' or make medical claims."
            }
          },
          {
            "id": "products",
            "title": "5. Product ideas and storytelling",
            "content": [
              "The traditional clay pot is itself a product: small, giftable and instantly recognisable as Moroccan. Hotels and riads use it as a premium amenity, and concept stores sell it alongside kohl containers, argan oil and black soap. A short card explaining how women in Fez have used it for generations gives the object its meaning.",
              "For formulators, aker fassi powder can be dispersed into a lip balm or cheek balm base made with argan oil and plant waxes. Because the colour is natural and translucent, the finished product gives a soft 'your lips but better' tint rather than a strong colour. Shade consistency is the main technical challenge; blending lots and recording a reference colour for each batch helps.",
              "Whatever the format, the story should stay factual: a traditional tint from Fez, made from poppy petals and pomegranate peel, used for generations. That is a stronger message than vague promises."
            ],
            "image": {
              "src": "/image/moroccan-aker-fassi-clay-pot.webp",
              "alt": "Aker fassi pot as a gift item"
            },
            "takeaways": [
              "Clay pots work as gifts and amenities",
              "Powder suits tinted balms",
              "Record a reference shade per batch"
            ]
          },
          {
            "id": "sourcing",
            "title": "6. Formats and ordering",
            "content": [
              "We supply aker fassi as powder in sealed light-proof containers of 500 g to 5 kg (minimum 1 kg), in traditional glazed clay pots, and in small retail pots of 10–50 g with your label from 50 units.",
              "Clay pots are popular for gift sets and hotel amenities; powder suits formulators who want to incorporate it into balms."
            ],
            "links": [
              {
                "label": "Clays and powders compared",
                "href": "/blog/moroccan-clays-and-powders-compared/"
              },
              {
                "label": "Private label service",
                "href": "/private-label/"
              },
              {
                "label": "Request a quote",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Aker Fassi — Commercial Overview",
          "moq": "1 kg bulk / 50 units private label",
          "packagingFormats": [
            "Sealed containers 500 g – 5 kg",
            "Traditional glazed clay pots",
            "Retail pots 10–50 g (private label)"
          ],
          "shelfLife": "Keep dry and away from light; see batch documents",
          "certifications": "Batch documentation; composition details on request",
          "exportDocs": [
            "Product specification",
            "Certificate of Origin",
            "Commercial invoice",
            "Packing list"
          ]
        },
        "faq": [
          {
            "q": "What is aker fassi made of?",
            "a": "Traditionally dried red poppy petals and pomegranate peel, ground into a powder."
          },
          {
            "q": "Can I sell it as a lipstick?",
            "a": "Only after your safety assessor confirms its colourant status and use conditions for lip products in your market."
          },
          {
            "q": "Why does the shade vary?",
            "a": "Its natural pigments vary with harvest and are sensitive to light and humidity."
          },
          {
            "q": "How long does the colour last on the lips?",
            "a": "As a natural stain it fades gradually with eating and drinking, usually faster than a long-wear lipstick. Reapply as needed."
          },
          {
            "q": "How should aker fassi be stored?",
            "a": "Dry, closed and away from light. Humidity and sunlight fade the natural pigments."
          },
          {
            "q": "What is the minimum order?",
            "a": "1 kg of powder in bulk or 50 units in private label."
          }
        ]
      },
      "fr": {
        "title": "Aker Fassi : le Rouge Traditionnel Marocain pour Lèvres et Joues",
        "metaTitle": "Aker Fassi : Teinte Naturelle Traditionnelle et Vrac",
        "metaDescription": "Ce qu'est l'aker fassi, comment cette teinte de coquelicot et grenade de Fès est fabriquée et utilisée, la réglementation des colorants et le vrac.",
        "badge": "Guide des Poudres",
        "lead": "L'aker fassi (« le rouge de Fès ») est une teinte traditionnelle marocaine à base de pétales de coquelicot séchés et d'écorce de grenade. Vendu en poudre ou imprégné dans de petits pots en terre cuite, il s'humidifie et se tapote sur les lèvres et les joues pour une couleur rosée naturelle. Ce guide explique son origine, son usage et les vérifications réglementaires avant de le vendre comme produit lèvres ou joues.",
        "excerpt": "La teinte de coquelicot et grenade de Fès : tradition, usage, règles colorants et formats.",
        "readTime": "7 min de lecture",
        "date": "Mis à jour en décembre 2026",
        "author": {
          "name": "Équipe éditoriale Moroccan Skin Care",
          "role": "Équipe produit et sourcing",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Qu'est-ce que l'aker fassi"
          },
          {
            "id": "use",
            "title": "Utilisation"
          },
          {
            "id": "colour",
            "title": "D'où vient la couleur"
          },
          {
            "id": "regulatory",
            "title": "Réglementation lèvres et joues"
          },
          {
            "id": "products",
            "title": "Idées produits et storytelling"
          },
          {
            "id": "sourcing",
            "title": "Formats et commande"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Qu'est-ce que l'aker fassi",
            "content": [
              "L'aker fassi est associé à Fès, où les herboristes de la médina le préparent depuis longtemps. Ses ingrédients principaux sont les pétales de coquelicot sauvage et l'écorce de grenade, séchés au soleil puis moulus. Traditionnellement, la poudre était aussi imprégnée à l'intérieur de petits pots en terre vernissée, que l'on frotte du doigt mouillé pour libérer la couleur.",
              "Il appartient à la même famille de traditions de beauté que le khôl, le savon noir et le ghassoul, et figure souvent dans les coffrets cadeaux et box hammam."
            ],
            "image": {
              "src": "/image/moroccan-aker-fassi-clay-pot.webp",
              "alt": "Pot traditionnel d'aker fassi en terre"
            },
            "links": [
              {
                "label": "Fiche aker fassi",
                "href": "/products/aker-fassi-powder/"
              }
            ]
          },
          {
            "id": "use",
            "title": "2. Utilisation",
            "content": [
              "Humidifiez le bout du doigt ou un petit pinceau, frottez la poudre ou l'intérieur du pot, puis tapotez sur les lèvres ou les joues. Construisez la couleur progressivement : on obtient une teinte rosée translucide, pas un fini rouge à lèvres opaque. On peut aussi le mélanger à un peu d'huile d'argan ou à un baume neutre.",
              "Certains en ajoutent une pincée dans un masque d'argile. Faites un test avant la première utilisation et évitez les lèvres irritées ou gercées."
            ],
            "image": {
              "src": "/image/aker-fassi-powder.webp",
              "alt": "Poudre d'aker fassi"
            },
            "links": [
              {
                "label": "Huile d'argan cosmétique",
                "href": "/blog/cosmetic-argan-oil/"
              }
            ]
          },
          {
            "id": "colour",
            "title": "3. D'où vient la couleur",
            "content": [
              "Les pétales de coquelicot contiennent des anthocyanes, la famille de pigments qui colore de nombreuses fleurs et fruits rouges et violets. Les études sur les pétales de Papaver rhoeas identifient des anthocyanes à base de cyanidine comme principaux colorants. L'écorce de grenade apporte des tanins et une nuance plus chaude.",
              "Les anthocyanes sont sensibles à la lumière, à l'humidité et au pH : la teinte peut donc varier légèrement selon les lots et pâlir si le stockage est mauvais. Conservez au sec et à l'abri de la lumière."
            ],
            "takeaways": [
              "Couleur issue des anthocyanes du coquelicot",
              "La grenade réchauffe la nuance",
              "Légère variation naturelle entre lots"
            ]
          },
          {
            "id": "regulatory",
            "title": "4. Réglementation lèvres et joues",
            "content": [
              "Lorsqu'un produit sert à colorer les lèvres ou les joues, ses ingrédients colorants sont réglementés comme colorants. Dans l'UE, ils doivent figurer à l'annexe dédiée du règlement cosmétique, avec des conditions qui peuvent différer pour les produits appliqués près de la bouche. La marque doit confirmer avec un évaluateur de sécurité qualifié la dénomination et les conditions d'emploi de l'aker fassi.",
              "D'autres marchés, notamment les États-Unis, ont leurs propres règles strictes. Indiquez-nous votre marché cible afin que nous fournissions les informations de composition à votre évaluateur."
            ],
            "callout": {
              "title": "Avant lancement",
              "text": "Faites évaluer le produit fini pour votre marché. Évitez « sans chimie » et toute allégation médicale."
            }
          },
          {
            "id": "products",
            "title": "5. Idées produits et storytelling",
            "content": [
              "Le pot en terre traditionnel est en soi un produit : petit, facile à offrir et immédiatement identifiable comme marocain. Hôtels et riads l'utilisent comme attention haut de gamme, et les concept stores le vendent à côté des pots de khôl, de l'huile d'argan et du savon noir. Une petite carte expliquant comment les femmes de Fès l'utilisent depuis des générations lui donne tout son sens.",
              "Pour les formulateurs, la poudre d'aker fassi peut être dispersée dans une base de baume lèvres ou joues à l'huile d'argan et aux cires végétales. Couleur naturelle et translucide, elle donne une teinte douce « lèvres naturelles en mieux » plutôt qu'une couleur forte. La régularité de teinte est le principal défi ; assembler les lots et consigner une teinte de référence par lot aide.",
              "Quel que soit le format, le récit doit rester factuel : une teinte traditionnelle de Fès, faite de pétales de coquelicot et d'écorce de grenade, utilisée depuis des générations. C'est un message plus fort que des promesses vagues."
            ],
            "image": {
              "src": "/image/moroccan-aker-fassi-clay-pot.webp",
              "alt": "Pot d'aker fassi en cadeau"
            },
            "takeaways": [
              "Pots en terre : cadeaux et hôtellerie",
              "Poudre adaptée aux baumes teintés",
              "Teinte de référence par lot"
            ]
          },
          {
            "id": "sourcing",
            "title": "6. Formats et commande",
            "content": [
              "Nous fournissons l'aker fassi en poudre en contenants scellés opaques de 500 g à 5 kg (minimum 1 kg), en pots traditionnels en terre vernissée et en petits pots de 10 à 50 g à votre marque dès 50 unités.",
              "Les pots en terre sont appréciés pour les coffrets et l'hôtellerie ; la poudre convient aux formulateurs qui l'intègrent dans des baumes."
            ],
            "links": [
              {
                "label": "Comparatif argiles et poudres",
                "href": "/blog/moroccan-clays-and-powders-compared/"
              },
              {
                "label": "Service marque blanche",
                "href": "/private-label/"
              },
              {
                "label": "Demander un devis",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Aker Fassi — Synthèse Commerciale",
          "moq": "1 kg en vrac / 50 unités en marque blanche",
          "packagingFormats": [
            "Contenants scellés 500 g – 5 kg",
            "Pots traditionnels en terre vernissée",
            "Petits pots 10–50 g (marque blanche)"
          ],
          "shelfLife": "Au sec, à l'abri de la lumière ; voir documents du lot",
          "certifications": "Documentation par lot ; composition sur demande",
          "exportDocs": [
            "Fiche technique",
            "Certificat d'Origine",
            "Facture commerciale",
            "Liste de colisage"
          ]
        },
        "faq": [
          {
            "q": "De quoi est composé l'aker fassi ?",
            "a": "Traditionnellement de pétales de coquelicot et d'écorce de grenade séchés et moulus."
          },
          {
            "q": "Peut-on le vendre comme rouge à lèvres ?",
            "a": "Seulement après confirmation par votre évaluateur de son statut de colorant et de ses conditions d'emploi pour les lèvres dans votre marché."
          },
          {
            "q": "Pourquoi la teinte varie-t-elle ?",
            "a": "Ses pigments naturels varient selon la récolte et sont sensibles à la lumière et à l'humidité."
          },
          {
            "q": "Combien de temps la couleur tient-elle sur les lèvres ?",
            "a": "Teinte naturelle, elle s'estompe progressivement en mangeant et en buvant, généralement plus vite qu'un rouge longue tenue. Réappliquez au besoin."
          },
          {
            "q": "Comment conserver l'aker fassi ?",
            "a": "Au sec, fermé, à l'abri de la lumière : l'humidité et le soleil font pâlir les pigments naturels."
          },
          {
            "q": "Quel est le minimum de commande ?",
            "a": "1 kg de poudre en vrac ou 50 unités en marque blanche."
          }
        ]
      },
      "ar": {
        "title": "العكر الفاسي: الصبغة المغربية التقليدية للشفاه والخدود",
        "metaTitle": "دليل العكر الفاسي: صبغة طبيعية تقليدية والتوريد بالجملة",
        "metaDescription": "ما هو العكر الفاسي، وكيف تُصنع صبغة شقائق النعمان والرمان الفاسية وتُستعمل، وقواعد الملونات للشفاه والخدود، والأحجام بالجملة أو بعلامة خاصة.",
        "badge": "دليل المساحيق النباتية",
        "lead": "العكر الفاسي صبغة مغربية تقليدية تُصنع من بتلات شقائق النعمان المجففة وقشر الرمان. يُباع مسحوقاً أو مشرباً في أوانٍ فخارية صغيرة، ويُبلل ويُربت به على الشفاه والخدود للون وردي طبيعي. يشرح هذا الدليل أصله واستعماله والتحقق التنظيمي اللازم قبل بيعه كمنتج للشفاه أو الخدود.",
        "excerpt": "صبغة شقائق النعمان والرمان من فاس: التقاليد والاستعمال وقواعد الملونات والأحجام.",
        "readTime": "7 دقائق قراءة",
        "date": "حُدّث في دجنبر 2026",
        "author": {
          "name": "فريق تحرير Moroccan Skin Care",
          "role": "فريق المنتجات والتوريد",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "ما هو العكر الفاسي"
          },
          {
            "id": "use",
            "title": "طريقة الاستعمال"
          },
          {
            "id": "colour",
            "title": "مصدر اللون"
          },
          {
            "id": "regulatory",
            "title": "التنظيم للشفاه والخدود"
          },
          {
            "id": "products",
            "title": "أفكار المنتجات وسرد القصة"
          },
          {
            "id": "sourcing",
            "title": "الأحجام والطلب"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. ما هو العكر الفاسي",
            "content": [
              "يرتبط العكر الفاسي بمدينة فاس حيث يحضّره العشابون في المدينة القديمة منذ زمن طويل. مكوناته الأساسية بتلات شقائق النعمان البرية وقشر الرمان، تُجفف في الشمس ثم تُطحن. وتقليدياً كان المسحوق يُشرَّب داخل أوانٍ فخارية مزججة صغيرة تُفرك بإصبع مبلل لاستخراج اللون.",
              "وهو من عائلة تقاليد الجمال المغربية نفسها التي تضم الكحل والصابون البلدي والغاسول، ويُدرج كثيراً في علب الهدايا وصناديق الحمام."
            ],
            "image": {
              "src": "/image/moroccan-aker-fassi-clay-pot.webp",
              "alt": "إناء فخاري تقليدي للعكر الفاسي"
            },
            "links": [
              {
                "label": "صفحة العكر الفاسي",
                "href": "/products/aker-fassi-powder/"
              }
            ]
          },
          {
            "id": "use",
            "title": "2. طريقة الاستعمال",
            "content": [
              "بللوا طرف الإصبع أو فرشاة صغيرة بالماء، وافركوا المسحوق أو داخل الإناء، ثم ربتوا على الشفاه أو الخدود. ابنوا اللون تدريجياً فهو يعطي صبغة وردية شفافة لا لمسة أحمر شفاه معتمة. ويمكن مزجه بقليل من زيت الأركان أو مرهم محايد.",
              "يضيف البعض رشة منه إلى قناع الطين. اختبروا الحساسية قبل أول استعمال وتجنبوا الشفاه المتهيجة أو المتشققة."
            ],
            "image": {
              "src": "/image/aker-fassi-powder.webp",
              "alt": "مسحوق العكر الفاسي"
            },
            "links": [
              {
                "label": "زيت الأركان التجميلي",
                "href": "/blog/cosmetic-argan-oil/"
              }
            ]
          },
          {
            "id": "colour",
            "title": "3. مصدر اللون",
            "content": [
              "تحتوي بتلات شقائق النعمان على صبغات الأنثوسيانين، وهي العائلة التي تلوّن كثيراً من الأزهار والثمار الحمراء والبنفسجية. وقد حددت دراسات بتلات Papaver rhoeas أنثوسيانينات مشتقة من السيانيدين كمركبات تلوين رئيسية، بينما يضيف قشر الرمان التانينات ودرجة أدفأ.",
              "الأنثوسيانينات حساسة للضوء والرطوبة ودرجة الحموضة، لذا قد يختلف اللون قليلاً بين الدفعات ويبهت إذا سيء تخزينه. احفظوه جافاً بعيداً عن الضوء."
            ],
            "takeaways": [
              "اللون من أنثوسيانين شقائق النعمان",
              "الرمان يدفّئ الدرجة",
              "اختلاف طبيعي طفيف بين الدفعات"
            ]
          },
          {
            "id": "regulatory",
            "title": "4. التنظيم للشفاه والخدود",
            "content": [
              "حين يُستعمل منتج لتلوين الشفاه أو الخدود، تُعامل مكوناته الملونة كملونات. في الاتحاد الأوروبي يجب أن تكون مدرجة في الملحق المخصص من لائحة مستحضرات التجميل، بشروط قد تختلف للمنتجات القريبة من الفم. على العلامة التأكد مع مقيّم سلامة مؤهل من تسمية العكر الفاسي وشروط استعماله.",
              "ولأسواق أخرى، خاصة الولايات المتحدة، قواعد صارمة خاصة بها. أخبرونا بسوقكم المستهدف لنقدم معلومات التركيبة لمقيّمكم."
            ],
            "callout": {
              "title": "قبل الإطلاق",
              "text": "قيّموا المنتج النهائي لسوقكم، وتجنبوا عبارة «خالٍ من الكيماويات» وأي ادعاء طبي."
            }
          },
          {
            "id": "products",
            "title": "5. أفكار المنتجات وسرد القصة",
            "content": [
              "الإناء الفخاري التقليدي منتج قائم بذاته: صغير وسهل الإهداء ويُعرف فوراً بأنه مغربي. تستعمله الفنادق والرياضات هدية ترحيب فاخرة، وتبيعه المتاجر المتخصصة بجانب المكاحل وزيت الأركان والصابون البلدي. وبطاقة صغيرة تشرح كيف استعملته نساء فاس عبر الأجيال تمنحه معناه.",
              "أما المصنعون فيمكنهم توزيع مسحوق العكر الفاسي في قاعدة مرهم للشفاه أو الخدود من زيت الأركان والشموع النباتية. ولأن لونه طبيعي وشفاف، يعطي المنتج النهائي صبغة ناعمة تُبرز اللون الطبيعي لا لوناً قوياً. ويبقى ثبات الدرجة التحدي التقني الأبرز؛ ويساعد خلط الدفعات وتسجيل درجة مرجعية لكل دفعة.",
              "ومهما كان الشكل، يجب أن تبقى القصة واقعية: صبغة تقليدية من فاس مصنوعة من بتلات شقائق النعمان وقشر الرمان ومستعملة منذ أجيال. وهذه رسالة أقوى من الوعود المبهمة."
            ],
            "image": {
              "src": "/image/moroccan-aker-fassi-clay-pot.webp",
              "alt": "إناء العكر الفاسي كهدية"
            },
            "takeaways": [
              "الأواني الفخارية للهدايا والفنادق",
              "المسحوق مناسب للمراهم الملونة",
              "درجة مرجعية لكل دفعة"
            ]
          },
          {
            "id": "sourcing",
            "title": "6. الأحجام والطلب",
            "content": [
              "نورد العكر الفاسي مسحوقاً في عبوات محكمة معتمة من 500 غ إلى 5 كغ (الحد الأدنى 1 كغ)، وفي أوانٍ فخارية مزججة تقليدية، وفي علب صغيرة 10–50 غ بعلامتكم ابتداءً من 50 وحدة.",
              "تحظى الأواني الفخارية بإقبال في علب الهدايا والفنادق، أما المسحوق فيناسب المصنعين الذين يدمجونه في المراهم."
            ],
            "links": [
              {
                "label": "مقارنة الطين والمساحيق",
                "href": "/blog/moroccan-clays-and-powders-compared/"
              },
              {
                "label": "خدمة العلامة الخاصة",
                "href": "/private-label/"
              },
              {
                "label": "اطلب عرض سعر",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "العكر الفاسي — نظرة تجارية",
          "moq": "1 كغ بالجملة / 50 وحدة بعلامة خاصة",
          "packagingFormats": [
            "عبوات محكمة 500 غ – 5 كغ",
            "أوانٍ فخارية مزججة تقليدية",
            "علب صغيرة 10–50 غ (علامة خاصة)"
          ],
          "shelfLife": "مكان جاف بعيد عن الضوء؛ انظر وثائق الدفعة",
          "certifications": "وثائق لكل دفعة؛ التركيبة عند الطلب",
          "exportDocs": [
            "البطاقة التقنية",
            "شهادة المنشأ",
            "الفاتورة التجارية",
            "قائمة التعبئة"
          ]
        },
        "faq": [
          {
            "q": "مم يتكون العكر الفاسي؟",
            "a": "تقليدياً من بتلات شقائق النعمان وقشر الرمان المجففة والمطحونة."
          },
          {
            "q": "هل يمكن بيعه كأحمر شفاه؟",
            "a": "فقط بعد أن يؤكد مقيّم السلامة وضعه كملون وشروط استعماله للشفاه في سوقكم."
          },
          {
            "q": "لماذا يختلف اللون؟",
            "a": "صبغاته الطبيعية تتغير حسب المحصول وتتأثر بالضوء والرطوبة."
          },
          {
            "q": "كم يدوم اللون على الشفاه؟",
            "a": "بوصفه صبغة طبيعية يبهت تدريجياً مع الأكل والشرب، وعادة أسرع من أحمر الشفاه طويل الثبات. أعيدوا وضعه عند الحاجة."
          },
          {
            "q": "كيف يُحفظ العكر الفاسي؟",
            "a": "جافاً ومغلقاً وبعيداً عن الضوء، فالرطوبة والشمس تُبهتان الصبغات الطبيعية."
          },
          {
            "q": "ما الحد الأدنى للطلب؟",
            "a": "1 كغ من المسحوق بالجملة أو 50 وحدة بعلامة خاصة."
          }
        ]
      },
      "es": {
        "title": "Aker fassi: el tinte tradicional marroquí para labios y mejillas",
        "metaTitle": "Aker Fassi: Tinte Natural Tradicional y Venta a Granel",
        "metaDescription": "Qué es el aker fassi, cómo se elabora y usa este tinte de amapola y granada de Fez, la normativa de colorantes para labios y mejillas, y formatos a granel.",
        "badge": "Guía de polvos botánicos",
        "lead": "El aker fassi («el color de Fez») es un tinte tradicional marroquí elaborado con pétalos de amapola secos y piel de granada. Se vende en polvo o impregnado en pequeños cuencos de barro, y se humedece y aplica a toques en labios y mejillas para un color rosado natural. Esta guía explica su origen, su uso y las comprobaciones normativas necesarias antes de venderlo como producto de labios o mejillas.",
        "excerpt": "El tinte de amapola y granada de Fez: tradición, uso, normas de colorantes y formatos.",
        "readTime": "7 min de lectura",
        "date": "Actualizado en diciembre de 2026",
        "author": {
          "name": "Equipo editorial de Moroccan Skin Care",
          "role": "Equipo de producto y abastecimiento",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Qué es el aker fassi"
          },
          {
            "id": "use",
            "title": "Cómo se usa"
          },
          {
            "id": "colour",
            "title": "De dónde viene el color"
          },
          {
            "id": "regulatory",
            "title": "Normativa para labios y mejillas"
          },
          {
            "id": "products",
            "title": "Ideas de producto y relato"
          },
          {
            "id": "sourcing",
            "title": "Formatos y pedidos"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Qué es el aker fassi",
            "content": [
              "El aker fassi se asocia a Fez, donde los herbolarios de la medina lo preparan desde hace mucho tiempo. Sus ingredientes principales son pétalos de amapola silvestre y piel de granada, secados al sol y molidos. Tradicionalmente, el polvo también se impregnaba en el interior de pequeños cuencos de barro vidriado, que se frotan con un dedo húmedo para liberar el color.",
              "Pertenece a la misma familia de tradiciones de belleza que el kohl, el jabón negro y el ghassoul, y suele incluirse en cajas regalo y kits de hammam."
            ],
            "image": {
              "src": "/image/moroccan-aker-fassi-clay-pot.webp",
              "alt": "Cuenco tradicional de barro con aker fassi"
            },
            "links": [
              {
                "label": "Ficha del aker fassi",
                "href": "/products/aker-fassi-powder/"
              }
            ]
          },
          {
            "id": "use",
            "title": "2. Cómo se usa",
            "content": [
              "Humedezca la yema del dedo o un pincel pequeño, frote el polvo o el interior del cuenco y aplique a toques sobre labios o mejillas. Construya el color poco a poco: da un tono rosado translúcido, no el acabado opaco de un pintalabios. También puede mezclarse con un poco de aceite de argán o un bálsamo neutro.",
              "Algunas personas añaden una pizca a una mascarilla de arcilla. Haga una prueba antes del primer uso y evite los labios irritados o agrietados."
            ],
            "image": {
              "src": "/image/aker-fassi-powder.webp",
              "alt": "Polvo de aker fassi"
            },
            "links": [
              {
                "label": "Aceite de argán cosmético",
                "href": "/blog/cosmetic-argan-oil/"
              }
            ]
          },
          {
            "id": "colour",
            "title": "3. De dónde viene el color",
            "content": [
              "Los pétalos de amapola contienen antocianinas, la familia de pigmentos que colorea muchas flores y frutas rojas y moradas. Los estudios sobre pétalos de Papaver rhoeas identifican antocianinas derivadas de la cianidina como principales compuestos colorantes. La piel de granada aporta taninos y un matiz más cálido.",
              "Las antocianinas son sensibles a la luz, la humedad y el pH, por lo que el tono puede variar ligeramente entre lotes y apagarse si se almacena mal. Consérvelo seco y protegido de la luz."
            ],
            "takeaways": [
              "Color procedente de las antocianinas de la amapola",
              "La granada calienta el tono",
              "Ligera variación natural entre lotes"
            ]
          },
          {
            "id": "regulatory",
            "title": "4. Normativa para labios y mejillas",
            "content": [
              "Cuando un producto se usa para colorear labios o mejillas, sus ingredientes colorantes se regulan como colorantes. En la UE deben figurar en el anexo correspondiente del Reglamento de cosméticos, con condiciones que pueden ser distintas para productos usados cerca de la boca. La marca debe confirmar con un evaluador de seguridad cualificado la denominación y condiciones de uso del aker fassi.",
              "Otros mercados, en especial EE. UU., tienen sus propias normas estrictas. Indíquenos su mercado de destino para facilitar a su evaluador la información de composición."
            ],
            "callout": {
              "title": "Antes del lanzamiento",
              "text": "Haga evaluar el producto terminado para su mercado. Evite «sin químicos» y cualquier declaración médica."
            }
          },
          {
            "id": "products",
            "title": "5. Ideas de producto y relato",
            "content": [
              "El cuenco de barro tradicional es en sí un producto: pequeño, fácil de regalar y reconocible al instante como marroquí. Hoteles y riads lo usan como detalle premium, y las tiendas concepto lo venden junto a recipientes de kohl, aceite de argán y jabón negro. Una tarjeta breve que explique cómo lo han usado las mujeres de Fez durante generaciones le da sentido.",
              "Para los formuladores, el polvo de aker fassi puede dispersarse en una base de bálsamo de labios o mejillas con aceite de argán y ceras vegetales. Al ser un color natural y translúcido, da un tono suave que realza el color propio en lugar de un color intenso. La regularidad del tono es el principal reto técnico; mezclar lotes y registrar un tono de referencia por lote ayuda.",
              "Sea cual sea el formato, el relato debe ser objetivo: un tinte tradicional de Fez, hecho con pétalos de amapola y piel de granada, usado durante generaciones. Es un mensaje más sólido que las promesas vagas."
            ],
            "image": {
              "src": "/image/moroccan-aker-fassi-clay-pot.webp",
              "alt": "Cuenco de aker fassi como regalo"
            },
            "takeaways": [
              "Cuencos de barro para regalo y hoteles",
              "Polvo adecuado para bálsamos con color",
              "Tono de referencia por lote"
            ]
          },
          {
            "id": "sourcing",
            "title": "6. Formatos y pedidos",
            "content": [
              "Suministramos aker fassi en polvo en envases sellados opacos de 500 g a 5 kg (mínimo 1 kg), en cuencos tradicionales de barro vidriado y en tarros pequeños de 10–50 g con su marca desde 50 unidades.",
              "Los cuencos de barro gustan en cajas regalo y hoteles; el polvo es adecuado para formuladores que lo incorporan en bálsamos."
            ],
            "links": [
              {
                "label": "Arcillas y polvos comparados",
                "href": "/blog/moroccan-clays-and-powders-compared/"
              },
              {
                "label": "Servicio de marca propia",
                "href": "/private-label/"
              },
              {
                "label": "Solicitar presupuesto",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Aker fassi: resumen comercial",
          "moq": "1 kg a granel / 50 unidades en marca propia",
          "packagingFormats": [
            "Envases sellados de 500 g a 5 kg",
            "Cuencos tradicionales de barro vidriado",
            "Tarros pequeños de 10–50 g (marca propia)"
          ],
          "shelfLife": "Seco y protegido de la luz; ver documentos del lote",
          "certifications": "Documentación por lote; composición bajo petición",
          "exportDocs": [
            "Ficha técnica",
            "Certificado de origen",
            "Factura comercial",
            "Lista de embalaje"
          ]
        },
        "faq": [
          {
            "q": "¿De qué está hecho el aker fassi?",
            "a": "Tradicionalmente de pétalos de amapola y piel de granada secos y molidos."
          },
          {
            "q": "¿Puedo venderlo como pintalabios?",
            "a": "Solo después de que su evaluador confirme su estatus como colorante y sus condiciones de uso en labios en su mercado."
          },
          {
            "q": "¿Por qué varía el tono?",
            "a": "Sus pigmentos naturales cambian según la cosecha y son sensibles a la luz y la humedad."
          },
          {
            "q": "¿Cuánto dura el color en los labios?",
            "a": "Como tinte natural se va atenuando al comer y beber, normalmente antes que un labial de larga duración. Vuelva a aplicar cuando lo necesite."
          },
          {
            "q": "¿Cómo se conserva el aker fassi?",
            "a": "Seco, cerrado y protegido de la luz: la humedad y el sol apagan los pigmentos naturales."
          },
          {
            "q": "¿Cuál es el pedido mínimo?",
            "a": "1 kg de polvo a granel o 50 unidades en marca propia."
          }
        ]
      }
    },
    {
      "slug": "tbrima-powder",
      "category": "hammam-cleansers",
      "image": "/image/moroccan-tabrima-herbal-powder.webp",
      "productSlug": "tbrima-powder",
      "readTime": "7 min read",
      "date": "2026-10-30",
      "updated": "2026-12-08",
      "relatedArticles": [
        "moroccan-hammam-spa-protocol",
        "moroccan-black-soap",
        "moroccan-clays-and-powders-compared"
      ],
      "references": [
        {
          "title": "Boskabady MH, et al. Pharmacological effects of Rosa damascena. Iran J Basic Med Sci. 2011",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3586833"
        },
        {
          "title": "Mahboubi M. Rosa damascena as holy ancient herb with novel applications. J Tradit Complement Med. 2016",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4737971/"
        },
        {
          "title": "Commission Regulation (EU) No 655/2013 — common criteria for cosmetic claims",
          "url": "https://eur-lex.europa.eu/eli/reg/2013/655/oj"
        },
        {
          "title": "EUR-Lex summary — Regulation (EC) No 1223/2009 on cosmetic products",
          "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=LEGISSUM:co0013"
        }
      ],
      "en": {
        "title": "Tbrima: The Moroccan Bridal Hammam Herb Blend Explained",
        "metaTitle": "Tbrima Powder Guide: Hammam Herb Blend & Bulk Supply",
        "metaDescription": "What tbrima (tabrima) is, which herbs it contains, how to use it in the hammam, labelling and allergen points for brands, and bulk or private label formats.",
        "badge": "Hammam Essentials",
        "lead": "Tbrima, also written tabrima, is a fine powder of dried aromatic herbs and flowers used in Moroccan hammams — especially in the bridal hammam before a wedding. Mixed with black soap or rose water and massaged over warm skin, it gently polishes and scents the body. Recipes vary by family and region, so brands must work from the exact composition of each lot.",
        "excerpt": "The aromatic herb powder of the Moroccan bridal hammam: ingredients, ritual use, labelling and formats.",
        "readTime": "7 min read",
        "date": "Updated December 2026",
        "author": {
          "name": "Moroccan Skin Care Editorial Team",
          "role": "Product & Sourcing Team",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "What tbrima is"
          },
          {
            "id": "ingredients",
            "title": "Typical ingredients"
          },
          {
            "id": "use",
            "title": "How to use it"
          },
          {
            "id": "labelling",
            "title": "Labelling and allergens"
          },
          {
            "id": "spa",
            "title": "Tbrima in a spa or bridal package"
          },
          {
            "id": "sourcing",
            "title": "Formats and ordering"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. What tbrima is",
            "content": [
              "Tbrima is part of the Moroccan hammam tradition, particularly the hammam that brides attend with family and friends in the days before a wedding. Herbalists in the medinas of Marrakesh and Fez prepare their own blends, sun-drying the plants and grinding them to a fine powder.",
              "Its role is sensory and ritual: it adds a natural herbal scent and a light polishing effect from the fine plant particles. It is not a clay and not a soap; it is used together with them."
            ],
            "image": {
              "src": "/image/moroccan-tabrima-herbal-powder.webp",
              "alt": "Tbrima herbal powder"
            },
            "links": [
              {
                "label": "Tbrima product page",
                "href": "/products/tbrima-powder/"
              }
            ]
          },
          {
            "id": "ingredients",
            "title": "2. Typical ingredients",
            "content": [
              "Blends commonly include rose petals, lavender, rosemary, chamomile and other aromatic herbs; some family recipes include henna leaf, cloves or myrtle. Damask rose, a frequent ingredient, has a long history of use in perfumery and traditional medicine, and has been studied for its aromatic and antioxidant compounds — but these studies concern extracts, not a rinse-off powder blend.",
              "Because the recipe varies, we provide the botanical composition of each lot. This lets your safety assessor and label designer work from the real ingredient list."
            ],
            "image": {
              "src": "/image/dried-rosebuds-petals.webp",
              "alt": "Dried rose petals used in herbal blends"
            },
            "takeaways": [
              "Rose, lavender, rosemary, chamomile and other herbs",
              "Some recipes include henna leaf",
              "Exact composition provided per lot"
            ]
          },
          {
            "id": "use",
            "title": "3. How to use it",
            "content": [
              "Mix 2–3 tablespoons with black soap, water or rose water to form a paste. Massage over warm, damp skin in the hammam or shower and leave 5–10 minutes. Rinse, then use the kessa glove if desired. Once a week is typical.",
              "In a spa protocol, tbrima fits after black soap and before or instead of the ghassoul mask, giving the treatment a signature scent."
            ],
            "links": [
              {
                "label": "Hammam spa protocol",
                "href": "/blog/moroccan-hammam-spa-protocol/"
              },
              {
                "label": "Black soap guide",
                "href": "/blog/moroccan-black-soap/"
              },
              {
                "label": "Rose water",
                "href": "/products/moroccan-rose-water/"
              }
            ],
            "callout": {
              "title": "Precautions",
              "text": "Patch-test first, especially with plant allergies. Avoid the face and eye area. Check for henna leaf if you need a henna-free blend."
            }
          },
          {
            "id": "labelling",
            "title": "4. Labelling and allergens",
            "content": [
              "Each plant in the blend must appear on the ingredient list under its correct name. Aromatic plants naturally contain fragrance compounds; depending on concentrations, some of these may need to be declared as allergens on cosmetic labels in the EU. Your safety assessor will determine this from the composition we provide.",
              "Claims should stay sensory and traditional — 'scents the skin', 'traditional bridal hammam blend', 'leaves skin feeling smooth' — rather than therapeutic."
            ],
            "callout": {
              "title": "Avoid",
              "text": "'Detoxifying', 'anti-cellulite' or any medical claim."
            }
          },
          {
            "id": "spa",
            "title": "5. Tbrima in a spa or bridal package",
            "content": [
              "Bridal hammam packages are a natural fit. A typical sequence is steam, black soap, kessa exfoliation, a tbrima body application, a ghassoul hair and face mask, and argan oil or rose water to finish. The scent of tbrima marks the moment and differentiates the package from a standard scrub.",
              "For group bookings — the bride with family and friends — spas often prepare a large bowl of tbrima paste with rose water and let guests apply it to each other, as in a traditional hammam. Bulk bags make this economical, and the ritual creates a shared experience that guests remember.",
              "In retail, tbrima can be sold as a 'bridal hammam' kit: a pouch of tbrima, a jar of black soap, a kessa glove and a short ritual card. Keep the card practical — quantities, timings and precautions — and avoid promises the products cannot keep."
            ],
            "image": {
              "src": "/image/kessa-exfoliating-glove.webp",
              "alt": "Kessa glove for a bridal hammam kit"
            },
            "takeaways": [
              "Fits bridal and group hammam packages",
              "Prepare fresh paste with rose water",
              "Retail as a kit with a practical ritual card"
            ]
          },
          {
            "id": "sourcing",
            "title": "6. Formats and ordering",
            "content": [
              "We supply tbrima in moisture-proof bags of 5 and 25 kg for spas and repackagers (minimum 5 kg) and in pouches or jars of 150–500 g with your label from 50 units.",
              "Tbrima pairs well with black soap, a kessa glove and rose water in a bridal or 'hammam at home' gift set."
            ],
            "links": [
              {
                "label": "Private label service",
                "href": "/private-label/"
              },
              {
                "label": "Request a quote",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Tbrima — Commercial Overview",
          "moq": "5 kg bulk / 50 units private label",
          "packagingFormats": [
            "Moisture-proof bags 5 kg and 25 kg",
            "Pouches and jars 150–500 g (private label)"
          ],
          "shelfLife": "Keep dry and closed; see batch documents",
          "certifications": "Botanical composition per lot; documents on request",
          "exportDocs": [
            "Product specification with composition",
            "Certificate of Origin",
            "Commercial invoice",
            "Packing list"
          ]
        },
        "faq": [
          {
            "q": "What is tbrima used for?",
            "a": "It is mixed with black soap or rose water in the hammam to scent and gently polish the skin."
          },
          {
            "q": "Does tbrima contain henna?",
            "a": "Some recipes include henna leaf. We provide the composition of each lot."
          },
          {
            "q": "Can it be used on the face?",
            "a": "It is intended for the body; avoid the face and eye area."
          },
          {
            "q": "How long does tbrima keep its scent?",
            "a": "Dried herbs gradually lose their aroma. Kept sealed, dry and away from light, tbrima keeps its scent best; check the date on the batch documents and avoid storing it in a humid hammam."
          },
          {
            "q": "Can tbrima be mixed with ghassoul?",
            "a": "Yes. Some spas combine tbrima with ghassoul and rose water to make a scented body mask in one step."
          },
          {
            "q": "What is the minimum order?",
            "a": "5 kg in bulk or 50 units in private label."
          }
        ]
      },
      "fr": {
        "title": "Tbrima : le Mélange de Plantes du Hammam de la Mariée Marocaine",
        "metaTitle": "Tbrima : Poudre de Plantes pour Hammam et Vrac",
        "metaDescription": "Ce qu'est la tbrima (tabrima), ses plantes, son usage au hammam, l'étiquetage et les allergènes pour les marques, et les formats en vrac ou marque blanche.",
        "badge": "Essentiels du Hammam",
        "lead": "La tbrima, ou tabrima, est une poudre fine de plantes et fleurs aromatiques séchées utilisée dans les hammams marocains, surtout lors du hammam de la mariée. Mélangée au savon noir ou à l'eau de rose et massée sur peau chaude, elle polit doucement et parfume le corps. Les recettes varient selon les familles et les régions : les marques doivent travailler à partir de la composition exacte de chaque lot.",
        "excerpt": "La poudre aromatique du hammam de la mariée : ingrédients, rituel, étiquetage et formats.",
        "readTime": "7 min de lecture",
        "date": "Mis à jour en décembre 2026",
        "author": {
          "name": "Équipe éditoriale Moroccan Skin Care",
          "role": "Équipe produit et sourcing",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Qu'est-ce que la tbrima"
          },
          {
            "id": "ingredients",
            "title": "Ingrédients habituels"
          },
          {
            "id": "use",
            "title": "Utilisation"
          },
          {
            "id": "labelling",
            "title": "Étiquetage et allergènes"
          },
          {
            "id": "spa",
            "title": "La tbrima dans un forfait spa ou mariée"
          },
          {
            "id": "sourcing",
            "title": "Formats et commande"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Qu'est-ce que la tbrima",
            "content": [
              "La tbrima fait partie de la tradition du hammam marocain, en particulier du hammam auquel la mariée se rend avec sa famille et ses amies avant le mariage. Les herboristes des médinas de Marrakech et de Fès préparent leurs propres mélanges, séchant les plantes au soleil avant de les moudre finement.",
              "Son rôle est sensoriel et rituel : elle apporte un parfum végétal naturel et un léger effet polissant grâce aux fines particules. Ce n'est ni une argile ni un savon ; elle s'utilise avec eux."
            ],
            "image": {
              "src": "/image/moroccan-tabrima-herbal-powder.webp",
              "alt": "Poudre de plantes tbrima"
            },
            "links": [
              {
                "label": "Fiche tbrima",
                "href": "/products/tbrima-powder/"
              }
            ]
          },
          {
            "id": "ingredients",
            "title": "2. Ingrédients habituels",
            "content": [
              "Les mélanges comprennent souvent des pétales de rose, de la lavande, du romarin, de la camomille et d'autres plantes aromatiques ; certaines recettes familiales ajoutent feuille de henné, clou de girofle ou myrte. La rose de Damas, ingrédient fréquent, a une longue histoire en parfumerie et en médecine traditionnelle et a été étudiée pour ses composés aromatiques et antioxydants — mais ces études portent sur des extraits, pas sur une poudre rincée.",
              "La recette variant, nous fournissons la composition botanique de chaque lot, afin que votre évaluateur de sécurité et votre graphiste travaillent sur la vraie liste d'ingrédients."
            ],
            "image": {
              "src": "/image/dried-rosebuds-petals.webp",
              "alt": "Pétales de rose séchés pour mélanges de plantes"
            },
            "takeaways": [
              "Rose, lavande, romarin, camomille, autres plantes",
              "Certaines recettes contiennent du henné",
              "Composition exacte fournie par lot"
            ]
          },
          {
            "id": "use",
            "title": "3. Utilisation",
            "content": [
              "Mélangez 2 à 3 cuillères à soupe avec du savon noir, de l'eau ou de l'eau de rose pour former une pâte. Massez sur peau chaude et humide au hammam ou sous la douche et laissez 5 à 10 minutes. Rincez, puis utilisez le gant kessa si souhaité. Une fois par semaine.",
              "Dans un protocole de spa, la tbrima se place après le savon noir, avant ou à la place du masque au ghassoul, et donne au soin un parfum signature."
            ],
            "links": [
              {
                "label": "Protocole hammam pour spa",
                "href": "/blog/moroccan-hammam-spa-protocol/"
              },
              {
                "label": "Guide du savon noir",
                "href": "/blog/moroccan-black-soap/"
              },
              {
                "label": "Eau de rose",
                "href": "/products/moroccan-rose-water/"
              }
            ],
            "callout": {
              "title": "Précautions",
              "text": "Faites un test préalable, surtout en cas d'allergie aux plantes. Évitez le visage et les yeux. Vérifiez la présence de henné si besoin."
            }
          },
          {
            "id": "labelling",
            "title": "4. Étiquetage et allergènes",
            "content": [
              "Chaque plante du mélange doit figurer dans la liste d'ingrédients sous sa dénomination correcte. Les plantes aromatiques contiennent naturellement des composés parfumants ; selon leur concentration, certains doivent être déclarés comme allergènes sur l'étiquette dans l'UE. Votre évaluateur le déterminera à partir de la composition fournie.",
              "Les allégations doivent rester sensorielles et traditionnelles — « parfume la peau », « mélange traditionnel du hammam de la mariée », « laisse la peau douce » — et non thérapeutiques."
            ],
            "callout": {
              "title": "À éviter",
              "text": "« Détoxifiant », « anti-cellulite » ou toute allégation médicale."
            }
          },
          {
            "id": "spa",
            "title": "5. La tbrima dans un forfait spa ou mariée",
            "content": [
              "Les forfaits hammam de la mariée s'y prêtent naturellement. Séquence type : vapeur, savon noir, gommage au kessa, application de tbrima sur le corps, masque au ghassoul pour cheveux et visage, puis huile d'argan ou eau de rose pour finir. Le parfum de la tbrima marque le moment et distingue le forfait d'un gommage classique.",
              "Pour les réservations de groupe — la mariée avec sa famille et ses amies — les spas préparent souvent un grand bol de pâte de tbrima à l'eau de rose et laissent les invitées se l'appliquer entre elles, comme au hammam traditionnel. Les sacs en vrac rendent cela économique, et le rituel crée un souvenir partagé.",
              "En boutique, la tbrima peut être vendue en kit « hammam de la mariée » : un sachet de tbrima, un pot de savon noir, un gant kessa et une carte rituel. Gardez la carte pratique — quantités, temps de pose, précautions — et évitez les promesses que les produits ne peuvent tenir."
            ],
            "image": {
              "src": "/image/kessa-exfoliating-glove.webp",
              "alt": "Gant kessa pour un kit hammam de la mariée"
            },
            "takeaways": [
              "Idéale pour forfaits mariée et groupes",
              "Pâte fraîche à l'eau de rose",
              "Kit boutique avec carte rituel pratique"
            ]
          },
          {
            "id": "sourcing",
            "title": "6. Formats et commande",
            "content": [
              "Nous fournissons la tbrima en sacs étanches de 5 et 25 kg pour spas et reconditionneurs (minimum 5 kg) et en sachets ou pots de 150 à 500 g à votre marque dès 50 unités.",
              "Elle s'associe bien au savon noir, au gant kessa et à l'eau de rose dans un coffret mariée ou « hammam à la maison »."
            ],
            "links": [
              {
                "label": "Service marque blanche",
                "href": "/private-label/"
              },
              {
                "label": "Demander un devis",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Tbrima — Synthèse Commerciale",
          "moq": "5 kg en vrac / 50 unités en marque blanche",
          "packagingFormats": [
            "Sacs étanches 5 et 25 kg",
            "Sachets et pots 150–500 g (marque blanche)"
          ],
          "shelfLife": "Au sec, fermé ; voir documents du lot",
          "certifications": "Composition botanique par lot ; documents sur demande",
          "exportDocs": [
            "Fiche technique avec composition",
            "Certificat d'Origine",
            "Facture commerciale",
            "Liste de colisage"
          ]
        },
        "faq": [
          {
            "q": "À quoi sert la tbrima ?",
            "a": "Mélangée au savon noir ou à l'eau de rose au hammam, elle parfume et polit doucement la peau."
          },
          {
            "q": "La tbrima contient-elle du henné ?",
            "a": "Certaines recettes oui. Nous fournissons la composition de chaque lot."
          },
          {
            "q": "Peut-on l'utiliser sur le visage ?",
            "a": "Elle est destinée au corps ; évitez le visage et les yeux."
          },
          {
            "q": "Combien de temps la tbrima garde-t-elle son parfum ?",
            "a": "Les plantes séchées perdent peu à peu leur arôme. Fermée, au sec et à l'abri de la lumière, la tbrima le conserve au mieux ; vérifiez la date du lot et évitez de la stocker dans un hammam humide."
          },
          {
            "q": "Peut-on la mélanger au ghassoul ?",
            "a": "Oui. Certains spas associent tbrima, ghassoul et eau de rose pour un masque corporel parfumé en une seule étape."
          },
          {
            "q": "Quel est le minimum de commande ?",
            "a": "5 kg en vrac ou 50 unités en marque blanche."
          }
        ]
      },
      "ar": {
        "title": "التبريمة: خلطة أعشاب حمام العروس المغربية",
        "metaTitle": "دليل التبريمة: خلطة أعشاب الحمام والتوريد بالجملة",
        "metaDescription": "ما هي التبريمة، وما الأعشاب التي تحتويها، وكيف تُستعمل في الحمام، ونقاط الوسم ومسببات الحساسية للعلامات، والأحجام بالجملة أو بعلامة خاصة.",
        "badge": "أساسيات الحمام",
        "lead": "التبريمة مسحوق ناعم من الأعشاب والأزهار العطرية المجففة يُستعمل في الحمامات المغربية، خاصة في حمام العروس قبل الزفاف. تُمزج مع الصابون البلدي أو ماء الورد وتُدلك بها البشرة الدافئة فتصقل الجسم برفق وتعطره. تختلف الوصفات حسب العائلات والمناطق، لذا يجب على العلامات الاعتماد على التركيبة الدقيقة لكل دفعة.",
        "excerpt": "مسحوق الأعشاب العطرية لحمام العروس: المكونات والطقس والوسم والأحجام.",
        "readTime": "7 دقائق قراءة",
        "date": "حُدّث في دجنبر 2026",
        "author": {
          "name": "فريق تحرير Moroccan Skin Care",
          "role": "فريق المنتجات والتوريد",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "ما هي التبريمة"
          },
          {
            "id": "ingredients",
            "title": "المكونات المعتادة"
          },
          {
            "id": "use",
            "title": "طريقة الاستعمال"
          },
          {
            "id": "labelling",
            "title": "الوسم ومسببات الحساسية"
          },
          {
            "id": "spa",
            "title": "التبريمة في باقات المنتجع والعروس"
          },
          {
            "id": "sourcing",
            "title": "الأحجام والطلب"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. ما هي التبريمة",
            "content": [
              "التبريمة جزء من تقاليد الحمام المغربي، خاصة الحمام الذي تذهب إليه العروس مع أهلها وصديقاتها قبل الزفاف بأيام. ويحضّر العشابون في مدن مراكش وفاس العتيقة خلطاتهم الخاصة بتجفيف النباتات في الشمس ثم طحنها ناعماً.",
              "دورها حسي وطقسي: تضفي رائحة عشبية طبيعية وصقلاً خفيفاً بفضل جزيئاتها الدقيقة. ليست طيناً ولا صابوناً، بل تُستعمل معهما."
            ],
            "image": {
              "src": "/image/moroccan-tabrima-herbal-powder.webp",
              "alt": "مسحوق أعشاب التبريمة"
            },
            "links": [
              {
                "label": "صفحة التبريمة",
                "href": "/products/tbrima-powder/"
              }
            ]
          },
          {
            "id": "ingredients",
            "title": "2. المكونات المعتادة",
            "content": [
              "تضم الخلطات عادة بتلات الورد والخزامى وإكليل الجبل والبابونج وأعشاباً عطرية أخرى، وتضيف بعض الوصفات العائلية أوراق الحناء أو القرنفل أو الريحان. وللورد الدمشقي، وهو مكون شائع، تاريخ طويل في العطور والطب التقليدي، وقد دُرست مركباته العطرية والمضادة للأكسدة، لكن تلك الدراسات تخص المستخلصات لا مسحوقاً يُشطف.",
              "ولأن الوصفة تختلف، نقدم التركيبة النباتية لكل دفعة ليعمل مقيّم السلامة ومصمم الملصق على قائمة المكونات الحقيقية."
            ],
            "image": {
              "src": "/image/dried-rosebuds-petals.webp",
              "alt": "بتلات ورد مجففة للخلطات العشبية"
            },
            "takeaways": [
              "ورد وخزامى وإكليل الجبل وبابونج وأعشاب أخرى",
              "بعض الوصفات تحتوي على الحناء",
              "التركيبة الدقيقة لكل دفعة"
            ]
          },
          {
            "id": "use",
            "title": "3. طريقة الاستعمال",
            "content": [
              "اخلطوا 2–3 ملاعق كبيرة مع الصابون البلدي أو الماء أو ماء الورد لتكوين عجينة، ودلكوا بها البشرة الدافئة الرطبة في الحمام أو تحت الدش واتركوها 5–10 دقائق، ثم اشطفوا واستعملوا الكيسة إن رغبتم. مرة في الأسبوع.",
              "في بروتوكول المنتجع تأتي التبريمة بعد الصابون البلدي، قبل قناع الغاسول أو بدلاً منه، فتمنح العلاج رائحة مميزة."
            ],
            "links": [
              {
                "label": "بروتوكول الحمام للمنتجعات",
                "href": "/blog/moroccan-hammam-spa-protocol/"
              },
              {
                "label": "دليل الصابون البلدي",
                "href": "/blog/moroccan-black-soap/"
              },
              {
                "label": "ماء الورد",
                "href": "/products/moroccan-rose-water/"
              }
            ],
            "callout": {
              "title": "احتياطات",
              "text": "اختبروا الحساسية أولاً خاصة مع حساسية النباتات، وتجنبوا الوجه والعينين، وتحققوا من وجود الحناء عند الحاجة."
            }
          },
          {
            "id": "labelling",
            "title": "4. الوسم ومسببات الحساسية",
            "content": [
              "يجب أن يظهر كل نبات في قائمة المكونات باسمه الصحيح. وتحتوي النباتات العطرية طبيعياً على مركبات عطرية قد يلزم التصريح ببعضها كمسببات حساسية على الملصق في الاتحاد الأوروبي حسب تركيزها، ويحدد ذلك مقيّم السلامة من التركيبة التي نقدمها.",
              "يجب أن تبقى الادعاءات حسية وتقليدية — «تعطر البشرة»، «خلطة حمام العروس التقليدية»، «تترك البشرة ناعمة» — لا علاجية."
            ],
            "callout": {
              "title": "تجنبوا",
              "text": "«مزيل للسموم» أو «مضاد للسيلوليت» أو أي ادعاء طبي."
            }
          },
          {
            "id": "spa",
            "title": "5. التبريمة في باقات المنتجع والعروس",
            "content": [
              "تناسب باقات حمام العروس التبريمة تماماً. التسلسل المعتاد: بخار، صابون بلدي، تقشير بالكيسة، وضع التبريمة على الجسم، قناع الغاسول للشعر والوجه، ثم زيت الأركان أو ماء الورد للختام. رائحة التبريمة تميز اللحظة وتفرّق الباقة عن التقشير العادي.",
              "وفي الحجوزات الجماعية — العروس مع أهلها وصديقاتها — تحضّر المنتجعات غالباً وعاءً كبيراً من عجينة التبريمة بماء الورد وتترك الضيفات يضعنها لبعضهن كما في الحمام التقليدي. تجعل الأكياس الكبيرة ذلك اقتصادياً، ويصنع الطقس ذكرى مشتركة.",
              "وفي البيع بالتقسيط يمكن تقديم التبريمة ضمن طقم «حمام العروس»: كيس تبريمة وبرطمان صابون بلدي وكيسة وبطاقة تشرح الطقس. اجعلوا البطاقة عملية — الكميات والمدد والاحتياطات — وتجنبوا وعوداً لا تستطيع المنتجات الوفاء بها."
            ],
            "image": {
              "src": "/image/kessa-exfoliating-glove.webp",
              "alt": "كيسة لطقم حمام العروس"
            },
            "takeaways": [
              "مناسبة لباقات العروس والمجموعات",
              "عجينة طازجة بماء الورد",
              "طقم للبيع مع بطاقة طقس عملية"
            ]
          },
          {
            "id": "sourcing",
            "title": "6. الأحجام والطلب",
            "content": [
              "نورد التبريمة في أكياس مقاومة للرطوبة 5 و25 كغ للمنتجعات وإعادة التعبئة (الحد الأدنى 5 كغ)، وفي أكياس أو برطمانات 150–500 غ بعلامتكم ابتداءً من 50 وحدة.",
              "تتكامل مع الصابون البلدي والكيسة وماء الورد في علبة هدايا للعروس أو «حمام في البيت»."
            ],
            "links": [
              {
                "label": "خدمة العلامة الخاصة",
                "href": "/private-label/"
              },
              {
                "label": "اطلب عرض سعر",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "التبريمة — نظرة تجارية",
          "moq": "5 كغ بالجملة / 50 وحدة بعلامة خاصة",
          "packagingFormats": [
            "أكياس مقاومة للرطوبة 5 و25 كغ",
            "أكياس وبرطمانات 150–500 غ (علامة خاصة)"
          ],
          "shelfLife": "مكان جاف ومغلق؛ انظر وثائق الدفعة",
          "certifications": "التركيبة النباتية لكل دفعة؛ الوثائق عند الطلب",
          "exportDocs": [
            "البطاقة التقنية مع التركيبة",
            "شهادة المنشأ",
            "الفاتورة التجارية",
            "قائمة التعبئة"
          ]
        },
        "faq": [
          {
            "q": "فيم تُستعمل التبريمة؟",
            "a": "تُمزج مع الصابون البلدي أو ماء الورد في الحمام لتعطير البشرة وصقلها برفق."
          },
          {
            "q": "هل تحتوي على الحناء؟",
            "a": "بعض الوصفات نعم، ونقدم تركيبة كل دفعة."
          },
          {
            "q": "هل تُستعمل على الوجه؟",
            "a": "هي مخصصة للجسم؛ تجنبوا الوجه والعينين."
          },
          {
            "q": "كم تحتفظ التبريمة برائحتها؟",
            "a": "تفقد الأعشاب المجففة عبيرها تدريجياً. وتحافظ التبريمة على رائحتها أفضل إن حُفظت مغلقة وجافة بعيداً عن الضوء؛ راجعوا تاريخ الدفعة وتجنبوا تخزينها في حمام رطب."
          },
          {
            "q": "هل تُمزج بالغاسول؟",
            "a": "نعم، تمزج بعض المنتجعات التبريمة بالغاسول وماء الورد لصنع قناع معطر للجسم في خطوة واحدة."
          },
          {
            "q": "ما الحد الأدنى للطلب؟",
            "a": "5 كغ بالجملة أو 50 وحدة بعلامة خاصة."
          }
        ]
      },
      "es": {
        "title": "Tbrima: la mezcla de hierbas del hammam nupcial marroquí",
        "metaTitle": "Tbrima: Polvo de Hierbas para Hammam y Venta a Granel",
        "metaDescription": "Qué es la tbrima (tabrima), qué hierbas contiene, cómo se usa en el hammam, etiquetado y alérgenos para marcas, y formatos a granel o marca propia.",
        "badge": "Esenciales del hammam",
        "lead": "La tbrima, también escrita tabrima, es un polvo fino de hierbas y flores aromáticas secas que se usa en los hammams marroquíes, sobre todo en el hammam de la novia antes de la boda. Mezclada con jabón negro o agua de rosas y masajeada sobre la piel caliente, pule suavemente y perfuma el cuerpo. Las recetas varían según la familia y la región, por lo que las marcas deben trabajar con la composición exacta de cada lote.",
        "excerpt": "El polvo aromático del hammam nupcial: ingredientes, ritual, etiquetado y formatos.",
        "readTime": "7 min de lectura",
        "date": "Actualizado en diciembre de 2026",
        "author": {
          "name": "Equipo editorial de Moroccan Skin Care",
          "role": "Equipo de producto y abastecimiento",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Qué es la tbrima"
          },
          {
            "id": "ingredients",
            "title": "Ingredientes habituales"
          },
          {
            "id": "use",
            "title": "Cómo se usa"
          },
          {
            "id": "labelling",
            "title": "Etiquetado y alérgenos"
          },
          {
            "id": "spa",
            "title": "La tbrima en paquetes de spa y de novia"
          },
          {
            "id": "sourcing",
            "title": "Formatos y pedidos"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Qué es la tbrima",
            "content": [
              "La tbrima forma parte de la tradición del hammam marroquí, en especial del hammam al que acude la novia con su familia y amigas en los días previos a la boda. Los herbolarios de las medinas de Marrakech y Fez preparan sus propias mezclas secando las plantas al sol y moliéndolas finamente.",
              "Su función es sensorial y ritual: aporta un aroma herbal natural y un ligero efecto pulidor gracias a sus finas partículas. No es una arcilla ni un jabón; se usa junto con ellos."
            ],
            "image": {
              "src": "/image/moroccan-tabrima-herbal-powder.webp",
              "alt": "Polvo de hierbas tbrima"
            },
            "links": [
              {
                "label": "Ficha de la tbrima",
                "href": "/products/tbrima-powder/"
              }
            ]
          },
          {
            "id": "ingredients",
            "title": "2. Ingredientes habituales",
            "content": [
              "Las mezclas suelen incluir pétalos de rosa, lavanda, romero, manzanilla y otras hierbas aromáticas; algunas recetas familiares añaden hoja de henna, clavo o mirto. La rosa de Damasco, ingrediente frecuente, tiene una larga historia en perfumería y medicina tradicional y se han estudiado sus compuestos aromáticos y antioxidantes, aunque esos estudios se refieren a extractos y no a un polvo que se aclara.",
              "Como la receta varía, facilitamos la composición botánica de cada lote para que su evaluador de seguridad y su diseñador de etiquetas trabajen con la lista real de ingredientes."
            ],
            "image": {
              "src": "/image/dried-rosebuds-petals.webp",
              "alt": "Pétalos de rosa secos para mezclas de hierbas"
            },
            "takeaways": [
              "Rosa, lavanda, romero, manzanilla y otras hierbas",
              "Algunas recetas contienen henna",
              "Composición exacta por lote"
            ]
          },
          {
            "id": "use",
            "title": "3. Cómo se usa",
            "content": [
              "Mezcle 2–3 cucharadas con jabón negro, agua o agua de rosas hasta formar una pasta. Masajee sobre la piel caliente y húmeda en el hammam o la ducha y deje 5–10 minutos. Aclare y, si lo desea, use el guante kessa. Una vez por semana.",
              "En un protocolo de spa, la tbrima va después del jabón negro, antes o en lugar de la mascarilla de ghassoul, y da al tratamiento un aroma característico."
            ],
            "links": [
              {
                "label": "Protocolo de hammam para spas",
                "href": "/blog/moroccan-hammam-spa-protocol/"
              },
              {
                "label": "Guía del jabón negro",
                "href": "/blog/moroccan-black-soap/"
              },
              {
                "label": "Agua de rosas",
                "href": "/products/moroccan-rose-water/"
              }
            ],
            "callout": {
              "title": "Precauciones",
              "text": "Haga una prueba previa, sobre todo si tiene alergia a plantas. Evite rostro y ojos. Compruebe si contiene henna cuando lo necesite."
            }
          },
          {
            "id": "labelling",
            "title": "4. Etiquetado y alérgenos",
            "content": [
              "Cada planta de la mezcla debe figurar en la lista de ingredientes con su denominación correcta. Las plantas aromáticas contienen de forma natural compuestos de fragancia; según su concentración, algunos deben declararse como alérgenos en la etiqueta en la UE. Su evaluador lo determinará con la composición que facilitamos.",
              "Las declaraciones deben ser sensoriales y tradicionales — «perfuma la piel», «mezcla tradicional del hammam nupcial», «deja la piel suave» — y no terapéuticas."
            ],
            "callout": {
              "title": "Evite",
              "text": "«Detoxificante», «anticelulítico» o cualquier declaración médica."
            }
          },
          {
            "id": "spa",
            "title": "5. La tbrima en paquetes de spa y de novia",
            "content": [
              "Los paquetes de hammam nupcial son el encaje natural. Secuencia típica: vapor, jabón negro, exfoliación con kessa, aplicación corporal de tbrima, mascarilla de ghassoul para cabello y rostro, y aceite de argán o agua de rosas para terminar. El aroma de la tbrima marca el momento y distingue el paquete de una exfoliación estándar.",
              "En reservas de grupo — la novia con su familia y amigas — los spas suelen preparar un gran cuenco de pasta de tbrima con agua de rosas y dejan que las invitadas se la apliquen entre ellas, como en el hammam tradicional. Las bolsas a granel lo hacen económico y el ritual crea un recuerdo compartido.",
              "En tienda, la tbrima puede venderse como kit de «hammam nupcial»: una bolsa de tbrima, un tarro de jabón negro, un guante kessa y una tarjeta con el ritual. Mantenga la tarjeta práctica — cantidades, tiempos y precauciones — y evite promesas que los productos no puedan cumplir."
            ],
            "image": {
              "src": "/image/kessa-exfoliating-glove.webp",
              "alt": "Guante kessa para un kit de hammam nupcial"
            },
            "takeaways": [
              "Ideal para paquetes de novia y grupos",
              "Pasta fresca con agua de rosas",
              "Kit de tienda con tarjeta práctica"
            ]
          },
          {
            "id": "sourcing",
            "title": "6. Formatos y pedidos",
            "content": [
              "Suministramos tbrima en bolsas estancas de 5 y 25 kg para spas y reenvasadores (mínimo 5 kg) y en bolsas o tarros de 150–500 g con su marca desde 50 unidades.",
              "Combina bien con jabón negro, guante kessa y agua de rosas en una caja de novia o de «hammam en casa»."
            ],
            "links": [
              {
                "label": "Servicio de marca propia",
                "href": "/private-label/"
              },
              {
                "label": "Solicitar presupuesto",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Tbrima: resumen comercial",
          "moq": "5 kg a granel / 50 unidades en marca propia",
          "packagingFormats": [
            "Bolsas estancas de 5 y 25 kg",
            "Bolsas y tarros de 150–500 g (marca propia)"
          ],
          "shelfLife": "Seco y cerrado; ver documentos del lote",
          "certifications": "Composición botánica por lote; documentos bajo petición",
          "exportDocs": [
            "Ficha técnica con composición",
            "Certificado de origen",
            "Factura comercial",
            "Lista de embalaje"
          ]
        },
        "faq": [
          {
            "q": "¿Para qué sirve la tbrima?",
            "a": "Se mezcla con jabón negro o agua de rosas en el hammam para perfumar y pulir suavemente la piel."
          },
          {
            "q": "¿La tbrima contiene henna?",
            "a": "Algunas recetas sí. Facilitamos la composición de cada lote."
          },
          {
            "q": "¿Se puede usar en la cara?",
            "a": "Está pensada para el cuerpo; evite rostro y ojos."
          },
          {
            "q": "¿Cuánto tiempo conserva la tbrima su aroma?",
            "a": "Las hierbas secas pierden aroma poco a poco. Cerrada, seca y protegida de la luz, la tbrima lo conserva mejor; revise la fecha del lote y no la guarde en un hammam húmedo."
          },
          {
            "q": "¿Se puede mezclar con ghassoul?",
            "a": "Sí. Algunos spas combinan tbrima, ghassoul y agua de rosas para hacer una mascarilla corporal perfumada en un solo paso."
          },
          {
            "q": "¿Cuál es el pedido mínimo?",
            "a": "5 kg a granel o 50 unidades en marca propia."
          }
        ]
      }
    },
    {
      "slug": "sidr-powder",
      "category": "botanical-powders",
      "image": "/image/moroccan-sidr-leaf-powder.webp",
      "productSlug": "sidr-powder",
      "readTime": "7 min read",
      "date": "2026-11-01",
      "updated": "2026-12-08",
      "relatedArticles": [
        "moroccan-ghassoul-clay",
        "moroccan-clays-and-powders-compared",
        "cosmetic-argan-oil"
      ],
      "references": [
        {
          "title": "Review: Ziziphus spina-christi — phytochemistry and traditional uses (PMC9168210)",
          "url": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9168210/"
        },
        {
          "title": "Dammarane-type saponins from Ziziphus spina-christi leaves (PubMed 28274571)",
          "url": "https://www.pubmed.gov/28274571/"
        },
        {
          "title": "Commission Regulation (EU) No 655/2013 — common criteria for cosmetic claims",
          "url": "https://eur-lex.europa.eu/eli/reg/2013/655/oj"
        }
      ],
      "en": {
        "title": "Sidr Powder: The Natural Foaming Leaf Wash for Hair and Scalp",
        "metaTitle": "Sidr Powder Guide: Natural Hair Wash & Bulk Supply",
        "metaDescription": "What sidr (Ziziphus spina-christi) leaf powder is, why it foams, how to use it as a gentle hair wash or mask, how it compares with henna and ghassoul, and bulk formats.",
        "badge": "Botanical Powder Guide",
        "lead": "Sidr powder is the finely ground dried leaf of the Christ's thorn jujube tree, Ziziphus spina-christi. Whisked with warm water it produces a light natural foam thanks to saponins in the leaves, and it has been used across North Africa and the Middle East to wash hair gently. It does not dye hair, which makes it suitable for light, grey and coloured hair.",
        "excerpt": "Ziziphus leaf powder for gentle, sulfate-free hair washing: chemistry, use, comparisons and formats.",
        "readTime": "7 min read",
        "date": "Updated December 2026",
        "author": {
          "name": "Moroccan Skin Care Editorial Team",
          "role": "Product & Sourcing Team",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "What sidr is"
          },
          {
            "id": "why",
            "title": "Why it foams"
          },
          {
            "id": "use",
            "title": "How to use it"
          },
          {
            "id": "compare",
            "title": "Sidr vs henna and ghassoul"
          },
          {
            "id": "formats",
            "title": "Product formats for brands"
          },
          {
            "id": "sourcing",
            "title": "Quality and formats"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. What sidr is",
            "content": [
              "Ziziphus spina-christi is a thorny tree of arid regions of North Africa and the Middle East, related to the jujube. Its leaves are collected, dried in the sun and micronised into a fine green powder with a mild, hay-like smell.",
              "Traditionally, sidr has been used for washing hair and body. Today it appeals to brands making natural, 'no-poo' and sulfate-free hair care, powder shampoos and hammam sets."
            ],
            "image": {
              "src": "/image/moroccan-sidr-leaf-powder.webp",
              "alt": "Green sidr leaf powder"
            },
            "links": [
              {
                "label": "Sidr product page",
                "href": "/products/sidr-powder/"
              }
            ]
          },
          {
            "id": "why",
            "title": "2. Why it foams",
            "content": [
              "Sidr leaves contain saponins — plant compounds with a soap-like structure that lower the surface tension of water and create foam. Phytochemical studies of Ziziphus spina-christi leaves have isolated dammarane-type saponins, along with flavonoids and other compounds.",
              "The foam is light compared with a synthetic shampoo, but enough to lift sebum and dirt from the scalp without stripping. This is the basis for its reputation as a gentle wash."
            ],
            "takeaways": [
              "Leaves contain saponins",
              "Light natural foam",
              "Gentle cleansing without dyeing"
            ]
          },
          {
            "id": "use",
            "title": "3. How to use it",
            "content": [
              "Hair wash: mix 2–3 tablespoons with warm water and whisk into a smooth, slightly foamy paste. Apply to wet hair and scalp, massage and leave 5–10 minutes. Rinse thoroughly; a few drops of argan oil on the ends help detangling. Mask: thicken the paste and leave on longer, optionally with yoghurt or a little oil.",
              "Rinse very well to remove all plant particles. A fine mesh sieve can be used on the paste if you prefer a smoother texture."
            ],
            "links": [
              {
                "label": "Cosmetic argan oil",
                "href": "/blog/cosmetic-argan-oil/"
              }
            ],
            "callout": {
              "title": "Precautions",
              "text": "Avoid contact with the eyes and patch-test on the scalp before first use. Store dry, away from humidity."
            }
          },
          {
            "id": "compare",
            "title": "4. Sidr vs henna and ghassoul",
            "content": [
              "Henna colours hair orange-red and is used for dyeing and conditioning; sidr does not colour. Ghassoul is a mineral clay that cleanses by absorption and does not foam; sidr is a botanical that cleanses with saponins and foams lightly. Many users alternate sidr and ghassoul, or mix them for a cleansing hair mask.",
              "For brands, sidr is a straightforward story: one plant, one use, gentle washing."
            ],
            "links": [
              {
                "label": "Ghassoul clay guide",
                "href": "/blog/moroccan-ghassoul-clay/"
              },
              {
                "label": "Clays and powders compared",
                "href": "/blog/moroccan-clays-and-powders-compared/"
              }
            ]
          },
          {
            "id": "formats",
            "title": "5. Product formats for brands",
            "content": [
              "The simplest product is pure sidr powder in a pouch, sold as a natural hair wash with clear instructions. Many brands go a step further with a powder shampoo blend — sidr with ghassoul for extra cleansing, or with dried rose or lavender for scent — which keeps the product anhydrous, light to ship and easy to preserve.",
              "Sidr can also be used in hair masks and in solid shampoo bars, where its fine particles add a natural look and its saponins contribute to cleansing. In water-based products such as liquid shampoos, the powder is usually replaced by an extract, which is a different raw material and needs its own documentation.",
              "For hammam and spa use, bulk bags are the economical choice: therapists prepare fresh paste for each client, and the same powder can be used for hair washing and as a gentle body mask."
            ],
            "image": {
              "src": "/image/moroccan-ghassoul-clay-powder.webp",
              "alt": "Ghassoul powder often blended with sidr"
            },
            "takeaways": [
              "Pure powder or powder shampoo blends",
              "Anhydrous formats are easy to ship",
              "Extracts are a different raw material"
            ]
          },
          {
            "id": "sourcing",
            "title": "6. Quality and formats",
            "content": [
              "Good sidr is green, fine and free of stems and sand. Ask for the particle size, moisture and microbiological results of the lot. Avoid claims such as 'stops hair loss' or 'cures dandruff'; keep to 'gently cleanses hair and scalp' and 'natural plant-based wash', in line with cosmetic claim rules.",
              "We supply sidr in double-lined sacks of 5 and 25 kg (minimum 5 kg) and in zip pouches or jars of 100–200 g with your label from 50 units."
            ],
            "links": [
              {
                "label": "Private label service",
                "href": "/private-label/"
              },
              {
                "label": "Request a quote",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Sidr Powder — Commercial Overview",
          "moq": "5 kg bulk / 50 units private label",
          "packagingFormats": [
            "Double-lined sacks 5 kg and 25 kg",
            "Zip pouches and jars 100–200 g (private label)"
          ],
          "shelfLife": "Keep dry and closed; see batch documents",
          "certifications": "Batch documentation; analyses on request",
          "exportDocs": [
            "Product specification",
            "Certificate of Origin",
            "Commercial invoice",
            "Packing list"
          ]
        },
        "faq": [
          {
            "q": "Does sidr dye the hair?",
            "a": "No. Unlike henna, sidr does not colour hair."
          },
          {
            "q": "Can sidr replace shampoo?",
            "a": "Many people use it as a gentle, low-foam wash. It foams much less than conventional shampoo."
          },
          {
            "q": "Can it be mixed with ghassoul?",
            "a": "Yes, the two are often combined in a cleansing hair mask."
          },
          {
            "q": "How should sidr powder be stored?",
            "a": "In a sealed bag or jar, away from humidity and direct sunlight. Moisture makes the powder clump and can affect its microbiological quality, so close the pack well after each use."
          },
          {
            "q": "Is sidr suitable for oily scalps?",
            "a": "Many people with an oily scalp like sidr because it cleanses without heavy conditioning agents. Rinse thoroughly and adjust frequency to how your scalp feels; patch-test first."
          },
          {
            "q": "What is the minimum order?",
            "a": "5 kg in bulk or 50 units in private label."
          }
        ]
      },
      "fr": {
        "title": "Poudre de Sidr : le Lavant Végétal Moussant pour Cheveux et Cuir Chevelu",
        "metaTitle": "Sidr : Lavage Capillaire Naturel et Achat en Vrac",
        "metaDescription": "Ce qu'est la poudre de feuilles de sidr (Ziziphus spina-christi), pourquoi elle mousse, comment l'utiliser, comparaison avec henné et ghassoul, et formats en vrac.",
        "badge": "Guide des Poudres",
        "lead": "La poudre de sidr est la feuille séchée et finement moulue du jujubier épine-du-Christ, Ziziphus spina-christi. Fouettée avec de l'eau tiède, elle produit une mousse légère grâce aux saponines de ses feuilles et sert depuis longtemps en Afrique du Nord et au Moyen-Orient à laver les cheveux en douceur. Elle ne colore pas, ce qui convient aux cheveux clairs, gris et colorés.",
        "excerpt": "Poudre de feuilles de Ziziphus pour un lavage doux sans sulfates : chimie, usage, comparaisons et formats.",
        "readTime": "7 min de lecture",
        "date": "Mis à jour en décembre 2026",
        "author": {
          "name": "Équipe éditoriale Moroccan Skin Care",
          "role": "Équipe produit et sourcing",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Qu'est-ce que le sidr"
          },
          {
            "id": "why",
            "title": "Pourquoi il mousse"
          },
          {
            "id": "use",
            "title": "Utilisation"
          },
          {
            "id": "compare",
            "title": "Sidr, henné et ghassoul"
          },
          {
            "id": "formats",
            "title": "Formats produits pour les marques"
          },
          {
            "id": "sourcing",
            "title": "Qualité et formats"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Qu'est-ce que le sidr",
            "content": [
              "Ziziphus spina-christi est un arbre épineux des régions arides d'Afrique du Nord et du Moyen-Orient, apparenté au jujubier. Ses feuilles sont récoltées, séchées au soleil puis micronisées en une poudre verte fine à l'odeur douce de foin.",
              "Traditionnellement utilisé pour laver cheveux et corps, le sidr intéresse aujourd'hui les marques de soins capillaires naturels, « no-poo » et sans sulfates, de shampooings en poudre et de coffrets hammam."
            ],
            "image": {
              "src": "/image/moroccan-sidr-leaf-powder.webp",
              "alt": "Poudre verte de feuilles de sidr"
            },
            "links": [
              {
                "label": "Fiche sidr",
                "href": "/products/sidr-powder/"
              }
            ]
          },
          {
            "id": "why",
            "title": "2. Pourquoi il mousse",
            "content": [
              "Les feuilles de sidr contiennent des saponines, composés végétaux à structure proche du savon qui abaissent la tension superficielle de l'eau et forment de la mousse. Les études phytochimiques des feuilles de Ziziphus spina-christi ont isolé des saponines de type dammarane, ainsi que des flavonoïdes et d'autres composés.",
              "La mousse est légère comparée à un shampooing synthétique, mais suffisante pour décoller sébum et impuretés sans décaper : d'où sa réputation de lavant doux."
            ],
            "takeaways": [
              "Feuilles riches en saponines",
              "Mousse naturelle légère",
              "Lavage doux sans coloration"
            ]
          },
          {
            "id": "use",
            "title": "3. Utilisation",
            "content": [
              "Lavage : mélangez 2 à 3 cuillères à soupe avec de l'eau tiède et fouettez jusqu'à obtenir une pâte lisse légèrement moussante. Appliquez sur cheveux et cuir chevelu mouillés, massez et laissez 5 à 10 minutes. Rincez abondamment ; quelques gouttes d'huile d'argan sur les pointes facilitent le démêlage. Masque : épaississez la pâte et laissez poser plus longtemps, éventuellement avec du yaourt ou un peu d'huile.",
              "Rincez très soigneusement pour éliminer toutes les particules. Vous pouvez filtrer la pâte au tamis fin pour une texture plus lisse."
            ],
            "links": [
              {
                "label": "Huile d'argan cosmétique",
                "href": "/blog/cosmetic-argan-oil/"
              }
            ],
            "callout": {
              "title": "Précautions",
              "text": "Évitez le contact avec les yeux et testez sur le cuir chevelu avant la première utilisation. Conservez au sec."
            }
          },
          {
            "id": "compare",
            "title": "4. Sidr, henné et ghassoul",
            "content": [
              "Le henné colore les cheveux en rouge orangé et sert à teindre et gainer ; le sidr ne colore pas. Le ghassoul est une argile minérale qui lave par absorption sans mousser ; le sidr est une plante qui lave grâce à ses saponines et mousse légèrement. Beaucoup alternent sidr et ghassoul ou les mélangent en masque lavant.",
              "Pour une marque, le sidr raconte une histoire simple : une plante, un usage, un lavage doux."
            ],
            "links": [
              {
                "label": "Guide du ghassoul",
                "href": "/blog/moroccan-ghassoul-clay/"
              },
              {
                "label": "Comparatif argiles et poudres",
                "href": "/blog/moroccan-clays-and-powders-compared/"
              }
            ]
          },
          {
            "id": "formats",
            "title": "5. Formats produits pour les marques",
            "content": [
              "Le produit le plus simple est la poudre de sidr pure en sachet, vendue comme lavant capillaire naturel avec des instructions claires. Beaucoup de marques vont plus loin avec un shampooing en poudre — sidr et ghassoul pour un lavage plus profond, ou sidr et rose ou lavande séchées pour le parfum — qui reste anhydre, léger à expédier et facile à conserver.",
              "Le sidr s'utilise aussi dans les masques capillaires et les shampooings solides, où ses fines particules apportent un aspect naturel et ses saponines participent au lavage. Dans les produits aqueux comme les shampooings liquides, la poudre est généralement remplacée par un extrait, matière première différente qui nécessite sa propre documentation.",
              "Pour le hammam et le spa, le vrac est le choix économique : les praticiens préparent une pâte fraîche pour chaque client, et la même poudre sert au lavage des cheveux et en masque doux pour le corps."
            ],
            "image": {
              "src": "/image/moroccan-ghassoul-clay-powder.webp",
              "alt": "Poudre de ghassoul souvent associée au sidr"
            },
            "takeaways": [
              "Poudre pure ou shampooing en poudre",
              "Formats anhydres faciles à expédier",
              "Les extraits sont une autre matière première"
            ]
          },
          {
            "id": "sourcing",
            "title": "6. Qualité et formats",
            "content": [
              "Un bon sidr est vert, fin, sans tiges ni sable. Demandez la granulométrie, l'humidité et les résultats microbiologiques du lot. Évitez « stoppe la chute » ou « élimine les pellicules » ; préférez « lave en douceur cheveux et cuir chevelu » et « lavant végétal naturel », conformément aux règles des allégations cosmétiques.",
              "Nous fournissons le sidr en sacs double épaisseur de 5 et 25 kg (minimum 5 kg) et en sachets zip ou pots de 100 à 200 g à votre marque dès 50 unités."
            ],
            "links": [
              {
                "label": "Service marque blanche",
                "href": "/private-label/"
              },
              {
                "label": "Demander un devis",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Poudre de Sidr — Synthèse Commerciale",
          "moq": "5 kg en vrac / 50 unités en marque blanche",
          "packagingFormats": [
            "Sacs double épaisseur 5 et 25 kg",
            "Sachets zip et pots 100–200 g (marque blanche)"
          ],
          "shelfLife": "Au sec, fermé ; voir documents du lot",
          "certifications": "Documentation par lot ; analyses sur demande",
          "exportDocs": [
            "Fiche technique",
            "Certificat d'Origine",
            "Facture commerciale",
            "Liste de colisage"
          ]
        },
        "faq": [
          {
            "q": "Le sidr colore-t-il les cheveux ?",
            "a": "Non, contrairement au henné."
          },
          {
            "q": "Peut-il remplacer le shampooing ?",
            "a": "Beaucoup l'utilisent comme lavant doux peu moussant ; il mousse bien moins qu'un shampooing classique."
          },
          {
            "q": "Peut-on le mélanger au ghassoul ?",
            "a": "Oui, les deux sont souvent associés en masque lavant."
          },
          {
            "q": "Comment conserver la poudre de sidr ?",
            "a": "Dans un sachet ou un pot fermé, à l'abri de l'humidité et du soleil. L'humidité fait motter la poudre et peut altérer sa qualité microbiologique ; refermez bien après chaque usage."
          },
          {
            "q": "Le sidr convient-il aux cuirs chevelus gras ?",
            "a": "Beaucoup de personnes au cuir chevelu gras l'apprécient car il lave sans agents gainants lourds. Rincez bien, adaptez la fréquence et faites un test préalable."
          },
          {
            "q": "Quel est le minimum de commande ?",
            "a": "5 kg en vrac ou 50 unités en marque blanche."
          }
        ]
      },
      "ar": {
        "title": "مسحوق السدر: غسول الأوراق الطبيعي الرغوي للشعر وفروة الرأس",
        "metaTitle": "دليل مسحوق السدر: غسول طبيعي للشعر والتوريد بالجملة",
        "metaDescription": "ما هو مسحوق أوراق السدر (Ziziphus spina-christi)، ولماذا يرغو، وكيف يُستعمل غسولاً لطيفاً أو قناعاً، ومقارنته بالحناء والغاسول، وأحجام الجملة.",
        "badge": "دليل المساحيق النباتية",
        "lead": "مسحوق السدر هو أوراق شجرة السدر (Ziziphus spina-christi) المجففة والمطحونة ناعماً. يُخفق بالماء الدافئ فيعطي رغوة طبيعية خفيفة بفضل الصابونينات في أوراقه، وقد استُعمل في شمال إفريقيا والشرق الأوسط لغسل الشعر برفق. لا يصبغ الشعر، فيناسب الشعر الفاتح والرمادي والمصبوغ.",
        "excerpt": "مسحوق أوراق السدر لغسل لطيف خالٍ من الكبريتات: الكيمياء والاستعمال والمقارنات والأحجام.",
        "readTime": "7 دقائق قراءة",
        "date": "حُدّث في دجنبر 2026",
        "author": {
          "name": "فريق تحرير Moroccan Skin Care",
          "role": "فريق المنتجات والتوريد",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "ما هو السدر"
          },
          {
            "id": "why",
            "title": "لماذا يرغو"
          },
          {
            "id": "use",
            "title": "طريقة الاستعمال"
          },
          {
            "id": "compare",
            "title": "السدر والحناء والغاسول"
          },
          {
            "id": "formats",
            "title": "أشكال المنتجات للعلامات"
          },
          {
            "id": "sourcing",
            "title": "الجودة والأحجام"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. ما هو السدر",
            "content": [
              "السدر شجرة شائكة من المناطق الجافة في شمال إفريقيا والشرق الأوسط، قريبة من العناب. تُجمع أوراقها وتُجفف في الشمس ثم تُطحن مسحوقاً أخضر ناعماً برائحة تشبه القش.",
              "استُعمل تقليدياً لغسل الشعر والجسم، ويجذب اليوم علامات العناية الطبيعية بالشعر والغسول دون شامبو والخالي من الكبريتات، والشامبو البودرة وعلب الحمام."
            ],
            "image": {
              "src": "/image/moroccan-sidr-leaf-powder.webp",
              "alt": "مسحوق أوراق السدر الأخضر"
            },
            "links": [
              {
                "label": "صفحة السدر",
                "href": "/products/sidr-powder/"
              }
            ]
          },
          {
            "id": "why",
            "title": "2. لماذا يرغو",
            "content": [
              "تحتوي أوراق السدر على الصابونينات، وهي مركبات نباتية ذات بنية شبيهة بالصابون تخفض التوتر السطحي للماء وتكوّن الرغوة. وقد عزلت الدراسات الكيميائية النباتية لأوراق Ziziphus spina-christi صابونينات من نوع الدامّاران إلى جانب الفلافونويدات ومركبات أخرى.",
              "الرغوة خفيفة مقارنة بالشامبو الصناعي لكنها تكفي لإزالة الدهون والأوساخ من فروة الرأس دون تجريدها، ومن هنا سمعته كغسول لطيف."
            ],
            "takeaways": [
              "الأوراق غنية بالصابونينات",
              "رغوة طبيعية خفيفة",
              "تنظيف لطيف دون صبغ"
            ]
          },
          {
            "id": "use",
            "title": "3. طريقة الاستعمال",
            "content": [
              "للغسل: اخلطوا 2–3 ملاعق كبيرة مع ماء دافئ واخفقوها حتى تصير عجينة ناعمة قليلة الرغوة، ثم ضعوها على الشعر وفروة الرأس المبللين ودلكوا واتركوها 5–10 دقائق، واشطفوا جيداً؛ وتساعد قطرات من زيت الأركان على الأطراف في فك التشابك. للقناع: كثفوا العجينة واتركوها مدة أطول، مع الزبادي أو قليل من الزيت إن شئتم.",
              "اشطفوا جيداً لإزالة كل الجزيئات النباتية، ويمكن تصفية العجينة بمصفاة دقيقة لقوام أنعم."
            ],
            "links": [
              {
                "label": "زيت الأركان التجميلي",
                "href": "/blog/cosmetic-argan-oil/"
              }
            ],
            "callout": {
              "title": "احتياطات",
              "text": "تجنبوا ملامسة العينين واختبروا فروة الرأس قبل أول استعمال، واحفظوه بعيداً عن الرطوبة."
            }
          },
          {
            "id": "compare",
            "title": "4. السدر والحناء والغاسول",
            "content": [
              "الحناء تصبغ الشعر بلون أحمر برتقالي وتُستعمل للصبغ والتقوية، أما السدر فلا يصبغ. والغاسول طين معدني ينظف بالامتصاص دون رغوة، بينما السدر نبات ينظف بالصابونينات ويرغو قليلاً. يتناوب كثيرون بين السدر والغاسول أو يمزجونهما في قناع منظف.",
              "بالنسبة للعلامات، قصة السدر بسيطة: نبات واحد، استعمال واحد، غسل لطيف."
            ],
            "links": [
              {
                "label": "دليل الغاسول",
                "href": "/blog/moroccan-ghassoul-clay/"
              },
              {
                "label": "مقارنة الطين والمساحيق",
                "href": "/blog/moroccan-clays-and-powders-compared/"
              }
            ]
          },
          {
            "id": "formats",
            "title": "5. أشكال المنتجات للعلامات",
            "content": [
              "أبسط منتج هو مسحوق السدر النقي في كيس يُباع كغسول طبيعي للشعر مع تعليمات واضحة. وتذهب علامات كثيرة أبعد بخلطة شامبو بودرة — سدر مع غاسول لتنظيف أعمق، أو مع ورد أو خزامى مجففة للرائحة — فيبقى المنتج خالياً من الماء وخفيف الشحن وسهل الحفظ.",
              "ويُستعمل السدر كذلك في أقنعة الشعر وقوالب الشامبو الصلبة، حيث تمنح جزيئاته الدقيقة مظهراً طبيعياً وتساهم صابونيناته في التنظيف. أما في المنتجات المائية كالشامبو السائل فيُستبدل المسحوق عادة بمستخلص، وهو مادة خام مختلفة تحتاج إلى وثائقها الخاصة.",
              "وللحمام والمنتجعات تبقى الجملة الخيار الاقتصادي: يحضّر المعالجون عجينة طازجة لكل زبون، ويُستعمل المسحوق نفسه لغسل الشعر وكقناع لطيف للجسم."
            ],
            "image": {
              "src": "/image/moroccan-ghassoul-clay-powder.webp",
              "alt": "مسحوق الغاسول الذي يُمزج غالباً بالسدر"
            },
            "takeaways": [
              "مسحوق نقي أو خلطات شامبو بودرة",
              "الأشكال الخالية من الماء سهلة الشحن",
              "المستخلصات مادة خام مختلفة"
            ]
          },
          {
            "id": "sourcing",
            "title": "6. الجودة والأحجام",
            "content": [
              "السدر الجيد أخضر ناعم خالٍ من السيقان والرمل. اطلبوا حجم الحبيبات والرطوبة والنتائج الميكروبيولوجية للدفعة. وتجنبوا ادعاءات مثل «يوقف التساقط» أو «يعالج القشرة»، والتزموا بعبارات مثل «ينظف الشعر وفروة الرأس برفق» و«غسول نباتي طبيعي»، وفق قواعد الادعاءات التجميلية.",
              "نورد السدر في أكياس مزدوجة 5 و25 كغ (الحد الأدنى 5 كغ) وفي أكياس بسحاب أو برطمانات 100–200 غ بعلامتكم ابتداءً من 50 وحدة."
            ],
            "links": [
              {
                "label": "خدمة العلامة الخاصة",
                "href": "/private-label/"
              },
              {
                "label": "اطلب عرض سعر",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "مسحوق السدر — نظرة تجارية",
          "moq": "5 كغ بالجملة / 50 وحدة بعلامة خاصة",
          "packagingFormats": [
            "أكياس مزدوجة 5 و25 كغ",
            "أكياس بسحاب وبرطمانات 100–200 غ (علامة خاصة)"
          ],
          "shelfLife": "مكان جاف ومغلق؛ انظر وثائق الدفعة",
          "certifications": "وثائق لكل دفعة؛ التحاليل عند الطلب",
          "exportDocs": [
            "البطاقة التقنية",
            "شهادة المنشأ",
            "الفاتورة التجارية",
            "قائمة التعبئة"
          ]
        },
        "faq": [
          {
            "q": "هل يصبغ السدر الشعر؟",
            "a": "لا، خلافاً للحناء."
          },
          {
            "q": "هل يغني عن الشامبو؟",
            "a": "يستعمله كثيرون غسولاً لطيفاً قليل الرغوة، وهو أقل رغوة بكثير من الشامبو المعتاد."
          },
          {
            "q": "هل يُمزج بالغاسول؟",
            "a": "نعم، يُجمعان كثيراً في قناع منظف للشعر."
          },
          {
            "q": "كيف يُحفظ مسحوق السدر؟",
            "a": "في كيس أو برطمان مغلق بعيداً عن الرطوبة وأشعة الشمس، فالرطوبة تسبب التكتل وقد تؤثر على جودته الميكروبيولوجية؛ أغلقوا العبوة جيداً بعد كل استعمال."
          },
          {
            "q": "هل يناسب السدر فروة الرأس الدهنية؟",
            "a": "يفضله كثير من أصحاب فروة الرأس الدهنية لأنه ينظف دون مواد تنعيم ثقيلة. اشطفوا جيداً وعدّلوا عدد المرات واختبروا الحساسية أولاً."
          },
          {
            "q": "ما الحد الأدنى للطلب؟",
            "a": "5 كغ بالجملة أو 50 وحدة بعلامة خاصة."
          }
        ]
      },
      "es": {
        "title": "Polvo de sidr: el lavado vegetal espumoso para cabello y cuero cabelludo",
        "metaTitle": "Polvo de Sidr: Lavado Capilar Natural y Venta a Granel",
        "metaDescription": "Qué es el polvo de hoja de sidr (Ziziphus spina-christi), por qué hace espuma, cómo usarlo como lavado suave o mascarilla, comparación con henna y ghassoul, y formatos a granel.",
        "badge": "Guía de polvos botánicos",
        "lead": "El polvo de sidr es la hoja seca y finamente molida del azufaifo de Cristo, Ziziphus spina-christi. Batido con agua tibia produce una espuma ligera gracias a las saponinas de sus hojas, y se usa desde hace generaciones en el norte de África y Oriente Medio para lavar el cabello con suavidad. No tiñe, por lo que es apto para cabello claro, canoso y teñido.",
        "excerpt": "Polvo de hoja de Ziziphus para un lavado suave sin sulfatos: química, uso, comparaciones y formatos.",
        "readTime": "7 min de lectura",
        "date": "Actualizado en diciembre de 2026",
        "author": {
          "name": "Equipo editorial de Moroccan Skin Care",
          "role": "Equipo de producto y abastecimiento",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Qué es el sidr"
          },
          {
            "id": "why",
            "title": "Por qué hace espuma"
          },
          {
            "id": "use",
            "title": "Cómo se usa"
          },
          {
            "id": "compare",
            "title": "Sidr, henna y ghassoul"
          },
          {
            "id": "formats",
            "title": "Formatos de producto para marcas"
          },
          {
            "id": "sourcing",
            "title": "Calidad y formatos"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Qué es el sidr",
            "content": [
              "Ziziphus spina-christi es un árbol espinoso de las regiones áridas del norte de África y Oriente Medio, emparentado con el azufaifo. Sus hojas se recogen, se secan al sol y se micronizan en un polvo verde fino con un suave olor a heno.",
              "Tradicionalmente se ha usado para lavar cabello y cuerpo. Hoy interesa a marcas de cuidado capilar natural, «no-poo» y sin sulfatos, champús en polvo y kits de hammam."
            ],
            "image": {
              "src": "/image/moroccan-sidr-leaf-powder.webp",
              "alt": "Polvo verde de hoja de sidr"
            },
            "links": [
              {
                "label": "Ficha del sidr",
                "href": "/products/sidr-powder/"
              }
            ]
          },
          {
            "id": "why",
            "title": "2. Por qué hace espuma",
            "content": [
              "Las hojas de sidr contienen saponinas, compuestos vegetales de estructura similar al jabón que reducen la tensión superficial del agua y forman espuma. Los estudios fitoquímicos de las hojas de Ziziphus spina-christi han aislado saponinas de tipo damarano, además de flavonoides y otros compuestos.",
              "La espuma es ligera comparada con un champú sintético, pero suficiente para arrastrar grasa y suciedad del cuero cabelludo sin resecarlo; de ahí su fama de lavado suave."
            ],
            "takeaways": [
              "Hojas ricas en saponinas",
              "Espuma natural ligera",
              "Limpieza suave sin teñir"
            ]
          },
          {
            "id": "use",
            "title": "3. Cómo se usa",
            "content": [
              "Lavado: mezcle 2–3 cucharadas con agua tibia y bata hasta obtener una pasta lisa y algo espumosa. Aplique sobre cabello y cuero cabelludo húmedos, masajee y deje 5–10 minutos. Aclare a fondo; unas gotas de aceite de argán en las puntas ayudan a desenredar. Mascarilla: espese la pasta y déjela más tiempo, con yogur o un poco de aceite si lo desea.",
              "Aclare muy bien para eliminar todas las partículas vegetales. Puede pasar la pasta por un colador fino si prefiere una textura más suave."
            ],
            "links": [
              {
                "label": "Aceite de argán cosmético",
                "href": "/blog/cosmetic-argan-oil/"
              }
            ],
            "callout": {
              "title": "Precauciones",
              "text": "Evite el contacto con los ojos y pruebe en el cuero cabelludo antes del primer uso. Consérvelo seco."
            }
          },
          {
            "id": "compare",
            "title": "4. Sidr, henna y ghassoul",
            "content": [
              "La henna tiñe el cabello de rojo anaranjado y se usa para colorear y acondicionar; el sidr no tiñe. El ghassoul es una arcilla mineral que limpia por absorción sin espuma; el sidr es una planta que limpia con saponinas y hace algo de espuma. Muchas personas alternan sidr y ghassoul o los mezclan en una mascarilla limpiadora.",
              "Para una marca, el sidr cuenta una historia sencilla: una planta, un uso, un lavado suave."
            ],
            "links": [
              {
                "label": "Guía del ghassoul",
                "href": "/blog/moroccan-ghassoul-clay/"
              },
              {
                "label": "Arcillas y polvos comparados",
                "href": "/blog/moroccan-clays-and-powders-compared/"
              }
            ]
          },
          {
            "id": "formats",
            "title": "5. Formatos de producto para marcas",
            "content": [
              "El producto más sencillo es el polvo de sidr puro en bolsa, vendido como lavado capilar natural con instrucciones claras. Muchas marcas van más allá con un champú en polvo — sidr con ghassoul para una limpieza más profunda, o con rosa o lavanda secas para el aroma — que se mantiene anhidro, ligero de enviar y fácil de conservar.",
              "El sidr también se usa en mascarillas capilares y champús sólidos, donde sus finas partículas aportan un aspecto natural y sus saponinas contribuyen a la limpieza. En productos acuosos como los champús líquidos, el polvo suele sustituirse por un extracto, que es una materia prima distinta y necesita su propia documentación.",
              "Para hammam y spa, el granel es la opción económica: los terapeutas preparan pasta fresca para cada cliente y el mismo polvo sirve para lavar el cabello y como mascarilla corporal suave."
            ],
            "image": {
              "src": "/image/moroccan-ghassoul-clay-powder.webp",
              "alt": "Polvo de ghassoul que a menudo se mezcla con sidr"
            },
            "takeaways": [
              "Polvo puro o mezclas de champú en polvo",
              "Formatos anhidros fáciles de enviar",
              "Los extractos son otra materia prima"
            ]
          },
          {
            "id": "sourcing",
            "title": "6. Calidad y formatos",
            "content": [
              "Un buen sidr es verde, fino y sin tallos ni arena. Pida la granulometría, la humedad y los resultados microbiológicos del lote. Evite «frena la caída» o «elimina la caspa»; utilice «limpia suavemente cabello y cuero cabelludo» y «lavado vegetal natural», de acuerdo con las normas de declaraciones cosméticas.",
              "Suministramos sidr en sacos de doble capa de 5 y 25 kg (mínimo 5 kg) y en bolsas zip o tarros de 100–200 g con su marca desde 50 unidades."
            ],
            "links": [
              {
                "label": "Servicio de marca propia",
                "href": "/private-label/"
              },
              {
                "label": "Solicitar presupuesto",
                "href": "/contact/"
              }
            ]
          }
        ],
        "b2bGuide": {
          "title": "Polvo de sidr: resumen comercial",
          "moq": "5 kg a granel / 50 unidades en marca propia",
          "packagingFormats": [
            "Sacos de doble capa de 5 y 25 kg",
            "Bolsas zip y tarros de 100–200 g (marca propia)"
          ],
          "shelfLife": "Seco y cerrado; ver documentos del lote",
          "certifications": "Documentación por lote; análisis bajo petición",
          "exportDocs": [
            "Ficha técnica",
            "Certificado de origen",
            "Factura comercial",
            "Lista de embalaje"
          ]
        },
        "faq": [
          {
            "q": "¿El sidr tiñe el cabello?",
            "a": "No, a diferencia de la henna."
          },
          {
            "q": "¿Puede sustituir al champú?",
            "a": "Muchas personas lo usan como lavado suave con poca espuma; espuma mucho menos que un champú convencional."
          },
          {
            "q": "¿Se puede mezclar con ghassoul?",
            "a": "Sí, a menudo se combinan en una mascarilla capilar limpiadora."
          },
          {
            "q": "¿Cómo se conserva el polvo de sidr?",
            "a": "En una bolsa o tarro cerrado, lejos de la humedad y del sol directo. La humedad apelmaza el polvo y puede afectar a su calidad microbiológica; cierre bien el envase tras cada uso."
          },
          {
            "q": "¿El sidr es adecuado para cuero cabelludo graso?",
            "a": "Muchas personas con cuero cabelludo graso lo prefieren porque limpia sin acondicionadores pesados. Aclare bien, ajuste la frecuencia y haga una prueba previa."
          },
          {
            "q": "¿Cuál es el pedido mínimo?",
            "a": "5 kg a granel o 50 unidades en marca propia."
          }
        ]
      }
    },
    {
      "slug": "moroccan-clays-and-powders-compared",
      "category": "clays-powders",
      "image": "/image/moroccan-ghassoul-clay-powder.webp",
      "productSlug": "moroccan-ghassoul-clay",
      "readTime": "8 min read",
      "date": "2026-12-08",
      "updated": "2026-12-08",
      "relatedArticles": [
        "moroccan-ghassoul-clay",
        "blue-nila-powder",
        "aker-fassi-powder"
      ],
      "references": [
        {
          "title": "Benhammou A, et al. Characterization of Moroccan ghassoul (stevensite). Clays and Clay Minerals. 2009",
          "url": "https://link.springer.com/article/10.1346/CCMN.2009.0570212"
        },
        {
          "title": "Review: Ziziphus spina-christi — phytochemistry and traditional uses (PMC9168210)",
          "url": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9168210/"
        },
        {
          "title": "Anthocyanin pigments of corn poppy (Papaver rhoeas) petals — Studia UBB Chemia",
          "url": "https://studia.reviste.ubbcluj.ro/index.php/chemia/article/view/8012"
        },
        {
          "title": "Regulation (EC) No 1223/2009 — Annexes incl. colourants (legislation.gov.uk)",
          "url": "https://legislation.gov.uk/eur/2009/1223/contents/2020-05-01"
        },
        {
          "title": "Commission Regulation (EU) No 655/2013 — common criteria for cosmetic claims",
          "url": "https://eur-lex.europa.eu/eli/reg/2013/655/oj"
        }
      ],
      "en": {
        "title": "Ghassoul, Nila, Aker Fassi, Tbrima and Sidr Compared: Which Moroccan Powder for Which Product?",
        "metaTitle": "Moroccan Clays & Powders Compared | Ghassoul, Nila, Sidr",
        "metaDescription": "How ghassoul, nila, aker fassi, tbrima and sidr differ: what each is, what it does, how to use it and how to formulate and label it for B2B lines.",
        "badge": "Ingredient Comparison",
        "lead": "Five Moroccan powders are often sold side by side, but they do very different jobs. Ghassoul is a cleansing clay, nila and aker fassi are colour-bearing powders, tbrima is a herbal scrub blend and sidr is a saponin-rich hair wash. Choosing the right one depends on the product you want to build.",
        "excerpt": "A side-by-side guide to Morocco's five traditional beauty powders — what each one is, what it does and which products it suits.",
        "readTime": "8 min read",
        "date": "December 2026",
        "author": {
          "name": "Moroccan Skin Care Editorial Team",
          "role": "Product & Sourcing Team",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "quick-answer",
            "title": "Quick answer"
          },
          {
            "id": "ghassoul",
            "title": "Ghassoul: the cleansing clay"
          },
          {
            "id": "nila-aker-fassi",
            "title": "Nila and aker fassi: colour and ritual"
          },
          {
            "id": "tbrima-sidr",
            "title": "Tbrima and sidr: body scrub and hair wash"
          },
          {
            "id": "use-cases",
            "title": "Choosing by use case"
          },
          {
            "id": "formulation",
            "title": "Formulation, labelling and quality checks"
          }
        ],
        "sections": [
          {
            "id": "quick-answer",
            "title": "1. Quick answer: which powder does what?",
            "content": [
              "Ghassoul is the choice for cleansing and purifying masks for face, body and hair. Nila is used in brightening-look masks and hammam scrubs and as a blue colourant for soaps. Aker fassi is a red plant powder used as a natural lip and cheek tint and in radiance masks. Tbrima is a blend of dried herbs and flowers used as a gentle body scrub in the hammam. Sidr is a leaf powder with natural saponins, used mainly as a hair wash.",
              "In practice, many successful product lines combine two of them: ghassoul with aker fassi for a rosy face mask, black soap with nila or tbrima for a hammam scrub, and sidr with ghassoul for a natural hair wash."
            ],
            "takeaways": [
              "Cleansing and oil absorption: ghassoul",
              "Colour and ritual: nila (blue), aker fassi (red)",
              "Body scrub: tbrima",
              "Hair wash: sidr"
            ]
          },
          {
            "id": "ghassoul",
            "title": "2. Ghassoul: the cleansing clay",
            "content": [
              "Ghassoul (rhassoul) is a magnesium-rich stevensite clay mined in the Middle Atlas. Mixed with water or rose water it forms a smooth paste that absorbs excess sebum and impurities, then rinses away easily. It is used as a face and body mask, the final step of the hammam, and as a soap-free hair wash.",
              "For brands, ghassoul works in powder masks, ready-to-use pastes, solid shampoos, bath powders and soaps. Flakes suit traditional retail; micronised powder is easier to formulate. Ask for heavy-metal results on the COA, as for any natural clay."
            ],
            "image": {
              "src": "/image/moroccan-ghassoul-clay-powder.webp",
              "alt": "Ghassoul clay powder"
            }
          },
          {
            "id": "nila-aker-fassi",
            "title": "3. Nila and aker fassi: colour and ritual",
            "content": [
              "Nila is a deep-blue powder derived from indigo-producing plants, traditionally mixed with black soap or yoghurt in southern Morocco. It gives masks and scrubs a striking colour and is associated with a fresher, brighter look. It is not a skin-lightening agent and should not be marketed as one.",
              "Aker fassi is made from dried poppy petals and pomegranate peel, ground into a red powder. Moistened, it gives a soft rosy tint to lips and cheeks and is famous in its small terracotta pots. Because both powders bring colour, check their regulatory status as cosmetic colourants for your intended use — especially aker fassi on lips."
            ],
            "callout": {
              "title": "Watch for adulteration",
              "text": "Cheap 'nila' can be synthetic blue pigment and cheap aker fassi can contain synthetic dyes. Ask for purity and heavy-metal reports with every lot."
            },
            "image": {
              "src": "/image/moroccan-blue-nila-raw-powder.webp",
              "alt": "Blue nila powder"
            }
          },
          {
            "id": "tbrima-sidr",
            "title": "4. Tbrima and sidr: body scrub and hair wash",
            "content": [
              "Tbrima (tabrima) is a family recipe of dried aromatic plants — often rose petals, lavender, rosemary and chamomile. Mixed with black soap or rose water and massaged on warm skin, it gently exfoliates and leaves a herbal scent. Since recipes vary, get the exact botanical composition of each lot to build an accurate INCI list.",
              "Sidr is powdered Ziziphus spina-christi leaf. Its saponins create a light foam in warm water, making it a traditional soap-free hair wash that does not colour the hair. It fits natural hair-care lines, powder shampoos and hammam hair sets."
            ],
            "image": {
              "src": "/image/moroccan-tabrima-herbal-powder.webp",
              "alt": "Tbrima herbal powder"
            }
          },
          {
            "id": "use-cases",
            "title": "5. Choosing by use case",
            "content": [
              "For oily or combination skin and a deep-cleansing mask, start with ghassoul. For a gentle, non-foaming hair wash, choose ghassoul or sidr — sidr if you want a light natural foam. For a scented body polish in the hammam, choose tbrima. For a visual signature treatment, add a pinch of blue nila to black soap. For a natural lip or cheek tint, aker fassi is the traditional choice, subject to colourant checks.",
              "Most spas and brands do not need all five at launch. A practical starting set is ghassoul plus one complementary powder chosen for the story you want to tell."
            ],
            "takeaways": [
              "Deep cleansing: ghassoul",
              "Hair wash: ghassoul or sidr",
              "Scent: tbrima; colour: nila or aker fassi"
            ]
          },
          {
            "id": "formulation",
            "title": "6. Formulation, labelling and quality checks",
            "content": [
              "All five are dry powders, so moisture control matters: use lined bags, airtight jars and a silica sachet for retail. Pastes and ready-to-use masks contain water and need a preservation strategy validated for your market.",
              "Before launch, confirm INCI names, allergens (for example, henna in some tbrima recipes) and colourant rules for nila and aker fassi with your safety assessor. Keep claims cosmetic: 'purifies', 'adds a rosy tint', 'gently exfoliates' — not medical or whitening claims."
            ],
            "takeaways": [
              "Request COA with heavy metals and microbiology for every lot",
              "Validate colourant use of nila and aker fassi",
              "Keep marketing claims cosmetic"
            ]
          }
        ],
        "b2bGuide": {
          "title": "Moroccan Powders — Commercial Overview",
          "moq": "From 1 kg (aker fassi) / 5 kg (nila, tbrima, sidr) / 10 kg (ghassoul) in bulk; 50 units in private label",
          "packagingFormats": [
            "Lined bulk bags (1–25 kg)",
            "Retail jars and stand-up pouches (50–500 g)",
            "Traditional terracotta pots for aker fassi"
          ],
          "shelfLife": "Typically 36 months for dry powders stored dry and away from light",
          "certifications": "Per-lot COA (purity, heavy metals, microbiology); certificates on request",
          "exportDocs": [
            "Certificate of Analysis (COA)",
            "Safety Data Sheet (SDS)",
            "Certificate of Origin",
            "Botanical composition (tbrima)"
          ]
        },
        "faq": [
          {
            "q": "Which Moroccan powder is best for oily skin?",
            "a": "Ghassoul clay, used as a weekly mask, absorbs excess sebum and rinses easily."
          },
          {
            "q": "Can I mix ghassoul and aker fassi?",
            "a": "Yes. A small amount of aker fassi in a ghassoul and rose water mask is a classic combination for a rosy, fresh look."
          },
          {
            "q": "Which powder should a new brand launch first?",
            "a": "Ghassoul is usually the easiest first reference: well known, versatile for face, body and hair, and simple to explain."
          },
          {
            "q": "Is sidr the same as henna?",
            "a": "No. Sidr comes from jujube leaves and does not dye hair; henna comes from Lawsonia inermis and colours hair."
          }
        ]
      },
      "fr": {
        "title": "Ghassoul, Nila, Aker Fassi, Tbrima et Sidr : Quelle Poudre Marocaine pour Quel Produit ?",
        "metaTitle": "Poudres Marocaines Comparées | Ghassoul, Nila, Sidr",
        "metaDescription": "Ghassoul, nila, aker fassi, tbrima et sidr : ce que sont ces poudres, leurs usages et comment les formuler et les étiqueter pour une gamme B2B.",
        "badge": "Comparatif d'Ingrédients",
        "lead": "Cinq poudres marocaines sont souvent vendues côte à côte, mais elles n'ont pas du tout le même rôle. Le ghassoul est une argile lavante, la nila et l'aker fassi sont des poudres colorées, la tbrima est un mélange d'herbes pour gommage et le sidr un lavant capillaire riche en saponines.",
        "excerpt": "Un guide comparatif des cinq poudres de beauté traditionnelles du Maroc : ce qu'elles sont, ce qu'elles font et les produits qui leur conviennent.",
        "readTime": "8 min de lecture",
        "date": "Décembre 2026",
        "author": {
          "name": "Équipe éditoriale Moroccan Skin Care",
          "role": "Équipe produit et sourcing",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "quick-answer",
            "title": "Réponse rapide"
          },
          {
            "id": "ghassoul",
            "title": "Ghassoul : l'argile lavante"
          },
          {
            "id": "nila-aker-fassi",
            "title": "Nila et aker fassi : couleur et rituel"
          },
          {
            "id": "tbrima-sidr",
            "title": "Tbrima et sidr : gommage et lavage capillaire"
          },
          {
            "id": "use-cases",
            "title": "Choisir selon l'usage"
          },
          {
            "id": "formulation",
            "title": "Formulation, étiquetage et contrôles"
          }
        ],
        "sections": [
          {
            "id": "quick-answer",
            "title": "1. Réponse rapide : quelle poudre pour quoi ?",
            "content": [
              "Le ghassoul sert aux masques nettoyants et purifiants pour le visage, le corps et les cheveux. La nila entre dans les masques éclat et les gommages hammam, et colore les savons en bleu. L'aker fassi est une poudre végétale rouge utilisée comme teinte naturelle des lèvres et des joues et dans les masques éclat. La tbrima est un mélange d'herbes et de fleurs séchées utilisé en gommage doux au hammam. Le sidr est une poudre de feuilles riche en saponines, surtout utilisée pour laver les cheveux.",
              "Beaucoup de gammes efficaces en associent deux : ghassoul et aker fassi pour un masque rosé, savon noir et nila ou tbrima pour un gommage hammam, sidr et ghassoul pour un lavage capillaire naturel."
            ],
            "takeaways": [
              "Nettoyage et absorption du sébum : ghassoul",
              "Couleur et rituel : nila (bleu), aker fassi (rouge)",
              "Gommage du corps : tbrima",
              "Lavage des cheveux : sidr"
            ]
          },
          {
            "id": "ghassoul",
            "title": "2. Ghassoul : l'argile lavante",
            "content": [
              "Le ghassoul (rhassoul) est une argile de stévensite riche en magnésium extraite dans le Moyen Atlas. Mélangé à l'eau ou à l'eau de rose, il forme une pâte qui absorbe l'excès de sébum et les impuretés puis se rince facilement. Il s'utilise en masque visage et corps, en dernière étape du hammam et en lavage capillaire sans savon.",
              "Pour les marques, il convient aux masques en poudre, pâtes prêtes à l'emploi, shampooings solides, poudres de bain et savons. Les plaquettes conviennent à la vente traditionnelle, la poudre micronisée à la formulation. Demandez les résultats métaux lourds sur le COA."
            ],
            "image": {
              "src": "/image/moroccan-ghassoul-clay-powder.webp",
              "alt": "Poudre de ghassoul"
            }
          },
          {
            "id": "nila-aker-fassi",
            "title": "3. Nila et aker fassi : couleur et rituel",
            "content": [
              "La nila est une poudre bleu profond issue de plantes à indigo, traditionnellement mélangée au savon noir ou au yaourt dans le sud du Maroc. Elle donne une couleur spectaculaire aux masques et gommages et est associée à un teint plus frais. Ce n'est pas un agent éclaircissant et elle ne doit pas être présentée comme tel.",
              "L'aker fassi est préparé à partir de pétales de coquelicot et d'écorce de grenade. Humidifié, il teinte lèvres et joues d'un rose doux, notamment dans ses petits pots en terre cuite. Ces deux poudres apportant de la couleur, vérifiez leur statut de colorant cosmétique pour l'usage visé, en particulier l'aker fassi sur les lèvres."
            ],
            "callout": {
              "title": "Attention aux falsifications",
              "text": "Une « nila » bon marché peut être un pigment bleu synthétique et un aker fassi bon marché peut contenir des colorants synthétiques. Exigez des analyses de pureté et de métaux lourds par lot."
            },
            "image": {
              "src": "/image/moroccan-blue-nila-raw-powder.webp",
              "alt": "Poudre de nila bleue"
            }
          },
          {
            "id": "tbrima-sidr",
            "title": "4. Tbrima et sidr : gommage et lavage capillaire",
            "content": [
              "La tbrima (tabrima) est une recette familiale de plantes aromatiques séchées — souvent rose, lavande, romarin et camomille. Mélangée au savon noir ou à l'eau de rose et massée sur peau chaude, elle exfolie doucement et parfume la peau. Les recettes variant, obtenez la composition botanique de chaque lot pour votre liste INCI.",
              "Le sidr est la feuille de Ziziphus spina-christi en poudre. Ses saponines moussent légèrement dans l'eau tiède : c'est un lavant capillaire traditionnel sans savon qui ne colore pas les cheveux."
            ],
            "image": {
              "src": "/image/moroccan-tabrima-herbal-powder.webp",
              "alt": "Poudre de tbrima"
            }
          },
          {
            "id": "use-cases",
            "title": "5. Choisir selon l'usage",
            "content": [
              "Pour une peau grasse ou mixte et un masque purifiant, commencez par le ghassoul. Pour un lavage capillaire doux sans mousse, choisissez le ghassoul ou le sidr — le sidr pour une légère mousse naturelle. Pour un polissage parfumé au hammam, la tbrima. Pour un soin signature visuel, une pincée de nila bleue dans le savon noir. Pour une teinte naturelle des lèvres ou des joues, l'aker fassi est le choix traditionnel, sous réserve des vérifications sur les colorants.",
              "La plupart des spas et marques n'ont pas besoin des cinq au lancement : un premier assortiment pratique associe le ghassoul à une poudre complémentaire choisie selon l'histoire à raconter."
            ],
            "takeaways": [
              "Purifier : ghassoul",
              "Laver les cheveux : ghassoul ou sidr",
              "Parfum : tbrima ; couleur : nila ou aker fassi"
            ]
          },
          {
            "id": "formulation",
            "title": "6. Formulation, étiquetage et contrôles",
            "content": [
              "Ces cinq poudres craignent l'humidité : sacs doublés, pots hermétiques et sachet déshydratant pour la vente au détail. Les pâtes et masques prêts à l'emploi contiennent de l'eau et nécessitent une stratégie de conservation validée.",
              "Avant le lancement, validez noms INCI, allergènes (par exemple le henné dans certaines tbrimas) et règles sur les colorants pour la nila et l'aker fassi avec votre évaluateur de sécurité. Gardez des allégations cosmétiques : « purifie », « teinte rosée », « exfolie en douceur »."
            ],
            "takeaways": [
              "COA avec métaux lourds et microbiologie pour chaque lot",
              "Valider l'usage colorant de la nila et de l'aker fassi",
              "Allégations strictement cosmétiques"
            ]
          }
        ],
        "b2bGuide": {
          "title": "Poudres Marocaines — Synthèse Commerciale",
          "moq": "Dès 1 kg (aker fassi) / 5 kg (nila, tbrima, sidr) / 10 kg (ghassoul) en vrac ; 50 unités en marque blanche",
          "packagingFormats": [
            "Sacs doublés en vrac (1–25 kg)",
            "Pots et sachets (50–500 g)",
            "Pots traditionnels en terre cuite pour l'aker fassi"
          ],
          "shelfLife": "Généralement 36 mois pour des poudres conservées au sec et à l'abri de la lumière",
          "certifications": "COA par lot (pureté, métaux lourds, microbiologie) ; certificats sur demande",
          "exportDocs": [
            "Certificat d'Analyse (COA)",
            "Fiche de Données de Sécurité (FDS)",
            "Certificat d'Origine",
            "Composition botanique (tbrima)"
          ]
        },
        "faq": [
          {
            "q": "Quelle poudre marocaine pour une peau grasse ?",
            "a": "Le ghassoul, en masque hebdomadaire, absorbe l'excès de sébum et se rince facilement."
          },
          {
            "q": "Peut-on mélanger ghassoul et aker fassi ?",
            "a": "Oui, un peu d'aker fassi dans un masque ghassoul–eau de rose est une association classique pour un teint rosé."
          },
          {
            "q": "Quelle poudre une nouvelle marque doit-elle lancer en premier ?",
            "a": "Le ghassoul est généralement la première référence la plus simple : connu, polyvalent (visage, corps, cheveux) et facile à expliquer."
          },
          {
            "q": "Le sidr est-il du henné ?",
            "a": "Non. Le sidr vient du jujubier et ne colore pas les cheveux ; le henné vient de Lawsonia inermis et colore."
          }
        ]
      },
      "ar": {
        "title": "الغاسول والنيلة والعكر الفاسي والتبريمة والسدر: أي مسحوق مغربي لأي منتج؟",
        "metaTitle": "مقارنة المساحيق المغربية | الغاسول والنيلة والسدر",
        "metaDescription": "الفرق بين الغاسول والنيلة والعكر الفاسي والتبريمة والسدر: ما هي، وما استعمالاتها، وكيف تُصنَّع وتُوسَم لمنتجات الجملة والعلامات الخاصة.",
        "badge": "مقارنة المكونات",
        "lead": "تُباع خمسة مساحيق مغربية غالباً جنباً إلى جنب، لكن لكل منها وظيفة مختلفة: الغاسول طين منظف، والنيلة والعكر الفاسي مساحيق ملونة، والتبريمة خليط أعشاب للتقشير، والسدر غسول للشعر غني بالصابونينات.",
        "excerpt": "دليل مقارن لمساحيق الجمال المغربية التقليدية الخمسة: ما هي، وما الذي تقدمه، والمنتجات المناسبة لكل منها.",
        "readTime": "8 دقائق قراءة",
        "date": "دجنبر 2026",
        "author": {
          "name": "فريق تحرير Moroccan Skin Care",
          "role": "فريق المنتجات والتوريد",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "quick-answer",
            "title": "الجواب المختصر"
          },
          {
            "id": "ghassoul",
            "title": "الغاسول: الطين المنظف"
          },
          {
            "id": "nila-aker-fassi",
            "title": "النيلة والعكر الفاسي: اللون والطقس"
          },
          {
            "id": "tbrima-sidr",
            "title": "التبريمة والسدر: التقشير وغسل الشعر"
          },
          {
            "id": "use-cases",
            "title": "الاختيار حسب الاستعمال"
          },
          {
            "id": "formulation",
            "title": "التصنيع والتوسيم ومراقبة الجودة"
          }
        ],
        "sections": [
          {
            "id": "quick-answer",
            "title": "1. الجواب المختصر: أي مسحوق لأي استعمال؟",
            "content": [
              "الغاسول لأقنعة التنظيف والتنقية للوجه والجسم والشعر. النيلة لأقنعة الإشراق ومقشرات الحمام وتلوين الصابون بالأزرق. العكر الفاسي مسحوق نباتي أحمر يُستعمل كملوّن طبيعي للشفاه والخدود وفي أقنعة الإشراق. التبريمة خليط أعشاب وزهور مجففة يُستعمل كمقشر لطيف في الحمام. السدر مسحوق أوراق غني بالصابونينات يُستعمل أساساً لغسل الشعر.",
              "كثير من التشكيلات الناجحة تجمع بين اثنين منها: الغاسول مع العكر الفاسي لقناع وردي، الصابون البلدي مع النيلة أو التبريمة لمقشر الحمام، والسدر مع الغاسول لغسول شعر طبيعي."
            ],
            "takeaways": [
              "التنظيف وامتصاص الدهون: الغاسول",
              "اللون والطقس: النيلة (أزرق) والعكر الفاسي (أحمر)",
              "تقشير الجسم: التبريمة",
              "غسل الشعر: السدر"
            ]
          },
          {
            "id": "ghassoul",
            "title": "2. الغاسول: الطين المنظف",
            "content": [
              "الغاسول طين ستيفنسيت غني بالمغنيسيوم يُستخرج من الأطلس المتوسط. عند خلطه بالماء أو ماء الورد يصبح عجينة تمتص الدهون الزائدة والشوائب وتُشطف بسهولة. يُستعمل قناعاً للوجه والجسم وخطوة أخيرة في الحمام وغسولاً للشعر دون صابون.",
              "يناسب العلامات في الأقنعة البودرة والعجائن الجاهزة والشامبو الصلب ومساحيق الاستحمام والصابون. الرقائق للبيع التقليدي والمسحوق الناعم للتصنيع. اطلبوا نتائج المعادن الثقيلة في شهادة التحليل."
            ],
            "image": {
              "src": "/image/moroccan-ghassoul-clay-powder.webp",
              "alt": "مسحوق الغاسول"
            }
          },
          {
            "id": "nila-aker-fassi",
            "title": "3. النيلة والعكر الفاسي: اللون والطقس",
            "content": [
              "النيلة مسحوق أزرق داكن من نباتات النيلة يُمزج تقليدياً بالصابون البلدي أو الزبادي في جنوب المغرب. تمنح الأقنعة والمقشرات لوناً لافتاً وترتبط بمظهر أكثر نضارة، لكنها ليست مادة تفتيح ولا يجب تسويقها كذلك.",
              "العكر الفاسي مصنوع من بتلات شقائق النعمان وقشر الرمان. عند ترطيبه يمنح الشفاه والخدود لوناً وردياً ناعماً، ويشتهر بأوانيه الفخارية الصغيرة. وبما أن المسحوقين يضيفان لوناً، تحققوا من وضعهما كملونات تجميلية، خاصة العكر الفاسي على الشفاه."
            ],
            "callout": {
              "title": "احذروا الغش",
              "text": "قد تكون «النيلة» الرخيصة صبغة زرقاء اصطناعية، وقد يحتوي العكر الفاسي الرخيص على ملونات اصطناعية. اطلبوا تحاليل النقاوة والمعادن الثقيلة لكل دفعة."
            },
            "image": {
              "src": "/image/moroccan-blue-nila-raw-powder.webp",
              "alt": "مسحوق النيلة الزرقاء"
            }
          },
          {
            "id": "tbrima-sidr",
            "title": "4. التبريمة والسدر: التقشير وغسل الشعر",
            "content": [
              "التبريمة وصفة عائلية من نباتات عطرية مجففة، غالباً الورد والخزامى وإكليل الجبل والبابونج. ممزوجة بالصابون البلدي أو ماء الورد ومدلّكة على البشرة الدافئة تقشر بلطف وتعطر البشرة. ولأن الوصفات تختلف، احصلوا على التركيبة النباتية لكل دفعة لقائمة المكونات.",
              "السدر هو أوراق Ziziphus spina-christi المطحونة. صابونيناته تُحدث رغوة خفيفة في الماء الدافئ، فهو غسول تقليدي للشعر دون صابون ولا يغير لونه."
            ],
            "image": {
              "src": "/image/moroccan-tabrima-herbal-powder.webp",
              "alt": "مسحوق التبريمة"
            }
          },
          {
            "id": "use-cases",
            "title": "5. الاختيار حسب الاستعمال",
            "content": [
              "للبشرة الدهنية أو المختلطة وقناع منظف عميق ابدأوا بالغاسول. ولغسل لطيف للشعر دون رغوة اختاروا الغاسول أو السدر — السدر إن أردتم رغوة طبيعية خفيفة. ولصقل معطر في الحمام اختاروا التبريمة. ولعلاج مميز بصرياً أضيفوا رشة نيلة زرقاء إلى الصابون البلدي. ولصبغة طبيعية للشفاه أو الخدود فالعكر الفاسي هو الخيار التقليدي، مع مراعاة قواعد الملونات.",
              "لا تحتاج معظم المنتجعات والعلامات إلى الخمسة عند الانطلاق؛ فمجموعة البداية العملية هي الغاسول مع مسحوق مكمل يُختار حسب القصة التي تريدون روايتها."
            ],
            "takeaways": [
              "تنظيف عميق: الغاسول",
              "غسل الشعر: الغاسول أو السدر",
              "الرائحة: التبريمة؛ اللون: النيلة أو العكر الفاسي"
            ]
          },
          {
            "id": "formulation",
            "title": "6. التصنيع والتوسيم ومراقبة الجودة",
            "content": [
              "هذه المساحيق الخمسة حساسة للرطوبة: أكياس مبطنة وعلب محكمة وكيس مجفف للبيع بالتقسيط. العجائن والأقنعة الجاهزة تحتوي على الماء وتحتاج إلى نظام حفظ مُصادق عليه.",
              "قبل الإطلاق، تحققوا مع مقيّم السلامة من أسماء INCI ومسببات الحساسية (مثل الحناء في بعض وصفات التبريمة) وقواعد الملونات للنيلة والعكر الفاسي. حافظوا على ادعاءات تجميلية: «ينقي»، «لون وردي»، «يقشر بلطف»."
            ],
            "takeaways": [
              "شهادة تحليل تشمل المعادن الثقيلة والميكروبيولوجيا لكل دفعة",
              "المصادقة على استعمال النيلة والعكر الفاسي كملونات",
              "ادعاءات تجميلية فقط"
            ]
          }
        ],
        "b2bGuide": {
          "title": "المساحيق المغربية — نظرة تجارية",
          "moq": "من 1 كغ (العكر الفاسي) / 5 كغ (النيلة، التبريمة، السدر) / 10 كغ (الغاسول) بالجملة؛ 50 عبوة للعلامة الخاصة",
          "packagingFormats": [
            "أكياس مبطنة بالجملة (1–25 كغ)",
            "علب وأكياس للبيع (50–500 غ)",
            "أوانٍ فخارية تقليدية للعكر الفاسي"
          ],
          "shelfLife": "عادة 36 شهراً للمساحيق المحفوظة في مكان جاف بعيداً عن الضوء",
          "certifications": "شهادة تحليل لكل دفعة (النقاوة، المعادن الثقيلة، الميكروبيولوجيا)؛ الشهادات عند الطلب",
          "exportDocs": [
            "شهادة التحليل (COA)",
            "صحيفة بيانات السلامة (SDS)",
            "شهادة المنشأ",
            "التركيبة النباتية (التبريمة)"
          ]
        },
        "faq": [
          {
            "q": "أي مسحوق مغربي للبشرة الدهنية؟",
            "a": "الغاسول كقناع أسبوعي يمتص الدهون الزائدة ويُشطف بسهولة."
          },
          {
            "q": "هل يمكن خلط الغاسول والعكر الفاسي؟",
            "a": "نعم، القليل من العكر الفاسي في قناع الغاسول وماء الورد مزيج كلاسيكي لمظهر وردي."
          },
          {
            "q": "أي مسحوق تطلقه العلامة الجديدة أولاً؟",
            "a": "الغاسول عادة أسهل مرجع أول: معروف ومتعدد الاستعمالات للوجه والجسم والشعر وسهل الشرح."
          },
          {
            "q": "هل السدر هو الحناء؟",
            "a": "لا. السدر من أوراق شجرة السدر ولا يصبغ الشعر، أما الحناء فمن نبات Lawsonia inermis وتلوّن الشعر."
          }
        ]
      },
      "es": {
        "title": "Ghassoul, nila, aker fassi, tbrima y sidr: ¿qué polvo marroquí para cada producto?",
        "metaTitle": "Polvos Marroquíes Comparados | Ghassoul, Nila, Sidr",
        "metaDescription": "Diferencias entre ghassoul, nila, aker fassi, tbrima y sidr: qué son, para qué sirven y cómo formularlos y etiquetarlos en una línea B2B.",
        "badge": "Comparativa de ingredientes",
        "lead": "Cinco polvos marroquíes se venden a menudo juntos, pero cumplen funciones muy distintas. El ghassoul es una arcilla limpiadora; la nila y el aker fassi aportan color; la tbrima es una mezcla de hierbas para exfoliar, y el sidr es un lavado capilar rico en saponinas.",
        "excerpt": "Guía comparativa de los cinco polvos de belleza tradicionales de Marruecos: qué son, qué hacen y para qué productos sirven.",
        "readTime": "8 min de lectura",
        "date": "Diciembre de 2026",
        "author": {
          "name": "Equipo editorial de Moroccan Skin Care",
          "role": "Equipo de producto y abastecimiento",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "quick-answer",
            "title": "Respuesta rápida"
          },
          {
            "id": "ghassoul",
            "title": "Ghassoul: la arcilla limpiadora"
          },
          {
            "id": "nila-aker-fassi",
            "title": "Nila y aker fassi: color y ritual"
          },
          {
            "id": "tbrima-sidr",
            "title": "Tbrima y sidr: exfoliante y lavado capilar"
          },
          {
            "id": "use-cases",
            "title": "Elegir según el uso"
          },
          {
            "id": "formulation",
            "title": "Formulación, etiquetado y controles"
          }
        ],
        "sections": [
          {
            "id": "quick-answer",
            "title": "1. Respuesta rápida: ¿qué polvo para qué?",
            "content": [
              "El ghassoul es la opción para mascarillas limpiadoras y purificantes de rostro, cuerpo y cabello. La nila se usa en mascarillas de luminosidad, exfoliantes de hammam y como colorante azul para jabones. El aker fassi es un polvo vegetal rojo usado como tinte natural de labios y mejillas y en mascarillas. La tbrima es una mezcla de hierbas y flores secas que se usa como exfoliante suave en el hammam. El sidr es un polvo de hojas con saponinas naturales, usado sobre todo para lavar el cabello.",
              "Muchas líneas de éxito combinan dos: ghassoul con aker fassi para una mascarilla rosada, jabón negro con nila o tbrima para un exfoliante de hammam, y sidr con ghassoul para un lavado capilar natural."
            ],
            "takeaways": [
              "Limpieza y absorción de sebo: ghassoul",
              "Color y ritual: nila (azul), aker fassi (rojo)",
              "Exfoliación corporal: tbrima",
              "Lavado capilar: sidr"
            ]
          },
          {
            "id": "ghassoul",
            "title": "2. Ghassoul: la arcilla limpiadora",
            "content": [
              "El ghassoul (rhassoul) es una arcilla de estevensita rica en magnesio extraída en el Atlas medio. Mezclado con agua o agua de rosas forma una pasta que absorbe el exceso de sebo y las impurezas y se aclara fácilmente. Se usa como mascarilla facial y corporal, como último paso del hammam y como lavado capilar sin jabón.",
              "Para las marcas, sirve para mascarillas en polvo, pastas listas para usar, champús sólidos, sales de baño y jabones. Las láminas encajan en la venta tradicional; el polvo micronizado, en formulación. Pida los resultados de metales pesados en el COA."
            ],
            "image": {
              "src": "/image/moroccan-ghassoul-clay-powder.webp",
              "alt": "Polvo de ghassoul"
            }
          },
          {
            "id": "nila-aker-fassi",
            "title": "3. Nila y aker fassi: color y ritual",
            "content": [
              "La nila es un polvo azul intenso obtenido de plantas productoras de índigo y se mezcla tradicionalmente con jabón negro o yogur en el sur de Marruecos. Da un color llamativo a mascarillas y exfoliantes y se asocia a un aspecto más fresco. No es un agente aclarante y no debe comercializarse como tal.",
              "El aker fassi se elabora con pétalos de amapola y cáscara de granada. Humedecido, da un tono rosado suave a labios y mejillas, y es famoso por sus pequeños tarros de barro. Como ambos aportan color, compruebe su situación como colorantes cosméticos para el uso previsto, sobre todo el aker fassi en labios."
            ],
            "callout": {
              "title": "Cuidado con las falsificaciones",
              "text": "Una «nila» barata puede ser pigmento azul sintético y un aker fassi barato puede contener colorantes sintéticos. Exija análisis de pureza y metales pesados por lote."
            },
            "image": {
              "src": "/image/moroccan-blue-nila-raw-powder.webp",
              "alt": "Polvo de nila azul"
            }
          },
          {
            "id": "tbrima-sidr",
            "title": "4. Tbrima y sidr: exfoliante y lavado capilar",
            "content": [
              "La tbrima (tabrima) es una receta familiar de plantas aromáticas secas: suele incluir rosa, lavanda, romero y manzanilla. Mezclada con jabón negro o agua de rosas y masajeada sobre la piel caliente, exfolia suavemente y perfuma. Como las recetas varían, obtenga la composición botánica de cada lote para su lista INCI.",
              "El sidr es la hoja de Ziziphus spina-christi en polvo. Sus saponinas hacen una ligera espuma en agua tibia, por lo que es un lavado capilar tradicional sin jabón que no tiñe el cabello."
            ],
            "image": {
              "src": "/image/moroccan-tabrima-herbal-powder.webp",
              "alt": "Polvo de tbrima"
            }
          },
          {
            "id": "use-cases",
            "title": "5. Elegir según el uso",
            "content": [
              "Para piel grasa o mixta y una mascarilla de limpieza profunda, empiece por el ghassoul. Para un lavado capilar suave sin espuma, elija ghassoul o sidr — sidr si quiere una ligera espuma natural. Para un pulido corporal perfumado en el hammam, tbrima. Para un tratamiento con firma visual, una pizca de nila azul en el jabón negro. Para un tinte natural de labios o mejillas, el aker fassi es la opción tradicional, sujeta a las comprobaciones sobre colorantes.",
              "La mayoría de spas y marcas no necesitan los cinco al lanzarse: un primer surtido práctico combina ghassoul con un polvo complementario elegido según la historia que quiera contar."
            ],
            "takeaways": [
              "Limpieza profunda: ghassoul",
              "Lavado capilar: ghassoul o sidr",
              "Aroma: tbrima; color: nila o aker fassi"
            ]
          },
          {
            "id": "formulation",
            "title": "6. Formulación, etiquetado y controles",
            "content": [
              "Los cinco son polvos sensibles a la humedad: bolsas forradas, tarros herméticos y un sobre desecante para la venta al detalle. Las pastas y mascarillas listas para usar contienen agua y necesitan una estrategia de conservación validada.",
              "Antes del lanzamiento, valide con su evaluador de seguridad los nombres INCI, los alérgenos (por ejemplo, la henna de algunas tbrimas) y las normas sobre colorantes para la nila y el aker fassi. Mantenga declaraciones cosméticas: «purifica», «aporta un tono rosado», «exfolia suavemente»."
            ],
            "takeaways": [
              "COA con metales pesados y microbiología en cada lote",
              "Validar el uso como colorante de la nila y el aker fassi",
              "Declaraciones estrictamente cosméticas"
            ]
          }
        ],
        "b2bGuide": {
          "title": "Polvos marroquíes: resumen comercial",
          "moq": "Desde 1 kg (aker fassi) / 5 kg (nila, tbrima, sidr) / 10 kg (ghassoul) a granel; 50 unidades en marca propia",
          "packagingFormats": [
            "Bolsas forradas a granel (1–25 kg)",
            "Tarros y bolsas de venta (50–500 g)",
            "Tarros tradicionales de barro para aker fassi"
          ],
          "shelfLife": "Normalmente 36 meses para polvos conservados en seco y protegidos de la luz",
          "certifications": "COA por lote (pureza, metales pesados, microbiología); certificados bajo petición",
          "exportDocs": [
            "Certificado de análisis (COA)",
            "Ficha de datos de seguridad (FDS)",
            "Certificado de origen",
            "Composición botánica (tbrima)"
          ]
        },
        "faq": [
          {
            "q": "¿Qué polvo marroquí es mejor para la piel grasa?",
            "a": "La arcilla ghassoul, en mascarilla semanal, absorbe el exceso de sebo y se aclara con facilidad."
          },
          {
            "q": "¿Se pueden mezclar ghassoul y aker fassi?",
            "a": "Sí. Un poco de aker fassi en una mascarilla de ghassoul y agua de rosas es una combinación clásica para un aspecto rosado."
          },
          {
            "q": "¿Qué polvo debería lanzar primero una marca nueva?",
            "a": "El ghassoul suele ser la primera referencia más sencilla: conocido, versátil para rostro, cuerpo y cabello, y fácil de explicar."
          },
          {
            "q": "¿El sidr es henna?",
            "a": "No. El sidr procede del azufaifo y no tiñe el cabello; la henna procede de Lawsonia inermis y sí colorea."
          }
        ]
      }
    },
    {
      "slug": "moroccan-hammam-spa-protocol",
      "category": "spa-professional",
      "image": "/image/kessa-exfoliating-glove.webp",
      "productSlug": "moroccan-black-soap",
      "readTime": "7 min read",
      "date": "2026-12-08",
      "updated": "2026-12-08",
      "relatedArticles": [
        "moroccan-black-soap",
        "moroccan-ghassoul-clay",
        "tbrima-powder"
      ],
      "references": [
        {
          "title": "Rhouta B, et al. Stevensite from Jbel Rhassoul, Morocco (HAL archive)",
          "url": "https://hal.archives-ouvertes.fr/hal-00376895"
        },
        {
          "title": "Qiraouani Boucetta K, et al. Argan oil and postmenopausal skin elasticity. Clin Interv Aging. 2015",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4321565"
        },
        {
          "title": "EUR-Lex summary — Regulation (EC) No 1223/2009 on cosmetic products",
          "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=LEGISSUM:co0013"
        },
        {
          "title": "FDA — Modernization of Cosmetics Regulation Act of 2022 (MoCRA)",
          "url": "https://www.fda.gov/cosmetics/cosmetics-laws-regulations/modernization-cosmetics-regulation-act-2022-mocra"
        }
      ],
      "en": {
        "title": "How to Add a Moroccan Hammam Ritual to Your Spa Menu: Protocol, Products and Retail Kit",
        "metaTitle": "Moroccan Hammam Spa Protocol | Products & Retail Kit Guide",
        "metaDescription": "A practical guide for spas and hotels: the step-by-step Moroccan hammam protocol, product quantities per treatment and how to build a retail kit.",
        "badge": "Spa Professional Guide",
        "lead": "The Moroccan hammam is one of the easiest signature rituals a spa can add: it needs a warm, humid room, four core products and a trained therapist. This guide sets out the protocol step by step, the products you need and how to turn the ritual into a retail kit.",
        "excerpt": "Step-by-step hammam protocol, product planning and retail-kit ideas for spas, hotels and wellness centres.",
        "readTime": "7 min read",
        "date": "December 2026",
        "author": {
          "name": "Moroccan Skin Care Editorial Team",
          "role": "Product & Sourcing Team",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "What a hammam ritual is"
          },
          {
            "id": "protocol",
            "title": "The step-by-step protocol"
          },
          {
            "id": "products",
            "title": "Products and quantities"
          },
          {
            "id": "retail-kit",
            "title": "Building a retail kit"
          },
          {
            "id": "adapting",
            "title": "Adapting the ritual to different clients"
          },
          {
            "id": "safety",
            "title": "Hygiene, safety and contraindications"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. What a Moroccan hammam ritual is",
            "content": [
              "A traditional hammam combines heat, steam and three cleansing steps: black soap to soften the skin, the kessa glove to exfoliate, and a ghassoul clay mask to finish. Rose water and argan oil close the ritual. For guests, the appeal is both sensory and visible: skin feels noticeably smoother afterwards.",
              "For a spa, the ritual fits a 45–75 minute slot and works in a dedicated hammam, a steam room or, in simplified form, a wet treatment room with a warm shower."
            ]
          },
          {
            "id": "protocol",
            "title": "2. The step-by-step protocol",
            "content": [
              "1) Warm-up: 10–15 minutes of steam or a warm shower to open the skin. 2) Black soap: apply savon beldi to the whole body, leave 5–10 minutes, then rinse. 3) Kessa: exfoliate with firm, long strokes, section by section, avoiding the face and sensitive areas; rinse. 4) Ghassoul: apply a mask of ghassoul mixed with rose water (optionally with tbrima or nila for a signature version), leave 5–10 minutes, rinse. 5) Finish: mist with rose water and massage with argan oil.",
              "A face add-on can use a gentle ghassoul or aker fassi mask without the kessa. Offer mint tea and a rest period to complete the experience."
            ],
            "takeaways": [
              "Heat first, then soap, kessa, clay, oil",
              "Never use the kessa on the face",
              "Allow 45–75 minutes per guest"
            ],
            "image": {
              "src": "/image/moroccan-black-soap-beldi-paste.webp",
              "alt": "Black soap paste for the hammam"
            }
          },
          {
            "id": "products",
            "title": "3. Products and indicative quantities",
            "content": [
              "As a starting point for planning — to be adjusted to your therapists and guest profile — one full-body treatment commonly uses around 30–50 g of black soap, 20–40 g of ghassoul powder, 50–100 ml of rose water and 10–20 ml of argan oil. One kessa glove per guest is the hygienic standard; many spas give it to the guest to take home.",
              "Buy black soap in buckets, ghassoul in bags, rose water in 5 L containers and argan oil in 1–5 L, then decant into professional pump bottles and jars. Keep lot numbers for traceability."
            ],
            "callout": {
              "title": "Signature variations",
              "text": "Eucalyptus black soap for a fresh, invigorating version; a tbrima body scrub for a bridal ritual; a nila or aker fassi mask for a colourful, Instagram-friendly finish."
            },
            "image": {
              "src": "/image/ghassoul-clay-paste-rose.webp",
              "alt": "Ghassoul paste with rose water"
            }
          },
          {
            "id": "retail-kit",
            "title": "4. Building a retail kit",
            "content": [
              "Guests who enjoy the treatment are natural buyers of a home kit: a 200–250 g jar of black soap, a kessa glove, a 100–200 g pouch of ghassoul and a 30–50 ml argan oil, with a printed step-by-step card. Under private label, the kit carries your spa brand.",
              "Price the kit to reflect the full ritual, not the sum of the ingredients, and place it at reception and in treatment rooms."
            ]
          },
          {
            "id": "adapting",
            "title": "5. Adapting the ritual to different clients",
            "content": [
              "Not every client needs the full 45–75 minute ritual. A 30-minute express version keeps steam, black soap and kessa, and finishes with argan oil. For sensitive skin, choose unscented black soap, use the kessa with lighter pressure, shorten the ghassoul mask and avoid essential-oil variants. For men, eucalyptus black soap and a scalp wash with ghassoul or sidr are popular.",
              "Always ask about skin conditions, recent sunburn, waxing or peels before exfoliation, and skip the kessa if the skin is irritated. Pregnant clients and people with heart or blood-pressure conditions should follow medical advice on heat and steam; offer a warm-room version without intense steam.",
              "Recording the variant used for each client — soap scent, mask, oil — helps therapists repeat what worked and makes retail recommendations at the end of the treatment natural."
            ],
            "image": {
              "src": "/image/black-soap-eucalyptus-pumice.webp",
              "alt": "Eucalyptus black soap for men's hammam"
            },
            "takeaways": [
              "Express 30-minute version",
              "Gentler options for sensitive skin",
              "Screen for contraindications before steam and kessa"
            ]
          },
          {
            "id": "safety",
            "title": "6. Hygiene, safety and contraindications",
            "content": [
              "Use a new or disinfected kessa for every guest and single-use spatulas for jars. Ask guests about skin conditions, recent sunburn, recent waxing or peels, pregnancy and heat-sensitive health conditions before the steam phase, and adapt or refer as needed.",
              "Keep product SDS and COA on file and label decanted products with name and lot. Avoid medical claims in your menu wording: describe the ritual as cleansing, exfoliating and relaxing."
            ],
            "takeaways": [
              "One kessa per guest",
              "Pre-treatment questionnaire",
              "Cosmetic wording only on spa menus"
            ]
          }
        ],
        "b2bGuide": {
          "title": "Hammam Spa Supply — Commercial Overview",
          "moq": "Black soap from 10 kg; ghassoul from 10 kg; rose water from 5 L; argan oil from 5 L; kessa from 50 pieces",
          "packagingFormats": [
            "Professional buckets and bags for treatment rooms",
            "Retail jars, pouches and dropper bottles",
            "Private label hammam kits with printed instruction card"
          ],
          "shelfLife": "Black soap and argan oil 24 months; ghassoul stable when kept dry",
          "certifications": "Per-lot COA and SDS; certificates on request",
          "exportDocs": [
            "Certificate of Analysis (COA)",
            "Safety Data Sheet (SDS)",
            "Certificate of Origin",
            "Packing list and commercial invoice"
          ]
        },
        "faq": [
          {
            "q": "Do we need a dedicated hammam room?",
            "a": "No. A steam room or a wet treatment room with a warm shower can host a simplified version of the ritual."
          },
          {
            "q": "How often can guests have a hammam treatment?",
            "a": "For most skin types, once a week or less is comfortable because the kessa exfoliates strongly."
          },
          {
            "q": "Which products does a spa need to start?",
            "a": "Black soap, kessa gloves, ghassoul and argan oil cover the classic ritual. Rose water, tbrima or nila can be added later for signature variations."
          },
          {
            "q": "Can the kit be produced under our spa brand?",
            "a": "Yes. Black soap, ghassoul, argan oil and kessa can all be packed under private label with your instruction card."
          }
        ]
      },
      "fr": {
        "title": "Intégrer le Rituel du Hammam Marocain à votre Spa : Protocole, Produits et Coffret",
        "metaTitle": "Protocole Hammam Marocain pour Spa | Produits et Coffret",
        "metaDescription": "Guide pratique pour spas et hôtels : protocole du hammam marocain étape par étape, quantités par soin et création d'un coffret de revente.",
        "badge": "Guide Spa Professionnel",
        "lead": "Le hammam marocain est l'un des rituels signature les plus simples à ajouter à un spa : une pièce chaude et humide, quatre produits clés et un praticien formé. Ce guide détaille le protocole, les produits nécessaires et la création d'un coffret de revente.",
        "excerpt": "Protocole hammam étape par étape, planification des produits et idées de coffrets pour spas, hôtels et centres de bien-être.",
        "readTime": "7 min de lecture",
        "date": "Décembre 2026",
        "author": {
          "name": "Équipe éditoriale Moroccan Skin Care",
          "role": "Équipe produit et sourcing",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Qu'est-ce que le rituel du hammam"
          },
          {
            "id": "protocol",
            "title": "Le protocole étape par étape"
          },
          {
            "id": "products",
            "title": "Produits et quantités"
          },
          {
            "id": "retail-kit",
            "title": "Créer un coffret de revente"
          },
          {
            "id": "adapting",
            "title": "Adapter le rituel aux clients"
          },
          {
            "id": "safety",
            "title": "Hygiène, sécurité et contre-indications"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Qu'est-ce que le rituel du hammam marocain",
            "content": [
              "Le hammam traditionnel associe chaleur, vapeur et trois étapes de soin : le savon noir pour assouplir la peau, le gant de kessa pour exfolier et un masque au ghassoul pour finir. L'eau de rose et l'huile d'argan concluent le rituel. Pour le client, l'intérêt est à la fois sensoriel et visible : la peau est nettement plus douce.",
              "Pour un spa, le rituel tient en 45 à 75 minutes et fonctionne dans un hammam dédié, un bain de vapeur ou, en version simplifiée, une cabine humide avec douche chaude."
            ]
          },
          {
            "id": "protocol",
            "title": "2. Le protocole étape par étape",
            "content": [
              "1) Préparation : 10 à 15 minutes de vapeur ou une douche chaude. 2) Savon noir : appliquer sur tout le corps, laisser poser 5 à 10 minutes, rincer. 3) Kessa : exfolier par longs mouvements fermes, zone par zone, en évitant le visage ; rincer. 4) Ghassoul : appliquer un masque de ghassoul délayé à l'eau de rose (avec tbrima ou nila pour une version signature), laisser poser 5 à 10 minutes, rincer. 5) Finition : brume d'eau de rose et massage à l'huile d'argan.",
              "Un soin visage peut être ajouté avec un masque doux au ghassoul ou à l'aker fassi, sans kessa. Proposez un thé à la menthe et un temps de repos."
            ],
            "takeaways": [
              "Chaleur, puis savon, kessa, argile, huile",
              "Jamais de kessa sur le visage",
              "Prévoir 45 à 75 minutes par client"
            ],
            "image": {
              "src": "/image/moroccan-black-soap-beldi-paste.webp",
              "alt": "Savon noir pour le hammam"
            }
          },
          {
            "id": "products",
            "title": "3. Produits et quantités indicatives",
            "content": [
              "À titre indicatif — à ajuster selon vos praticiens et votre clientèle — un soin corps complet utilise généralement 30 à 50 g de savon noir, 20 à 40 g de ghassoul en poudre, 50 à 100 ml d'eau de rose et 10 à 20 ml d'huile d'argan. Un gant de kessa par client est la norme d'hygiène ; beaucoup de spas l'offrent au client.",
              "Achetez le savon noir en seaux, le ghassoul en sacs, l'eau de rose en bidons de 5 L et l'huile d'argan en 1 à 5 L, puis reconditionnez en flacons pompe et pots professionnels. Conservez les numéros de lot."
            ],
            "callout": {
              "title": "Variantes signature",
              "text": "Savon noir à l'eucalyptus pour une version tonique ; gommage à la tbrima pour un rituel de mariée ; masque nila ou aker fassi pour une finition colorée."
            },
            "image": {
              "src": "/image/ghassoul-clay-paste-rose.webp",
              "alt": "Pâte de ghassoul à l'eau de rose"
            }
          },
          {
            "id": "retail-kit",
            "title": "4. Créer un coffret de revente",
            "content": [
              "Les clients satisfaits achètent volontiers un coffret maison : pot de savon noir de 200 à 250 g, gant de kessa, sachet de ghassoul de 100 à 200 g et huile d'argan de 30 à 50 ml, avec une carte explicative. En marque blanche, le coffret porte la marque de votre spa.",
              "Fixez le prix en fonction du rituel complet et non de la somme des ingrédients, et exposez-le à l'accueil et en cabine."
            ]
          },
          {
            "id": "adapting",
            "title": "5. Adapter le rituel aux clients",
            "content": [
              "Tous les clients n'ont pas besoin du rituel complet de 45 à 75 minutes. Une version express de 30 minutes conserve la vapeur, le savon noir et le kessa, et se termine par l'huile d'argan. Pour les peaux sensibles, choisissez un savon noir sans parfum, une pression plus légère au kessa, un masque au ghassoul plus court et évitez les variantes aux huiles essentielles. Pour les hommes, le savon noir à l'eucalyptus et un lavage du cuir chevelu au ghassoul ou au sidr sont appréciés.",
              "Interrogez toujours sur les problèmes de peau, coups de soleil, épilations ou peelings récents avant l'exfoliation, et supprimez le kessa si la peau est irritée. Les femmes enceintes et les personnes souffrant de troubles cardiaques ou tensionnels doivent suivre l'avis médical concernant la chaleur et la vapeur ; proposez une version en salle tiède sans vapeur intense.",
              "Noter la variante utilisée pour chaque client — parfum du savon, masque, huile — aide les praticiens à reproduire ce qui a plu et rend naturelles les recommandations de vente en fin de soin."
            ],
            "image": {
              "src": "/image/black-soap-eucalyptus-pumice.webp",
              "alt": "Savon noir à l'eucalyptus pour le hammam homme"
            },
            "takeaways": [
              "Version express de 30 minutes",
              "Options douces pour peaux sensibles",
              "Vérifier les contre-indications avant vapeur et kessa"
            ]
          },
          {
            "id": "safety",
            "title": "6. Hygiène, sécurité et contre-indications",
            "content": [
              "Utilisez un gant de kessa neuf ou désinfecté pour chaque client et des spatules à usage unique. Interrogez le client sur ses problèmes de peau, coups de soleil, épilations ou peelings récents, grossesse et sensibilité à la chaleur avant la vapeur, et adaptez le soin.",
              "Conservez les FDS et COA, et étiquetez les produits reconditionnés (nom et lot). Évitez toute allégation médicale dans votre carte de soins."
            ],
            "takeaways": [
              "Un gant de kessa par client",
              "Questionnaire avant le soin",
              "Vocabulaire strictement cosmétique"
            ]
          }
        ],
        "b2bGuide": {
          "title": "Fournitures Hammam pour Spas — Synthèse",
          "moq": "Savon noir dès 10 kg ; ghassoul dès 10 kg ; eau de rose dès 5 L ; huile d'argan dès 5 L ; kessa dès 50 pièces",
          "packagingFormats": [
            "Seaux et sacs professionnels pour cabine",
            "Pots, sachets et flacons compte-gouttes de revente",
            "Coffrets hammam en marque blanche avec carte explicative"
          ],
          "shelfLife": "Savon noir et huile d'argan 24 mois ; ghassoul stable au sec",
          "certifications": "COA et FDS par lot ; certificats sur demande",
          "exportDocs": [
            "Certificat d'Analyse (COA)",
            "Fiche de Données de Sécurité (FDS)",
            "Certificat d'Origine",
            "Liste de colisage et facture commerciale"
          ]
        },
        "faq": [
          {
            "q": "Faut-il un hammam dédié ?",
            "a": "Non. Un bain de vapeur ou une cabine humide avec douche chaude permet une version simplifiée du rituel."
          },
          {
            "q": "À quelle fréquence proposer le soin ?",
            "a": "Pour la plupart des peaux, une fois par semaine au plus, car la kessa exfolie fortement."
          },
          {
            "q": "De quels produits un spa a-t-il besoin pour commencer ?",
            "a": "Savon noir, gants kessa, ghassoul et huile d'argan suffisent pour le rituel classique ; eau de rose, tbrima ou nila peuvent s'ajouter ensuite pour des variantes signature."
          },
          {
            "q": "Le coffret peut-il porter notre marque ?",
            "a": "Oui. Savon noir, ghassoul, huile d'argan et kessa peuvent être conditionnés en marque blanche avec votre carte."
          }
        ]
      },
      "ar": {
        "title": "كيف تضيف طقس الحمام المغربي إلى قائمة منتجعك: البروتوكول والمنتجات وطقم البيع",
        "metaTitle": "بروتوكول الحمام المغربي للمنتجعات | المنتجات وطقم البيع",
        "metaDescription": "دليل عملي للمنتجعات والفنادق: بروتوكول الحمام المغربي خطوة بخطوة، وكميات المنتجات لكل جلسة، وكيفية إعداد طقم للبيع.",
        "badge": "دليل المنتجعات المحترفة",
        "lead": "الحمام المغربي من أسهل الطقوس المميزة التي يمكن لأي منتجع إضافتها: غرفة دافئة ورطبة، وأربعة منتجات أساسية، ومعالج مدرَّب. يشرح هذا الدليل البروتوكول خطوة بخطوة والمنتجات اللازمة وكيفية تحويل الطقس إلى طقم للبيع.",
        "excerpt": "بروتوكول الحمام خطوة بخطوة، وتخطيط المنتجات، وأفكار لأطقم البيع للمنتجعات والفنادق ومراكز العافية.",
        "readTime": "7 دقائق قراءة",
        "date": "دجنبر 2026",
        "author": {
          "name": "فريق تحرير Moroccan Skin Care",
          "role": "فريق المنتجات والتوريد",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "ما هو طقس الحمام"
          },
          {
            "id": "protocol",
            "title": "البروتوكول خطوة بخطوة"
          },
          {
            "id": "products",
            "title": "المنتجات والكميات"
          },
          {
            "id": "retail-kit",
            "title": "إعداد طقم للبيع"
          },
          {
            "id": "adapting",
            "title": "تكييف الطقس مع الزبائن"
          },
          {
            "id": "safety",
            "title": "النظافة والسلامة وموانع الاستعمال"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. ما هو طقس الحمام المغربي",
            "content": [
              "يجمع الحمام التقليدي بين الحرارة والبخار وثلاث خطوات للعناية: الصابون البلدي لتليين البشرة، والكيسة للتقشير، وقناع الغاسول للختام، ثم ماء الورد وزيت الأركان. يشعر الزبون بالفرق حسياً وبصرياً، إذ تصبح البشرة أنعم بوضوح.",
              "يستغرق الطقس في المنتجع 45 إلى 75 دقيقة، ويمكن تقديمه في حمام مخصص أو غرفة بخار أو، في نسخة مبسطة، في غرفة علاج رطبة مع دش دافئ."
            ]
          },
          {
            "id": "protocol",
            "title": "2. البروتوكول خطوة بخطوة",
            "content": [
              "1) التحضير: 10–15 دقيقة من البخار أو دش دافئ. 2) الصابون البلدي: يوضع على كامل الجسم ويُترك 5–10 دقائق ثم يُشطف. 3) الكيسة: التقشير بحركات طويلة وثابتة منطقة بمنطقة مع تجنب الوجه، ثم الشطف. 4) الغاسول: قناع غاسول ممزوج بماء الورد (مع التبريمة أو النيلة لنسخة مميزة) لمدة 5–10 دقائق ثم الشطف. 5) الختام: رذاذ ماء الورد وتدليك بزيت الأركان.",
              "يمكن إضافة عناية بالوجه بقناع لطيف من الغاسول أو العكر الفاسي دون كيسة، مع تقديم الشاي بالنعناع ووقت للاسترخاء."
            ],
            "takeaways": [
              "الحرارة أولاً ثم الصابون فالكيسة فالطين فالزيت",
              "لا كيسة على الوجه أبداً",
              "45–75 دقيقة لكل زبون"
            ],
            "image": {
              "src": "/image/moroccan-black-soap-beldi-paste.webp",
              "alt": "الصابون البلدي للحمام"
            }
          },
          {
            "id": "products",
            "title": "3. المنتجات والكميات التقريبية",
            "content": [
              "كنقطة انطلاق للتخطيط، تُعدَّل حسب المعالجين والزبائن، تستعمل الجلسة الكاملة للجسم عادة 30–50 غ من الصابون البلدي، و20–40 غ من الغاسول، و50–100 مل من ماء الورد، و10–20 مل من زيت الأركان. قفاز كيسة لكل زبون هو المعيار الصحي، وكثير من المنتجعات تهديه للزبون.",
              "اشترِ الصابون في دلاء والغاسول في أكياس وماء الورد في عبوات 5 لترات وزيت الأركان من 1 إلى 5 لترات، ثم أعد تعبئتها في عبوات احترافية مع الاحتفاظ بأرقام الدفعات."
            ],
            "callout": {
              "title": "نسخ مميزة",
              "text": "صابون بلدي بالأوكالبتوس لنسخة منعشة، مقشر التبريمة لطقس العروس، وقناع النيلة أو العكر الفاسي لختام ملوّن."
            },
            "image": {
              "src": "/image/ghassoul-clay-paste-rose.webp",
              "alt": "عجينة الغاسول بماء الورد"
            }
          },
          {
            "id": "retail-kit",
            "title": "4. إعداد طقم للبيع",
            "content": [
              "الزبائن الراضون يشترون بسهولة طقماً منزلياً: علبة صابون بلدي 200–250 غ، وقفاز كيسة، وكيس غاسول 100–200 غ، وزيت أركان 30–50 مل، مع بطاقة تشرح الخطوات. وبالعلامة الخاصة يحمل الطقم اسم منتجعك.",
              "حدد السعر بناءً على قيمة الطقس الكامل لا مجموع المكونات، واعرضه في الاستقبال وغرف العلاج."
            ]
          },
          {
            "id": "adapting",
            "title": "5. تكييف الطقس مع الزبائن",
            "content": [
              "لا يحتاج كل زبون إلى الطقس الكامل من 45 إلى 75 دقيقة. نسخة سريعة من 30 دقيقة تحتفظ بالبخار والصابون البلدي والكيسة وتُختتم بزيت الأركان. وللبشرة الحساسة اختاروا صابوناً بلدياً غير معطر وضغطاً أخف بالكيسة وقناع غاسول أقصر، وتجنبوا الأنواع المحتوية على زيوت عطرية. وللرجال يحظى الصابون البلدي بالأوكالبتوس وغسل فروة الرأس بالغاسول أو السدر بإقبال.",
              "اسألوا دائماً عن مشاكل البشرة وحروق الشمس وإزالة الشعر أو التقشير الكيميائي الحديث قبل التقشير، واستغنوا عن الكيسة إن كانت البشرة متهيجة. ويجب على الحوامل ومن يعانون أمراض القلب أو الضغط اتباع الرأي الطبي بشأن الحرارة والبخار؛ واقترحوا نسخة في غرفة دافئة دون بخار شديد.",
              "تسجيل النوع المستعمل لكل زبون — عطر الصابون والقناع والزيت — يساعد المعالجين على تكرار ما نجح ويجعل توصيات البيع في نهاية العلاج طبيعية."
            ],
            "image": {
              "src": "/image/black-soap-eucalyptus-pumice.webp",
              "alt": "صابون بلدي بالأوكالبتوس لحمام الرجال"
            },
            "takeaways": [
              "نسخة سريعة من 30 دقيقة",
              "خيارات ألطف للبشرة الحساسة",
              "التحقق من موانع الاستعمال قبل البخار والكيسة"
            ]
          },
          {
            "id": "safety",
            "title": "6. النظافة والسلامة وموانع الاستعمال",
            "content": [
              "استعمل كيسة جديدة أو معقمة لكل زبون وملاعق للاستعمال الواحد. اسأل الزبون قبل البخار عن مشاكل البشرة وحروق الشمس وإزالة الشعر أو التقشير الحديث والحمل والحساسية من الحرارة، وكيّف الجلسة حسب الحاجة.",
              "احتفظ بصحائف السلامة وشهادات التحليل، وضع ملصقات على المنتجات المعاد تعبئتها (الاسم والدفعة)، وتجنب الادعاءات الطبية في قائمة الخدمات."
            ],
            "takeaways": [
              "كيسة لكل زبون",
              "استبيان قبل الجلسة",
              "عبارات تجميلية فقط"
            ]
          }
        ],
        "b2bGuide": {
          "title": "مستلزمات الحمام للمنتجعات — نظرة تجارية",
          "moq": "الصابون البلدي من 10 كغ؛ الغاسول من 10 كغ؛ ماء الورد من 5 لترات؛ زيت الأركان من 5 لترات؛ الكيسة من 50 قطعة",
          "packagingFormats": [
            "دلاء وأكياس احترافية لغرف العلاج",
            "علب وأكياس وقطارات للبيع",
            "أطقم حمام بعلامة خاصة مع بطاقة تعليمات"
          ],
          "shelfLife": "الصابون البلدي وزيت الأركان 24 شهراً؛ الغاسول ثابت في مكان جاف",
          "certifications": "شهادة تحليل وصحيفة سلامة لكل دفعة؛ الشهادات عند الطلب",
          "exportDocs": [
            "شهادة التحليل (COA)",
            "صحيفة بيانات السلامة (SDS)",
            "شهادة المنشأ",
            "قائمة التعبئة والفاتورة التجارية"
          ]
        },
        "faq": [
          {
            "q": "هل نحتاج إلى حمام مخصص؟",
            "a": "لا. غرفة بخار أو غرفة علاج رطبة مع دش دافئ تكفي لنسخة مبسطة من الطقس."
          },
          {
            "q": "كم مرة يمكن للزبون إجراء الحمام؟",
            "a": "مرة في الأسبوع أو أقل لمعظم أنواع البشرة لأن الكيسة تقشر بقوة."
          },
          {
            "q": "ما المنتجات التي يحتاجها المنتجع للبدء؟",
            "a": "الصابون البلدي والكيسة والغاسول وزيت الأركان تكفي للطقس الكلاسيكي، ويمكن إضافة ماء الورد أو التبريمة أو النيلة لاحقاً لنسخ مميزة."
          },
          {
            "q": "هل يمكن إنتاج الطقم بعلامة منتجعنا؟",
            "a": "نعم. يمكن تعبئة الصابون البلدي والغاسول وزيت الأركان والكيسة بعلامتكم مع بطاقة التعليمات."
          }
        ]
      },
      "es": {
        "title": "Cómo incorporar el ritual de hammam marroquí a su spa: protocolo, productos y kit de venta",
        "metaTitle": "Protocolo de Hammam Marroquí para Spas | Productos y Kit",
        "metaDescription": "Guía práctica para spas y hoteles: protocolo del hammam marroquí paso a paso, cantidades de producto por tratamiento y cómo crear un kit de venta.",
        "badge": "Guía para spas profesionales",
        "lead": "El hammam marroquí es uno de los rituales de firma más fáciles de añadir a un spa: basta con una sala cálida y húmeda, cuatro productos básicos y un terapeuta formado. Esta guía detalla el protocolo, los productos necesarios y cómo convertir el ritual en un kit de venta.",
        "excerpt": "Protocolo de hammam paso a paso, planificación de productos e ideas de kits para spas, hoteles y centros de bienestar.",
        "readTime": "7 min de lectura",
        "date": "Diciembre de 2026",
        "author": {
          "name": "Equipo editorial de Moroccan Skin Care",
          "role": "Equipo de producto y abastecimiento",
          "avatar": "/assets/logo-vertical.webp"
        },
        "tableOfContents": [
          {
            "id": "what-is",
            "title": "Qué es el ritual de hammam"
          },
          {
            "id": "protocol",
            "title": "El protocolo paso a paso"
          },
          {
            "id": "products",
            "title": "Productos y cantidades"
          },
          {
            "id": "retail-kit",
            "title": "Crear un kit de venta"
          },
          {
            "id": "adapting",
            "title": "Adaptar el ritual a cada cliente"
          },
          {
            "id": "safety",
            "title": "Higiene, seguridad y contraindicaciones"
          }
        ],
        "sections": [
          {
            "id": "what-is",
            "title": "1. Qué es el ritual de hammam marroquí",
            "content": [
              "El hammam tradicional combina calor, vapor y tres pasos de cuidado: jabón negro para suavizar la piel, guante kessa para exfoliar y una mascarilla de ghassoul para terminar. El agua de rosas y el aceite de argán cierran el ritual. Para el cliente el atractivo es sensorial y visible: la piel queda notablemente más suave.",
              "En un spa, el ritual ocupa entre 45 y 75 minutos y funciona en un hammam, una sala de vapor o, en versión simplificada, una cabina húmeda con ducha caliente."
            ]
          },
          {
            "id": "protocol",
            "title": "2. El protocolo paso a paso",
            "content": [
              "1) Calentamiento: 10–15 minutos de vapor o ducha caliente. 2) Jabón negro: aplicar en todo el cuerpo, dejar 5–10 minutos y aclarar. 3) Kessa: exfoliar con movimientos largos y firmes, zona por zona, evitando el rostro; aclarar. 4) Ghassoul: mascarilla de ghassoul con agua de rosas (con tbrima o nila para una versión de firma), dejar 5–10 minutos y aclarar. 5) Final: bruma de agua de rosas y masaje con aceite de argán.",
              "Se puede añadir un facial con una mascarilla suave de ghassoul o aker fassi, sin kessa. Ofrezca té a la menta y un tiempo de reposo."
            ],
            "takeaways": [
              "Primero calor, luego jabón, kessa, arcilla y aceite",
              "Nunca kessa en el rostro",
              "Prever 45–75 minutos por cliente"
            ],
            "image": {
              "src": "/image/moroccan-black-soap-beldi-paste.webp",
              "alt": "Jabón negro para el hammam"
            }
          },
          {
            "id": "products",
            "title": "3. Productos y cantidades orientativas",
            "content": [
              "Como punto de partida —ajústelo a sus terapeutas y clientes—, un tratamiento corporal completo suele usar 30–50 g de jabón negro, 20–40 g de ghassoul en polvo, 50–100 ml de agua de rosas y 10–20 ml de aceite de argán. Un guante kessa por cliente es la norma de higiene; muchos spas se lo regalan al cliente.",
              "Compre el jabón negro en cubos, el ghassoul en sacos, el agua de rosas en garrafas de 5 L y el aceite de argán en 1–5 L, y reenvase en dosificadores y tarros profesionales. Conserve los números de lote."
            ],
            "callout": {
              "title": "Variaciones de firma",
              "text": "Jabón negro con eucalipto para una versión tonificante; exfoliante de tbrima para un ritual nupcial; mascarilla de nila o aker fassi para un final colorido."
            },
            "image": {
              "src": "/image/ghassoul-clay-paste-rose.webp",
              "alt": "Pasta de ghassoul con agua de rosas"
            }
          },
          {
            "id": "retail-kit",
            "title": "4. Crear un kit de venta",
            "content": [
              "Los clientes satisfechos compran con gusto un kit para casa: tarro de jabón negro de 200–250 g, guante kessa, bolsa de ghassoul de 100–200 g y aceite de argán de 30–50 ml, con una tarjeta de instrucciones. En marca propia, el kit lleva la marca de su spa.",
              "Fije el precio según el valor del ritual completo y no la suma de ingredientes, y expóngalo en recepción y en cabina."
            ]
          },
          {
            "id": "adapting",
            "title": "5. Adaptar el ritual a cada cliente",
            "content": [
              "No todos los clientes necesitan el ritual completo de 45 a 75 minutos. Una versión exprés de 30 minutos mantiene el vapor, el jabón negro y la kessa, y termina con aceite de argán. Para piel sensible, elija jabón negro sin perfume, menos presión con la kessa y una mascarilla de ghassoul más corta, y evite las variantes con aceites esenciales. Para hombres, el jabón negro de eucalipto y el lavado del cuero cabelludo con ghassoul o sidr son muy apreciados.",
              "Pregunte siempre por problemas de piel, quemaduras solares, depilación o peelings recientes antes de exfoliar, y prescinda de la kessa si la piel está irritada. Las embarazadas y las personas con problemas cardíacos o de tensión deben seguir el consejo médico sobre calor y vapor; ofrezca una versión en sala templada sin vapor intenso.",
              "Registrar la variante usada con cada cliente — aroma del jabón, mascarilla, aceite — ayuda a los terapeutas a repetir lo que funcionó y hace naturales las recomendaciones de venta al final del tratamiento."
            ],
            "image": {
              "src": "/image/black-soap-eucalyptus-pumice.webp",
              "alt": "Jabón negro de eucalipto para hammam masculino"
            },
            "takeaways": [
              "Versión exprés de 30 minutos",
              "Opciones suaves para piel sensible",
              "Revisar contraindicaciones antes del vapor y la kessa"
            ]
          },
          {
            "id": "safety",
            "title": "6. Higiene, seguridad y contraindicaciones",
            "content": [
              "Use un guante kessa nuevo o desinfectado para cada cliente y espátulas de un solo uso. Antes del vapor, pregunte por problemas de piel, quemaduras solares, depilación o peelings recientes, embarazo y sensibilidad al calor, y adapte el tratamiento.",
              "Archive las FDS y los COA, etiquete los productos reenvasados (nombre y lote) y evite declaraciones médicas en su carta de tratamientos."
            ],
            "takeaways": [
              "Un guante kessa por cliente",
              "Cuestionario previo",
              "Lenguaje estrictamente cosmético"
            ]
          }
        ],
        "b2bGuide": {
          "title": "Suministro de hammam para spas: resumen",
          "moq": "Jabón negro desde 10 kg; ghassoul desde 10 kg; agua de rosas desde 5 L; aceite de argán desde 5 L; kessa desde 50 unidades",
          "packagingFormats": [
            "Cubos y sacos profesionales para cabina",
            "Tarros, bolsas y cuentagotas de venta",
            "Kits de hammam de marca propia con tarjeta de instrucciones"
          ],
          "shelfLife": "Jabón negro y aceite de argán 24 meses; ghassoul estable en seco",
          "certifications": "COA y FDS por lote; certificados bajo petición",
          "exportDocs": [
            "Certificado de análisis (COA)",
            "Ficha de datos de seguridad (FDS)",
            "Certificado de origen",
            "Lista de embalaje y factura comercial"
          ]
        },
        "faq": [
          {
            "q": "¿Hace falta un hammam específico?",
            "a": "No. Una sala de vapor o una cabina húmeda con ducha caliente permite una versión simplificada del ritual."
          },
          {
            "q": "¿Con qué frecuencia puede hacerse el tratamiento?",
            "a": "Para la mayoría de pieles, una vez por semana como máximo, porque la kessa exfolia intensamente."
          },
          {
            "q": "¿Qué productos necesita un spa para empezar?",
            "a": "Jabón negro, guantes kessa, ghassoul y aceite de argán cubren el ritual clásico; el agua de rosas, la tbrima o la nila pueden añadirse después para variantes propias."
          },
          {
            "q": "¿El kit puede llevar nuestra marca?",
            "a": "Sí. Jabón negro, ghassoul, aceite de argán y kessa pueden envasarse en marca propia con su tarjeta."
          }
        ]
      }
    }
];

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((article) => article.slug === slug);
}

export function getAllBlogSlugs(): string[] {
  return BLOG_ARTICLES.map((article) => article.slug);
}

export function getRelatedBlogArticles(currentSlug: string, limit = 3): BlogArticle[] {
  const current = getBlogArticleBySlug(currentSlug);
  if (!current) return BLOG_ARTICLES.slice(0, limit);
  
  const related = current.relatedArticles
    .map((slug) => getBlogArticleBySlug(slug))
    .filter((a): a is BlogArticle => Boolean(a));
    
  if (related.length < limit) {
    const others = BLOG_ARTICLES.filter(
      (a) => a.slug !== currentSlug && !current.relatedArticles.includes(a.slug)
    );
    return [...related, ...others].slice(0, limit);
  }
  
  return related.slice(0, limit);
}

/** Locales for which an article has its own content (drives static params + hreflang). */
export function getBlogLocales(article: BlogArticle): Locale[] {
  return locales.filter((l) => Boolean(article[l]));
}

/** Articles available in a given locale, newest first. */
export function getBlogArticlesForLocale(locale: Locale): BlogArticle[] {
  return BLOG_ARTICLES.filter((a) => Boolean(a[locale])).sort((a, b) => b.date.localeCompare(a.date));
}
