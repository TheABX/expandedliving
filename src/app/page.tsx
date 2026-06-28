import About from "@/components/About";
import Benefits from "@/components/Benefits";
import BuiltForMore from "@/components/BuiltForMore";
import EnquiryForm from "@/components/EnquiryForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ImageSection from "@/components/ImageSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BuiltForMore />
        <Benefits />
        <ImageSection
          id="lifestyle"
          imageSrc="/images/expanded-home-evening.png"
          imageAlt="Expanded Living home in a natural Australian landscape"
          heading="More space. More possibilities."
          copy="From rural properties to urban backyards, Expanded Living gives you a practical way to add space without the delays and cost of a traditional build."
          ctaLabel="View Our Homes"
          ctaHref="#gallery"
        />
        <Gallery />
        <About />
        <FAQ />
        <EnquiryForm />
      </main>
      <Footer />
    </>
  );
}
