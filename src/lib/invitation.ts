/**
 * =========================================================================
 * LUXURY ROYAL PAKISTANI NIKKAH INVITATION CONFIGURATION
 * =========================================================================
 * Edit names, parents' names, event date, time, venue, and audio here.
 */

export interface ScheduleEvent {
  time: string;
  title: string;
  description?: string;
  icon?: "Clock" | "Smile" | "Heart" | "Camera" | "Utensils" | "Sparkles";
}

export interface NikkahInvitationConfig {
  // Bismillah & Opening
  bismillahArabic: string;
  bismillahTransliteration?: string;
  bismillahTranslation: string;

  // Parents' & Family Invitation
  grandfatherBlessingLine?: string;
  grandfatherName?: string;
  parentsBismillahLine: string;
  parentsSetOne: string;
  parentsConnector: string;
  parentsSetTwo: string;
  parentsInviteLine: string;

  // Couple Information (Two Equally Prominent Couples)
  coupleOne: {
    groomName: string;
    brideName: string;
  };
  coupleTwo: {
    groomName: string;
    brideName: string;
  };

  // Event Details
  date: string;
  time: string;
  venueName: string;
  venueAddress: string;
  googleMapsUrl: string;

  // Closing
  closingHighlight: string;
  closingSubtext: string;

  // Background Ambient Music
  music: {
    audioSrc: string;
    title: string;
    autoplayOnOpen: boolean;
    startTime?: number;
    endTime?: number;
  };

  // SEO & Social Preview
  metaTitle: string;
  metaDescription: string;

  // Legacy fields kept for compatibility
  groomName: string;
  brideName: string;
  secondCouple: {
    groomName: string;
    brideName: string;
  };
  openingSubheading: string;
  openingHeading: string;
  openButtonText: string;
  familyText: string;
  invitationText: string;
  romanticQuote: string;
  timezone: string;
  targetDateISO: string;
  countdown: {
    heading: string;
    celebrationStartedMessage: string;
    celebrationConcludedMessage: string;
  };
  schedule: ScheduleEvent[];
  rsvp: {
    heading: string;
    subheading: string;
    deadline: string;
    maxGuests: number;
    acceptLabel: string;
    declineLabel: string;
    buttonText: string;
    contacts?: string[];
  };
  closingText: string;
}

