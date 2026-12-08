/* =========================================================
   GOVERNING JUDGEMENT SITE SETTINGS (main site)
   This is the ONLY file you need to edit.
   Keep the quote marks. Do not delete the commas.
   ========================================================= */
window.GJ_CONFIG = {

  // 1. Power Automate address.
  //    Before launch: your EXISTING reservation flow address (as now).
  //    On 4 January: the address of the NEW flow "GJ Launch Leads".
  flowUrl: "PASTE_YOUR_POWER_AUTOMATE_URL_HERE",
  testMode: false,      // true = the form works but sends nothing (for testing only)

  // 2. THE LAUNCH SWITCH.
  //    "prelaunch" = Reserve my copy (now until launch)
  //    "launch"    = Download my copy / Read online (from 4 January 2027)
  mode: "launch",

  // 3. Links and legal details. Leave "" until confirmed: blank items stay hidden.
  privacyUrl: "https://feenix.tech/privacy",
  licenceUrl: "",
  legalEntity: "Built Responsibly Technologies Ltd, trading as Feenix Ltd",

  // 4. Launch-day files. The PDF goes in the "playbook" folder.
  pdfFile: "playbook/Governing-Judgement-Feenix-Playbook.pdf",
  readerPdf: "playbook/Governing-Judgement-Feenix-Playbook.pdf",
  readerPage: "read.html",
  editionLabel: "",                 // blank on the public site
  templatesPage: "templates.html",
  unlockKey: "gj_unlocked",

  // 5. Contributors. approved: true ONLY once that person has agreed in writing.
  contributors: [
    { name: "Mark Enzer", role: "Former Head of the National Digital Twin programme", approved: true },
    { name: "Professor Abdullahi Saka", role: "Professor of Sustainable Digital Construction and Enterprise, and Director of RAI4BE Hub", approved: true },
    { name: "Andy Levy", role: "Head of Projects, Estates Division, University of Cambridge", approved: true },
    { name: "Mark Farmer", role: "Founder, Cast, and author of the 2016 Farmer Review, Modernise or Die", approved: true },
    { name: "James Garner", role: "FRICS", approved: true },
    { name: "Gary Horswell", role: "Managing Director of specialist PI broker Ntegrity", approved: true },
    { name: "Darrell Smart", role: "Operations Director, Chartered Institution of Civil Engineering Surveyors", approved: true },
    { name: "Dr Bola Abisogun OBE", role: "Founder and CEO, AI-QS; Founder and President, Digital Twin Skills Academy", approved: true },
    { name: "Scott Druck", role: "Co-founder, Serpin", approved: true },
    { name: "Tom Storey", role: "Senior Specialist, Data & Technology", approved: true }
  ]

};
