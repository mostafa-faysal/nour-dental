import { http } from "./http";

export const fetchServices = () => http.get("/services").then((r) => r.data.services);
export const fetchSlots = (date) => http.get("/slots", { params: { date } }).then((r) => r.data);
export const bookAppointment = (payload) => http.post("/appointments", payload).then((r) => r.data);
