import "dotenv/config"
import {
  PrismaClient,
  AmenityCategory,
  FeatureType,
  InquiryStatus,
  InquiryType,
  ResidenceStatus,
  ResidenceType,
} from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import { Pool } from "pg"

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL manquant dans .env")
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

const adapter = new PrismaPg(pool)

const prisma = new PrismaClient({
  adapter,
})

async function main() {
  // Nettoyage dans le bon ordre
  await prisma.inquiry.deleteMany()
  await prisma.residenceFeatureValue.deleteMany()
  await prisma.residenceAmenity.deleteMany()
  await prisma.complexAmenity.deleteMany()
  await prisma.residenceImage.deleteMany()
  await prisma.complexImage.deleteMany()
  await prisma.residence.deleteMany()
  await prisma.feature.deleteMany()
  await prisma.amenity.deleteMany()
  await prisma.heroSlide.deleteMany()
  await prisma.complex.deleteMany()
  await prisma.city.deleteMany()
  await prisma.country.deleteMany()

  // Countries
  const morocco = await prisma.country.create({
    data: {
      name: "Maroc",
      code: "MA",
    },
  })

  const senegal = await prisma.country.create({
    data: {
      name: "Sénégal",
      code: "SN",
    },
  })

  // Cities
  const casablanca = await prisma.city.create({
    data: {
      name: "Casablanca",
      slug: "casablanca",
      countryId: morocco.id,
    },
  })

  const rabat = await prisma.city.create({
    data: {
      name: "Rabat",
      slug: "rabat",
      countryId: morocco.id,
    },
  })

  const dakar = await prisma.city.create({
    data: {
      name: "Dakar",
      slug: "dakar",
      countryId: senegal.id,
    },
  })

  // Hero slides
  await prisma.heroSlide.createMany({
    data: [
      {
        title: "Bien plus qu’un lieu de vie",
        subtitle:
          "Un réseau de résidences pensé pour le confort, le prestige et l’expérience au quotidien.",
        imagePath:
          "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
        ctaLabel: "Découvrir nos complexes",
        ctaLink: "/complexes",
        isActive: true,
        sortOrder: 1,
      },
      {
        title: "Un art de vivre sans frontières",
        subtitle:
          "Profitez d’un univers résidentiel connecté, enrichi par des services et commodités d’exception.",
        imagePath:
          "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",
        ctaLabel: "Explorer nos résidences",
        ctaLink: "/residences",
        isActive: true,
        sortOrder: 2,
      },
      {
        title: "Des destinations, une même exigence",
        subtitle:
          "Retrouvez le même niveau de standing, de qualité et de sérénité dans chacun de nos complexes.",
        imagePath:
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
        ctaLabel: "Voir les commodités",
        ctaLink: "/commodites",
        isActive: true,
        sortOrder: 3,
      },
    ],
  })

  // Complexes
  const oceanPearl = await prisma.complex.create({
    data: {
      name: "Ocean Pearl Residence",
      slug: "ocean-pearl-residence",
      description:
        "Ocean Pearl Residence propose une expérience résidentielle haut de gamme avec espaces de détente, bien-être, loisirs et résidences soigneusement sélectionnées.",
      address: "Corniche, Casablanca",
      coverImage:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
      isFeatured: true,
      isActive: true,
      sortOrder: 1,
      cityId: casablanca.id,
    },
  })

  const palmHorizon = await prisma.complex.create({
    data: {
      name: "Palm Horizon Living",
      slug: "palm-horizon-living",
      description:
        "Palm Horizon Living associe résidences, loisirs, sécurité et commodités pour offrir une nouvelle manière d’habiter.",
      address: "Hay Riad, Rabat",
      coverImage:
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80",
      isFeatured: true,
      isActive: true,
      sortOrder: 2,
      cityId: rabat.id,
    },
  })

  const lagoonSignature = await prisma.complex.create({
    data: {
      name: "Lagoon Signature",
      slug: "lagoon-signature",
      description:
        "Lagoon Signature offre un style de vie équilibré avec commodités, espaces de travail, restauration et zones familiales.",
      address: "Almadies, Dakar",
      coverImage:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80",
      isFeatured: true,
      isActive: true,
      sortOrder: 3,
      cityId: dakar.id,
    },
  })

  // Complex images
  await prisma.complexImage.createMany({
    data: [
      {
        complexId: oceanPearl.id,
        imagePath:
          "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",
        isMain: true,
        isActive: true,
        sortOrder: 1,
      },
      {
        complexId: oceanPearl.id,
        imagePath:
          "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
        isMain: false,
        isActive: true,
        sortOrder: 2,
      },
      {
        complexId: palmHorizon.id,
        imagePath:
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
        isMain: true,
        isActive: true,
        sortOrder: 1,
      },
      {
        complexId: lagoonSignature.id,
        imagePath:
          "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80",
        isMain: true,
        isActive: true,
        sortOrder: 1,
      },
    ],
  })

  // Features
  const features = await Promise.all([
    prisma.feature.create({
      data: {
        name: "Surface",
        slug: "surface",
        type: FeatureType.TEXT,
        unit: "m²",
        isActive: true,
        sortOrder: 1,
      },
    }),
    prisma.feature.create({
      data: {
        name: "Chambres",
        slug: "chambres",
        type: FeatureType.NUMBER,
        isActive: true,
        sortOrder: 2,
      },
    }),
    prisma.feature.create({
      data: {
        name: "Salles de bain",
        slug: "salles-de-bain",
        type: FeatureType.NUMBER,
        isActive: true,
        sortOrder: 3,
      },
    }),
    prisma.feature.create({
      data: {
        name: "Vue",
        slug: "vue",
        type: FeatureType.TEXT,
        isActive: true,
        sortOrder: 4,
      },
    }),
    prisma.feature.create({
      data: {
        name: "Terrasse",
        slug: "terrasse",
        type: FeatureType.BOOLEAN,
        isActive: true,
        sortOrder: 5,
      },
    }),
    prisma.feature.create({
      data: {
        name: "Meublé",
        slug: "meuble",
        type: FeatureType.BOOLEAN,
        isActive: true,
        sortOrder: 6,
      },
    }),
  ])

  const featureBySlug = Object.fromEntries(features.map((f) => [f.slug, f]))

  // Amenities
  const amenities = await Promise.all([
    prisma.amenity.create({
      data: {
        name: "Spa & Bien-être",
        slug: "spa-bien-etre",
        category: AmenityCategory.WELLNESS,
        description:
          "Des espaces dédiés à la détente, aux soins et au bien-être dans un environnement raffiné.",
        imagePath:
          "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80",
        icon: "sparkles",
        isFeatured: true,
        isActive: true,
        sortOrder: 1,
      },
    }),
    prisma.amenity.create({
      data: {
        name: "Aquapark",
        slug: "aquapark",
        category: AmenityCategory.LEISURE,
        description:
          "Une expérience aquatique pensée pour toute la famille, entre détente et loisirs.",
        imagePath:
          "https://images.unsplash.com/photo-1519046904884-53103b34c206?auto=format&fit=crop&w=1200&q=80",
        icon: "waves",
        isFeatured: true,
        isActive: true,
        sortOrder: 2,
      },
    }),
    prisma.amenity.create({
      data: {
        name: "Kids Club",
        slug: "kids-club",
        category: AmenityCategory.FAMILY,
        description:
          "Des espaces ludiques et sécurisés conçus pour l’éveil et le divertissement des enfants.",
        imagePath:
          "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1200&q=80",
        icon: "baby",
        isFeatured: true,
        isActive: true,
        sortOrder: 3,
      },
    }),
    prisma.amenity.create({
      data: {
        name: "Lounge Privatif",
        slug: "lounge-privatif",
        category: AmenityCategory.BUSINESS,
        description:
          "Un espace premium pour recevoir, travailler ou se détendre dans une atmosphère élégante.",
        imagePath:
          "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
        icon: "armchair",
        isFeatured: true,
        isActive: true,
        sortOrder: 4,
      },
    }),
    prisma.amenity.create({
      data: {
        name: "Fitness & Sport",
        slug: "fitness-sport",
        category: AmenityCategory.SPORT,
        description:
          "Des équipements modernes pour entretenir sa forme et profiter d’un cadre dynamique.",
        imagePath:
          "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
        icon: "dumbbell",
        isFeatured: false,
        isActive: true,
        sortOrder: 5,
      },
    }),
    prisma.amenity.create({
      data: {
        name: "Restaurants & Dining",
        slug: "restaurants-dining",
        category: AmenityCategory.DINING,
        description:
          "Une offre culinaire pensée pour le quotidien comme pour les moments d’exception.",
        imagePath:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
        icon: "utensils",
        isFeatured: false,
        isActive: true,
        sortOrder: 6,
      },
    }),
  ])

  const amenityBySlug = Object.fromEntries(amenities.map((a) => [a.slug, a]))

  // Lier commodités aux complexes
  await prisma.complexAmenity.createMany({
    data: [
      { complexId: oceanPearl.id, amenityId: amenityBySlug["spa-bien-etre"].id },
      { complexId: oceanPearl.id, amenityId: amenityBySlug["aquapark"].id },
      { complexId: oceanPearl.id, amenityId: amenityBySlug["restaurants-dining"].id },

      { complexId: palmHorizon.id, amenityId: amenityBySlug["spa-bien-etre"].id },
      { complexId: palmHorizon.id, amenityId: amenityBySlug["kids-club"].id },
      { complexId: palmHorizon.id, amenityId: amenityBySlug["fitness-sport"].id },

      { complexId: lagoonSignature.id, amenityId: amenityBySlug["lounge-privatif"].id },
      { complexId: lagoonSignature.id, amenityId: amenityBySlug["fitness-sport"].id },
      { complexId: lagoonSignature.id, amenityId: amenityBySlug["restaurants-dining"].id },
    ],
  })

  // Residences
  const residencesData = [
    {
      complexId: oceanPearl.id,
      title: "Penthouse Horizon",
      slug: "penthouse-horizon",
      type: ResidenceType.PENTHOUSE,
      description:
        "Penthouse lumineux pensé pour une clientèle exigeante, avec espaces de vie généreux et prestations premium.",
      price: "4200000.00",
      currency: "MAD",
      coverImage:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1400&q=80",
      isFeatured: true,
      sortOrder: 1,
      features: [
        { slug: "surface", value: "280" },
        { slug: "chambres", value: "4" },
        { slug: "salles-de-bain", value: "4" },
        { slug: "vue", value: "Océan" },
        { slug: "terrasse", value: "true" },
      ],
      amenities: ["spa-bien-etre", "aquapark", "restaurants-dining"],
      images: [
        {
          imagePath:
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1400&q=80",
          isMain: true,
          sortOrder: 1,
        },
        {
          imagePath:
            "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80",
          isMain: false,
          sortOrder: 2,
        },
      ],
    },
    {
      complexId: palmHorizon.id,
      title: "Villa Palm Signature",
      slug: "villa-palm-signature",
      type: ResidenceType.VILLA,
      description:
        "Villa spacieuse avec volumes généreux, espaces extérieurs et accès à un univers de services premium.",
      price: "5100000.00",
      currency: "MAD",
      coverImage:
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80",
      isFeatured: true,
      sortOrder: 2,
      features: [
        { slug: "surface", value: "420" },
        { slug: "chambres", value: "5" },
        { slug: "salles-de-bain", value: "4" },
        { slug: "vue", value: "Jardin paysagé" },
        { slug: "terrasse", value: "true" },
      ],
      amenities: ["spa-bien-etre", "kids-club", "fitness-sport"],
      images: [
        {
          imagePath:
            "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80",
          isMain: true,
          sortOrder: 1,
        },
        {
          imagePath:
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
          isMain: false,
          sortOrder: 2,
        },
      ],
    },
    {
      complexId: lagoonSignature.id,
      title: "Studio Urban Lagoon",
      slug: "studio-urban-lagoon",
      type: ResidenceType.STUDIO,
      description:
        "Studio conçu pour les profils urbains à la recherche d’un confort intelligent et d’une adresse valorisante.",
      price: "95000.00",
      currency: "EUR",
      coverImage:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80",
      isFeatured: true,
      sortOrder: 3,
      features: [
        { slug: "surface", value: "48" },
        { slug: "chambres", value: "1" },
        { slug: "salles-de-bain", value: "1" },
        { slug: "vue", value: "Ville" },
        { slug: "meuble", value: "true" },
      ],
      amenities: ["lounge-privatif", "fitness-sport", "restaurants-dining"],
      images: [
        {
          imagePath:
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80",
          isMain: true,
          sortOrder: 1,
        },
      ],
    },
    {
      complexId: oceanPearl.id,
      title: "Appartement Azure",
      slug: "appartement-azure",
      type: ResidenceType.APARTMENT,
      description:
        "Appartement premium avec finitions soignées, lumière naturelle et accès aux espaces de détente du réseau.",
      price: "1450000.00",
      currency: "MAD",
      coverImage:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
      isFeatured: false,
      sortOrder: 4,
      features: [
        { slug: "surface", value: "132" },
        { slug: "chambres", value: "3" },
        { slug: "salles-de-bain", value: "2" },
        { slug: "vue", value: "Piscine" },
        { slug: "terrasse", value: "true" },
      ],
      amenities: ["spa-bien-etre", "aquapark"],
      images: [
        {
          imagePath:
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
          isMain: true,
          sortOrder: 1,
        },
      ],
    },
    {
      complexId: palmHorizon.id,
      title: "Maison Garden Retreat",
      slug: "maison-garden-retreat",
      type: ResidenceType.HOUSE,
      description:
        "Maison pensée pour un quotidien confortable, au sein d’un environnement résidentiel sécurisé et vivant.",
      price: "2350000.00",
      currency: "MAD",
      coverImage:
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1400&q=80",
      isFeatured: false,
      sortOrder: 5,
      features: [
        { slug: "surface", value: "210" },
        { slug: "chambres", value: "4" },
        { slug: "salles-de-bain", value: "3" },
        { slug: "vue", value: "Jardin" },
        { slug: "terrasse", value: "true" },
      ],
      amenities: ["kids-club", "fitness-sport"],
      images: [
        {
          imagePath:
            "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1400&q=80",
          isMain: true,
          sortOrder: 1,
        },
      ],
    },
  ]

  const createdResidences: Record<string, number> = {}

  for (const item of residencesData) {
    const residence = await prisma.residence.create({
      data: {
        complexId: item.complexId,
        title: item.title,
        slug: item.slug,
        type: item.type,
        description: item.description,
        price: item.price,
        currency: item.currency,
        coverImage: item.coverImage,
        isFeatured: item.isFeatured,
        isActive: true,
        sortOrder: item.sortOrder,
        status: ResidenceStatus.PUBLISHED,
      },
    })

    createdResidences[item.slug] = residence.id

    await prisma.residenceFeatureValue.createMany({
      data: item.features.map((feature) => ({
        residenceId: residence.id,
        featureId: featureBySlug[feature.slug].id,
        value: feature.value,
      })),
    })

    await prisma.residenceAmenity.createMany({
      data: item.amenities.map((slug) => ({
        residenceId: residence.id,
        amenityId: amenityBySlug[slug].id,
      })),
    })

    await prisma.residenceImage.createMany({
      data: item.images.map((image) => ({
        residenceId: residence.id,
        imagePath: image.imagePath,
        isMain: image.isMain,
        isActive: true,
        sortOrder: image.sortOrder,
      })),
    })
  }

  // Inquiries
  await prisma.inquiry.createMany({
    data: [
      {
        complexId: oceanPearl.id,
        residenceId: createdResidences["penthouse-horizon"],
        inquiryType: InquiryType.INFORMATION,
        status: InquiryStatus.NEW,
        fullName: "Karim El Mansouri",
        email: "karim@example.com",
        phone: "+212600000001",
        message: "Bonjour, je souhaite en savoir plus sur le Penthouse Horizon.",
      },
      {
        complexId: palmHorizon.id,
        residenceId: createdResidences["villa-palm-signature"],
        inquiryType: InquiryType.VISIT,
        status: InquiryStatus.CONTACTED,
        fullName: "Sophie Ndao",
        email: "sophie@example.com",
        phone: "+221770000001",
        message: "Je voudrais planifier une visite pour la Villa Palm Signature.",
      },
      {
        complexId: lagoonSignature.id,
        inquiryType: InquiryType.PARTNERSHIP,
        status: InquiryStatus.NEW,
        fullName: "Moussa Diallo",
        email: "moussa@example.com",
        phone: "+221760000001",
        message: "Bonjour, je souhaite discuter d’un partenariat avec votre réseau.",
      },
    ],
  })

  console.log("✅ Seed terminé avec succès")
}

main()
  .catch((e) => {
    console.error("❌ Erreur seed :", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
    await pool.end()
  })