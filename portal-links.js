/*
  =====================================================
  EMPLOYEE PORTAL LINK SETTINGS
  Update links here instead of searching through the pages.
  Replace the # values with your real links.
  =====================================================
*/
const portalLinks = {
  therapyMate: "https://www.therapymate.com/users/sign_in",
  gmail: "https://mail.google.com",
  googleDrive: "https://drive.google.com",
  googleCalendar: "https://calendar.google.com",
  googleMeet: "https://meet.google.com",
  maintenanceRequestForm: "#",
  clinicalResources: "#",
  practiceHandbook: "#",
  documentationStandards: "#",
  billingCheatSheet: "#",
  emergencyCrisisProcess: "#",
  approvedTemplates: "#",
  securityTraining: "#"
};

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.getAttribute("data-link");
    if (portalLinks[key]) {
      el.setAttribute("href", portalLinks[key]);
    }
  });
});