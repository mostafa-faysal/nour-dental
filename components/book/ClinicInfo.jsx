import InfoBlock from "./InfoBlock";

export default function ClinicInfo() {
  return (
    <div>
      <InfoBlock title="Clinic">8 Example Avenue, Maadi, Cairo<br />Two minutes from the metro</InfoBlock>
      <InfoBlock title="Hours">Saturday to Thursday, 10:00 to 21:00<br />Friday closed</InfoBlock>
      <InfoBlock title="Emergency">Toothache or a broken tooth? Call and we will fit you in the same day.</InfoBlock>
      <InfoBlock title="Phone">+20 000 000 0000</InfoBlock>
    </div>
  );
}
