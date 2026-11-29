import { useMutation, useQueryClient } from "@tanstack/react-query";
import { bookAppointment } from "@/services/clinicService";
import { useBookingStore } from "@/stores/useBookingStore";

export function useBookAppointment() {
  const qc = useQueryClient();
  const setConfirmed = useBookingStore((s) => s.setConfirmed);
  return useMutation({
    mutationFn: bookAppointment,
    onSuccess: (appt) => { setConfirmed(appt); qc.invalidateQueries({ queryKey: ["slots"] }); },
    onError: () => qc.invalidateQueries({ queryKey: ["slots"] }), // e.g. 409: refresh the open times
  });
}
