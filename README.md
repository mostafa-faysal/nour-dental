# Nour Dental

Concept demo: a multi-page clinic site with live appointment slots and booking. Built by Devix as a **concept demo**. It is not a real business and not client work.

**Stack:** Next.js, Tailwind CSS + DaisyUI (custom theme), Axios + React Query, Zustand.

## API

GET /api/services, GET /api/slots?date= (Fridays closed), GET and POST /api/appointments (409 on a taken slot). Data is in memory.

## Run

```bash
npm install
npm run dev
```

## Structure

One component per file. Shared pieces live in `components/common`.

```
.gitignore
README.md
app/api-docs/page.jsx
app/api/appointments/route.js
app/api/services/route.js
app/api/slots/route.js
app/book/page.jsx
app/doctors/page.jsx
app/globals.css
app/layout.jsx
app/page.jsx
app/services/page.jsx
components/book/BookingConfirmation.jsx
components/book/BookingForm.jsx
components/book/ClinicInfo.jsx
components/book/FormErrors.jsx
components/book/InfoBlock.jsx
components/book/SlotButton.jsx
components/book/SlotPicker.jsx
components/common/ApiTester.jsx
components/common/Button.jsx
components/common/Card.jsx
components/common/Container.jsx
components/common/ErrorAlert.jsx
components/common/Field.jsx
components/common/Icon.jsx
components/common/PageIntro.jsx
components/common/Pill.jsx
components/common/SectionTitle.jsx
components/common/SelectInput.jsx
components/common/TextInput.jsx
components/doctors/DoctorCard.jsx
components/home/FloatingStat.jsx
components/home/Hero.jsx
components/home/HeroArt.jsx
components/home/Quote.jsx
components/home/StatsStrip.jsx
components/home/Step.jsx
components/home/Steps.jsx
components/home/TreatmentsPreview.jsx
components/layout/Footer.jsx
components/layout/FooterColumn.jsx
components/layout/Header.jsx
components/layout/Logo.jsx
components/layout/NavLinks.jsx
components/layout/TopBar.jsx
components/providers/QueryProvider.jsx
components/services/Faq.jsx
components/services/FaqItem.jsx
components/services/ServiceCard.jsx
components/services/ServiceGrid.jsx
hooks/useBookAppointment.js
hooks/useServices.js
hooks/useSlots.js
jsconfig.json
lib/clinicData.js
lib/store.js
next.config.mjs
package.json
postcss.config.mjs
services/clinicService.js
services/http.js
stores/useBookingStore.js
```
