import {
  Mail,
  Brain,
  BarChart3,
  Code2,
  Wrench,
  Award,
  Users,
  Trophy,
  Star,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ComponentType, SVGProps } from 'react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from '../components/BrandIcons';

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  tech: string[];
  github: string;
  image?: string;
}

export interface Certification {
  id: number;
  name: string;
  provider: string;
  verifyLink: string;
}

export interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface EducationItem {
  id: number;
  degree: string;
  institution: string;
  duration: string;
  grade: string;
  gradeLabel: string;
}

export interface SkillCategory {
  id: number;
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export type IconComponent = LucideIcon | ComponentType<SVGProps<SVGSVGElement> & { className?: string }>;

export interface SocialLink {
  id: number;
  name: string;
  icon: IconComponent;
  url: string;
  label: string;
}

export const socialLinks: SocialLink[] = [
  {
    id: 1,
    name: 'LinkedIn',
    icon: LinkedinIcon,
    url: 'https://www.linkedin.com/in/mohammad-mustafa-851385365/',
    label: 'LinkedIn Profile',
  },
  {
    id: 2,
    name: 'GitHub',
    icon: GithubIcon,
    url: 'https://github.com/MohammedMustafa786/Mohammed_Mustafa',
    label: 'GitHub Profile',
  },
  {
    id: 3,
    name: 'Instagram',
    icon: InstagramIcon,
    url: 'https://www.instagram.com/mohammed_mustafa793/',
    label: 'Instagram Profile',
  },
  {
    id: 4,
    name: 'Email',
    icon: Mail,
    url: 'mailto:mustafa.dev9948@gmail.com',
    label: 'Send Email',
  },
];

export const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Contact', href: '#contact' },
];

export const stats = [
  { label: 'CGPA', value: 9.3, suffix: '', decimals: 1 },
  { label: 'Projects', value: 4, suffix: '+', decimals: 0 },
  { label: 'Certifications', value: 6, suffix: '+', decimals: 0 },
  { label: 'Events Coordinated', value: 2, suffix: '', decimals: 0 },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 1,
    title: 'Languages & Libraries',
    icon: Code2,
    skills: ['Python', 'SQL', 'Pandas', 'NumPy', 'Scikit-learn', 'XGBoost'],
  },
  {
    id: 2,
    title: 'Data Analytics',
    icon: BarChart3,
    skills: ['Data Wrangling', 'ETL', 'Data Preprocessing', 'EDA', 'Feature Engineering', 'Data Visualization'],
  },
  {
    id: 3,
    title: 'Machine Learning',
    icon: Brain,
    skills: ['Regression', 'Classification', 'SHAP', 'DiCE'],
  },
  {
    id: 4,
    title: 'Tools',
    icon: Wrench,
    skills: ['Power BI', 'Power Query', 'DAX', 'Excel', 'Matplotlib', 'Seaborn', 'Git', 'GitHub', 'Jupyter Notebook'],
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: 'Explainable AI for Multiple Sclerosis Subtype Classification',
    category: 'ML',
    description: 'Built a multi-class ML pipeline to classify MS subtypes (RRMS, SPMS, PPMS) from clinical and MRI data, with SHAP and DiCE explainability for clinical decision support.',
    highlights: [
      '525 patient dataset with 16 features',
      'XGBoost achieved 89.52% accuracy',
      'ROC-AUC of 0.9730',
      'SHAP TreeExplainer for feature attribution',
      'DiCE counterfactual explanations',
      'End-to-end ETL pipeline',
    ],
    tech: ['Python', 'Scikit-learn', 'XGBoost', 'SHAP', 'DiCE'],
    github: 'https://github.com/MohammedMustafa786/XAI-for-Multiple-Sclerosis-Subtype-Classification-with-Counterfactual-Reasoning',
  },
  {
    id: 2,
    title: 'Data Jobs Dashboard',
    category: 'Data Analytics',
    description: 'Interactive Power BI dashboard analyzing 479K+ data job postings from 2024, featuring KPIs, trend analysis, drill-through reports, and global job distribution maps.',
    highlights: [
      '479K+ job postings analyzed',
      'Interactive drill-through reports',
      'KPIs for salary, ratings & job count',
      'Global job distribution map',
      'Power Query ETL pipeline',
      'Salary trend analysis',
    ],
    tech: ['Power BI', 'DAX', 'Power Query'],
    github: 'https://github.com/MohammedMustafa786/Data_Jobs_Dashboard',
  },
  {
    id: 3,
    title: 'Automobile Price Prediction',
    category: 'ML',
    description: 'Machine learning model to predict automobile prices using the UCI Automobile Dataset with comprehensive data cleaning, EDA, feature engineering, and regression modeling.',
    highlights: [
      'UCI Automobile Dataset (205+ records)',
      'Comprehensive data cleaning',
      'Exploratory Data Analysis',
      'Feature engineering & encoding',
      'Linear Regression & Random Forest',
      'Data normalization pipeline',
    ],
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    github: 'https://github.com/MohammedMustafa786/Automobile-Price-Prediction-using-Machine-Learning',
  },
  {
    id: 4,
    title: 'HR Policy Chatbot',
    category: 'AI',
    description: 'Generative AI-powered HR Policy Assistant that uses document question answering to help employees find relevant HR policy information through natural language queries.',
    highlights: [
      'Generative AI powered',
      'Document Question Answering',
      'HR Policy Assistant',
      'Natural Language Processing',
      'LLM Integration',
      'Interactive chat interface',
    ],
    tech: ['Python', 'LLMs', 'Generative AI', 'NLP'],
    github: 'https://github.com/MohammedMustafa786/HR_Policy_Chatbot',
  },
];

