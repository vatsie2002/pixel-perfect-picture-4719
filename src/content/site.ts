import brandLogo from "@/assets/brand-logo.png.asset.json";
import homeHero from "@/assets/home-hero.jpg.asset.json";
import schoolIntroduction from "@/assets/school-introduction.jpg.asset.json";
import roboticsStem from "@/assets/robotics-stem.jpg.asset.json";
import computerLab from "@/assets/computer-lab.jpg.asset.json";
import reading from "@/assets/reading.jpg.asset.json";
import digitalClassrooms from "@/assets/digital-classrooms.jpg.asset.json";
import beyondClassroomOne from "@/assets/beyond-classroom-one.jpg.asset.json";
import beyondClassroomTwo from "@/assets/beyond-classroom-two.jpg.asset.json";
import purRoadCampus from "@/assets/pur-road-campus.jpg.asset.json";
import ramaViharCampus from "@/assets/rama-vihar-campus.jpg.asset.json";
import closingInvitation from "@/assets/closing-invitation.jpg.asset.json";

export type CampusId = "pur-road" | "rama-vihar";

export type ClassOffer = {
  studentsPerClass: number;
  teachersPerClass?: number;
};

export type SchoolClass = {
  label: string;
  campuses: Partial<Record<CampusId, ClassOffer>>;
};

export type PhotoContent = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

const photo = (
  src: string,
  width: number,
  height: number,
  alt: string,
): PhotoContent => ({ src, width, height, alt });

