import Hero from "@/components/home/Hero";
import StatsStrip from "@/components/home/StatsStrip";
import TreatmentsPreview from "@/components/home/TreatmentsPreview";
import ClinicSplit from "@/components/home/ClinicSplit";
import Steps from "@/components/home/Steps";
import FeaturedTeam from "@/components/home/FeaturedTeam";
import ReviewsBand from "@/components/home/ReviewsBand";
import BookingBand from "@/components/home/BookingBand";

export default function Home() {
  return (<><Hero /><StatsStrip /><TreatmentsPreview /><ClinicSplit /><Steps /><FeaturedTeam /><ReviewsBand /><BookingBand /></>);
}
