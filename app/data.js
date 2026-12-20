// Edit this file to update the site content.
export const profile = {
  name: "Vijayaraj S",
  role: "Full Stack Developer",
  stack: "React.js · Next.js · Node.js · AWS",
  summary:
    "5+ years of experience building scalable web applications with React.js, Next.js, Node.js and Express.js across e-commerce, banking and marketplace domains. Skilled in SSR, REST API development, performance optimization and AWS services. Experienced in building secure, high-performance applications and integrating third-party services.",
  phone: "+918526475450",
  phoneLabel: "+91 85264 75450",
  email: "vijayarajsubramani@gmail.com",
  linkedin: "https://www.linkedin.com/in/vijayarajs/",
  location: "Chennai, Tamil Nadu",
};

export const skills = [
  {
    group: "Frontend",
    items:
      "React.js, Next.js, Redux, TypeScript, JavaScript, Tailwind CSS, HTML5, CSS3",
  },
  { group: "Backend", items: "Node.js, Express.js, Nest.js, REST APIs, Redis" },
  { group: "Cloud", items: "AWS Lambda, S3, Cognito, DynamoDB, Serverless" },
  { group: "Testing", items: "React Testing Library" },
];

export const experience = [
  {
    role: "Senior Digital Engineer",
    company: "Sonata Software (client: ABFRL)",
    period: "Jun 2024 – Present",
    location: "Bengaluru",
    points: [
      "Building the Super App e-commerce platform with Next.js and Node.js",
      "Worked on the Allen Solly website: product browsing, secure checkout and payment gateways",
      "Improved page load speed by 60%",
    ],
  },
  {
    role: "Senior Software Engineer",
    company: "Mirafra Technology",
    period: "Nov 2023 – Jun 2024",
    location: "Bengaluru",
    points: [
      "Built a digital banking and account management platform",
      "Developed REST APIs with role-based access, validation, pagination and caching",
    ],
  },
  {
    role: "Software Engineer",
    company: "Claritaz Tech",
    period: "Feb 2022 – Apr 2023",
    location: "Chennai",
    points: [
      "Built DriveX, a certified pre-owned two-wheeler marketplace",
      "Implemented SSR and SEO for listing and search pages",
    ],
  },
  {
    role: "UI Developer",
    company: "Simply-Logic Tech",
    period: "Feb 2020 – Jul 2021",
    location: "Chennai",
    points: [
      "Built Doorkeeper, an admin portal for authentication and authorization across internal and B2B apps",
      "Used AWS Cognito, serverless and DynamoDB",
    ],
  },
];

export const projects = [
  {
    title: "Super App — Allen Solly",
    summary:
      "E-commerce platform with secure checkout and multiple payment gateways",
    text: "Large-scale e-commerce platform for the Allen Solly brand under Aditya Birla Fashion and Retail.",
    points: [
      "Product browsing, secure checkout and multiple payment gateway integrations",
      "Improved page load speed by 60%",
      "Worked on the live Allen Solly e-commerce website",
    ],
    tags: ["Next.js", "Node.js"],
    link: { label: "allensolly.abfrl.in", href: "https://allensolly.abfrl.in" },
  },
  {
    title: "Digital Banking Platform",
    summary: "Customer account dashboard, transfers and service requests",
    text: "Banking portal where customers manage accounts and everyday transactions.",
    points: [
      "Transaction history, fund transfers, beneficiaries and service requests",
      "REST APIs with role-based access control and backend validation",
      "Pagination and Redis caching for performance",
      "Worked in Agile/Scrum with business analysts and QA",
    ],
    tags: ["React.js", "Next.js", "Node.js", "Express.js", "Redis"],
  },
  {
    title: "DriveX",
    summary: "Certified pre-owned two-wheeler marketplace",
    text: "Marketplace for buying and selling certified pre-owned two-wheelers.",
    points: [
      "Vehicle listings and detail pages with search and filters",
      "Wishlist, buy/sell journeys and finance/EMI flows",
      "Server-side rendering for SEO",
    ],
    tags: ["React.js", "Next.js", "Node.js", "Express.js", "AWS"],
  },
  {
    title: "Doorkeeper",
    summary: "Admin portal for authentication and authorization",
    text: "Central admin portal that controls access across internal and B2B applications.",
    points: [
      "Authentication and authorization with AWS Cognito",
      "Serverless backend with DynamoDB",
    ],
    tags: ["React.js", "Node.js", "AWS Cognito", "Serverless", "DynamoDB"],
  },
  {
    title: "Family Tree",
    summary: "Personal project supporting 1000+ family members",
    text: "Web app for mapping family relationships at scale.",
    points: ["Supports 1000+ family members"],
    tags: ["React.js", "Node.js"],
  },
];

export const education = [
  {
    degree: "B.E., Electronics and Communication Engineering",
    school: "CMS College of Engineering, Namakkal (Anna University)",
    period: "April 2019 · 75%",
  },
];
