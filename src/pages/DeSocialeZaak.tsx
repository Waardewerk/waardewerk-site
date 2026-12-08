import { useState } from 'react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';
import Seo from '../components/Seo';
import DeSocialeZaak from '../components/DeSocialeZaak';
import Contact from '../components/Contact';

export default function DeSocialeZaakPage() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <>
      <Seo
        title="De Sociale Zaak | Waardewerk"
        description="Samen met je ketenpartners ongekend talent aan het werk helpen, met leermeesters en gedeeld eigenaarschap. Een groot deel van de kosten verreken je met je Social Return verplichting."
        path="/de-sociale-zaak"
        image="/de-sociale-zaak-og.jpg"
      />
      <Nav onContact={() => setModalOpen(true)} />
      <main>
        <DeSocialeZaak />
        <Contact />
      </main>
      <Footer />
      {modalOpen && <ContactModal onClose={() => setModalOpen(false)} />}
    </>
  );
}
