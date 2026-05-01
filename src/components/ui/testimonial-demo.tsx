import { Component as TestimonialComponent } from "./testimonial";

export default function TestimonialDemo() {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-6 lg:px-12 mb-12 text-center">
        <span className="text-amber-600 uppercase text-[10px] tracking-widest font-bold mb-4 block italic">Client Voices</span>
        <h2 className="text-3xl lg:text-5xl font-serif text-stone-100 italic">Trusted by Individuals <br /> Worldwide</h2>
      </div>
      <TestimonialComponent />
    </section>
  );
}
