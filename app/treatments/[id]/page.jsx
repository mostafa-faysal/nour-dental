import { notFound } from "next/navigation";
import Section from "@/components/common/Section";
import TreatmentDetail from "@/components/treatments/TreatmentDetail";
import RelatedTreatments from "@/components/treatments/RelatedTreatments";
import { SERVICES } from "@/lib/clinicData";

export const generateStaticParams = () => SERVICES.map((s) => ({ id: s.id }));

export default async function TreatmentPage({ params }) {
  const { id } = await params;
  const service = SERVICES.find((s) => s.id === id);
  if (!service) notFound();
  return (<><Section><TreatmentDetail service={service} /></Section><Section tone="tint"><RelatedTreatments current={service} /></Section></>);
}
