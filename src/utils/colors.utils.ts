export const wizGetRandomHslColor = (): string => {
  const h = Math.floor(Math.random() * 360); // tono
  const s = 60 + Math.random() * 20; // saturación 60–80%
  const l = 50 + Math.random() * 10; // luminosidad 50–60%
  return `hsl(${h}, ${s}%, ${l}%)`;
};