export const projectCategories = ['All', 'ML', 'Data Analytics', 'AI'];

export const education: EducationItem[] = [
  {
    id: 1,
    degree: 'Bachelor of Engineering — Computer Science',
    institution: 'Lords Institute of Engineering and Technology, Hyderabad',
    duration: '2023 — 2027 (Expected)',
    grade: '9.3',
    gradeLabel: 'CGPA',
  },
  {
    id: 2,
    degree: 'Intermediate',
    institution: 'MS College, Hyderabad',
    duration: '2022 — 2023',
    grade: '9.7',
    gradeLabel: 'CGPA',
  },
  {
    id: 3,
    degree: 'Secondary School (Class 10)',
    institution: 'Springfields School, Hyderabad',
    duration: '2021',
    grade: '100%',
    gradeLabel: 'SSC Board, Telangana',
  },
];

export const certifications: Certification[] = [
  {
    id: 1,
    name: 'IBM Data Science Professional Certificate',
    provider: 'IBM / Coursera',
    verifyLink: 'https://www.coursera.org/account/accomplishments/specialization/WST3D5RMKWP8',
  },
  {
    id: 2,
    name: 'Applied Data Science Specialization',
    provider: 'IBM / Coursera',
    verifyLink: 'https://www.coursera.org/account/accomplishments/specialization/FZBNWCXW2PPW',
  },
  {
    id: 3,
    name: 'Python for Data Science, AI and Development',
    provider: 'IBM / Coursera',
    verifyLink: 'https://www.coursera.org/account/accomplishments/verify/7QJ8MVUN6PD1',
  },
  {
    id: 4,
    name: 'Databases and SQL for Data Science with Python',
    provider: 'IBM / Coursera',
    verifyLink: 'https://www.coursera.org/account/accomplishments/verify/UASXBOC0UGOM',
  },
  {
    id: 5,
    name: 'Machine Learning with Python',
    provider: 'IBM / Coursera',
    verifyLink: 'https://www.coursera.org/account/accomplishments/verify/AG1XZ2CK53DZ',
  },
  {
    id: 6,
    name: 'Generative AI: Introduction and Applications',
    provider: 'IBM / Coursera',
    verifyLink: 'https://www.coursera.org/account/accomplishments/verify/QK22B8FKCG5H',
  },
];

export const achievements: Achievement[] = [
  {
    id: 1,
    title: 'Academic Excellence',
    description: 'Secured 99% in 11th Grade and awarded for outstanding academic excellence.',
    icon: Trophy,
  },
  {
    id: 2,
    title: 'Class Representative',
    description: 'Class Representative for B.E. Computer Science; coordinated academic and student affairs.',
    icon: Users,
  },
  {
    id: 3,
    title: 'Blind Coding Competition Coordinator',
    description: 'Coordinator for Blind Coding Competition 2025; led event planning, participant coordination, and execution.',
    icon: Award,
  },
  {
    id: 4,
    title: 'UI Showdown Coordinator',
    description: 'Coordinator for UI Showdown 2026; led event planning, participant coordination, and execution as part of college tech fest.',
    icon: Star,
  },
];
