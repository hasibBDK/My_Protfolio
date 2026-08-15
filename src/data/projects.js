import coffeeImg from "../assets/images/coffee_project.png";
import newsImg from "../assets/images/news.png";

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
    name: "Updated News Website",
    description: "A frontend-focused news platform with user authentication, allowing users to sign up, log in, and browse categorized news content.",
    image: newsImg,
    tech: ["React", "Firebase Auth", "Tailwind CSS"],
    liveLink: "https://dragon-news-292a7.web.app",
    githubLink: "https://github.com/hasibBDK/Dragon_news",
  },
];