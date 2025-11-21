import { AppCategory, AppData, JobData, StatData } from './types';
import { Smartphone, Code2, Download, Trophy } from 'lucide-react';

import profileImage from './assets/images/profile.png';
import anniversaryTrackerIcon from './assets/images/anniversary-tracker-icon.png';
import anniversaryTrackerScreenshot1 from './assets/images/anniversary-tracker-screenshot-1.png';
import linkSaverIcon from './assets/images/link-saver-icon.png';
import linkSaverScreenshot1 from './assets/images/link-saver-screenshot-1.png';
import cardValueTrackerIcon from './assets/images/card-value-tracker-icon.png';
import cardValueTrackerScreenshot1 from './assets/images/card-value-tracker-screenshot-1.png';
import sunriseSunsetTrackerIcon from './assets/images/sunrise-sunset-tracker-icon.png';
import sunriseSunsetTrackerScreenshot1 from './assets/images/sunrise-sunset-tracker-screenshot-1.png';
import vidcompressionIcon from './assets/images/vidcompression-icon.png';
import photoImageCompressionIcon from './assets/images/photo-image-compression-icon.png';
import birthdayTrackerIcon from './assets/images/birthday-tracker-icon.png';
import lullabyPalIcon from './assets/images/lullaby-pal-icon.png';
import toDoListIcon from './assets/images/to-do-list-icon.png';
import waterThemPlantsIcon from './assets/images/water-them-plants-icon.png';
import pomodoroTimerIcon from './assets/images/pomodoro-timer-icon.png';
import mortgageCalculatorIcon from './assets/images/mortgage-calculator-icon.png';
import coupleDaysCounterIcon from './assets/images/couple-days-counter-icon.png';
import drivingTheoryTestIcon from './assets/images/driving-theory-test-icon.png';

export const HERO_CONTENT = {
  name: "Cong Le",
  title: "Principal iOS Developer",
  subtitle: "Principal iOS Developer at Capital One. 10+ years of experience crafting exceptional mobile experiences.",
  blurb: "I'm a relaxed and diligent individual with a mantra of gravitating towards the positive. From building enterprise-scale banking apps to personal utilities used by over 500k people, I love solving problems with code.",
  profileImage: profileImage,
  email: "anniversarytrackerteamcong@gmail.com",
  appStoreLink: "https://apps.apple.com/gb/developer/cong-le/id954373766",
  githubLink: "https://github.com/CongL3",
  linkedinLink: "https://www.linkedin.com/in/cong-le-ios/",
  xLink: "https://x.com/CongLe",
};

export const STATS: StatData[] = [
  { label: "Experience", value: "10+ Years", icon: Code2, description: "iOS Development" },
  { label: "Apps", value: "12+", icon: Smartphone, description: "On App Store" },
  { label: "Downloads", value: "500k+", icon: Download, description: "Total Users" },
  { label: "Rating", value: "4.7⭐", icon: Trophy, description: "Average" },
];

export const EXPERIENCE: JobData[] = [
  {
    id: "capone-principal",
    role: "Principal iOS Developer",
    company: "Capital One",
    location: "Nottingham, UK",
    period: "Dec 2021 - Present",
    isCurrent: true,
    description: [
      "Highest contributor to the iOS repository across the entire team.",
      "Leading architecture modernization and tackling legacy codebase challenges.",
      "Driving cross-functional collaboration with design, product, and QA.",
      "Mentoring team members and driving best practices."
    ],
    technologies: ["Swift", "SwiftUI", "UIKit", "Architecture", "CI/CD"]
  },
  {
    id: "esl-teacher",
    role: "English Second Language Teacher",
    company: "Career Break / Transition",
    period: "2020 - 2021",
    description: [
      "Developed communication and leadership skills in a different context.",
      "Managed classrooms and educational planning."
    ],
    technologies: ["Communication", "Planning", "Leadership"]
  },
  {
    id: "capone-senior",
    role: "Senior iOS Developer",
    company: "Capital One",
    location: "London, UK",
    period: "2015 - 2018",
    description: [
      "Senior contributor to major banking features.",
      "Collaborated on large-scale enterprise applications."
    ],
    technologies: ["Objective-C", "Swift", "Jenkins", "TDD"]
  },
  {
    id: "wonder-dev",
    role: "iOS Developer",
    company: "Wonder PL",
    location: "London, UK",
    period: "2013 - 2014",
    description: [
      "Early career iOS development focusing on media applications."
    ],
    technologies: ["iOS SDK", "Objective-C", "Xcode"]
  }
];

