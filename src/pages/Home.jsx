import Hero from "../components/Hero";
import OpeningScreen from '../components/OpeningScreen';
import InvitationSection from "../components/InvitationSection";
import Program from "../components/Program";
import ContactSection from "../components/ContactSection";
import MessagesSection from "../components/MessagesSection";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
    
      <Hero />
       <OpeningScreen/>
      <InvitationSection />
      <Program />
      <ContactSection />
      <MessagesSection />
      <Footer />
    </>
  );
};

export default Home;
