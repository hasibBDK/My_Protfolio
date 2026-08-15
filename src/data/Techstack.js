import { FaReact, FaNodeJs, FaGitAlt, FaFigma } from "react-icons/fa";
import {
  SiTailwindcss,
  SiMongodb,
  SiJavascript,
  SiExpress,
  SiCodeforces,
  SiCodechef,
  SiC,
  SiCplusplus,
  SiPython,
  SiTensorflow,
  SiScikitlearn,
  SiPandas,
  SiGooglecolab,
} from "react-icons/si";

export const techCategories = [
  {
    category: "Problem Solving",
    items: [
      { name: "Codeforces", icon: SiCodeforces, link: "https://codeforces.com/profile/Destroyboy", subtitle: "Solved 334 problems" },
      { name: "CodeChef", icon: SiCodechef, link: "https://www.codechef.com/users/hasibur91", subtitle: "Solved 149 problems" },
    ],
  },
  {
    category: "Languages",
    items: [
      { name: "C", icon: SiC },
      { name: "C++", icon: SiCplusplus },
      { name: "Python", icon: SiPython },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "React", icon: FaReact },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express", icon: SiExpress },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Git", icon: FaGitAlt },
      { name: "Figma", icon: FaFigma },
    ],
  },
  {
    category: "Research Tools",
    items: [
      { name: "TensorFlow", icon: SiTensorflow },
      { name: "Scikit-learn", icon: SiScikitlearn },
      { name: "Pandas", icon: SiPandas },
      { name: "Google Colab", icon: SiGooglecolab },
    ],
  },
];