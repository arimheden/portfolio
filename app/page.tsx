import Image from "next/image";
import type { Metadata } from 'next';
import Header from "@/components/header";
import SectionTitle from '@/components/sectiontitle';
import kodCards from '@/data/kododesign.json';
import musikCards from '@/data/musik.json';
import textCards from '@/data/text.json';
import Card from '@/components/card';

export const metadata: Metadata = {
  title: 'Andreas Rimheden - musik och andra skapelser',
  description: 'Andreas Rimheden - musik och andra skapelser',
};

const chunkSize = 3;
const kodrows: typeof kodCards[] = [];
const musikrows: typeof musikCards[] = [];
const textrows: typeof textCards[] = [];
const card: string[] = [];

for (let i = 0; i < kodCards.length; i += chunkSize) {
  kodrows.push(kodCards.slice(i, i + chunkSize));
}

for (let i = 0; i < musikCards.length; i += chunkSize) {
  musikrows.push(musikCards.slice(i, i + chunkSize));
}

for (let i = 0; i < textCards.length; i += chunkSize) {
  textrows.push(textCards.slice(i, i + chunkSize));
}

export default function Home() {
  return (
    <>
    <main role="main">
    <div className="container-fluid">
    <Header />
    <SectionTitle title="Kod & Design" />
    { kodrows.map((row, rowIndex) => (
        <div key={rowIndex} className="row mt-3">
          <div className="col-2"></div>
         { row.map((card) => (
          <Card
            key={card.id}
            title={card.title}
            description={card.description}
            image={card.image}
            url={card.url}
          />
        ))}
        <div className="col-2"></div>
        </div>
        
    ))}
    <SectionTitle title="Text" />
    { textrows.map((row, rowIndex) => (
        <div key={rowIndex} className="row mt-3">
          <div className="col-2"></div>
         { row.map((card) => (
          <Card
            key={card.id}
            title={card.title}
            description={card.description}
            image={card.image}
            url={card.url}
          />
        ))}
        <div className="col-2"></div>
        </div>
        
    ))}    
    <SectionTitle title="Musik" />
    <SectionTitle title="Text" />
    { musikrows.map((row, rowIndex) => (
        <div key={rowIndex} className="row mt-3">
          <div className="col-2"></div>
         { row.map((card) => (
          <Card
            key={card.id}
            title={card.title}
            description={card.description}
            image={card.image}
            url={card.url}
          />
        ))}
        <div className="col-2"></div>
        </div>
        
    ))}        
    </div>
    </main>
      <footer className="container">
        <p>&copy; Andreas Rimheden 2017-2026</p>
      </footer>
    </>
  );
}
