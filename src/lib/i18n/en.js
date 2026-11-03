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
    title: "About Us",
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
};

export default en;
