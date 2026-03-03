import Header from "./components/Header.jsx";
import Home from "./components/Home.jsx";
import About from "./components/About.jsx";
import Projects from "./components/projects.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Contact from "./components/Contact.jsx";
import CommentForm from "./components/CommentForm.jsx";
import Skills from "./components/Skills.jsx";
import Footer from "./components/Footer.jsx";


function App() {
  return (
    <div>
      <Header />
      <Home />
      <About />
      <Skills />
      <Projects />
      <Testimonials />
      <Contact />
      <CommentForm />
      <Footer />
    </div>
  );
}

export default App;
