# Therapy Practice Employee Portal

This is a simple static employee portal that can be hosted on GitHub Pages.

## Files

- `index.html` - Home page
- `onboarding.html` - New clinician onboarding
- `therapymate.html` - TherapyMate workflow guide
- `training.html` - Training library and security course
- `maintenance.html` - Office maintenance request page
- `resources.html` - Practice resources
- `playbooks.html` - Tips and playbooks
- `faq.html` - Frequently asked questions
- `styles.css` - Shared design styling
- `portal-links.js` - One place to update all links

## How to update links

Open `portal-links.js` and replace the `#` values with your real Google Form or Google Drive links.

Example:

```js
maintenanceRequestForm: "https://forms.gle/your-form-link",
practiceHandbook: "https://drive.google.com/file/d/your-file-link/view"
```

## Important privacy note

Do not store PHI, client names, appointment details, diagnoses, clinical notes, or private client information directly in this website, especially if hosted on GitHub Pages.
Use this portal as a link hub to approved secure systems.
