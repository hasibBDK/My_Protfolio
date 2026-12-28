import coffeeImg from "../assets/images/coffee_project.png";
import campusimage from "../assets/images/campusNest.jpg";

export const projects = [
  {
    id: 1,
    name: "Coffee Shop Website",
    description: "A full-stack MERN application built for a coffee shop, covering both frontend and backend — product listing, cart, and order management.",
    image: coffeeImg,
    tech: ["MongoDB", "Express", "React", "Node.js"],
    liveLink: "https://coffee-store-7c286.web.app/",
    githubLink: "https://github.com/hasibBDK",
  },
  {
    id: 2,
    name: "Campus Nest",
    description: "A full-stack application for a university campus community, featuring discussion forums, event management, and resource sharing.",
    image: campusimage,
    tech: ["MongoDB", "Express", "React", "Node.js"],
    liveLink: "https://cseku-26-wpl-smart-mess-rental-mana.vercel.app/",
    githubLink: "https://github.com/hasibBDK/cseku_26_wpl_Smart-Mess-Rental-Management",
  },
];