export const schoolContent = {
  name: "Britti School of Excellence",
  header: {
    logo: photo(brandLogo.url, 1558, 771, "Britti School of Excellence — Where values meet excellence"),
    menuOpen: "Open menu",
    navigationLabel: "Main navigation",
    links: [
      { label: "Our school", destination: "introduction" },
      { label: "Learning", destination: "learning" },
      { label: "Campuses", destination: "campuses" },
      { label: "Admissions", destination: "admissions" },
    ],
    enquireLabel: "Enquire",
  },
  home: {
    metaTitle: "Britti School of Excellence | Bhilwara",
    metaDescription:
      "A school in Bhilwara for children from Playgroup to Grade 8, on two campuses.",
    hero: {
      title: "Where values meet excellence",
      description:
        "A school in Bhilwara for children from Playgroup to Grade 8, on two campuses.",
      enquireLabel: "Enquire about admission",
      visitLabel: "Plan a campus visit",
      photo: photo(
        homeHero.url,
        2048,
        1365,
        "Britti students standing together outside their school",
      ),
    },
    introduction: {
      title: "Education today asks for more than academics",
      description:
        "Britti brings together a structured curriculum, experienced teachers and a clear value system, so children grow in knowledge and in character.",
      photo: photo(
        schoolIntroduction.url,
        1536,
        1024,
        "Students learning together with a teacher in a classroom",
      ),
    },
    learning: {
      title: "Learning spaces",
      spaces: [
        {
          caption: "Robotics and STEM lab",
          photo: photo(
            roboticsStem.url,
            1536,
            1024,
            "A student building a small robotics project with a teacher",
          ),
        },
        {
          caption: "Computer lab",
          photo: photo(computerLab.url, 2426, 2560, "Students working at computers in the computer lab"),
        },
        {
          caption: "Reading",
          photo: photo(reading.url, 2560, 2560, "Students reading together with their teacher"),
        },
        {
          caption: "Digital panel classrooms",
          photo: photo(
            digitalClassrooms.url,
            2560,
            2182,
            "Students seated in a classroom with a digital panel",
          ),
        },
      ],
    },
    beyond: {
      title: "Sport, music, dance and art are part of the week",
      activities: [
        "Football",
        "Cricket",
        "Basketball",
        "Badminton",
        "Pickleball",
        "Athletics",
        "Skating",
        "Chess",
        "Carrom",
        "Table tennis",
        "Indian and Western music",
        "Dance",
        "Art and craft",
      ],
      photos: [
        photo(beyondClassroomOne.url, 1541, 1541, "A student playing drums"),
        photo(beyondClassroomTwo.url, 1536, 1024, "Students taking part in a dance class"),
      ],
    },
    campuses: {
      title: "Two campuses, one school",
      mapLabel: "Open map",
    },
    safety: {
      title: "Safety and care",
      items: [
        "CCTV-enabled campuses",
        "Air-conditioned classrooms",
        "Air-conditioned buses for pick and drop",
      ],
    },
    invitation: {
      title: "Come and see the school",
      enquireLabel: "Enquire",
      photo: photo(
        closingInvitation.url,
        2422,
        2560,
        "A student presenting a small robotics project at school",
      ),
    },
  },
  classFinder: {
    title: "Find your child's class",
    description: "Choose a class to see where it is offered and the class size.",
    initialClass: "Playgroup",
    bothCampuses: "Available at both campuses",
    oneCampus: "Available at one campus",
    studentsPerClass: "students per class",
    teachers: "teachers",
    enquirePrefix: "Enquire for",
  },
  classes: [
    {
      label: "Playgroup",
      campuses: {
        "pur-road": { studentsPerClass: 30, teachersPerClass: 2 },
        "rama-vihar": { studentsPerClass: 30, teachersPerClass: 2 },
      },
    },
    {
      label: "Nursery",
      campuses: {
        "pur-road": { studentsPerClass: 30, teachersPerClass: 2 },
        "rama-vihar": { studentsPerClass: 30, teachersPerClass: 2 },
      },
    },
    {
      label: "Junior KG",
      campuses: {
        "pur-road": { studentsPerClass: 30, teachersPerClass: 2 },
        "rama-vihar": { studentsPerClass: 30, teachersPerClass: 2 },
      },
    },
    {
      label: "Senior KG",
      campuses: {
        "pur-road": { studentsPerClass: 30, teachersPerClass: 2 },
        "rama-vihar": { studentsPerClass: 30, teachersPerClass: 2 },
      },
    },
    {
      label: "Grade 1",
      campuses: {
        "pur-road": { studentsPerClass: 32 },
        "rama-vihar": { studentsPerClass: 30, teachersPerClass: 2 },
      },
    },
    {
      label: "Grade 2",
      campuses: {
        "pur-road": { studentsPerClass: 32 },
        "rama-vihar": { studentsPerClass: 30, teachersPerClass: 2 },
      },
    },
    {
      label: "Grade 3",
      campuses: {
        "pur-road": { studentsPerClass: 32 },
        "rama-vihar": { studentsPerClass: 30, teachersPerClass: 2 },
      },
    },
    { label: "Grade 4", campuses: { "pur-road": { studentsPerClass: 32 } } },
    { label: "Grade 5", campuses: { "pur-road": { studentsPerClass: 32 } } },
    { label: "Grade 6", campuses: { "pur-road": { studentsPerClass: 32 } } },
    { label: "Grade 7", campuses: { "pur-road": { studentsPerClass: 32 } } },
    { label: "Grade 8", campuses: { "pur-road": { studentsPerClass: 32 } } },
  ] satisfies SchoolClass[],
  campuses: [
    {
      id: "pur-road",
      name: "Britti School of Excellence, Pur Road",
      shortName: "Pur Road",
      grades: "Playgroup to Grade 8",
      address: "RIICO Industrial Area, opposite Sumatax, Pur Road, Bhilwara 311001",
      phone: "+91 91193 00212",
      email: "support.bsoe@brittischool.com",
      mapUrl: "https://maps.app.goo.gl/8WFTcgEDD79fHrWA8",
      photo: photo(
        purRoadCampus.url,
        1536,
        1024,
        "Britti students at the Pur Road campus",
      ),
    },
    {
      id: "rama-vihar",
      name: "Britti Bloom, Rama Vihar",
      shortName: "Rama Vihar",
      grades: "Playgroup to Grade 3",
      address: "Plot 1/414, 422, Rama Vihar, near D Mart, Sukhadiya Circle, Bhilwara 311001",
      phone: "+91 91193 00289",
      email: "support.rv@brittischool.com",
      mapUrl: "https://maps.app.goo.gl/q95Y5zcMjZjg8YS87",
      photo: photo(
        ramaViharCampus.url,
        1536,
        1024,
        "Students playing together at the Rama Vihar campus",
      ),
    },
  ] as const,
  admissions: {
    metaTitle: "Admissions | Britti School of Excellence",
    metaDescription:
      "Enquire about Playgroup to Grade 8 at Britti School of Excellence in Bhilwara.",
    title: "Admissions",
    introduction:
      "Start with an enquiry. The school will contact you, then you can visit the campus.",
    steps: [
      {
        title: "Send an enquiry",
        description: "Share your child's details and choose a campus.",
      },
      {
        title: "The school contacts you",
        description: "The school will contact you about your enquiry by phone or WhatsApp.",
      },
      {
        title: "Visit the campus",
        description: "Plan a visit to the campus you selected.",
      },
    ],
    form: {
      title: "Make an enquiry",
      introduction: "Tell us a little about your child and the campus you are considering.",
      studentName: "Student name",
      parentName: "Parent name",
      mobile: "Mobile number",
      email: "Email (optional)",
      campus: "Campus",
      schoolClass: "Class",
      chooseCampus: "Choose a campus",
      chooseClass: "Choose a class",
      chooseCampusFirst: "Choose a campus first",
      consent: "I agree to be contacted by the school about this enquiry by phone or WhatsApp.",
      submit: "Submit enquiry",
      previewNotice: "Preview only. This enquiry has not been sent.",
      errors: {
        studentName: "Enter the student's name.",
        parentName: "Enter the parent's name.",
        mobile: "Enter a valid 10-digit Indian mobile number.",
        email: "Enter a valid email address.",
        campus: "Choose a campus.",
        schoolClass: "Choose a class.",
        consent: "Agree to be contacted before submitting.",
      },
    },
  },
  whatsapp: {
    label: "WhatsApp us",
    chooseCampus: "Choose a campus",
    numberNotice: "Numbers to be confirmed.",
    prefilledMessage: "Hello, I would like to know more about admissions at {campus}.",
  },
  footer: {
    socialHeading: "Follow Britti",
    copyright: "© M/S Jai Memorial Educational Society / Britti School",
    socials: [
      { label: "Facebook", href: "https://www.facebook.com/share/1GSitbx1fc/" },
      { label: "Instagram", href: "https://www.instagram.com/brittibhilwara" },
      { label: "YouTube", href: "https://youtube.com/@brittigroupschool" },
    ],
  },
} as const;