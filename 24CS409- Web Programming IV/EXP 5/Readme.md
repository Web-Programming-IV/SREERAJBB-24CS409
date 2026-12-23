# Experiment 5 — Form Validation and Error Handling in React

**Aim:** Validate medicine form values in React and on the Express API, then show useful success and error messages.

**Run:** In `backend`, run `npm install`, set `MONGODB_URI` (or use local MongoDB), and run `npm start`. In `frontend`, run `npm install` and `npm run dev`.

**Validation:** Medicine name, dosage, type, dates, and reminder time are required; the end date cannot precede the start date. The server repeats the checks so invalid requests cannot bypass browser validation.

**Result:** Invalid data is rejected with field-specific feedback; valid medicines are stored and displayed.
