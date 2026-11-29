import { useQuery } from "@tanstack/react-query";
import { fetchServices } from "@/services/clinicService";

export const useServices = () => useQuery({ queryKey: ["services"], queryFn: fetchServices });
