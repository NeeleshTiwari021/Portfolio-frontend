import { usePortfolio } from "../hooks/usePortfolio";

import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import Education from "../components/Education";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  const { data, loading } = usePortfolio();

  if (loading) return <div>Loading...</div>;

  return (
    <>
      <Hero data={data} />
      <About data={data} />
      <Projects projects={data.projects} />
      <Experience experience={data.experience} />
      <Education education={data.education} trainings={data.trainings} />
      <Testimonials testimonials={data.testimonials} />
      <Contact contact={data.contact} />
      <Footer data={data}/>
    </>
  );
}