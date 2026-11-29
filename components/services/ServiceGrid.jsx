"use client";
import { useServices } from "@/hooks/useServices";
import ServiceCard from "./ServiceCard";

// Loads treatments from the real /api/services endpoint via React Query.
export default function ServiceGrid() {
  const { data, isLoading, isError } = useServices();
  if (isLoading) return <span className="loading loading-dots text-primary" />;
  if (isError) return <p className="text-error">Could not load treatments.</p>;
  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{data.map((s) => <ServiceCard key={s.id} service={s} />)}</div>;
}
