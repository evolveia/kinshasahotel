import {
  DiningVenue,
  GalleryItem,
  HeroSlide,
  LandmarkItem,
  Language,
  SuiteItem,
} from '../types/hotel';

export const HOTEL_IMAGES = {
  realExterior:
    'https://media.louvrehotels.com/image/golden-tulip-kin-oasis-kinshasa/exterior/16256-185251-f90623868_4K.jpg?impolicy=HomeHero',
  realRoom:
    'https://cf.bstatic.com/xdata/images/hotel/max1024x768/781229798.jpg?k=76812372934996c246257864865d3ad75fa3a6400eb3803f6670a64c9b75d67a&o=',
  realBath:
    'https://media.louvrehotels.com/image/golden-tulip-kin-oasis-kinshasa/guest-room-bath/16256-185251-f90623940_4K.jpg?impolicy=HomeHero',
  genExterior: '/src/assets/images/hotel_exterior_twilight_1796051902387.jpg',
  genLatelier: '/src/assets/images/gastronomy_latelier_1796051902812.jpg',
  genJardin: '/src/assets/images/jardin_dorient_1796051903266.jpg',
  genSuite: '/src/assets/images/golden_suite_living_1796051903196.jpg',
  genPool: '/src/assets/images/pool_wellness_oasis_1796051903734.jpg',
  genConference: '/src/assets/images/conference_gala_hall_1796051904389.jpg',
};

export const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/g1DY6vkd9nFTaACF8';
export const WHATSAPP_NUMBER = '5591996156672';

