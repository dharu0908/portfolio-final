
import { Experience, Project, SkillCategory, Certification } from './types';

export const PERSONAL_INFO = {
  name: "Dharmik Patel",
  title: "Data Scientist & System Developer",
  location: "Windsor, Ontario",
  phone: "+1 (437) 451-0983",
  email: "pateldharmik922@gmail.com",
  linkedin: "https://www.linkedin.com/in/dharmik-patel-9a99a1206/",
  github: "https://github.com/dharu0908",
  resumeUrl: "#", // Replace with your actual resume link (e.g., Google Drive or local path)
  summary: "Google certified Data Analyst with 1.5+ years of experience in SQL, Python, and PowerBI. Proven track record in building real-time analytics platforms and leveraging cloud technologies to drive data-driven decision making."
};

export const SKILLS: SkillCategory[] = [
  {
    category: "Programming & Scripting",
    items: ["Python", "R", "SQL", "Java", "JavaScript", "Linux/CLI"],
    icon: "code"
  },
  {
    category: "Data Science & ML",
    items: ["Pandas", "NumPy", "Scikit-learn", "TensorFlow", "PyTorch", "OpenAI API", "Knowledge Graphs"],
    icon: "brain"
  },
  {
    category: "Databases & Big Data",
    items: ["Databricks", "SQL Server", "MySQL", "PostgreSQL", "MongoDB", "Snowflake", "Kafka"],
    icon: "database"
  },
  {
    category: "Visualization & BI",
    items: ["Power BI", "Tableau", "Excel", "Matplotlib", "Seaborn"],
    icon: "bar-chart"
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS", "Azure", "Git/GitHub", "Docker", "CI/CD", "Airflow"],
    icon: "cloud"
  },
  {
    category: "Development",
    items: ["MERN Stack", "RESTful APIs", "ETL Pipelines", "Prisma ORM"],
    icon: "terminal"
  }
];

