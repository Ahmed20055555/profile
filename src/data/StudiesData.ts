type StudyLocation = {
  countryCode: string;
  city: string;
};

type StudyDegree = {
  fullName: string; // e.g Bachelor of Science
  baseTitle: string; // e.g Bachelor
  shortName?: string; // e.g Bachelor of Science = BSc
};

export type Study = {
  institution: string;
  url: string;
  language: string;
  location: StudyLocation;
  degree: StudyDegree;
  field: string;
  startYear: number;
  endYear: number | string;
  description: string;
  skills?: string[];
};

export const studies: Study[] = [
  {
    institution: "University",
    url: "#",
    language: "Arabic / English",
    location: {
      countryCode: "EG",
      city: "Ismailia",
    },
    degree: {
      fullName: "Computer Science Student",
      baseTitle: "Undergraduate",
      shortName: "CS",
    },
    field: "Software Engineering & Web Development",
    startYear: 2024,
    endYear: "present",
    description:
      "Currently a student focusing on modern web development and software engineering principles. Actively learning and building projects using React, Next.js, and TypeScript.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Bootstrap",
      "GitHub",
      "GitLab",
    ],
  },
];
