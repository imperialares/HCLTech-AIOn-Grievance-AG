"use client";

import styles from './page.module.css';

const services = [
  {
    icon: "🧠",
    title: "AI and Generative AI",
    description: "Transform business paradigms with industrialized AI systems, harnessing cognitive reasoning and predictive intelligence at enterprise scale.",
    tags: ["AI Force", "AI Foundry", "AI Labs", "Industry AI Solutions", "Kinetic AI", "Physical AI"]
  },
  {
    icon: "⚙️",
    title: "Engineering and R&D Services",
    description: "Next-generation product architectures bridging the physical and digital divide through advanced design simulation and manufacturing integration.",
    tags: ["Digital Design and Manufacturing", "Digital Engineering", "Product Engineering"]
  },
  {
    icon: "⚡",
    title: "Applications",
    description: "End-to-end engineering and modernization of enterprise applications, orchestrating agility through microservices and cloud-native topologies.",
    tags: ["Advisory and Consulting", "Modern Applications", "Enterprise Applications"]
  },
  {
    icon: "☁️",
    title: "Cloud",
    description: "Accelerating secure, scalable cloud infrastructure adoption to drive continuous delivery and optimized workload orchestration globally.",
    tags: []
  },
  {
    icon: "🛡️",
    title: "Cybersecurity",
    description: "Enterprise-grade defensive engineering and zero-trust architectures to safeguard critical assets against asymmetric threat vectors.",
    tags: []
  },
  {
    icon: "🌐",
    title: "Networks",
    description: "High-performance connectivity bridging software-defined wide area networks and next-gen communication for seamless enterprise mobility.",
    tags: []
  },
  {
    icon: "🏢",
    title: "Digital Workplace",
    description: "Empowering distributed teams with intelligent, seamless, and secure collaborative work environments tailored for productivity.",
    tags: []
  },
  {
    icon: "🔗",
    title: "Supply Chain",
    description: "Architecting resilient, intelligent, and optimized supply management protocols driven by real-time logistics analytics.",
    tags: []
  },
  {
    icon: "📈",
    title: "Business Process Operations",
    description: "Optimizing core organizational functions through intelligent automation, ensuring operational excellence and leaner resource allocation.",
    tags: []
  },
  {
    icon: "🎓",
    title: "EdTech",
    description: "Pioneering innovative digital educational platforms and immersive learning solutions for modern pedagogical infrastructures.",
    tags: []
  },
  {
    icon: "🌎",
    title: "Global Capability Center",
    description: "Establishing localized expertise hubs for strategic global resource deployment and advanced operational augmentation.",
    tags: []
  },
  {
    icon: "🔌",
    title: "Unified Service Management (USM)",
    description: "Centralized ITSM orchestration, standardizing operations and service delivery pathways across diverse technological silos.",
    tags: []
  }
];

export default function EnterpriseServicesPage() {
  return (
    <div className={`${styles.container} animate-fade-in`}>
      <header className={styles.header}>
        <h1 className={styles.title}>HCLTech Enterprise Services</h1>
        <p className={styles.subtitle}>Supercharging Progress™ through world-class engineering, digital foundations, and cognitive automation operations.</p>
      </header>

      <div className={styles.grid}>
        {services.map((service, idx) => (
          <div key={idx} className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.iconBox}>{service.icon}</div>
              <h2 className={styles.cardTitle}>{service.title}</h2>
            </div>
            
            <p className={styles.cardDescription}>{service.description}</p>
            
            {service.tags.length > 0 && (
              <div className={styles.tagsContainer}>
                {service.tags.map(tag => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
