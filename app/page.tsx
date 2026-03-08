import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/ui/WhatsAppFab";
import { Hero } from "@/components/sections/Hero";
import { Trust } from "@/components/sections/Trust";
import { Especialidades } from "@/components/sections/Especialidades";
import { Convenios } from "@/components/sections/Convenios";
import { MedicosDestaque } from "@/components/sections/MedicosDestaque";
import { Localizacao } from "@/components/sections/Localizacao";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Trust />
        <Especialidades />
        <Convenios />
        <MedicosDestaque />
        <Localizacao />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
