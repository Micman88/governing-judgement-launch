/* =========================================================
   GOVERNING JUDGEMENT SITE SETTINGS (main site)
   This is the ONLY file you need to edit.
   Keep the quote marks. Do not delete the commas.
   ========================================================= */
window.GJ_CONFIG = {

  // 1. Power Automate address.
  //    Before launch: your EXISTING reservation flow address (as now).
  //    On 4 January: the address of the NEW flow "GJ Launch Leads".
  flowUrl: "https://defaultc6000866469442dca28bbd9015fc78.92.environment.api.powerplatform.com:443/powerautomate/automations/direct/cu/22/workflows/af2be4a2be9e4a628a78592b84b9f162/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=3_i0FtWV82pr7rvKVybrXBMfK6pE9itoDx4SdpEYxHk",
  testMode: true,       // true = the form works but sends nothing. Set to false on 4 January.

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
  templatesPage: "https://governing-judgement.feenix.tech/templates.html",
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