export const APPS: AppData[] = [
  {
    id: "anniversary",
    name: "Anniversary Tracker",
    category: AppCategory.UTILITIES,
    description: "Record your anniversaries with you and your partner. The most popular app in the portfolio.",
    downloads: "450k+",
    rating: 4.7,
    iconColor: "bg-red-500",
    iconUrl: anniversaryTrackerIcon,
    isFeatured: true,
    screenshots: [anniversaryTrackerScreenshot1]
  },
  {
    id: "linksaver",
    name: "Link Saver",
    category: AppCategory.UTILITIES,
    description: "Fast and easy bookmark management for your favorite URLs.",
    iconColor: "bg-emerald-500",
    iconUrl: linkSaverIcon,
    screenshots: [linkSaverScreenshot1]
  },
  {
    id: "cardvalue",
    name: "Card Value Tracker",
    category: AppCategory.ENTERTAINMENT,
    description: "Track the value of your Pokemon trading card collection.",
    iconColor: "bg-yellow-500",
    iconUrl: cardValueTrackerIcon,
    screenshots: [cardValueTrackerScreenshot1]
  },
  {
    id: "sunrise",
    name: "Sunrise & Sunset Tracker",
    category: AppCategory.WEATHER,
    description: "Accurate solar tracking for photographers and outdoor enthusiasts.",
    iconColor: "bg-amber-500",
    iconUrl: sunriseSunsetTrackerIcon,
    screenshots: [sunriseSunsetTrackerScreenshot1]
  },
  {
    id: "vidcomp",
    name: "VidCompression",
    category: AppCategory.PHOTO_VIDEO,
    description: "Efficient video compression tool to save space on your device.",
    iconColor: "bg-blue-500",
    iconUrl: vidcompressionIcon
  },
  {
    id: "photocomp",
    name: "Photo Image Compression",
    category: AppCategory.PHOTO_VIDEO,
    description: "Optimize your photo library by compressing images without losing quality.",
    iconColor: "bg-purple-500",
    iconUrl: photoImageCompressionIcon
  },
  {
    id: "birthday",
    name: "Birthday Tracker",
    category: AppCategory.PRODUCTIVITY,
    description: "Never forget a birthday again with automated reminders.",
    iconColor: "bg-pink-500",
    iconUrl: birthdayTrackerIcon
  },
  {
    id: "lullaby",
    name: "Lullaby Pal - White Noise",
    category: AppCategory.LIFESTYLE,
    description: "Soothing sounds to help babies and adults sleep better.",
    iconColor: "bg-indigo-400",
    iconUrl: lullabyPalIcon
  },
  {
    id: "todo",
    name: "To Do List - One Focus",
    category: AppCategory.PRODUCTIVITY,
    description: "Minimalist task management focusing on one thing at a time.",
    iconColor: "bg-orange-500",
    iconUrl: toDoListIcon
  },
  {
    id: "waterplants",
    name: "Water Them Plants",
    category: AppCategory.LIFESTYLE,
    description: "Plant care reminders to keep your green friends alive. (1k+ downloads)",
    iconColor: "bg-green-600",
    iconUrl: waterThemPlantsIcon
  },
  {
    id: "pomodoro",
    name: "Pomodoro Timer: Focus",
    category: AppCategory.PRODUCTIVITY,
    description: "Time management technique implementation for better productivity.",
    iconColor: "bg-red-400",
    iconUrl: pomodoroTimerIcon
  },
  {
    id: "mortgage",
    name: "Mortgage Calculator",
    category: AppCategory.FINANCE,
    description: "Simple financial tool to calculate mortgage repayments.",
    iconColor: "bg-cyan-600",
    iconUrl: mortgageCalculatorIcon
  },
  {
    id: "coupledays",
    name: "Couple Days Counter",
    category: AppCategory.LIFESTYLE,
    description: "Track relationship milestones and days together.",
    iconColor: "bg-rose-500",
    iconUrl: coupleDaysCounterIcon
  },
  {
    id: "driving",
    name: "Driving Theory Test UK 2025",
    category: AppCategory.EDUCATION,
    description: "Complete preparation guide for the UK driving theory test.",
    iconColor: "bg-slate-700",
    iconUrl: drivingTheoryTestIcon
  }
];