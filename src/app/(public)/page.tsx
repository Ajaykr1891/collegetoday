import { Hero } from "@/components/sections/Hero";
import { AdSlot } from "@/components/ads/AdSlot";
import { CollegeSearch } from "@/components/sections/CollegeSearch";
import { CourseLevels } from "@/components/sections/CourseLevels";
import { PopularCourses } from "@/components/sections/PopularCourses";
import { FeaturedColleges } from "@/components/sections/FeaturedColleges";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { AdmissionSteps } from "@/components/sections/AdmissionSteps";
import { CounsellingBenefits } from "@/components/sections/CounsellingBenefits";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { EnquirySection } from "@/components/sections/EnquirySection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CollegeSearch />
      <AdSlot placement="P1" />
      <CourseLevels />
      <PopularCourses />
      <FeaturedColleges />
      <AdSlot placement="P2" />
      <WhyChoose />
      <AdmissionSteps />
      <CounsellingBenefits />
      <Testimonials />
      <EnquirySection />
      <FAQ />
    </>
  );
}
