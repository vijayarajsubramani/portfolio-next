// Edit this file to update the site content.
export const profile = {
  name: "Vijayaraj S",
  headline: "Full stack developer building fast, scalable web apps.",
  intro: `Full Stack Developer with 5+ years of experience building scalable web applications
  using React.js, Next.js, Node.js, and Express.js across e-commerce, banking, and
  marketplace domains. Skilled in SSR, REST API development, performance
  optimization, and AWS services. Experienced in developing secure,
  high-performance applications and integrating third-party services. Exploring ways
  to add AI features to React and Node applications.`,
  email: "vijayarajsubramani@gmail.com",
  linkedin: "https://www.linkedin.com/in/vijayarajs/",
  github: "https://github.com/vijayarajsubramani",
  phone: "+91 8526475450",
};

export const projects = [
  {
    title: "Super App ",
    text: `Working on the Allen Solly e-commerce website (allensolly.abfrl.in), which lets customers browse products, add to cart and check out securely.
    Built the checkout flow and integrated multiple payment gateways, along with cart, product catalog, order management, login and
    customer account pages.
    Improved page load speed by 60% using server-side rendering, lazy loading, code splitting, caching and image optimization.
    Created reusable UI components used across pages on web and mobile`,
    tags: ["Next.js", "Node.js"],
  },
  {
    title: "Digital Banking Platform",
    text: `Built a web app where customers manage their accounts: dashboard, transaction history, fund transfers, beneficiaries, profile and service requests.
    Wrote Node.js/Express REST APIs for accounts, transactions, beneficiaries and payments, with token login and role-based access.
    Added validation to stop invalid transfers, and used pagination, filtering and Redis caching for large transaction lists.
    Worked with business analysts, QA and backend teams in Agile/Scrum`,
    tags: ["React", "Next.js", "Node.js", "Express", "Redis"],
  },
  {
    title: "DriveX",
    text: `Built the buying and selling journeys for a certified pre-owned bike marketplace: vehicle listings, details, search and filters, city selection and wishlist.
    Connected the Next.js front end to Node.js/Express REST APIs for vehicles, customers, leads and finance/EMI options, with form
    validation on both client and server.
    Sped up pages with SSR, lazy loading and image optimization, and used Next.js metadata for SEO on vehicle and city pages.`,
    tags: ["React", "Next.js", "Node.js", "Express", "AWS"],
  },
  {
    title: "Doorkeeper",
    text: `Built an admin portal that manages login and access permissions for internal and B2B applications.
     Used AWS Cognito and a serverless setup with DynamoDB to manage users in one central place.
     Connected the Node.js backend to AWS services using the AWS SDK`,
    tags: ["React", "Node.js", "AWS Cognito", "Serverless", "DynamoDB"],
  },
  {
    title: "Family Tree",
    period: "Personal project",
    text: "Web app for mapping family relationships, supporting 1000+ members.",
    tags: ["React", "Node.js"],
  },
];

export const experience = [
  {
    role: "Sonata Software, Senior Digital Engineer",
    period: "Jun 2024 – now",
    location: "Bangalore",
  },
  {
    role: "Mirafra Technologies, Senior Software Engineer",
    period: "Nov 2023 – Jun 2024",
    location: "Bangalore",
  },
  {
    role: "Claritaz Tech, Software Engineer",
    period: "Feb 2022 – Apr 2023",
    location: "Chennai",
  },
  {
    role: "Simply-Logic Tech, UI Developer",
    period: "Feb 2020 – Jul 2021",
    location: "Chennai",
  },
];

export const skills = [
  {
    group: "Frontend",
    items: `React.js, Next.js, Redux, Context API, TypeScript, JavaScript (ES6+), HTML5, CSS3, Bootstrap, React Testing Library`,
  },
  {
    group: "Backend",
    items:
      "Node.js, Express.js, Nest.js, REST APIs, MongoDB, PostgreSQL, MySQL",
  },
  { group: "Cloud", items: "AWS (Lambda, S3, Cognito, DynamoDB), Git, CI/CD" },
];
