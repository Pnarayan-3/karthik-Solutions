import { GiAutoRepair } from "react-icons/gi";
import { BiSupport } from "react-icons/bi";
import { PiTreeStructureBold } from "react-icons/pi";
import { ShieldHalf } from "lucide-react";
import { PlugZap } from "lucide-react";
import { GlobeLock } from "lucide-react";

import user1 from "../assets/profile-pictures/user1.jpg";
import user2 from "../assets/profile-pictures/user2.jpg";
import user3 from "../assets/profile-pictures/user3.jpg";
import user4 from "../assets/profile-pictures/user4.jpg";
import user5 from "../assets/profile-pictures/user5.jpg";
import user6 from "../assets/profile-pictures/user6.jpg";

export const navItems = [
  { label: "Services", href: "#" },
  { label: "About", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Reviews", href: "#" },
];

export const testimonials = [
  {
    user: "Rajesh Kumar",
    company: "Individual",
    image: user1,
    text: "Karthik Solutions completely transformed our office hardware setup. Their team was thorough, patient, and extremely professional. The quality of work exceeded expectations, and the after‑service support has been fantastic. Truly reliable for corporate hardware needs.",
  },
  {
    user: "Priya Mishra",
    company: "BH Technologies",
    image: user2,
    text: "We needed quick repair and optimization of our computer systems. The engineers arrived on time, diagnosed issues accurately, and delivered solutions that improved our workflow. Their commitment to customer satisfaction really stands out. Highly recommended!",
  },
  {
    user: "Akash Verma",
    company: "Quantum Comm.",
    image: user3,
    text: "Our business required a complete hardware installation across multiple departments. Karthik Solutions handled it flawlessly—from planning to execution. The systems run smoother than ever, and the team ensured minimal downtime. Exceptional service quality!",
  },
  {
    user: "Suraj K",
    company: "Fasket solution",
    image: user4,
    text: "We switched to Karthik Solutions after facing repeated issues with our previous service provider. The difference is huge—top‑notch troubleshooting, excellent communication, and proactive support. Our systems have never been more stable. Great experience overall!",
  },
  {
    user: " Mahesh Patil",
    company: "Creations",
    image: user5,
    text: "Karthik Solutions helped us with a critical server hardware issue. Their quick response saved us from hours of downtime. They explained every step clearly, ensuring we understood the solution. A highly knowledgeable and trustworthy team.",
  },
  {
    user: "Divya Nair",
    company: "E Systems",
    image: user6,
    text: "We opted for their Annual Maintenance Contract, and it has been one of the best decisions for our IT infrastructure. Regular check‑ups, transparent communication, and fast issue resolution have made operations far more efficient. Truly dependable experts.",
  },
];

export const features = [
  {
    icon: <GiAutoRepair />,
    text: "Hardware Repair & Maintenance",
    description:
      "Laptop/Desktop servicing, component replacement, diagnostics, and preventive maintenance.",
  },
  {
    icon: <PiTreeStructureBold />,
    text: "Enterprise IT Infrastructure",
    description:
      "Server setup, virtualization, backup solutions, rack & cable management, and IT room design.",
  },
  {
    icon: <ShieldHalf />,
    text: "Hardware Procurement",
    description:
      "Authorized procurement of laptops, desktops, printers, and servers with warranty support and bulk discounts.",
  },
  {
    icon: <BiSupport />,
    text: "On-site Support & AMC",
    description:
      "Regular maintenance visits, emergency callouts, and Service Level Agreements for enterprises.",
  },
  {
    icon: <PlugZap />,
    text: "Networking & WiFi",
    description:
      "LAN/WAN setup, firewall configuration, managed WiFi for offices and campuses.",
  },
  {
    icon: <GlobeLock />,
    text: "Data Backup & Recovery",
    description:
      "On-prem & cloud backup strategies, disaster recovery planning and testing.",
  },
];

export const checklistItems = [
  {
    title: "Requirement Analysis",
    description:
      "We understand your hardware issues or business needs through a detailed discussion.",
  },
  {
    title: "Inspection & Diagnosis",
    description:
      "Our experts inspect the system, identify faults, and determine the best solution.",
  },
  {
    title: "Solution Execution",
    description:
      "We repair, replace, install, or upgrade hardware with precision and quality.",
  },
  {
    title: "Delivery & Support",
    description:
      "Your system is delivered back in top condition along with ongoing support options.",
  },
];

export const pricingOptions = [
  {
    title: "Basic Plan",
    price: "₹999",
    features: [
      "Ideal for individuals and small offices",
      "Basic hardware repair",
      "1 On-site visit/month",
      "Phone & email support",
    ],
  },
  {
    title: "Standard Plan",
    price: "₹2499",
    features: [
      "Best for fast-growing businesses",
      "Priority hardware repair",
      "3 On-site visits/month",
      "Network checkup included",
    ],
  },
  {
    title: "Enterprise Plan",
    price: "₹4999",
    features: [
      "For large-scale enterprise IT needs",
      "Unlimited repairs",
      "Dedicated engineer",
      "24/7 support",
    ],
  },
];

export const resourcesLinks = [
  { href: "#", text: "Getting Started with Hardware Support" },
  { href: "#", text: "Installation & Setup Guides" },
  { href: "#", text: "Troubleshooting Tutorials" },
  { href: "#", text: "Warranty & Repair Policies" },
  { href: "#", text: "Customer Support Portal" },
];

export const platformLinks = [
  { href: "#", text: "Hardware Features & Specifications" },
  { href: "#", text: "Supported Devices & Components" },
  { href: "#", text: "System Compatibility Requirements" },
  { href: "#", text: "Driver & Firmware Downloads" },
  { href: "#", text: "Update & Patch Release Notes" },
];

export const communityLinks = [
  { href: "#", text: "Service Camps & Events" },
  { href: "#", text: "Local Tech Meetups" },
  { href: "#", text: "Corporate IT Conferences" },
  { href: "#", text: "Repair Workshops / Training" },
  { href: "#", text: "Careers & Job Openings" },
];
