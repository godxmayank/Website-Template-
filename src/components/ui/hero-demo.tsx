import React from "react";
import Hero from "./animated-shader-hero";

interface HeroDemoProps {
  onBookClick: () => void;
}

const HeroDemo: React.FC<HeroDemoProps> = ({ onBookClick }) => {
  return (
    <div className="w-full">
      <Hero
        trustBadge={{
          text: "Premier Clinical Excellence Worldwide",
          icons: ["✧"]
        }}
        headline={{
          line1: "Restore Your",
          line2: "Natural",
          italicPart: "Wellness"
        }}
        subtitle="Bespoke clinical treatments designed for lasting results. Advanced technology meets expert medical care in a refined environment."
        buttons={{
          primary: {
            text: "Book Appointment",
            onClick: onBookClick
          },
          secondary: {
            text: "Explore Treatments",
            onClick: () => {
                const services = document.getElementById('services');
                services?.scrollIntoView({ behavior: 'smooth' });
            }
          }
        }}
      />
    </div>
  );
};

export default HeroDemo;
