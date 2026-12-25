export type AudienceMode = "renter" | "owner";

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface ChatBubbleItem {
  id: string;
  sender: "seeker" | "owner";
  text: string;
}

export interface AudienceContent {
  id: AudienceMode;
  switchLabel: string;
  headlineStart: string;
  headlineAccent: string;
  supportingCopy: string;
  stepsHeading: string;
  steps: readonly StepItem[];
  exampleTag: string;
  exampleImage: {
    src: string;
    alt: string;
    objectPosition: string;
  };
  tabs: readonly {
    id: string;
    label: string;
  }[];
  ariaLabel: string;
}

export const RENTER_EXAMPLE = {
  title: "Furnished room with a balcony",
  propertyType: "Room",
  neighbourhood: "Devinagar, Butwal",
  monthlyRent: "NPR 8,500",
  rentUnit: "/ month",
  note: "Illustrative example — not a live listing.",
  amenitiesHeading: "Listed by the owner",
  amenitiesNote: "Amenities are provided by the property owner. Confirm details when visiting.",
  amenities: [
    "Wi-Fi",
    "Electricity backup",
    "Balcony",
    "Attached bathroom",
    "Bike parking",
    "24-hour water supply",
    "Shared kitchen access",
  ] as const,
  chatLabel: "Example conversation",
  chatNote: "Messaging happens in the Android app.",
  chat: [
    {
      id: "m1",
      sender: "seeker",
      text: "Is the room available for a visit this week?",
    },
    {
      id: "m2",
      sender: "owner",
      text: "Yes, would Saturday morning work?",
    },
    {
      id: "m3",
      sender: "seeker",
      text: "Saturday works. I will confirm in the app.",
    },
  ] as readonly ChatBubbleItem[],
} as const;

export const OWNER_EXAMPLE = {
  coverTitle: "Choose a cover photo",
  coverTip: "A bright view of the main room helps renters understand the space before messaging.",
  coverChecklist: "Recommended: main room, kitchen, bathroom and entrance.",
  title: "Two-bedroom flat",
  propertyType: "Flat",
  neighbourhood: "Buddhanagar, Butwal",
  monthlyRent: "NPR 18,000",
  rentUnit: "/ month",
  deposit: "NPR 18,000 deposit (example)",
  amenitiesSummary: "Wi-Fi, Water supply, Bike parking, Separate meter",
  mapPinNote: "Drag and confirm the pin on the map before submitting.",
  reviewTitle: "Check before you submit",
  reviewItems: [
    "Monthly rent, deposit and accommodation type",
    "Owner-supplied amenities and clear room photos",
    "Confirmed pin position on the map",
  ] as readonly string[],
  reviewNote:
    "Submit your listing and manage enquiries in the Android app. Listings may be reviewed for completeness; approval is not automatic.",
} as const;

export const AUDIENCE_CONTENT: Record<AudienceMode, AudienceContent> = {
  renter: {
    id: "renter",
    switchLabel: "Find a place",
    headlineStart: "Find your next home",
    headlineAccent: "in Nepal.",
    supportingCopy:
      "Explore rooms, flats and hostels in the Merostay Android app. Compare monthly rent, check the map and message owners directly.",
    stepsHeading: "From search to conversation",
    steps: [
      {
        number: "01",
        title: "Find your area",
        description:
          "Choose a neighbourhood, the type of place you want and your monthly budget.",
      },
      {
        number: "02",
        title: "Compare the details",
        description:
          "Check photos, rent, the map pin and the amenities listed by the owner.",
      },
      {
        number: "03",
        title: "Message the owner",
        description:
          "Ask about availability, the deposit and a time to visit before you decide.",
      },
    ],
    exampleTag: "Example listing",
    exampleImage: {
      src: "/images/hero-bedroom.jpg",
      alt: "Example furnished bedroom with a window overlooking hills",
      objectPosition: "50% 63%",
    },
    tabs: [
      { id: "overview", label: "Overview" },
      { id: "amenities", label: "Amenities" },
      { id: "chat", label: "Chat" },
    ],
    ariaLabel: "Example listing preview with fictional details",
  },
  owner: {
    id: "owner",
    switchLabel: "List a property",
    headlineStart: "List your place.",
    headlineAccent: "Meet renters.",
    supportingCopy:
      "Add photos, set the monthly rent and show renters where your property is. Submit your listing for review in the Merostay Android app.",
    stepsHeading: "Get your property ready to list",
    steps: [
      {
        number: "01",
        title: "Add clear photos",
        description:
          "Photograph each room in good light and choose a cover photo that represents the space.",
      },
      {
        number: "02",
        title: "Check rent and location",
        description:
          "Enter rent, deposit and amenities. Confirm the intended pin on the map before submitting.",
      },
      {
        number: "03",
        title: "Submit for review",
        description:
          "Send your listing for review in the app. Once published, reply to enquiries and keep availability up to date.",
      },
    ],
    exampleTag: "Example owner preview",
    exampleImage: {
      src: "/images/about-living-room.jpg",
      alt: "Example bright living room inside a two-bedroom flat",
      objectPosition: "50% 56%",
    },
    tabs: [
      { id: "photos", label: "Photos" },
      { id: "details", label: "Details" },
      { id: "review", label: "Review" },
    ],
    ariaLabel: "Example owner listing preparation preview with fictional details",
  },
};

export interface HomeFaqItem {
  question: string;
  answer: string;
  link?: {
    href: string;
    label: string;
  };
}

export const HOME_FAQS: readonly HomeFaqItem[] = [
  {
    question: "Can I contact an owner on this website?",
    answer:
      "No. Browsing live listings, saving places and messaging property owners all happen inside the Merostay Android app. The examples on this page are fictional previews.",
  },
  {
    question: "Who provides the property details and amenities?",
    answer:
      "Property owners supply their own photos, rent, deposit, map pin and amenities. Merostay may review listings for basic completeness and offers optional owner identity verification, but this does not guarantee the physical condition or legal title of a property.",
    link: { href: "/terms#owner-property-listings", label: "Read listing terms" },
  },
  {
    question: "How do I submit my property listing?",
    answer:
      "Install the Merostay Android app, switch to the owner flow, add clear photos, rent, deposit and owner-supplied amenities, confirm the map pin, and submit your listing for review. Automatic approval is not promised.",
  },
  {
    question: "What if the map pin or amenities look wrong?",
    answer:
      "Open the property detail screen in the app, tap the menu icon in the top corner and choose Report Listing, or email Merostay Support with the listing title and area so our team can review it.",
    link: { href: "/support", label: "Visit Support" },
  },
  {
    question: "Will Merostay work on my phone?",
    answer:
      "Merostay is available on Android through Google Play. Check your device on Google Play for exact compatibility. There is no iOS app announced at this time.",
    link: { href: "/download", label: "View Android install help" },
  },
] as const;
