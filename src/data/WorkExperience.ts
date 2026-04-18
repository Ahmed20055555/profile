export type WorkPositions = {
  jobTitle: string;
  startYear: number;
  endYear: number | string;
  extraInfo: string[];
};

type WorkLocation = {
  countryCode: string;
  city: string;
};

export type WorkExperience = {
  employer: string;
  url: string;
  location: WorkLocation;
  positions: WorkPositions[];
};

export const workExperience: WorkExperience[] = [
  {
    employer: "Envaglo",
    url: "#",
    location: {
      countryCode: "EG",
      city: "Ismailia",
    },
    positions: [
      {
        jobTitle: "Junior Frontend Developer",
        startYear: 2024,
        endYear: "present",
        extraInfo: [
          "Working as a Junior Frontend Developer gaining hands-on experience in building modern web applications with a focus on responsive design and performance.",
        ],
      },
    ],
  },
  {
    employer: "Esdaly",
    url: "https://esdaly.vercel.app/",
    location: {
      countryCode: "EG",
      city: "Freelance",
    },
    positions: [
      {
        jobTitle: "Freelance Frontend Developer",
        startYear: 2024,
        endYear: "present",
        extraInfo: [
          "Developed and maintained the Esdaly e-commerce platform using Next.js and Tailwind CSS, focusing on UI/UX improvements.",
        ],
      },
    ],
  },
];
