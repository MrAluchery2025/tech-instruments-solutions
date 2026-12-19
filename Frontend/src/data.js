import { useEffect, useState } from 'react'
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  Cable,
  Check,
  ChevronRight,
  DraftingCompass,
  Gauge,
  Menu,
  Network,
  Settings2,
  ShieldCheck,
  Wifi,
  Wrench,
  X,
} from 'lucide-react'

const services = [
  {
    no: '01',
    title: 'Field Instruments & Calibration',
    description: 'Precision-focused instrumentation, calibration and technical support for dependable measurement and process performance.',
    icon: Gauge,
    tag: 'INSTRUMENTATION',
  },
  {
    no: '02',
    title: 'Control Systems & Automation',
    description: 'Intelligent control and automation solutions that support efficient processes, system integration and operational consistency.',
    icon: Settings2,
    tag: 'AUTOMATION',
  },
  {
    no: '03',
    title: 'Safety & Protection Systems',
    description: 'Safety and protection solutions designed to support people, assets and critical operating environments.',
    icon: ShieldCheck,
    tag: 'SAFETY',
  },
  {
    no: '04',
    title: 'Maintenance & Repair',
    description: 'Technical maintenance, diagnostics and repair services focused on equipment reliability and operational continuity.',
    icon: Wrench,
    tag: 'TECHNICAL SUPPORT',
  },
  {
    no: '05',
    title: 'Project & Engineering Services',
    description: 'Engineering and project support shaped around technical requirements, careful planning and practical implementation.',
    icon: DraftingCompass,
    tag: 'ENGINEERING',
  },
  {
    no: '06',
    title: 'Internet Services',
    description: 'Connectivity solutions to help homes, businesses and organisations stay connected and productive.',
    icon: Wifi,
    tag: 'CONNECTIVITY',
  },
  {
    no: '07',
    title: 'Internet Installation & Maintenance',
    description: 'Installation, configuration and ongoing maintenance of internet connectivity infrastructure.',
    icon: Cable,
    tag: 'NETWORK SERVICES',
  },
]

const industries = [
  'Industrial & Manufacturing',
  'Energy & Utilities',
  'Commercial Facilities',
  'Infrastructure & Construction',
  'Business & Enterprise',
  'Residential & Connectivity',
]

const capabilities = [
  {
    no: '01',
    category: 'INSTRUMENTATION',
    title: 'Measurement & calibration',
    description: 'Precision measurement, instrumentation support and calibration-focused services for dependable process performance.',
    image: '/images/industrial-capabilities.webp',
    alt: 'Technical engineer working with industrial equipment',
  },
  {
    no: '02',
    category: 'CONTROL & AUTOMATION',
    title: 'Intelligent control systems',
    description: 'Control and automation solutions supporting efficient processes, system integration and operational consistency.',
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1100&q=85',
    alt: 'Industrial engineering and automation equipment',
  },
  {
    no: '03',
    category: 'CONNECTIVITY',
    title: 'Network & internet infrastructure',
    description: 'Internet installation, connectivity infrastructure and maintenance solutions for connected environments.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1100&q=85',
    alt: 'Network server and connectivity infrastructure',
  },
]
const principles = [
  {
    no: '01',
    title: 'Precision',
    text: 'Attention to technical detail and a considered approach to every requirement.',
  },
  {
    no: '02',
    title: 'Reliability',
    text: 'Solutions focused on dependable performance and operational continuity.',
  },
  {
    no: '03',
    title: 'Integrity',
    text: 'Professional service, clear communication and a commitment to quality.',
  },
]


export { services, industries, capabilities, principles }