export const EXPERIENCES: Experience[] = [
  {
    title: "System Software Developer COOP",
    company: "Housing and Residence, University of Windsor",
    location: "Windsor, Ontario",
    period: "Jan 2026 - Present",
    tech: ["StarRez Query Language (StarQL)"],
    description: [
      "Gained hands-on experience with the residence software architecture, understanding system modules and workflows.",
      "Utilized reporting and dashboard modules to fetch and analyze data, extracting insights for housing operations."
    ]
  },
  {
    title: "Data Analyst",
    company: "Cerbotech",
    location: "Anand, India",
    period: "May 2025 - April 2026",
    tech: ["Python", "SQL", "MySQL", "PowerBI"],
    description: [
      "Extracted 300,000+ live records from NeuroSky headsets in 10-minute intervals.",
      "Applied statistical approaches on complex datasets, extracting 600+ analytical metrics.",
      "Improved analyst efficiency by 20% through Python automation.",
      "Contributed to 10M INR in revenue through data-driven feature improvements."
    ]
  },
  {
    title: "Research Intern",
    company: "ISRO, Dept. of Space, Govt. of India",
    location: "Ahmedabad, India",
    period: "Dec 2023 - Apr 2024",
    tech: ["Python", "SQL", "Tkinter", "FITS file", "PowerBI"],
    description: [
      "Managed live data from Lakeshore 336 sensors using Python and SQL.",
      "Built a cross-functional Python GUI (Tkinter) for monitoring operations.",
      "Developed a data pipeline to log critical metrics into FITS file headers and SQL databases.",
      "Presented live machine sensor data through interactive Power BI dashboards."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "User Event Real-time Kafka Streaming Pipeline",
    period: "Dec 2025 – Present",
    tech: ["Apache Kafka", "PySpark", "Python", "Docker", "PostgreSQL", "AWS S3", "Structured Streaming"],
    description: [
      "Designed and implemented an end-to-end real-time data streaming pipeline leveraging Apache Kafka to ingest and process high-velocity user event stream networks at scale.",
      "Utilized PySpark Structured Streaming to process, clean, and enrich incoming event data on-the-fly, enforcing structured schema validation and stream-static joins.",
      "Containerized elements including Kafka brokers, Zookeeper, Spark, producers, and consumers inside Docker configurations to guarantee reproducible local orchestration.",
      "Established persistent storage destinations, writing aggregated analytics to PostgreSQL and sinking raw JSON logs to AWS S3 storage for long-term query exploration.",
      "Optimized backpressure thresholds, partition strategies, and watermarking patterns to ensure consistent throughput with zero-loss guarantees."
    ],
    github: "https://github.com/dharu0908/user-event-realtime-kafka-streaming-pipeline"
  },
  {
    title: "Real-time Stock Market Pipeline",
    period: "Jan 2026 – Present",
    tech: ["Apache Kafka", "Python", "AWS S3", "AWS Athena", "AWS Glue", "SQL", "EC2"],
    description: [
      "Engineered an end-to-end real-time data engineering pipeline for processing dynamic stock market transaction data dynamically.",
      "Integrated Apache Kafka on AWS EC2 to orchestrate live stock records, simulating enterprise-grade high-frequency ingestion streams.",
      "Logged and cataloged real-time stream flows in AWS S3, constructing an automated schema definition layer with AWS Glue Catalog & Crawlers.",
      "Facilitated ad-hoc interactive analytics and instant SQL query execution directly on standard S3 storage partitions via AWS Athena."
    ],
    github: "https://github.com/dharu0908/real-time-stock-market-pipeline"
  },
  {
    title: "Customer Churn Prediction & Tableau Dashboard",
    period: "Jun 2025 – Jul 2025",
    tech: ["Python", "Scikit-learn", "Pandas", "Tableau", "Seaborn", "Data Visualization"],
    description: [
      "Engineered a predictive model using Scikit-learn on a dataset of 7,000+ customer profiles, achieving a robust 85% accuracy in forecasting churn risk.",
      "Designed and deployed a highly interactive Tableau dashboard visualization mapping key client attrition trends, geographical hotspots, and risk segments.",
      "Cleaned and preprocessed unstructured customer records, executing feature engineering pipelines using Python and Pandas.",
      "Delivered data-driven strategic recommendations on proactive outreach and customer success workflows to minimize churn probability."
    ],
    github: "https://github.com/dharu0908/Customer-Churn-Prediction-and-Tableau-Dashboard"
  },
  {
    title: "Netflix Analytics Engineering Project",
    period: "Oct 2025 – Nov 2025",
    tech: ["dbt (Data Build Tool)", "Snowflake", "SQL", "Apache Airflow", "Docker", "Data Warehousing", "BI Dashboards"],
    description: [
      "Designed and constructed an end-to-end analytics engineering pipeline using dbt and Snowflake to model global subscriber streaming habits and content library performance.",
      "Implemented a clean modular dimensional database architecture (Star Schema), building staging, intermediate, and production layers (`dim_shows`, `fact_views`).",
      "Configured robust data quality assurance workflows, establishing automated validation testing using schema tests and dbt-expectations to guarantee zero invalid records downstream.",
      "Orchestrated the extraction, loading, and modeling transformation DAGs dynamically through Apache Airflow, deploying containerized workflows inside Docker.",
      "Developed a companion interactive dashboard visualizing viewing retention curves, localized popular content clusters, and peak viewer times for content catalog optimization."
    ],
    github: "https://github.com/dharu0908/netflix-analytics-engineering-project"
  },
  {
    title: "Olist E-commerce Analytics Platform on Databricks",
    period: "Feb 2026 – Present",
    tech: ["PySpark", "Databricks", "Medallion Architecture", "Spark SQL", "RFM Analysis", "Data Lakes"],
    description: [
      "Implemented a complete Medallion Architecture (Bronze-Silver-Gold) pipeline using PySpark on Databricks utilizing the real Brazilian E-commerce (Olist) dataset.",
      "Enforced explicit StructType schemas and PERMISSIVE read modes in raw database ingestion to capture and lineage data quality accurately.",
      "Engineered comprehensive Gold layer analysis featuring RFM customer segmentation, seller scoring tiers, product category stats, and monthly growth trends using window functions.",
      "Optimized query performance and resource consumption significantly using partition pruning, broadcast variables, and Adaptive Query Execution (AQE)."
    ],
    github: "https://github.com/dharu0908/Olist-E-commerce-Analytics-Platform-on-Databricks"
  },
  {
    title: "Bank Marketing Analytics Platform",
    period: "Nov 2025 – Dec 2025",
    tech: ["Python", "Scikit-Learn", "Pandas", "XGBoost", "SMOTE", "Matplotlib", "Seaborn"],
    description: [
      "Engineered an end-to-end machine learning classification pipeline predicting customer subscriptions to bank term deposits during direct telemarketing campaigns.",
      "Identified and mitigated severe target class imbalances employing SMOTE (Synthetic Minority Over-sampling Technique) to elevate recall and F1-score performance.",
      "Executed exhaustive feature engineering, preprocessing demographic records, social-economic indicators, and campaign contact histories using Pandas and NumPy.",
      "Developed high-resolution correlation heatmaps and predictive feature importance visualizations to isolate primary drivers of conversion success."
    ],
    github: "https://github.com/dharu0908/bank-marketing-analytics-platform"
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: "Google Data Analytics Professional Certificate",
    issuer: "Google",
    date: "Jan 2025",
    description: "8-course program covering SQL, Tableau, R, and Data Viz.",
    link: "#"
  },
  {
    name: "HackerRank Intermediate SQL Certificate",
    issuer: "HackerRank",
    date: "Feb 2025",
    description: "Advanced skills in joins, subqueries, and complex logic.",
    link: "#"
  }
];
