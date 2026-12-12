export const MOCK_DATA = {
  developer: {
    name: "Victor Adeyimika",
    displayName: "Vic",
    title: "Full Stack Developer",
    bio: "I build exceptional digital experiences that are fast, accessible, and visually stunning.",
    about:
      "I'm a passionate Full Stack Developer with over 2 years of experience building modern, high-performing web applications. I love writing clean code, designing intuitive user interfaces, and solving complex problems with elegant solutions. With an eye for detail and creativity at the core of my process, I combine clean architecture, scalable backends, and immersive front-end design to create products that function flawlessly and inspire confidence. My goal is simple — turn bold ideas into powerful digital realities.",
    stats: [
      { label: "Years Experience", value: "2+" },
      { label: "Projects Completed", value: "5+" },
      { label: "Conversion Inc.", value: "32%" },
      { label: "Turnaround", value: "24h" },
    ],
    socials: {
      github: "https://github.com/trovic151hub",
      linkedin: "https://linkedin.com/in/victoradeyimika",
      email: "victoradeyimika0@gmail.com",
      twitter: "https://x.com/vjamiu0",
      whatsapp: "2349053380773",
    },
    contact: {
      email: "victoradeyimika0@gmail.com",
      phone: "+234 905 338 0773",
      location: "Remote · Worldwide",
    },
  },
  skills: [
    {
      category: "Frontend",
      items: ["React", "JavaScript", "Tailwind CSS", "TypeScript", "Next.js", "Framer Motion", "Zustand"],
    },
    {
      category: "Backend",
      items: ["Node.js", "Express", "Python", "PostgreSQL", "Prisma", "REST APIs", "GraphQL"],
    },
    {
      category: "Tools & DevOps",
      items: ["Git", "Docker", "AWS", "Vercel", "Figma", "Jest"],
    },
  ],
  projects: [
    {
      id: "1",
      title: "Pearl Skin Care",
      category: "Skincare e-commerce",
      description:
        "An online storefront for a skincare and wellness brand. Shoppers can browse collections, view product details, and add items to their cart. A customer dashboard keeps past orders easy to find.",
      preview: {
        src: "/projects/skinova.webp",
        alt: "Pearl Skin Care storefront homepage",
      },
      highlights: ["Product categories", "Shopping cart", "Customer order dashboard"],
      image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80",
      tech: ["HTML", "Tailwind CSS", "JavaScript"],
      github: "https://github.com/trovic151hub/GlowUp",
      live: "https://pearlskincare.vercel.app/",
    },
    {
      id: "2",
      title: "MedCore",
      category: "Healthcare management platform",
      featured: true,
      description:
        "A hospital management platform with dedicated workspaces for patients and staff. Patients can book appointments through a self-service portal, while staff can manage patient records and coordinate care.",
      preview: {
        src: "/projects/medcore.webp",
        alt: "MedCore hospital management homepage",
      },
      highlights: ["Appointment booking", "Patient records", "Patient self-service portal"],
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
      tech: ["React", "JavaScript", "Tailwind CSS", "Python"],
      github: "https://github.com/trovic151hub/OOP",
      live: "https://medic-core.vercel.app/",
    },
    {
      id: "3",
      title: "Tendril",
      category: "Productivity app",
      description:
        "A personal task planner for keeping track of everyday work. Users can sign in with Google, set due dates, search their tasks, and mark several tasks complete at once.",
      preview: {
        src: "/projects/taskflow.webp",
        alt: "Tendril task planner sign-in screen",
      },
      highlights: ["Google sign-in", "Due dates and search", "Bulk task actions"],
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80",
      tech: ["React", "Firebase", "Vite"],
      github: "https://github.com/trovic151hub/todo",
      live: "https://todo-pi-azure.vercel.app/",
    },
    {
      id: "estatevita",
      title: "Estatevita",
      category: "Real estate website",
      description:
        "A real estate website for finding homes to buy or rent in Lagos and beyond. Visitors can browse featured listings, explore neighborhoods, and narrow their search by location, price, and property type.",
      preview: {
        src: "/projects/estatevita.webp",
        alt: "Estatevita homepage with a property search and a modern home",
      },
      highlights: ["Sale and rental listings", "Neighborhood previews", "Location and price filters"],
      tech: ["HTML", "Tailwind CSS", "JavaScript", "GSAP"],
      collaborators: [{ name: "Egbeyemi Boluwatife", url: "https://egbeyemibolu.vercel.app/" }],
      github: "https://github.com/trovic151hub/real-estate",
      live: "https://real-estate-omega-rust.vercel.app/",
    },
    {
      id: "4",
      title: "FinDash - Financial Dashboard",
      description:
        "A comprehensive real-time financial dashboard with complex data visualizations, transaction tracking, and predictive analytics.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      tech: ["React", "TypeScript", "Recharts", "Node.js"],
      comingSoon: true,
    },
    {
      id: "5",
      title: "Lumina - E-commerce Platform",
      description:
        "High-performance headless e-commerce storefront with fluid animations, cart management, and seamless checkout flow.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
      tech: ["Next.js", "Tailwind", "Stripe", "PostgreSQL"],
      comingSoon: true,
    },
    {
      id: "6",
      title: "CollabSpace - Team Workspace",
      description:
        "Real-time collaborative workspace featuring rich text editing, presence indicators, and instant messaging.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
      tech: ["React", "WebSockets", "Supabase", "Tailwind"],
      comingSoon: true,
    },
    {
      id: "7",
      title: "DevFlow - Developer Tools",
      description:
        "A productivity suite for developers including an API tester, regex builder, and JSON formatter.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
      tech: ["Vue", "TypeScript", "Electron", "Vite"],
      comingSoon: true,
    },
  ],
};
