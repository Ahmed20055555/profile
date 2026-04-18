export type Project = {
  title: string;
  isFinished: boolean;
  description: string[];
  technologies: string[];
  link?: string;
  downloadLink?: string;
  gitHubLink?: string;
  package?: {
    repoName: string;
    npmPackage: string;
  };
  images: ProjectImages[];
  index: number;
};

export type ProjectImages = {
  index: number;
  image: string;
  description: string;
  isGif?: boolean;
};

type ImageWithoutIndex = Omit<ProjectImages, "index">;
type ProjectWithoutIndex = Omit<Project, "index" | "images"> & {
  images: ImageWithoutIndex[];
};

function addIndexToImages(images: ImageWithoutIndex[]): ProjectImages[] {
  return images.map((image, index) => ({
    ...image,
    index,
  }));
}

function addIndexToProject(projects: ProjectWithoutIndex[]): Project[] {
  return projects.map((project, index) => ({
    ...project,
    index,
    images: addIndexToImages(project.images),
  }));
}

export const BigProjects: Project[] = addIndexToProject([
  {
    title: "Esdaly",
    isFinished: true,
    description: [
      "Your first store for Hijabs and Abayas. We offer exclusive collections of high-quality designs at suitable prices, ensuring a comfortable and elegant shopping experience.",
    ],
    technologies: ["Next.js", "Tailwind CSS"],
    link: "https://esdaly.vercel.app/",
    images: [
      {
        image: "/images/Esdaly.png",
        description: "Esdaly e-commerce platform",
      },
    ],
  },
  {
    title: "Ronaq Beauty",
    isFinished: true,
    description: [
      "A premium beauty and skincare e-commerce platform offering original German quality products. Features a wide range of masks, creams, and lotions for comprehensive care and guaranteed results.",
    ],
    technologies: ["Next.js", "Tailwind CSS"],
    link: "https://ronaq-beauty.vercel.app/",
    images: [
      {
        image: "/images/RonaqBeauty.png",
        description: "Ronaq Beauty store",
      },
    ],
  },
]);

export const SmallProjects: Project[] = addIndexToProject([

  {
    title: "Dashboard",
    isFinished: true,
    description: [
      "A comprehensive admin dashboard template featuring various widgets like Tickets Statistics, Yearly Targets, and Latest Tasks. Built with a clean and modern interface.",
    ],
    technologies: ["HTML", "CSS"],
    link: "https://ahmed20055555.github.io/Ahmed-Test-Template/",
    gitHubLink: "https://github.com/ahmed20055555/Ahmed-Test-Template",
    images: [],
  },
  {
    title: "Kasper",
    isFinished: true,
    description: [
      "A creative and artistic landing page template 'Kasper'. Includes sections for services, portfolio, and pricing, focusing on clean design and art-centric presentation.",
    ],
    technologies: ["HTML", "CSS"],
    link: "https://ahmed20055555.github.io/kasper-test/#portfolio",
    gitHubLink: "https://github.com/ahmed20055555/kasper-test",
    images: [],
  },
  {
    title: "iPhone 13 Landing Page",
    isFinished: true,
    description: [
      "A sleek landing page specifically designed for the iPhone 13 Pro Max, showcasing product details and features with a responsive layout.",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    link: "https://ahmed20055555.github.io/iphone/",
    gitHubLink: "https://github.com/ahmed20055555/iphone",
    images: [],
  },
  {
    title: "CRUDS System",
    isFinished: true,
    description: [
      "A functional Product Management System (CRUDS) that allows for Creating, Reading, Updating, and Deleting product data, complete with a store management interface.",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    link: "https://ahmed20055555.github.io/Curd_Shop/",
    gitHubLink: "https://github.com/ahmed20055555/Curd_Shop",
    images: [],
  },
]);
