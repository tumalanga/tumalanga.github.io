const DATA = {
  name: "Donovan Abednego",
  role: "Data Analyst · Automation · Python & SQL",
  tagline: "I turn messy data into clear reports and automated workflows. Currently a graduate student and research assistant at National Taiwan Normal University in Taipei.",
  photo: "assets/images/me.png",          // put your photo in the same folder
  resume: "assets/files/Donovan Abednego_CV.pdf",       // put your resume PDF in the same folder
  photoCredit: "Photo by 蘇保樹",
  links: {
    linkedin: "https://linkedin.com/in/dabednego",
    email: "donovan.abednego@gmail.com",
    github: ""                // e.g. "https://github.com/username" — leave empty to hide
  },

  impact: [
    { value: "3 weeks → 3 days", label: "Sales & commission reporting time at Liven" },
    { value: "3 hours → minutes", label: "Data request turnaround after building a datamart" },
    { value: "−30%", label: "Reporting effort through automation at Redcomm" }
  ],

  about: [
    { title: "Automation-minded", text: "Passionate about data-driven decisions and process automation — optimizing dataflows and reporting with scripting and analytical tools." },
    { title: "Stakeholder-focused", text: "Comfortable working with clients and stakeholders, managing upward communication and handling ad-hoc data requests." },
    { title: "Works anywhere", text: "Experienced in on-site, remote and hybrid teams across Indonesia and Taiwan." }
  ],

  skills: [
    { label: "Programming & Data", items: ["Python", "SQL", "Google BigQuery"] },
    { label: "Visualization", items: ["Tableau", "Looker Studio", "Streamlit"] },
    { label: "Tools", items: ["HubSpot", "Google Sheets", "Google Slides", "Brandwatch"] },
    { label: "Languages", items: ["Indonesian (Native)", "English (CEFR B2)", "Mandarin Chinese (Basic)"] }
  ],

  experience: [
    {
      role: "Research Assistant", org: "National Taiwan Normal University",
      period: "Jan 2026 – Present", location: "Taipei, Taiwan",
      points: [
        "Build Python tools that streamline the professor's research analysis workflow.",
        "Implemented automated image resizing, reducing user wait time by 1–2 seconds.",
        "Preprocess and test research data, and build Streamlit dashboards for users to explore it.",
        "Fine-tune an LLM to generate video game descriptions."
      ]
    },
    {
      role: "Data Analyst", org: "Liven Pty Ltd",
      period: "Jun 2023 – Aug 2024", location: "Bali, Indonesia",
      points: [
        "Automated monthly revenue, commission, team sales and individual commission reports, enabling per-salesperson performance tracking and cutting reporting time from 3 working weeks to 3 working days (Python, HubSpot, in-house tools, Google Sheets).",
        "Built dataflows and a datamart from APIs to the data platform and distributed data to Google Sheets and Mosaic, reducing data request turnaround from 3 hours to a few minutes."
      ]
    },
    {
      role: "Social Media Data Analyst", org: "Tokocrypto",
      period: "Feb 2022 – Sep 2022", location: "Jakarta, Indonesia",
      points: [
        "Automated data flows and analysis for stakeholders with Brandwatch, Google Colab, Google Sheets and Google Slides, establishing a weekly work-in-progress report for the Social Media and Corporate Communications teams.",
        "Cut weekly report preparation from 5 days to 3, giving the Social Media team faster insights to improve campaign performance."
      ]
    },
    {
      role: "Data Analyst Executive", org: "Redcomm Asia Inc.",
      period: "Aug 2020 – Jan 2022", location: "Jakarta, Indonesia",
      points: [
        "Automated reporting for business-unit analysts, reducing reporting effort by 30% using Fanpage Karma, Google BigQuery and Google Sheets, visualized in Tableau.",
        "Built a dashboard of historical posts that helped Creative and Strategy teams find inspiration for client design, copywriting and posting schedules."
      ]
    },
    {
      role: "Data Analyst (Freelance) — Funnel Dashboard for a Telco Client", org: "Redcomm Asia Inc.",
      period: "May 2020 – Jul 2020", location: "Jakarta, Indonesia",
      points: [
        "Built a Tableau funnel dashboard that lets the client monitor the progress of its marketing and sales efforts, using sample data from Google Sheets and Excel."
      ]
    },
    {
      role: "Strategic Sales Executive", org: "Conversant Solutions Pte. Ltd.",
      period: "Mar 2017 – Mar 2020", location: "Jakarta, Indonesia",
      points: [
        "Sold IT solutions in CDN, transcoding, game acceleration and caching, helping clients reduce requests to their origin servers by 20–30%.",
        "Partnered with Telkom International (Telin), Parolamas Insurance, Tado, Suara.com, RCTI+ and others."
      ]
    }
  ],

  // Add 2–4 projects here; the section stays hidden while this list is empty.
  // Example:
  // { title: "Sales Commission Automation", text: "What problem, what you did, the result.",
  //   tools: ["Python", "HubSpot"], image: "projects/project1.png",
  //   demo: "https://...streamlit.app", code: "https://github.com/..." }
  projects: [],

  education: [
    { title: "Graduate Institute of Management", org: "National Taiwan Normal University", period: "Sep 2025 – Present", location: "Taipei, Taiwan" },
    { title: "Bachelor of Accounting and Information Systems", org: "Bina Nusantara University", period: "Sep 2011 – Sep 2016", location: "Jakarta, Indonesia" }
  ],

  training: [
    { title: "Digital Innovation Talent Empowerment Program", org: "Ministry of Digital Affairs, Taiwan", period: "Sep 2025 – Nov 2025", location: "Taipei, Taiwan",
      note: "Data science program with online courses, project-based learning and company visits." },
    { title: "Mandarin Training Center, Non-Degree Program", org: "National Taiwan Normal University", period: "Sep 2024 – Feb 2025", location: "Taipei, Taiwan",
      note: "Huayu Enrichment Scholarship (HES) recipient." },
    { title: "Data Analyst Bootcamp using Python", org: "Algoritma Data Science School", period: "Sep 2019 – Oct 2019", location: "Jakarta, Indonesia" },
    { title: "Data Analyst & Data Science Bootcamp using R", org: "Algoritma Data Science School", period: "Jan 2019 – Mar 2019", location: "Jakarta, Indonesia" }
  ]
};