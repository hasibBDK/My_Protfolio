import Landing from "../sections/Landing";
import Education from "../sections/Education";
import Achievements from "../sections/Achievements";
import TechStack from "../sections/TechStack";
import Research from "../sections/Research";
import Projects from "../sections/Projects";
import Contact from "../sections/Contact";

const Home = () => {
  return (
    <>
      <Landing />
      <Education />
      <Research />
      <Projects />
      <TechStack />
      <Achievements />
      <Contact />
    </>
  );
};

export default Home;