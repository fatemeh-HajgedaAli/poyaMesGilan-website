const en = {
  common: {
    home: "Home",
    about: "About Us",
    services: "Services",
    projects: "Projects",
    process: "Our Process",
    news: "News",
    contact: "Contact Us",
    language: "فارسی",
    menu: "Menu",
    closeMenu: "Close menu",
  },

  company: {
    name: "Poya Mes Gilan",
  },

  hero: {
    description: "Gilan Copper; Precision Engineering, Flawless Execution",
    consultation: "Request a Consultation",
    cooperation: "Start Cooperation",
  },

  about: {
    title: "Poya Mes Gilan",
    description:
      "Poya Mes Gilan, established in 2024, focuses on the copper and copper wire industry, providing specialized installation and commissioning services for copper wire production lines.",
    companyDescription:
      "Specialized installation and commissioning services for copper wire production lines.",
    imageAlt: "Copper wire production line",
    stats: [
      { value: "+10", label: "Projects" },
      { value: "+2", label: "Years of Experience" },
      { value: "+5", label: "Provinces" },
      { value: "+20", label: "Specialists" },
    ],
  },

  services: {
    title: "Poya Mes Gilan Services",
    subtitle: "Specialized Solutions in the Copper Industry",
    details: "Learn More",

    items: [
      {
        id: 1,
        slug: "installation",
        title: "Copper Wire Production Line Installation",
        desc: "Installation and commissioning of copper wire production lines, including preparation, assembly, testing, and trial production.",
        icon: "/icons/factory.svg",
        image: "/images/services/installation.jpg",
        href: "/en/services/installation",

        detail: {
          subtitle: "Professional Copper Wire Production Line Commissioning",
          description:
            "Poya Mes Gilan provides specialized installation and commissioning services for copper wire production lines, covering site preparation, equipment assembly, connections, performance testing, and trial production.",

          features: [
            {
              title: "Site Preparation",
              description:
                "Assessing site conditions, infrastructure, and installation requirements.",
            },
            {
              title: "Equipment Assembly and Installation",
              description:
                "Positioning, assembling, and installing production machinery and components.",
            },
            {
              title: "Connections and Commissioning",
              description:
                "Checking connections and coordinating the operation of different equipment.",
            },
            {
              title: "Testing and Trial Production",
              description:
                "Evaluating production line performance and conducting initial operational tests.",
            },
          ],
        },
      },

      {
        id: 2,
        slug: "furnace",
        title: "Furnace and Casting Ladle Manufacturing",
        desc: "Manufacturing of melting furnaces and casting ladles, including molten metal handling equipment and temperature control systems.",
        icon: "/icons/flame.svg",
        image: "/images/services/manufacturing.jpg",
        href: "/en/services/furnace",

        detail: {
          subtitle: "Design and Manufacturing of Melting and Casting Equipment",
          description:
            "Designing and manufacturing melting furnaces and casting ladles according to production requirements, operational capacity, and project specifications, with a focus on reliable industrial performance.",

          features: [
            {
              title: "Melting Furnace Design",
              description:
                "Technical furnace design based on production capacity and process requirements.",
            },
            {
              title: "Furnace Equipment Manufacturing",
              description:
                "Manufacturing and preparation of components required for industrial furnaces.",
            },
            {
              title: "Molten Metal Ladle Manufacturing",
              description:
                "Designing and manufacturing ladles for molten metal transportation.",
            },
            {
              title: "Temperature Control Systems",
              description:
                "Designing and implementing temperature monitoring and control solutions.",
            },
          ],
        },
      },

      {
        id: 3,
        slug: "engineering",
        title: "Engineering and Consulting Services",
        desc: "Engineering and consulting services include technical design, equipment selection, installation supervision, and production optimization.",
        icon: "/icons/engineering.svg",
        image: "/images/services/consultingServices.jpg",
        href: "/en/services/engineering",

        detail: {
          subtitle:
            "Engineering Solutions for Production Development and Optimization",
          description:
            "Providing specialized engineering and consulting services throughout different project stages, from technical assessment and preliminary design to equipment selection, implementation supervision, and production optimization.",

          features: [
            {
              title: "Technical Project Design",
              description:
                "Assessing project requirements and developing technical and implementation solutions.",
            },
            {
              title: "Equipment Selection",
              description:
                "Evaluating and selecting equipment based on production capacity and objectives.",
            },
            {
              title: "Implementation Supervision",
              description:
                "Providing technical supervision during installation, commissioning, and execution.",
            },
            {
              title: "Production Optimization",
              description:
                "Evaluating processes and recommending improvements to production efficiency.",
            },
          ],
        },
      },
    ],
  },
  projects: {
    title: "Our Projects",
    previous: "Previous Project",
    next: "Next Project",
    showProject: "View Project",

    items: [
      {
        id: 1,
        title: "Sarcheshmeh Project",
        description:
          "Successful commissioning of the copper wire rod production line at Sarcheshmeh Copper Complex.",
        image: "/images/projects/project.webp",
      },
      {
        id: 2,
        title: "Project Two",
        description: "A brief description of the second project.",
        image: "/images/projects/02.jpg",
      },
      {
        id: 3,
        title: "Project Three",
        description: "A brief description of the third project.",
        image: "/images/projects/03.jpg",
      },
      {
        id: 4,
        title: "Project Four",
        description: "A brief description of the fourth project.",
        image: "/images/projects/04.jpg",
      },
    ],
  },
  executionSteps: {
    title: "Execution Process",
    eyebrow: "PROJECT WORKFLOW",
    description:
      "From consultation to commissioning, every project is delivered through an engineered process with precise technical supervision.",

    steps: [
      {
        id: 1,
        title: "Consultation & Requirements",
        description:
          "Understanding client requirements, conducting preliminary technical analysis, and defining the project scope.",
      },
      {
        id: 2,
        title: "Site Visit & Assessment",
        description:
          "On-site inspection, evaluation of existing conditions, and identification of technical constraints.",
      },
      {
        id: 3,
        title: "Design & Engineering",
        description:
          "Technical design of equipment and production lines, equipment selection, and preparation of execution drawings.",
      },
      {
        id: 4,
        title: "Manufacturing & Procurement",
        description:
          "Manufacturing components, procuring required equipment, and preparing everything for installation.",
      },
      {
        id: 5,
        title: "Installation & Commissioning",
        description:
          "Transportation of equipment to the site, installation, assembly, and commissioning of the production line.",
      },
    ],
  },
  news: {
    title: "News & Updates",
    sectionLabel: "Pouya Mes Gilan News",
    readMore: "Read more",

    items: [
      {
        id: 1,
        title:
          "Pouya Mes Gilan at the Tehran Copper and Metals Industry Exhibition",
        excerpt:
          "Pouya Mes Gilan presented its capabilities and achievements in the design and manufacturing of industrial furnaces and casting ladles at the specialized Tehran Copper and Metals Industry Exhibition.",
        date: "July 23, 2026",
        dateTime: "2026-07-23",
        image: "/images/news/news-1.jpg",
        href: "news/1",
      },
      {
        id: 2,
        title:
          "Installation and Commissioning of a Copper Wire Production Line in Gilan",
        excerpt:
          "The installation and commissioning of a copper wire production line at an industrial facility in Gilan Province was successfully completed. The project aimed to expand production capacity and enhance industrial capabilities.",
        date: "September 3, 2026",
        dateTime: "2026-09-03",
        image: "/images/news/news-2.jpg",
        href: "news/2",
      },
    ],
  },
  cooperationCTA: {
    title: "Let's Work Together",
    description:
      "For more information about our copper wire rod production line installation and commissioning services, and to discuss cooperation opportunities, please get in touch with our experts.",
    contact: "Contact Us",
    call: "Talk to Our Experts",
    ariaLabel: "Cooperation Request",
  },
  footer: {
    home: "Home",
    about: "About Us",
    services: "Our Services",
    projects: "Our Projects",
    news: "News",
    contact: "Contact Us",
    ariaLabel: "Footer Navigation",
    instagram: "Instagram",
    telegram: "Telegram",
    whatsapp: "WhatsApp",
    copyright: "All rights reserved by Poya Mes Gilan.",
  },
};

export default en;
