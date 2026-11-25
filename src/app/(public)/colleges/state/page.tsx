import type { Metadata } from "next";
import { ListingPage } from "@/components/templates/ListingPage";
import { PlaceIndex } from "@/components/sections/PlaceIndex";
import { states } from "@/data/college-queries";

export const metadata: Metadata = {
  title: "Colleges by State",
  description: "Browse university listings state by state across India.",
};

export default function CollegesByStatePage() {
  return (
    <ListingPage
      eyebrow="Explore"
      title="Colleges by State"
      description="Pick a state to see the universities listed there. Listings come from UGC's published lists and are not verified by College Today."
    >
      <PlaceIndex places={states} basePath="/colleges/state" noun="state" />
    </ListingPage>
  );
}