interface TranslationBundle {
  nav: {
    suites: string;
    dining: string;
    wellness: string;
    location: string;
    conciergeCta: string;
    menuLabel: string;
  };
  hero: {
    exploreSuites: string;
    speakConcierge: string;
    prevSlide: string;
    nextSlide: string;
    slides: HeroSlide[];
  };
  about: {
    eyebrow: string;
    title: string;
    titleItalic: string;
    lead: string;
    body: string;
    checkInLabel: string;
    checkInValue: string;
    checkOutLabel: string;
    checkOutValue: string;
    perksLabel: string;
    perksValue: string;
    stats: {
      rating: { value: number; decimals: number; suffix: string; label: string };
      events: { value: number; decimals: number; suffix: string; label: string };
      service: { value: number; decimals: number; suffix: string; label: string };
      airport: { value: number; decimals: number; suffix: string; label: string };
    };
  };
  suites: {
    eyebrow: string;
    title: string;
    titleItalic: string;
    subtitle: string;
    filters: {
      all: string;
      room: string;
      suite: string;
    };
    reserveAction: string;
    detailsAction: string;
    closeModal: string;
    amenitiesTitle: string;
    items: SuiteItem[];
  };
  dining: {
    eyebrow: string;
    title: string;
    titleItalic: string;
    subtitle: string;
    reserveTable: string;
    venues: DiningVenue[];
  };
  wellness: {
    eyebrow: string;
    title: string;
    titleItalic: string;
    subtitle: string;
    leisureTitle: string;
    leisureSubtitle: string;
    leisureFeatures: string[];
    eventsTitle: string;
    eventsSubtitle: string;
    eventsFeatures: string[];
    inquireEvents: string;
  };
  location: {
    eyebrow: string;
    title: string;
    titleItalic: string;
    addressLabel: string;
    addressValue: string;
    openMaps: string;
    distancesTitle: string;
    transferNote: string;
    landmarks: LandmarkItem[];
  };
  footer: {
    tagline: string;
    addressTitle: string;
    navigationTitle: string;
    stayInfoTitle: string;
    checkInOut: string;
    complimentary: string;
    airportNote: string;
    followUs: string;
    rights: string;
  };
  concierge: {
    buttonLabel: string;
    title: string;
    subtitle: string;
    restart: string;
    placeholder: string;
    send: string;
    prompts: {
      welcome: string;
      askEmail: string;
      invalidEmail: string;
      askPhone: string;
      invalidPhone: string;
      askRequest: string;
      askDates: string;
      askGuests: string;
      summaryIntro: string;
    };
    quickRequests: string[];
    summary: {
      title: string;
      name: string;
      email: string;
      phone: string;
      request: string;
      dates: string;
      guests: string;
      sendWhatsapp: string;
      editRestart: string;
    };
    whatsappHeader: string;
  };
  reservation: {
    eyebrow: string;
    title: string;
    titleItalic: string;
    subtitle: string;
    checkInLabel: string;
    checkOutLabel: string;
    guestsLabel: string;
    adultsLabel: string;
    childrenLabel: string;
    categoryLabel: string;
    nightsLabel: string;
    nightSingular: string;
    nightPlural: string;
    submitWhatsapp: string;
    submitConcierge: string;
    confirmedBadge: string;
    whatsappMessageHeader: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    fullNameError: string;
    emailLabel: string;
    emailPlaceholder: string;
    emailError: string;
    summaryTitle: string;
    sendNowWhatsapp: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    titleItalic: string;
    subtitle: string;
    zoomHint: string;
    filters: {
      all: string;
      suites: string;
      dining: string;
      oasis: string;
    };
    items: GalleryItem[];
  };
  lightbox: {
    close: string;
    previous: string;
    next: string;
    zoomIn: string;
    zoomOut: string;
    resetZoom: string;
    toggleCaption: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  fr: {
    nav: {
      suites: 'Suites',
      dining: 'Gastronomie',
      wellness: 'Galerie',
      location: 'Localisation',
      conciergeCta: 'Réserver',
      menuLabel: 'Menu',
    },
    hero: {
      exploreSuites: 'Explorer les Suites',
      speakConcierge: 'Parler au Concierge',
      prevSlide: 'Diapositive précédente',
      nextSlide: 'Diapositive suivante',
      slides: [
        {
          id: 'architecture',
          eyebrow: 'Cité Kin-Oasis · Kinshasa, RDC',
          title: "OASIS D'ÉLÉGANCE",
          italicWord: 'à Kinshasa',
          subtitle:
            "Golden Tulip Kin-Oasis Kinshasa : l'hospitalité contemporaine cinq étoiles au cœur de la Cité Kin-Oasis.",
          image: HOTEL_IMAGES.realExterior,
          fallbackImage: HOTEL_IMAGES.genExterior,
          alt: 'Façade architecturale du Golden Tulip Kin-Oasis Kinshasa',
        },
        {
          id: 'suites',
          eyebrow: 'Suites & Sérénité 5 Étoiles',
          title: 'REFUGE DE',
          italicWord: 'Sophistication',
          subtitle:
            'Piscine extérieure, jardins privés et suites dessinées pour un apaisement absolu.',
          image: HOTEL_IMAGES.realRoom,
          fallbackImage: HOTEL_IMAGES.genSuite,
          alt: 'Suite de luxe au Golden Tulip Kin-Oasis Kinshasa',
        },
        {
          id: 'gastronomy',
          eyebrow: 'Gastronomie & Sommets Exécutifs',
          title: 'SAVEURS GLOBALES &',
          italicWord: 'Hauts Événements',
          subtitle:
            "De la table raffinée de L'Atelier aux salons privés du Jardin d'Orient, jusqu'à 400 invités en conférence.",
          image: HOTEL_IMAGES.genLatelier,
          fallbackImage: HOTEL_IMAGES.genConference,
          alt: "Restaurant L'Atelier et gastronomie au Golden Tulip Kin-Oasis",
        },
      ],
    },
    about: {
      eyebrow: 'Art de Recevoir · Louvre Hotels Group',
      title: 'Une adresse architecturale au cœur de',
      titleItalic: 'Kinshasa',
      lead: "Pensé comme un sanctuaire urbain sur l'Avenue Kasa-Vubu, le Golden Tulip Kin-Oasis Kinshasa conjugue lignes contemporaines, jardins tropicaux et service d'excellence.",
      body: "Que votre séjour soit dédié aux sommets diplomatiques, aux affaires internationales ou à une retraite sereine en famille, chaque espace célèbre l'équilibre entre discrétion, confort sur mesure et vitalité kinoise.",
      checkInLabel: 'Arrivée (Check-in)',
      checkInValue: 'À partir de 15h00',
      checkOutLabel: 'Départ (Check-out)',
      checkOutValue: "Jusqu'à 12h00",
      perksLabel: 'Privilèges Inclus',
      perksValue: 'Wi-Fi haut débit & Parking privé gratuits',
      stats: {
        rating: { value: 4.7, decimals: 1, suffix: '★', label: 'Appréciation des hôtes' },
        events: { value: 400, decimals: 0, suffix: '+', label: 'Capacité Conférences' },
        service: { value: 24, decimals: 0, suffix: 'h', label: 'Fitness & Room Service' },
        airport: { value: 18, decimals: 0, suffix: ' km', label: "Aéroport de N'Djili" },
      },
    },
    suites: {
      eyebrow: 'Hébergement · 5 Catégories Signature',
      title: 'Chambres & Suites',
      titleItalic: "d'Exception",
      subtitle:
        'Matériaux nobles, insonorisation étudiée et lumière maîtrisée pour offrir un repos irréprochable après le rythme vibrant de la capitale.',
      filters: {
        all: 'Toutes les catégories',
        room: 'Chambres',
        suite: 'Suites',
      },
      reserveAction: 'Demander via Concierge',
      detailsAction: 'Découvrir les détails',
      closeModal: 'Fermer',
      amenitiesTitle: 'Prestations incluses',
      items: [
        {
          id: 'standard-queen',
          category: 'room',
          name: 'Standard Queen Room',
          occupancy: '2 Adultes',
          bedding: 'Lit Queen',
          highlights: 'Design Minimaliste · Vue Jardins ou Ville',
          description:
            'Ligne épurée, literie ergonomique Queen-size et bureau exécutif. Idéale pour les voyageurs d’affaires recherchant calme et efficacité.',
          amenities: [
            'Lit Queen-size haute densité',
            'Wi-Fi fibre gratuit',
            'Espace bureau & coffre-fort',
            'Douche à l’italienne & produits d’accueil',
          ],
          image: HOTEL_IMAGES.realRoom,
          fallbackImage: HOTEL_IMAGES.genSuite,
        },
        {
          id: 'deluxe-king',
          category: 'room',
          name: 'Deluxe King Room',
          occupancy: '2 Adultes · 1 Enfant',
          bedding: 'Lit King',
          highlights: 'Volumes Généreux · Salon Lecture',
          description:
            'Un volume généreux baigné de lumière douce, doté d’un lit King-size et de finitions en bois sombre et laiton brossé.',
          amenities: [
            'Lit King-size signature',
            'Coin détente avec fauteuil club',
            'Machine espresso & minibar sélectionné',
            'Room service disponible 24h/24',
          ],
          image: HOTEL_IMAGES.realBath,
          fallbackImage: HOTEL_IMAGES.genSuite,
        },
        {
          id: 'executive-king',
          category: 'room',
          name: 'Executive King Room',
          occupancy: '3 Adultes · 1 Enfant',
          bedding: 'Lit King',
          highlights: 'Option Accessible · Chambres Communicantes',
          description:
            'Conçue pour les longs séjours et délégations exigeantes, avec possibilité de chambres communicantes et accessibilité PMR complète.',
          amenities: [
            'Option chambres communicantes & PMR',
            'Capacité étendue jusqu’à 3 adultes + 1 enfant',
            'Salle de bain marbre et baignoire profonde',
            'Accès prioritaire au centre de remise en forme 24h',
          ],
          image: HOTEL_IMAGES.realRoom,
          fallbackImage: HOTEL_IMAGES.genSuite,
        },
        {
          id: 'junior-suite',
          category: 'suite',
          name: 'Junior Suite',
          occupancy: '3 Adultes · 1 Enfant',
          bedding: 'Lit King + Salon',
          highlights: 'Salon Intégré · Baignoire & Douche Suite',
          description:
            'Un salon de réception intégré prolongé par une chambre spacieuse et une salle de bain architecturale avec baignoire îlot.',
          amenities: [
            'Salon privé intégré pour rendez-vous',
            'Salle de bain suite avec baignoire & douche pluie',
            'Dressing indépendant',
            'Service de couverture du soir',
          ],
          image: HOTEL_IMAGES.genSuite,
          fallbackImage: HOTEL_IMAGES.realBath,
        },
        {
          id: 'golden-suite',
          category: 'suite',
          name: 'Golden Suite',
          occupancy: 'Catégorie Royale',
          bedding: 'Suite Présidentielle King',
          highlights: 'Confort Absolu · Room Service 24h/24',
          description:
            'Notre catégorie signature la plus prestigieuse : vaste suite panoramique, salon de réception complet, attentions VIP et service de majordome sur demande.',
          amenities: [
            'Vaste salon de réception & salle à manger',
            'Room service gastronomique 24h/24',
            'Accueil VIP & transfert aéroport sur demande',
            'Vue privilégiée sur l’oasis et la piscine',
          ],
          image: HOTEL_IMAGES.genSuite,
          fallbackImage: HOTEL_IMAGES.realRoom,
          featured: true,
        },
      ],
    },
    dining: {
      eyebrow: 'Gastronomie & Salons',
      title: 'Une Table',
      titleItalic: 'Cosmopolite',
      subtitle:
        'Des saveurs authentiques du terroir congolais à la haute gastronomie asiatique et aux grands crus internationaux.',
      reserveTable: 'Réserver une table',
      venues: [
        {
          id: 'latelier',
          index: '01.',
          name: "L'Atelier",
          cuisine: 'Cuisine Africaine, Locale & Internationale',
          hours: 'All-Day Dining · Petit-déjeuner Buffet dès 06h30',
          description:
            'Le cœur culinaire de l’hôtel. Une cuisine ouverte orchestrant grillades raffinées, spécialités congolaises revisitées et classiques internationaux dans une atmosphère feutrée.',
          features: [
            'Grand buffet de petit-déjeuner artisanal',
            'Déjeuners d’affaires & dîners à la carte',
            'Terrasse donnant sur les jardins',
          ],
          image: HOTEL_IMAGES.genLatelier,
          fallbackImage: HOTEL_IMAGES.genExterior,
        },
        {
          id: 'jardin-dorient',
          index: '02.',
          name: "Jardin d'Orient",
          cuisine: 'Haute Gastronomie Chinoise Authentique',
          hours: 'Déjeuner & Dîner · Salons Privés Disponibles',
          description:
            'Une escale rare à Kinshasa dédiée aux traditions culinaires impériales chinoises, servie au sein de salons boisés d’une grande intimité pour vos dîners diplomatiques.',
          features: [
            'Chefs spécialisés & ingrédients importés',
            'Salons privés sur réservation',
            'Service de thés rares & accords mets',
          ],
          image: HOTEL_IMAGES.genJardin,
          fallbackImage: HOTEL_IMAGES.genLatelier,
        },
        {
          id: 'lounges',
          index: '03.',
          name: 'Wine Bar & Lounge · Lobby Bar · Poolside Bar',
          cuisine: 'Grands Crus, Mixologie & Rafraîchissements',
          hours: 'Ouvert tous les jours jusqu’à tard',
          description:
            'Trois atmosphères complémentaires : l’élégance tamisée du Wine Bar & Lounge, la fluidité du Lobby Bar pour vos rencontres rapides, et la détente ensoleillée du Poolside Bar.',
          features: [
            'Cave à vins sélectionnée & spiritueux rares',
            'Cocktails signature au bord du bassin',
            'Restauration légère à toute heure',
          ],
          image: HOTEL_IMAGES.genPool,
          fallbackImage: HOTEL_IMAGES.genLatelier,
        },
      ],
    },
    wellness: {
      eyebrow: 'Bien-être, Sports & Conférences',
      title: 'Équilibre &',
      titleItalic: 'Rayonnement',
      subtitle:
        'Un domaine pensé autant pour la régénération physique que pour l’accueil des plus grands sommets à Kinshasa.',
      leisureTitle: 'Oasis Piscine, Fitness & Sports',
      leisureSubtitle: 'Piscine extérieure · Bassin enfants · Fitness 24h/24',
      leisureFeatures: [
        'Grande piscine extérieure bordée de basalte et bassin dédié aux enfants',
        'Centre de remise en forme dernière génération ouvert 24h/24',
        'Courts de tennis, terrain de basketball et terrain de football à 5 (society)',
      ],
      eventsTitle: 'Centre de Conférences & Galas',
      eventsSubtitle: "4 Salles de Réunion · Jusqu'à 400 Convives",
      eventsFeatures: [
        '4 salles modulables équipées en audiovisuel haute définition',
        'Grande salle plénière et de gala accueillant jusqu’à 400 personnes',
        'Équipe dédiée pour sommets diplomatiques, lancements et réceptions privées',
      ],
      inquireEvents: 'Organiser un événement',
    },
    location: {
      eyebrow: 'Adresse & Rayons d’Accès',
      title: 'Au Cœur de la',
      titleItalic: 'Cité Kin-Oasis',
      addressLabel: 'Adresse Officielle',
      addressValue: 'Cité Kin-Oasis, Avenue Kasa-Vubu, Kinshasa, République Démocratique du Congo',
      openMaps: 'Ouvrir dans Google Maps',
      distancesTitle: 'Repères & Distances Réelles',
      transferNote: 'Service de transfert aéroport disponible sur réservation (supplément)',
      landmarks: [
        { name: "Aéroport International de N'Djili", distance: '18 km', note: 'Transfert privé sur demande' },
        { name: 'Musée National de la RDC', distance: '1.6 km' },
        { name: 'Palais du Peuple', distance: '2.2 km' },
        { name: 'Cathédrale Notre-Dame du Congo', distance: '2.6 km' },
        { name: 'Golf Club de Kinshasa', distance: '3.9 km' },
      ],
    },
    footer: {
      tagline: "L'hospitalité cinq étoiles contemporaine au cœur de la Cité Kin-Oasis.",
      addressTitle: 'Coordonnées',
      navigationTitle: 'Navigation',
      stayInfoTitle: 'Informations de Séjour',
      checkInOut: 'Check-in 15h00 · Check-out 12h00',
      complimentary: 'Wi-Fi haut débit & Parking privé offerts',
      airportNote: "Transfert Aéroport N'Djili (18 km) sur réservation",
      followUs: 'Réseaux Sociaux',
      rights: 'Golden Tulip Kin-Oasis Kinshasa. Tous droits réservés.',
    },
    concierge: {
      buttonLabel: 'Concierge',
      title: 'Concierge Golden Tulip',
      subtitle: 'Assistance personnelle · Réponse WhatsApp directe',
      restart: 'Nouvelle demande',
      placeholder: 'Écrivez votre réponse ici...',
      send: 'Envoyer',
      prompts: {
        welcome:
          'Bonjour et bienvenue au Golden Tulip Kin-Oasis Kinshasa. Je suis votre concierge personnel. Pour commencer, quel est votre nom complet ?',
        askEmail:
          'Enchanté, {name}. Quelle est votre adresse e-mail afin que notre équipe puisse suivre votre dossier ?',
        invalidEmail:
          'Cette adresse e-mail ne semble pas valide. Pourriez-vous la vérifier (ex. nom@domaine.com) ?',
        askPhone:
          'Parfait. Quel est votre numéro de téléphone ou WhatsApp avec l’indicatif pays ?',
        invalidPhone:
          'Merci d’indiquer un numéro de téléphone ou WhatsApp valide (au moins 7 chiffres).',
        askRequest:
          'Merci ! De quoi avez-vous besoin ? Vous pouvez choisir une option ci-dessous ou décrire librement votre demande (séjour, table, conférence, transfert).',
        askDates:
          'Très bien. Pour quelles dates souhaitez-vous réserver (arrivée / départ ou date de l’événement) ?',
        askGuests:
          'Combien de personnes seront présentes (adultes, enfants ou nombre d’invités) ?',
        summaryIntro:
          'Tout est prêt, {name}. Veuillez vérifier le récapitulatif de votre demande avant de l’envoyer directement à notre Conciergerie WhatsApp :',
      },
      quickRequests: [
        'Réserver une Chambre ou Suite',
        "Table au L'Atelier / Jardin d'Orient",
        'Événement / Conférence (jusqu’à 400 pers.)',
        "Transfert Aéroport de N'Djili",
      ],
      summary: {
        title: 'Récapitulatif de votre demande',
        name: 'Nom complet',
        email: 'E-mail',
        phone: 'Téléphone / WhatsApp',
        request: 'Demande',
        dates: 'Dates souhaitées',
        guests: 'Nombre de personnes',
        sendWhatsapp: 'Envoyer la demande sur WhatsApp',
        editRestart: 'Modifier / Recommencer',
      },
      whatsappHeader: 'Bonjour Golden Tulip Kin-Oasis Kinshasa, voici ma demande de conciergerie :',
    },
    reservation: {
      eyebrow: 'Réservation Directe · Cité Kin-Oasis',
      title: 'Planifiez Votre',
      titleItalic: 'Séjour',
      subtitle:
        'Sélectionnez vos dates d’arrivée et de départ, le nombre de voyageurs et la catégorie de chambre souhaitée pour une confirmation directe.',
      checkInLabel: 'Arrivée (Check-in)',
      checkOutLabel: 'Départ (Check-out)',
      guestsLabel: 'Voyageurs',
      adultsLabel: 'Adultes',
      childrenLabel: 'Enfants',
      categoryLabel: 'Catégorie de Chambre / Suite',
      nightsLabel: 'Durée du séjour',
      nightSingular: 'nuit',
      nightPlural: 'nuits',
      submitWhatsapp: 'Confirmer via WhatsApp',
      submitConcierge: 'Finaliser avec le Concierge',
      confirmedBadge: 'Récapitulatif prêt pour envoi au service hôtelier',
      whatsappMessageHeader: 'Bonjour Golden Tulip Kin-Oasis Kinshasa, voici ma demande de réservation :',
      fullNameLabel: 'Nom complet',
      fullNamePlaceholder: 'Ex. Jean-Marc Kabongo',
      fullNameError: 'Veuillez saisir votre nom complet (minimum 2 caractères).',
      emailLabel: 'Adresse e-mail',
      emailPlaceholder: 'Ex. nom@domaine.com',
      emailError: 'Veuillez saisir une adresse e-mail valide.',
      summaryTitle: 'Récapitulatif Organisé de Votre Réservation',
      sendNowWhatsapp: 'Envoyer au WhatsApp de l’Hôtel',
    },
    gallery: {
      eyebrow: 'Galerie Architecturale · Vues & Ambiances',
      title: 'Instants',
      titleItalic: 'Kin-Oasis',
      subtitle:
        'Explorez l’architecture, les suites baignées de lumière, les salons gastronomiques et les espaces de sérénité de l’hôtel.',
      zoomHint: 'Agrandir',
      filters: {
        all: 'Tout explorer',
        suites: 'Suites & Chambres',
        dining: 'Gastronomie',
        oasis: 'Oasis & Événements',
      },
      items: [
        {
          id: 'gal-exterior',
          category: 'oasis',
          categoryLabel: 'Architecture · Cité Kin-Oasis',
          title: 'Façade & Bassin Miroir',
          description:
            'Architecture contemporaine en pierre naturelle et volumes lumineux au cœur de l’Avenue Kasa-Vubu à Kinshasa.',
          image: HOTEL_IMAGES.realExterior,
          fallbackImage: HOTEL_IMAGES.genExterior,
        },
        {
          id: 'gal-golden-suite',
          category: 'suites',
          categoryLabel: 'Hébergement · Catégorie Signature',
          title: 'Golden Suite & Salon Privé',
          description:
            'Vaste suite panoramique combinant bois de noyer, laiton champagne et salon de réception privé avec room service 24h/24.',
          image: HOTEL_IMAGES.genSuite,
          fallbackImage: HOTEL_IMAGES.realRoom,
        },
        {
          id: 'gal-latelier',
          category: 'dining',
          categoryLabel: 'Gastronomie · All-Day Dining',
          title: "Restaurant L'Atelier",
          description:
            'Cuisine ouverte orchestrant spécialités congolaises revisitées, classiques internationaux et grand buffet matinal dès 06h30.',
          image: HOTEL_IMAGES.genLatelier,
          fallbackImage: HOTEL_IMAGES.genExterior,
        },
        {
          id: 'gal-deluxe-room',
          category: 'suites',
          categoryLabel: 'Hébergement · Confort Exécutif',
          title: 'Chambres Deluxe & Executive King',
          description:
            'Lignes épurées, literie King-size ergonomique et lumière douce étudiée pour un repos absolu après vos rendez-vous à Kinshasa.',
          image: HOTEL_IMAGES.realRoom,
          fallbackImage: HOTEL_IMAGES.genSuite,
        },
        {
          id: 'gal-jardin',
          category: 'dining',
          categoryLabel: 'Gastronomie · Cuisine Chinoise',
          title: "Salons du Jardin d'Orient",
          description:
            'Gastronomie chinoise authentique servie dans des salons privés boiseries et luminaires dorés pour dîners diplomatiques.',
          image: HOTEL_IMAGES.genJardin,
          fallbackImage: HOTEL_IMAGES.genLatelier,
        },
        {
          id: 'gal-bath',
          category: 'suites',
          categoryLabel: 'Hébergement · Détails Architecturaux',
          title: 'Salles de Bain en Marbre',
          description:
            'Douches pluie à l’italienne, baignoires profondes en suite et produits d’accueil raffinés dans nos suites et chambres exécutives.',
          image: HOTEL_IMAGES.realBath,
          fallbackImage: HOTEL_IMAGES.genSuite,
        },
        {
          id: 'gal-pool',
          category: 'oasis',
          categoryLabel: 'Bien-être · Extérieurs',
          title: 'Piscine Oasis & Jardins',
          description:
            'Bassin extérieur bordé de basalte sombre, bassin enfants, Poolside Bar et courts de tennis, basketball et football society.',
          image: HOTEL_IMAGES.genPool,
          fallbackImage: HOTEL_IMAGES.genExterior,
        },
        {
          id: 'gal-conference',
          category: 'oasis',
          categoryLabel: 'Conférences · Jusqu’à 400 Invités',
          title: 'Grand Salon de Conférences & Galas',
          description:
            'Quatre salles modulables et grand espace plénier pour sommets internationaux, forums et réceptions jusqu’à 400 convives.',
          image: HOTEL_IMAGES.genConference,
          fallbackImage: HOTEL_IMAGES.genExterior,
        },
      ],
    },
    lightbox: {
      close: 'Fermer la galerie',
      previous: 'Image précédente',
      next: 'Image suivante',
      zoomIn: 'Zoom avant',
      zoomOut: 'Zoom arrière',
      resetZoom: 'Réinitialiser le zoom',
      toggleCaption: 'Afficher ou masquer la légende',
    },
  },
  en: {
    nav: {
      suites: 'Suites',
      dining: 'Dining',
      wellness: 'Gallery',
      location: 'Location',
      conciergeCta: 'Book Now',
      menuLabel: 'Menu',
    },
    hero: {
      exploreSuites: 'Explore Suites',
      speakConcierge: 'Speak with Concierge',
      prevSlide: 'Previous slide',
      nextSlide: 'Next slide',
      slides: [
        {
          id: 'architecture',
          eyebrow: 'Cité Kin-Oasis · Kinshasa, DRC',
          title: 'OASIS OF ELEGANCE',
          italicWord: 'in Kinshasa',
          subtitle:
            'Golden Tulip Kin-Oasis Kinshasa: five-star contemporary comfort at the heart of Cité Kin-Oasis.',
          image: HOTEL_IMAGES.realExterior,
          fallbackImage: HOTEL_IMAGES.genExterior,
          alt: 'Architectural exterior of Golden Tulip Kin-Oasis Kinshasa',
        },
        {
          id: 'suites',
          eyebrow: '5-Star Suites & Serenity',
          title: 'SANCTUARY OF',
          italicWord: 'Sophistication',
          subtitle:
            'Outdoor swimming pool, landscaped gardens, and suites crafted for absolute relaxation.',
          image: HOTEL_IMAGES.realRoom,
          fallbackImage: HOTEL_IMAGES.genSuite,
          alt: 'Luxury suite at Golden Tulip Kin-Oasis Kinshasa',
        },
        {
          id: 'gastronomy',
          eyebrow: 'Gastronomy & Executive Summits',
          title: 'GLOBAL FLAVORS &',
          italicWord: 'Premier Events',
          subtitle:
            "From all-day dining at L'Atelier to private salons at Jardin d'Orient, and conference venues for up to 400 guests.",
          image: HOTEL_IMAGES.genLatelier,
          fallbackImage: HOTEL_IMAGES.genConference,
          alt: "L'Atelier dining room at Golden Tulip Kin-Oasis Kinshasa",
        },
      ],
    },
    about: {
      eyebrow: 'Art of Hospitality · Louvre Hotels Group',
      title: 'An architectural landmark in the heart of',
      titleItalic: 'Kinshasa',
      lead: 'Conceived as an urban sanctuary on Avenue Kasa-Vubu, Golden Tulip Kin-Oasis Kinshasa unites contemporary architecture, lush courtyard gardens, and attentive five-star service.',
      body: 'Whether hosting international delegations, executive retreats, or tranquil family stays, every space balances discreet privacy, tailored comfort, and the vibrant pulse of Kinshasa.',
      checkInLabel: 'Check-in',
      checkInValue: 'From 15:00 (3:00 PM)',
      checkOutLabel: 'Check-out',
      checkOutValue: 'Until 12:00 (Noon)',
      perksLabel: 'Complimentary',
      perksValue: 'High-speed Wi-Fi & Private Parking included',
      stats: {
        rating: { value: 4.7, decimals: 1, suffix: '★', label: 'Guest Rating' },
        events: { value: 400, decimals: 0, suffix: '+', label: 'Event Capacity' },
        service: { value: 24, decimals: 0, suffix: 'h', label: 'Fitness & Room Service' },
        airport: { value: 18, decimals: 0, suffix: ' km', label: "From N'Djili Airport" },
      },
    },
    suites: {
      eyebrow: 'Accommodations · 5 Signature Categories',
      title: 'Rooms &',
      titleItalic: 'Suites',
      subtitle:
        'Refined natural materials, acoustic calm, and generous proportions designed for restorative rest.',
      filters: {
        all: 'All Categories',
        room: 'Rooms',
        suite: 'Suites',
      },
      reserveAction: 'Request via Concierge',
      detailsAction: 'View details',
      closeModal: 'Close',
      amenitiesTitle: 'Included Amenities',
      items: [
        {
          id: 'standard-queen',
          category: 'room',
          name: 'Standard Queen Room',
          occupancy: '2 Adults',
          bedding: 'Queen Bed',
          highlights: 'Minimalist Design · Garden or City View',
          description:
            'Crisp minimalist proportions, ergonomic Queen bedding, and a tailored executive desk. Crafted for discerning business and solo travelers.',
          amenities: [
            'Plush Queen-size bed',
            'Complimentary high-speed Wi-Fi',
            'Executive workstation & in-room safe',
            'Walk-in rain shower & curated bath amenities',
          ],
          image: HOTEL_IMAGES.realRoom,
          fallbackImage: HOTEL_IMAGES.genSuite,
        },
        {
          id: 'deluxe-king',
          category: 'room',
          name: 'Deluxe King Room',
          occupancy: '2 Adults · 1 Child',
          bedding: 'King Bed',
          highlights: 'Spacious Layout · Lounge Corner',
          description:
            'Expansive floor plan bathed in soft daylight, featuring a King-size bed, dark walnut joinery, and brushed champagne brass accents.',
          amenities: [
            'Signature King-size bed',
            'Reading lounge armchair',
            'Espresso machine & curated minibar',
            '24-hour in-room dining',
          ],
          image: HOTEL_IMAGES.realBath,
          fallbackImage: HOTEL_IMAGES.genSuite,
        },
        {
          id: 'executive-king',
          category: 'room',
          name: 'Executive King Room',
          occupancy: '3 Adults · 1 Child',
          bedding: 'King Bed',
          highlights: 'Accessible Option · Connecting Rooms',
          description:
            'Tailored for extended stays and delegations, offering accessible layouts and optional connecting rooms for seamless family or executive travel.',
          amenities: [
            'Accessible & connecting room options',
            'Accommodates up to 3 adults + 1 child',
            'Marble bathroom with soaking tub',
            '24-hour fitness center access',
          ],
          image: HOTEL_IMAGES.realRoom,
          fallbackImage: HOTEL_IMAGES.genSuite,
        },
        {
          id: 'junior-suite',
          category: 'suite',
          name: 'Junior Suite',
          occupancy: '3 Adults · 1 Child',
          bedding: 'King Bed + Lounge',
          highlights: 'Integrated Living Area · En-Suite Bath',
          description:
            'An integrated living salon flowing into a serene sleeping quarter and architectural en-suite bathroom with deep soaking tub.',
          amenities: [
            'Integrated private lounge for meetings',
            'En-suite bathroom with soaking tub & rain shower',
            'Dedicated walk-in wardrobe',
            'Evening turndown service',
          ],
          image: HOTEL_IMAGES.genSuite,
          fallbackImage: HOTEL_IMAGES.realBath,
        },
        {
          id: 'golden-suite',
          category: 'suite',
          name: 'Golden Suite',
          occupancy: 'Flagship Category',
          bedding: 'Presidential King Suite',
          highlights: 'Absolute Comfort · 24h Room Service',
          description:
            'Our pinnacle residence in Kinshasa: panoramic private living and dining salon, bespoke VIP welcome, and 24-hour dedicated room service.',
          amenities: [
            'Grand reception lounge & dining area',
            '24-hour bespoke gourmet room service',
            'VIP arrival & airport transfer on request',
            'Privileged view over the pool & oasis gardens',
          ],
          image: HOTEL_IMAGES.genSuite,
          fallbackImage: HOTEL_IMAGES.realRoom,
          featured: true,
        },
      ],
    },
    dining: {
      eyebrow: 'Gastronomy & Lounges',
      title: 'A Cosmopolitan',
      titleItalic: 'Table',
      subtitle:
        'From contemporary African cuisine and lavish morning buffets to authentic Chinese private dining and rare vintages.',
      reserveTable: 'Reserve a table',
      venues: [
        {
          id: 'latelier',
          index: '01.',
          name: "L'Atelier",
          cuisine: 'African, Local & International Cuisine',
          hours: 'All-Day Dining · Breakfast Buffet from 06:30',
          description:
            'Our signature all-day restaurant orchestrates authentic Congolese delicacies, international classics, and live culinary stations in an inviting architectural setting.',
          features: [
            'Signature international breakfast buffet',
            'Executive lunches & refined à la carte dinner',
            'Garden-facing dining terrace',
          ],
          image: HOTEL_IMAGES.genLatelier,
          fallbackImage: HOTEL_IMAGES.genExterior,
        },
        {
          id: 'jardin-dorient',
          index: '02.',
          name: "Jardin d'Orient",
          cuisine: 'Authentic Chinese Fine Dining',
          hours: 'Lunch & Dinner · Private Dining Rooms',
          description:
            'A rare culinary destination in Kinshasa devoted to authentic regional Chinese gastronomy, complete with secluded private salons for diplomatic and executive entertaining.',
          features: [
            'Master culinary team & authentic techniques',
            'Private dining rooms on reservation',
            'Curated tea service & cellar pairings',
          ],
          image: HOTEL_IMAGES.genJardin,
          fallbackImage: HOTEL_IMAGES.genLatelier,
        },
        {
          id: 'lounges',
          index: '03.',
          name: 'Wine Bar & Lounge · Lobby Bar · Poolside Bar',
          cuisine: 'Fine Vintages, Craft Cocktails & Refreshments',
          hours: 'Open daily until late',
          description:
            'Three distinct atmospheres across the estate: intimate tastings at Wine Bar & Lounge, effortless meetings at the Lobby Bar, and sunlit leisure at the Poolside Bar.',
          features: [
            'Curated wine cellar & rare spirits',
            'Signature cocktails served poolside',
            'All-day artisanal light fare',
          ],
          image: HOTEL_IMAGES.genPool,
          fallbackImage: HOTEL_IMAGES.genLatelier,
        },
      ],
    },
    wellness: {
      eyebrow: 'Wellness, Sports & Conferences',
      title: 'Balance &',
      titleItalic: 'Distinction',
      subtitle:
        'Designed equally for restorative leisure and Kinshasa’s most influential corporate and diplomatic gatherings.',
      leisureTitle: 'Pool Oasis, Fitness & Sports',
      leisureSubtitle: 'Outdoor Pool · Children’s Pool · 24h Fitness',
      leisureFeatures: [
        'Expansive basalt-framed outdoor swimming pool and dedicated children’s pool',
        'State-of-the-art 24-hour fitness center',
        'Tennis, basketball, and 5-a-side football courts on property',
      ],
      eventsTitle: 'Conferences & Grand Galas',
      eventsSubtitle: '4 Meeting Rooms · Up to 400 Guests',
      eventsFeatures: [
        '4 modular meeting rooms equipped with high-definition AV systems',
        'Grand conference and gala venue accommodating up to 400 guests',
        'Dedicated events concierge for summits, product launches, and private galas',
      ],
      inquireEvents: 'Plan an event',
    },
    location: {
      eyebrow: 'Location & Proximity',
      title: 'At the Center of',
      titleItalic: 'Cité Kin-Oasis',
      addressLabel: 'Official Address',
      addressValue: 'Cité Kin-Oasis, Avenue Kasa-Vubu, Kinshasa, Democratic Republic of the Congo',
      openMaps: 'Open in Google Maps',
      distancesTitle: 'Key Landmarks & Distances',
      transferNote: 'Paid airport shuttle service available upon reservation',
      landmarks: [
        { name: "N'Djili International Airport", distance: '18 km', note: 'Private transfer available' },
        { name: 'National Museum of the DRC', distance: '1.6 km' },
        { name: 'Palais du Peuple', distance: '2.2 km' },
        { name: 'Notre-Dame du Congo Cathedral', distance: '2.6 km' },
        { name: 'Golf Club de Kinshasa', distance: '3.9 km' },
      ],
    },
    footer: {
      tagline: 'Contemporary five-star hospitality in the heart of Cité Kin-Oasis.',
      addressTitle: 'Address',
      navigationTitle: 'Navigation',
      stayInfoTitle: 'Stay Essentials',
      checkInOut: 'Check-in 15:00 · Check-out 12:00',
      complimentary: 'Complimentary high-speed Wi-Fi & parking',
      airportNote: "N'Djili Airport transfer (18 km) available on request",
      followUs: 'Social Media',
      rights: 'Golden Tulip Kin-Oasis Kinshasa. All rights reserved.',
    },
    concierge: {
      buttonLabel: 'Concierge',
      title: 'Golden Tulip Concierge',
      subtitle: 'Personal Assistance · Direct WhatsApp Handoff',
      restart: 'New inquiry',
      placeholder: 'Type your reply here...',
      send: 'Send',
      prompts: {
        welcome:
          'Welcome to Golden Tulip Kin-Oasis Kinshasa. I am your personal concierge. May I begin with your full name?',
        askEmail:
          'Pleasure to assist you, {name}. Could you share your email address so our team can keep your request on file?',
        invalidEmail:
          'That email address does not appear valid. Please double-check the format (e.g., name@domain.com).',
        askPhone:
          'Thank you. What is the best phone or WhatsApp number to reach you, including country code?',
        invalidPhone:
          'Please enter a valid phone or WhatsApp number (at least 7 digits).',
        askRequest:
          'How may we assist you? Select a quick option below or describe your request freely (room, restaurant table, event, or transfer).',
        askDates:
          'Understood. For which dates would you like to arrange this (check-in / check-out or preferred event date)?',
        askGuests:
          'How many guests will be joining (adults, children, or total event attendees)?',
        summaryIntro:
          'Everything is ready, {name}. Please review your summary below before sending it directly to our WhatsApp Concierge:',
      },
      quickRequests: [
        'Book a Room or Suite',
        "Table at L'Atelier / Jardin d'Orient",
        'Event / Conference (up to 400 guests)',
        "N'Djili Airport Transfer",
      ],
      summary: {
        title: 'Inquiry Summary',
        name: 'Full Name',
        email: 'Email',
        phone: 'Phone / WhatsApp',
        request: 'Request',
        dates: 'Preferred Dates',
        guests: 'Party Size',
        sendWhatsapp: 'Send request to WhatsApp',
        editRestart: 'Edit / Restart',
      },
      whatsappHeader: 'Hello Golden Tulip Kin-Oasis Kinshasa, here is my concierge request:',
    },
    reservation: {
      eyebrow: 'Direct Reservation · Cité Kin-Oasis',
      title: 'Plan Your',
      titleItalic: 'Stay',
      subtitle:
        'Select your check-in and check-out dates, party size, and preferred room category for swift concierge confirmation.',
      checkInLabel: 'Check-in Date',
      checkOutLabel: 'Check-out Date',
      guestsLabel: 'Guests',
      adultsLabel: 'Adults',
      childrenLabel: 'Children',
      categoryLabel: 'Room / Suite Category',
      nightsLabel: 'Length of stay',
      nightSingular: 'night',
      nightPlural: 'nights',
      submitWhatsapp: 'Confirm via WhatsApp',
      submitConcierge: 'Continue with Concierge',
      confirmedBadge: 'Organized summary ready to send to the hotel desk',
      whatsappMessageHeader: 'Hello Golden Tulip Kin-Oasis Kinshasa, here is my reservation request:',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'e.g. Jean-Marc Kabongo',
      fullNameError: 'Please enter your full name (at least 2 characters).',
      emailLabel: 'Email Address',
      emailPlaceholder: 'e.g. name@domain.com',
      emailError: 'Please enter a valid email address.',
      summaryTitle: 'Organized Reservation Summary',
      sendNowWhatsapp: 'Send to Hotel WhatsApp',
    },
    gallery: {
      eyebrow: 'Architectural Gallery · Spaces & Moods',
      title: 'Moments at',
      titleItalic: 'Kin-Oasis',
      subtitle:
        'Explore the contemporary architecture, light-filled suites, fine dining salons, and serene resort grounds.',
      zoomHint: 'Expand',
      filters: {
        all: 'View All',
        suites: 'Suites & Rooms',
        dining: 'Gastronomy',
        oasis: 'Oasis & Events',
      },
      items: [
        {
          id: 'gal-exterior',
          category: 'oasis',
          categoryLabel: 'Architecture · Cité Kin-Oasis',
          title: 'Facade & Reflecting Pool',
          description:
            'Contemporary natural stone architecture and illuminated evening courtyard on Avenue Kasa-Vubu in Kinshasa.',
          image: HOTEL_IMAGES.realExterior,
          fallbackImage: HOTEL_IMAGES.genExterior,
        },
        {
          id: 'gal-golden-suite',
          category: 'suites',
          categoryLabel: 'Accommodation · Flagship Category',
          title: 'Golden Suite & Private Lounge',
          description:
            'Expansive panoramic suite pairing dark walnut joinery, champagne brass lighting, and 24-hour dedicated room service.',
          image: HOTEL_IMAGES.genSuite,
          fallbackImage: HOTEL_IMAGES.realRoom,
        },
        {
          id: 'gal-latelier',
          category: 'dining',
          categoryLabel: 'Gastronomy · All-Day Dining',
          title: "L'Atelier Restaurant",
          description:
            'Signature open kitchen serving refined Congolese specialties, international dishes, and morning buffet from 06:30.',
          image: HOTEL_IMAGES.genLatelier,
          fallbackImage: HOTEL_IMAGES.genExterior,
        },
        {
          id: 'gal-deluxe-room',
          category: 'suites',
          categoryLabel: 'Accommodation · Executive Comfort',
          title: 'Deluxe & Executive King Rooms',
          description:
            'Minimalist proportions, signature King bedding, and calm acoustic insulation crafted for restorative stays.',
          image: HOTEL_IMAGES.realRoom,
          fallbackImage: HOTEL_IMAGES.genSuite,
        },
        {
          id: 'gal-jardin',
          category: 'dining',
          categoryLabel: 'Gastronomy · Chinese Fine Dining',
          title: "Jardin d'Orient Salons",
          description:
            'Authentic regional Chinese gastronomy hosted in secluded timber-lattice private dining rooms.',
          image: HOTEL_IMAGES.genJardin,
          fallbackImage: HOTEL_IMAGES.genLatelier,
        },
        {
          id: 'gal-bath',
          category: 'suites',
          categoryLabel: 'Accommodation · Architectural Details',
          title: 'Marble En-Suite Bathrooms',
          description:
            'Walk-in rain showers, deep soaking tubs, and curated bath amenities across our executive rooms and suites.',
          image: HOTEL_IMAGES.realBath,
          fallbackImage: HOTEL_IMAGES.genSuite,
        },
        {
          id: 'gal-pool',
          category: 'oasis',
          categoryLabel: 'Wellness · Resort Grounds',
          title: 'Pool Oasis & Gardens',
          description:
            'Basalt-framed outdoor pool, children’s pool, Poolside Bar, and tennis, basketball, and 5-a-side football courts.',
          image: HOTEL_IMAGES.genPool,
          fallbackImage: HOTEL_IMAGES.genExterior,
        },
        {
          id: 'gal-conference',
          category: 'oasis',
          categoryLabel: 'Conferences · Up to 400 Guests',
          title: 'Grand Conference & Gala Hall',
          description:
            'Four modular meeting rooms and grand plenary ballroom welcoming summits and galas of up to 400 guests.',
          image: HOTEL_IMAGES.genConference,
          fallbackImage: HOTEL_IMAGES.genExterior,
        },
      ],
    },
    lightbox: {
      close: 'Close gallery',
      previous: 'Previous image',
      next: 'Next image',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      resetZoom: 'Reset zoom',
      toggleCaption: 'Toggle description overlay',
    },
  },
};
