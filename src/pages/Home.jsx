import Landing from "../sections/Landing";
import Education from "../sections/Education";
import Achievements from "../sections/Achievements";
import Skills from "../sections/Skills";
import TechStack from "../sections/TechStack";
import Services from "../sections/Services";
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
      <Achievements />
      <Skills />
      <TechStack />
      <Services />
      
      <Contact />
    </>
  );
};

export default Home;