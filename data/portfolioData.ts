export type EvidenceLink = { label: string; href: string };
export type Project = {
  slug: string;
  number: string;
  title: string;
  eyebrow: string;
  summary: string;
  stack: string[];
  focus: string[];
  context: string;
  approach: string[];
  verification: string[];
  boundaries: string[];
  repo: string;
  evidence: EvidenceLink[];
  visual?: { src: string; alt: string; sourceHref: string };
};

export const githubProfile = "https://github.com/rajesh26062";
export const publicLinks = {
  instagram: "https://www.instagram.com/_rajeshtalks_/",
  youtube: "https://www.youtube.com/@rajeessshhhh",
  threads: "https://www.threads.com/@_rajeshtalks_",
  linkedin: "https://www.linkedin.com/in/rajeshkchaudhary/",
  upwork: "https://www.upwork.com/freelancers/~01dbf59d17ce6f2c23",
};

export const projects: Project[] = [
  {
    slug: "facial-recognition-attendance-system",
    number: "01",
    title: "Facial Recognition Attendance System",
    eyebrow: "Desktop application · Privacy-aware QA",
    summary: "A local Python desktop learning project for a synthetic student roster, attendance review, CSV workflows and consented face samples.",
    stack: ["Python 3.11", "Tkinter", "OpenCV LBPH", "MySQL", "unittest"],
    focus: ["Synthetic data", "Desktop regression", "Camera boundaries"],
    context: "The application combines account flows, roster changes, attendance records and an optional camera workflow. Verification checked persistence and cancellation without treating a small demo as a reliable biometric system.",
    approach: [
      "Separated offline regression from desktop integration and supervised camera checks.",
      "Used fictional records and synthetic image textures in automated tests; checked CSV and database results independently.",
      "Documented human observations separately from AI-assisted GUI checks and automated results.",
    ],
    verification: [
      "The documented candidate ran 19 offline and 10 desktop integration tests with no failures.",
      "The master-branch GitHub Actions offline checks completed successfully.",
      "A supervised, single-participant GUI follow-up exercised capture, training, recognition, import and save with consent.",
    ],
    boundaries: [
      "Hosted CI covers offline checks; it does not operate a physical camera or desktop GUI.",
      "One participant cannot establish recognition accuracy or performance on other devices.",
      "This is for fictional demo data, not real attendance decisions.",
    ],
    repo: "https://github.com/rajesh26062/FacialRecognitionAttendanceSystem",
    visual: {
      src: "/project-evidence/facial-attendance.png",
      alt: "Sanitized synthetic attendance table from the Facial Recognition Attendance System README",
      sourceHref: "https://github.com/rajesh26062/FacialRecognitionAttendanceSystem/blob/master/docs/screenshots/attendance.png",
    },
    evidence: [
      { label: "README and scope", href: "https://github.com/rajesh26062/FacialRecognitionAttendanceSystem#readme" },
      { label: "Validation report", href: "https://github.com/rajesh26062/FacialRecognitionAttendanceSystem/blob/master/docs/validation.md" },
      { label: "Execution record", href: "https://github.com/rajesh26062/FacialRecognitionAttendanceSystem/blob/master/docs/manual-qa/execution-results.md" },
      { label: "Passing hosted check", href: "https://github.com/rajesh26062/FacialRecognitionAttendanceSystem/actions/runs/52154611089" },
    ],
  },
  {
    slug: "user-auth",
    number: "02",
    title: "User Auth",
    eyebrow: "Authentication · Risk-based testing",
    summary: "A focused Spring Boot authentication project covering registration, JWT access and refresh sessions, CSRF, and a protected profile.",
    stack: ["Java 21", "Spring Boot", "Spring Security", "JWT", "MySQL", "Maven", "JUnit", "Playwright"],
    focus: ["Session lifecycle", "API integration", "Browser automation"],
    context: "Authentication needs more than a happy-path login check. This project tests validation, duplicate accounts, token refresh, logout and isolation around a small browser UI.",
    approach: [
      "Kept access tokens in memory and used a hashed, rotating refresh session with an HttpOnly cookie.",
      "Covered backend and API risks with integration tests, then exercised core user flows in Playwright.",
      "Recorded human-reported results separately from AI-assisted GUI and automated runs.",
    ],
    verification: [
      "The final documented backend suite contains 18 distinct passing tests.",
      "Four distinct Playwright methods passed in Chromium and WebKit; hosted CI completed successfully on master.",
      "The browser suite checks registration, invalid login, profile/reload/logout and a 390px layout.",
    ],
    boundaries: [
      "Firefox automation was blocked locally by a timeout and is not counted as a pass.",
      "Concurrent refresh has a documented multi-tab limitation.",
      "This local portfolio project is not deployed or penetration-tested.",
    ],
    repo: "https://github.com/rajesh26062/User_Auth",
    visual: {
      src: "/project-evidence/user-auth-dashboard.png",
      alt: "Sanitized protected profile dashboard from the User Auth README",
      sourceHref: "https://github.com/rajesh26062/User_Auth/blob/master/docs/screenshots/dashboard-profile.png",
    },
    evidence: [
      { label: "README and scope", href: "https://github.com/rajesh26062/User_Auth#readme" },
      { label: "QA execution matrix", href: "https://github.com/rajesh26062/User_Auth/blob/master/docs/session-4-results.md" },
      { label: "Risk-based test plan", href: "https://github.com/rajesh26062/User_Auth/blob/master/docs/session-4-test-plan.md" },
      { label: "Passing hosted CI", href: "https://github.com/rajesh26062/User_Auth/actions/runs/52488412852" },
    ],
  },
  {
    slug: "product-catalog-service-proxy",
    number: "03",
    title: "Product Catalog Service Proxy",
    eyebrow: "REST API · Contract and failure testing",
    summary: "A Spring Boot product API with storage and FakeStore-compatible proxy modes, tested against synthetic and stubbed dependencies.",
    stack: ["Java 17", "Spring Boot", "Spring Data JPA", "Maven", "H2", "MySQL config"],
    focus: ["Two service modes", "Validation", "Downstream failures"],
    context: "A stable product contract must behave predictably whether data comes from local storage or a configured external provider. Verification covers input validation, response mapping and controlled upstream failures.",
    approach: [
      "Tested controller, service, client and integration layers in both modes.",
      "Used H2 for synthetic storage and a local stub for FakeStore-compatible responses, including malformed or unavailable responses.",
      "Checked status and response shape through a separate AI-assisted loopback HTTP run.",
    ],
    verification: [
      "The final documented clean package run passed 15 unique tests, with no failures, errors or skips.",
      "A separate AI-assisted loopback run matched 19 of 19 expected HTTP statuses against the packaged JAR and a local stub.",
      "The master-branch GitHub Actions test and package workflow completed successfully.",
    ],
    boundaries: [
      "The HTTP checks did not use the live FakeStore provider or real MySQL.",
      "FakeStore writes are provider-simulated, not durable local persistence.",
      "Authentication and category endpoints are outside the implemented scope.",
    ],
    visual: {
      src: "/project-evidence/catalog.png",
      alt: "Storage API checks showing expected and actual HTTP 200 for an empty list and 400 for an invalid product ID.",
      sourceHref: "https://github.com/rajesh26062/ProductCatelogServiceProxy/blob/master/docs/API_CHECK_RESULTS.json",
    },
    repo: "https://github.com/rajesh26062/ProductCatelogServiceProxy",
    evidence: [
      { label: "README and scope", href: "https://github.com/rajesh26062/ProductCatelogServiceProxy#readme" },
      { label: "Verification report", href: "https://github.com/rajesh26062/ProductCatelogServiceProxy/blob/master/docs/LOCAL_VERIFICATION_REPORT.md" },
      { label: "Sanitized API checks", href: "https://github.com/rajesh26062/ProductCatelogServiceProxy/blob/master/docs/API_CHECK_RESULTS.json" },
      { label: "Passing hosted CI", href: "https://github.com/rajesh26062/ProductCatelogServiceProxy/actions/runs/52542374042" },
    ],
  },
];

export const skills = [
  { title: "QA and automation", items: ["Playwright", "Postman", "Jira", "TestRail", "GitHub Actions"] },
  { title: "Development", items: ["Java", "Spring Boot", "React", "Next.js", "JavaScript"] },
  { title: "Data and systems", items: ["MySQL", "SQL", "Python", "OpenCV"] },
];
