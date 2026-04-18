import {
  BriefcaseBusiness,
  GraduationCap,
  Instagram,
  Mail,
  MessageCircle,
  Package,
  UserCircle,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { SVGProps } from "react";
import { GitHubIcon } from "./icons";

export type NavigationPageItem = {
  id: number;
  category: CategoryType;
  name: string;
  icon: LucideIcon | React.FC<SVGProps<SVGSVGElement>>;
  onMouseDown?: () => void;
  isOutsideLink: boolean;
  path?: string;
  hash?: string;
};

export const categoryOrder = ["about", "career", "connect"] as const;
export type CategoryType = (typeof categoryOrder)[number];

export type NavigationList = {
  [K in CategoryType]: NavigationPageItem[];
};

// Add an id to each NavigationPageItem programmatically
function createNavigationList2(list: {
  [K in CategoryType]: Omit<NavigationPageItem, "id" | "category">[];
}): NavigationList {
  const result = {} as NavigationList;
  let index = 0;
  Object.entries(list).map(([category, items]) => {
    const typedCategory = category as CategoryType;
    result[typedCategory] = items.map((item) => {
      return {
        ...item,
        id: index++,
        category: typedCategory,
      };
    });
  });

  return result;
}

export const navigationPages: NavigationList = createNavigationList2({
  about: [
    {
      name: "Intro",
      icon: UserCircle,
      isOutsideLink: false,
      path: "/about",
      hash: "#intro",
    },
    {
      name: "Projects",
      icon: Package,
      isOutsideLink: false,
      path: "/about",
      hash: "#projects",
    },
    {
      name: "Small Projects",
      icon: Workflow,
      isOutsideLink: false,
      path: "/about",
      hash: "#smallprojects",
    },
  ],
  career: [
    {
      name: "Work",
      icon: BriefcaseBusiness,
      isOutsideLink: false,
      path: "/career",
      hash: "#work",
    },
    {
      name: "Studies",
      icon: GraduationCap,
      isOutsideLink: false,
      path: "/career",
      hash: "#studies",
    },
  ],
  connect: [
    {
      name: "Github",
      icon: GitHubIcon,
      onMouseDown: () => {
        window.open(
          "https://github.com/Ahmed20055555",
          "_blank",
          "noopener noreferrer",
        );
      },
      isOutsideLink: true,
    },
    {
      name: "WhatsApp",
      icon: MessageCircle,
      onMouseDown: () => {
        window.open(
          "https://wa.me/201200643809",
          "_blank",
          "noopener noreferrer",
        );
      },
      isOutsideLink: true,
    },
    {
      name: "Instagram",
      icon: Instagram,
      onMouseDown: () => {
        window.open(
          "https://www.instagram.com/ahmed_hussein678?igsh=MXBzYjRhenMyZnFxZg%3D%3D&utm_source=qr",
          "_blank",
          "noopener noreferrer",
        );
      },
      isOutsideLink: true,
    },
  ],
});
