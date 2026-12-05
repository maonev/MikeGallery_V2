import { RiTelegram2Fill } from "react-icons/ri";
import { MdOutlineMailOutline } from "react-icons/md";
import { FaLinkedinIn } from "react-icons/fa";

type Contact = {
  node: React.ReactNode;
  href?: string;
  hrefTitle?: string;
  title?: string;
};

const iconClass = "w-5 h-5 md:w-7 md:h-7 overflow-visible";

export const contact: Contact[] = [
  {
    node: <RiTelegram2Fill className={iconClass} />,
    title: "Telegram",
    href: "https://www.youtube.com",
    hrefTitle: "@idrewha",
  },
  {
    node: <MdOutlineMailOutline className={iconClass} />,
    title: "Email",
    href: "https://www.youtube.com",
    hrefTitle: "@idrewha",
  },
  {
    node: <FaLinkedinIn className={iconClass} />,
    title: "LinkedIn",
    href: "https://www.youtube.com",
    hrefTitle: "@idrewha",
  },
];