export const INVITATION_CONFIG: NikkahInvitationConfig = {
  // --- SCENE 1: OPENING BISMILLAH ---
  bismillahArabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  bismillahTranslation: "IN THE NAME OF ALLAH, THE MOST MERCIFUL",

  // --- SCENE 2: PARENTS' & FAMILY INVITATION ---
  grandfatherBlessingLine: "With the blessings of",
  grandfatherName: "MR. AKRAM SHAH",
  parentsBismillahLine: "With great pleasure and gratitude to Almighty Allah,",
  parentsSetOne: "MR. & MRS. TOQEER ASLAM",
  parentsConnector: "AND",
  parentsSetTwo: "MR. & MRS. WASEEM SHAH",
  parentsInviteLine:
    "cordially invite you to celebrate the blessed Nikkah ceremony of their beloved children.",

  // --- SCENE 3 & 4: COUPLE INTRODUCTIONS ---
  coupleOne: {
    groomName: "AFAQ",
    brideName: "AMAN",
  },
  coupleTwo: {
    groomName: "SAUD",
    brideName: "WAJEEHA",
  },

  // --- SCENE 5: EVENT DETAILS ---
  date: "17 Jan 2026",
  time: "07:00 pm",
  venueName: "PC Events, East Sadiq Canal Road RYK",
  venueAddress: "",
  googleMapsUrl: "https://maps.app.goo.gl/s2a7FfJhFYtojCFd8",

  // --- SCENE 6: CLOSING ---
  closingHighlight:
    "YOUR PRESENCE AND DUAS WILL MAKE OUR CELEBRATION EVEN MORE SPECIAL.",
  closingSubtext:
    "We look forward to celebrating this blessed occasion with you.",

  // --- BACKGROUND INSTRUMENTAL AMBIENCE ---
  music: {
    audioSrc: "/music/river-flows-in-you.mp3",
    title: "Soft Instrumental Wedding Ambience",
    autoplayOnOpen: true,
  },

  // --- META DETAILS ---
  metaTitle: "Blessed Nikkah Invitation | Afaq & Aman • Saud & Wajeeha",
  metaDescription:
    "With great pleasure and gratitude to Almighty Allah, Mr. & Mrs. Toqeer Aslam and Mr. & Mrs. Waseem Shah cordially invite you to celebrate the blessed Nikkah ceremony of Afaq & Aman and Saud & Wajeeha.",

  // --- LEGACY COMPATIBILITY ---
  groomName: "Afaq",
  brideName: "Aman",
  secondCouple: {
    groomName: "Saud",
    brideName: "Wajeeha",
  },
  openingSubheading: "Bismillah-ir-Rahman-ir-Raheem",
  openingHeading: "Blessed Nikkah Invitation",
  openButtonText: "Play Invitation",
  familyText: "MR. & MRS. TOQEER ASLAM & MR. & MRS. WASEEM SHAH",
  invitationText:
    "cordially invite you to celebrate the blessed Nikkah ceremony of their beloved children",
  romanticQuote:
    "Your presence and duas will make our celebration even more special.",
  timezone: "Asia/Karachi",
  targetDateISO: "2027-01-15T20:00:00+05:00",
  countdown: {
    heading: "Counting Down to the Blessed Nikkah",
    celebrationStartedMessage: "The Blessed Nikkah Is Here!",
    celebrationConcludedMessage: "Thank You for Your Duas and Presence!",
  },
  schedule: [],
  rsvp: {
    heading: "Will You Join Us?",
    subheading: "Your presence and duas mean the world to us.",
    deadline: "[ADD DATE]",
    maxGuests: 5,
    acceptLabel: "Joyfully Accept",
    declineLabel: "Regretfully Decline",
    buttonText: "Confirm RSVP",
    contacts: [
      "Naveed Akram",
      "Abdul Moqeet",
      "Abdul Manan",
      "Junaid Akram",
      "Shoaib Aslam",
      "Musa Shahzad",
    ],
  },
  closingText: "We look forward to celebrating this blessed occasion with you.",
};

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  imageSrc?: string;
  aspect?: string;
}

export interface TimelineItem {
  time: string;
  title: string;
  description?: string;
  icon?: string;
}

export const INVITATION_DATA = {
  groom: {
    name: INVITATION_CONFIG.coupleOne.groomName,
    fullName: INVITATION_CONFIG.coupleOne.groomName,
  },
  bride: {
    name: INVITATION_CONFIG.coupleOne.brideName,
    fullName: INVITATION_CONFIG.coupleOne.brideName,
  },
  secondCouple: {
    groomName: INVITATION_CONFIG.coupleTwo.groomName,
    brideName: INVITATION_CONFIG.coupleTwo.brideName,
  },
  eventTitle: "Nikkah Ceremony",
  familyInvitationText: INVITATION_CONFIG.familyText,
  invitationStatement: INVITATION_CONFIG.invitationText,
  date: INVITATION_CONFIG.date,
  dayOfWeek: "",
  time: INVITATION_CONFIG.time,
  timezone: INVITATION_CONFIG.timezone,
  targetDateISO: INVITATION_CONFIG.targetDateISO,
  venue: {
    name: INVITATION_CONFIG.venueName,
    address: INVITATION_CONFIG.venueAddress,
    city: "",
    googleMapsUrl: INVITATION_CONFIG.googleMapsUrl,
  },
  coupleMessage: {
    headline: INVITATION_CONFIG.closingHighlight,
    quote: INVITATION_CONFIG.closingSubtext,
  },
  schedule: INVITATION_CONFIG.schedule,
  timeline: INVITATION_CONFIG.schedule,
  rsvp: INVITATION_CONFIG.rsvp,
  music: INVITATION_CONFIG.music,
  closingText: INVITATION_CONFIG.closingSubtext,
  meta: {
    title: INVITATION_CONFIG.metaTitle,
    description: INVITATION_CONFIG.metaDescription,
  },
};
