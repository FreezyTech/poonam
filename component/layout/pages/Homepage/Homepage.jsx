import Banner from "./Banner/Banner";
import Banner2 from "./Banner2/Banner2";
import Courses from "./courses/Courses";
import Hero from "./Hero/Hero";
import Services from "./Services/Services";
import Testimonials from "./Testimonials/Testimonials";
export default function Homepage() {
  return (
    <div className="bg-[#0a0a0a]">
      <Hero />
      <Services />
       <Banner/>
      <Courses />
      <Banner2/>
      <Testimonials />
    </div>
  );
}
