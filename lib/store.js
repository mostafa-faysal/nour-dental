const g = globalThis;
if (!g.__nour) g.__nour = { appointments: [] };
export const db = g.__nour;
export const makeCode = () => "ND-" + Math.random().toString(36).slice(2, 7).toUpperCase();
