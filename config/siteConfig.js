const siteConfig = {
  // ============================================================
  // BUSINESS INFO — Update these values for each client
  // ============================================================
  businessName: "Xcalibur Services of Huntsville",
  tagline: "Licensed Electrician Serving Huntsville Since 2020",
  phone: "(938) 223-1516",
  phoneHref: "tel:+19382231516",
  smsHref: "sms:+19382231516",
  email: "info@xcalibur-services-huntsville.com",
  address: "7027 Old Madison Pike Suite 108, Huntsville, AL 35806",
  licenseNumber: "Fully Licensed",
  yearEstablished: 2020,
  hoursOfOperation: "Mon-Fri: 7am - 6pm",
  emergencyAvailable: true,

  // ============================================================
  // TRUST BAR
  // ============================================================
  trustBar: {
    credential: "Licensed Electrician",
  },

  // ============================================================
  // SERVICES
  // ============================================================
  services: [
    {
      title: "Residential Electrical",
      description:
        "Complete home wiring, rewiring, and electrical upgrades to keep your Huntsville home safe and up to code.",
      icon: "House",
    },
    {
      title: "Light Fixture Installation",
      description:
        "From chandeliers to recessed lighting, we install and replace fixtures to transform your Huntsville home.",
      icon: "Lightbulb",
    },
    {
      title: "Emergency 24/7 Service",
      description:
        "Power outages, sparking outlets, or tripped breakers — we respond fast day or night across Huntsville.",
      icon: "Siren",
    },
    {
      title: "Outlet & Wiring Repair",
      description:
        "Faulty outlets and outdated wiring fixed quickly so your Huntsville home stays safe and functional.",
      icon: "PlugZap",
    },
    {
      title: "Switchboard & Panel Upgrades",
      description:
        "Upgrade your outdated electrical panel to a modern, code-compliant system built for Huntsville homes.",
      icon: "Zap",
    },
    {
      title: "EV Charger Installation",
      description:
        "Certified installation of home electric vehicle charging stations for Huntsville homeowners.",
      icon: "BatteryCharging",
    },
  ],

  // ============================================================
  // ABOUT
  // ============================================================
  about: {
    headline: "Trusted. Local. Licensed.",
    text: "Founded by Tony Wills in 2020, Xcalibur Services of Huntsville is built on expert craftsmanship, honest pricing, and reliable service. Tony and his team bring years of hands-on electrical experience to every home and business in Huntsville. From fixture swaps to full rewires, we treat every property like our own.",
    image: "/images/team.jpg",
  },

  // ============================================================
  // GOOGLE REVIEWS
  // ============================================================
  reviews: {
    rating: 5,
    totalReviews: 10,
    googleMapsUrl:
      "https://search.google.com/local/writereview?placeid=ChIJ_6RD2edvYogR4iZnIHkUMIE",
    items: [
      {
        author: "Genny",
        rating: 5,
        date: "2 years ago",
        text: "We are so happy to find Tony Wills from Xcalibur Services of Huntsville. This month we have called them twice to remove old light fixtures and replace them with chandeliers. Tony is just an expert in the electrical area. He is personable, professional and trustworthy. We highly recommend Tony Wills and Xcalibur Services.",
        avatar: null,
      },
      {
        author: "Eric McAlpin",
        rating: 5,
        date: "2 years ago",
        text: "Huge thanks to Xcalibur for meeting and exceeding expectations today. I called this morning and they were at my house a couple hours later. Tony did an incredible job fixing my outlet issue in my office in a timely manner.",
        avatar: null,
      },
      {
        author: "Mohamed Kambal",
        rating: 5,
        date: "2 years ago",
        text: "Tony arrived on time. Took his time to identify short in my circuit and fix it excellent job",
        avatar: null,
      },
      {
        author: "Dominick Wallace",
        rating: 5,
        date: "2 years ago",
        text: "Ben and his crew are top notch. His electrical team does good work!",
        avatar: null,
      },
    ],
  },

  // ============================================================
  // SERVICE AREA
  // ============================================================
  serviceArea: {
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d103689.43365498498!2d-86.65aborede48!3d34.73015199999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88626b67e8480b29%3A0x1566b1d2f08d677e!2sHuntsville%2C%20AL!5e0!3m2!1sen!2sus!4v1234567890",
    suburbs: [
      "Huntsville",
      "Madison",
      "Harvest",
      "Meridianville",
      "Hazel Green",
      "New Market",
      "Owens Cross Roads",
      "Hampton Cove",
      "Research Park",
      "Jones Valley",
      "Five Points",
      "Twickenham",
      "Monte Sano",
      "Big Cove",
      "Southeast Huntsville",
      "Northwest Huntsville",
    ],
  },

  // ============================================================
  // CONTACT FORM
  // ============================================================
  contactForm: {
    serviceOptions: [
      "Residential Electrical",
      "Light Fixture Installation",
      "Emergency Call-Out",
      "Outlet & Wiring Repair",
      "Switchboard & Panel Upgrades",
      "EV Charger Installation",
      "Other",
    ],
    // recipientEmail derived from siteConfig.email
  },
};

export default siteConfig;
