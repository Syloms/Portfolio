import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Certifications from "@/components/Certifications";
import Log from "@/components/Log";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import LatestWriteup from "@/components/LatestWriteup";
import Now from "@/components/Now";

export default function Home() {
  return (
    <main className="min-h-screen bg-bg">
      <Nav />
<Hero />
<LatestWriteup />
<About />
<Now />
<Skills />
<Certifications />
<Log />
<Contact />
<Footer />
    </main>
  );
}
