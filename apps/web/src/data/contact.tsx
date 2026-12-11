import { MdOutlineMailOutline } from "react-icons/md";
import { FaLinkedinIn } from "react-icons/fa";

type Contact = {
  id: number;
  node: React.ReactNode;
  href?: string;
  hrefTitle?: string;
  title?: string;
};

const iconClass = "w-5 h-5 md:w-7 md:h-7 overflow-visible text-gray-300";

export const contact: Contact[] = [
  {
    id: 1,
    node: <MdOutlineMailOutline className={iconClass} />,
    title: "Email",
    href: "mailto:mikegalleryy@gmail.com",
    hrefTitle: "mikegalleryy@gmail.com",
  },
  {
    id: 2,
    node: <FaLinkedinIn className={iconClass} />,
    title: "LinkedIn",
    href: "https://www.linkedin.com/in/michaelvalentinow",
    hrefTitle: "@michaelvalentinow",
  },
];
