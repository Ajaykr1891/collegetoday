import type { Metadata } from "next";
import { ListingPage } from "@/components/templates/ListingPage";
import { PlaceIndex } from "@/components/sections/PlaceIndex";
import { cities } from "@/data/college-queries";

export const metadata: Metadata = {
  title: "Colleges by City",
  description: "Browse university listings city by city across India.",
};

export default function CollegesByCityPage() {
  return (
    <ListingPage
      eyebrow="Explore"
      title="Colleges by City"
      description="Search for your city to see the universities listed there. Listings are not verified by College Today."
    >
      <PlaceIndex places={cities} basePath="/colleges/city" noun="city" />
    </ListingPage>
  );
}
