import { useQuery } from "@tanstack/react-query";
import { fetchSlots } from "@/services/clinicService";

export const useSlots = (date) => useQuery({ queryKey: ["slots", date], queryFn: () => fetchSlots(date), enabled: !!date, staleTime: 0 });
