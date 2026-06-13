
import React from 'react';
import { Database, Code2, LineChart, Cloud, BrainCircuit, Globe } from 'lucide-react';
import { Experience, Project, SkillGroup, Education, Certificate } from './types';

export const EXPERIENCES: Experience[] = [
  {
    role: "System Software Developer COOP",
    company: "Housing and Residence, University of Windsor",
    location: "Windsor, Ontario",
    period: "Jan 2026 - Present",
    tech: ["StarRez Query Language (StarQL)"],
    points: [
      "Gained hands-on experience with the residence software architecture, understanding system modules and workflows.",
      "Utilized the reporting and dashboard module using StarQL to fetch and analyze data, extracting insights for housing operations."
    ]
  },
  {
    role: "Data Analyst",
    company: "Cerbotech",
    location: "Anand, India",
    period: "May 2025 - April 2026",
    tech: ["Python", "SQL", "MySQL", "PowerBI"],
    points: [
      "Developed algorithm to extract 300,000+ live records from NeuroSky headsets in 10-minute intervals.",
      "Extracted 600+ analytical metrics and created interactive PowerBI dashboards for performance analysis.",
      "Improved analyst efficiency by 20% through Python automation of data extraction and cleaning.",
      "Analyzed user interactions contributing to 10M INR in revenue growth."
    ]
  },
  {
    role: "Research Intern",
    company: "ISRO, Dept. of Space, Govt. of India",
    location: "Ahmedabad, India",
    period: "Dec 2023 - Apr 2024",
    tech: ["Python", "SQL", "Tkinter", "FITS file", "PowerBI"],
    points: [
      "Managed live data from Lakeshore 336 sensors using Python and SQL.",
      "Built a cross-functional Python GUI (Tkinter) for monitoring machine connections and operations.",
      "Developed a data pipeline to log critical metrics into FITS file headers and SQL databases.",
      "Presented live machine sensor data through interactive Power BI dashboards to experts with 35+ years of experience."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "Real-time Retail Event Streaming & Recommendation Platform",
    period: "Dec 2025 – Jan 2026",
    tech: ["Python", "PySpark", "Kafka", "Databricks", "AWS RDS/S3"],
    github: "https://github.com/dharu0908",
    points: [
      "Built streaming pipeline using Kafka and Spark to process 100K+ user events in real-time.",
      "Improved query performance by 60% leveraging Databricks SQL and Delta Lake.",
      "Implemented collaborative filtering with PySpark MLlib for top-5 personalized recommendations."
    ]
  },
  {
    title: "Customer Churn Prediction & Analytics Dashboard",
    period: "Jun 2025 – July 2025",
    tech: ["Python", "Scikit-learn", "Pandas", "Tableau", "Seaborn"],
    github: "https://github.com/dharu0908",
    points: [
      "Analyzed 7,000+ customer records to build a Random Forest model with 85% accuracy.",
      "Reduced analysis time by 40% through automated EDA using Pandas and Seaborn.",
      "Designed dynamic Tableau dashboards for business retention decision-making."
    ]
  },
  {
    title: "SignBridge – Sign Language Detection System",
    period: "May 2025 – Aug 2025",
    tech: ["React", "Flask", "TensorFlow", "OpenCV"],
    github: "https://github.com/dharu0908",
    points: [
      "Selected for University Demo Day. Translates sign gestures to text/speech bi-directionally.",
      "Integrated TensorFlow-based gesture recognition with OpenCV for real-time translation."
    ]
  },
  {
    title: "Hospital Unit Management System",
    period: "Jul 2024 – Aug 2024",
    tech: ["Node.js", "Prisma ORM", "SQL", "WebSockets", "AWS RDS"],
    github: "https://github.com/dharu0908",
    points: [
      "Managed 25,000+ patient records supporting 200+ daily users on AWS.",
      "Implemented JWT auth and role-based access control with Prisma ORM.",
      "Integrated WebSockets for real-time queue tracking and billing updates."
    ]
  }
];

export const SKILLS: SkillGroup[] = [
  {
    category: "Programming & Scripting",
    skills: ["Python", "R", "SQL", "Java", "JavaScript", "Linux/CLI"]
  },
  {
    category: "Data Science & ML",
    skills: ["Pandas", "NumPy", "Scikit-learn", "TensorFlow", "PyTorch", "OpenAI API"]
  },
  {
    category: "Databases & Big Data",
    skills: ["Databricks", "SQL Server", "MySQL", "PostgreSQL", "MongoDB", "Snowflake"]
  },
  {
    category: "Visualization & BI",
    skills: ["Power BI", "Tableau", "Excel", "Matplotlib", "Seaborn"]
  },
  {
    category: "Cloud & DevOps",
    skills: ["AWS", "Azure", "Git/GitHub", "Docker", "CI/CD", "Airflow"]
  }
];

export const EDUCATION: Education[] = [
  {
    degree: "Master of Applied Computing",
    school: "University of Windsor, Canada",
    period: "Jan 2025 – April 2026",
    score: "GPA: 83/100"
  },
  {
    degree: "Bachelor of Information Technology",
    school: "Parul University, India",
    period: "May 2020 – May 2024",
    score: "CGPA: 8.67/10"
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    name: "Google Data Analytics Professional Certificate",
    date: "Jan 2025",
    description: "8-course program covering SQL, Tableau, R, and Spreadsheet modeling."
  },
  {
    name: "HackerRank Intermediate SQL Certificate",
    date: "Feb 2025",
    description: "Advanced SQL queries, joins, and data manipulation expertise."
  }
];
