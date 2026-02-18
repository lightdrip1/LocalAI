import React from 'react';
import {
  MessageSquare,
  Award,
  Mail,
  Zap,
  Phone,
  FileText,
  MapPin,
  Server,
  HardDrive,
  ShieldCheck,
  Layers,
  Activity,
  Shield,
  Terminal,
} from 'lucide-react';
import { ProductItem, ModelInfo } from './types';

export const PRODUCT_LIST: ProductItem[] = [
  // SPECIAL OFFERS
  { 
    id: 'promo-vps-setup', cat: 'Special Offers', type: 'product', name: 'OpenClaw VPS Setup', price: 99, 
    desc: 'Professional Installation + 1 Week Support.', 
    icon: <Terminal />, highlight: true,
    details: 'Limited Time Offer: Full OpenClaw Agent installation on your private VPS. We handle the Linux configuration, security hardening, and agent deployment. Includes 7 days of priority support to ensure your agent is running perfectly.'
  },
  
  // AI AGENTS
  { 
    id: 'ag-basic', cat: 'AI Agents', type: 'product', name: 'Basic Local Agent', price: 2500, 
    desc: 'Local Opensource LLM install with single knowledge base integration.', 
    icon: <MessageSquare />,
    details: 'Ideal for small businesses. Includes PDF/Text ingestion, Ollama backend configuration, and a clean web-chat UI. Zero data leakage guaranteed.'
  },
  { 
    id: 'ag-pro', cat: 'AI Agents', type: 'product', name: 'Pro AI Agent', price: 7500, 
    desc: 'Agent-workflow, dynamic web search, and full RAG pipeline.', 
    icon: <MessageSquare />,
    details: 'Advanced reasoning capabilities. Includes real-time web search integration, complex document parsing, and persistent memory across sessions.'
  },
  { 
    id: 'ag-ent', cat: 'AI Agents', type: 'product', name: 'Enterprise AI Agent', price: 15000, 
    desc: 'Agent-agent orchestration, SSO, and custom API integrations.', 
    icon: <MessageSquare />,
    details: 'Our most powerful agentic system. Autonomous task execution, enterprise authentication integration, and bidirectional API sync with your internal ERP/CRM.'
  },
  
  // Executive PACKAGES
  { 
    id: 'tk-start', cat: 'Executive', type: 'product', name: 'Small Business AI Starter', price: 8500, 
    desc: 'Entry-level Server + Agent + Automation + Training.', 
    icon: <Award />, highlight: true,
    details: 'Everything to get started. Includes physical entry-level GPU server hardware, local Agent setup, basic email automation, and a half-day staff training workshop.'
  },
  { 
    id: 'tk-pro', cat: 'Executive', type: 'product', name: 'Professional Automation Pack', price: 22000, 
    desc: 'Pro GPU Server + 3x Custom Agents + n8n Instance + 1yr Support.', 
    icon: <Award />, highlight: true,
    details: 'The scaling solution. Includes 1x Professional GPU Server, three custom-built agents for Sales/Ops/Support, a self-hosted n8n instance, and 12 months of maintenance.'
  },
  { 
    id: 'tk-ent', cat: 'Executive', type: 'product', name: 'Enterprise Transformation', price: 75000, 
    desc: 'Full Rack + Fine-tuned Model + Internal Dashboard + Full SOPs.', 
    icon: <Award />, highlight: true,
    details: 'Total digital sovereignty. Full data center rack deployment, a model fine-tuned on your proprietary data, custom internal web dashboard, and complete SOP documentation.'
  },
];

export const SERVICE_LIST: ProductItem[] = [
  // AUTOMATION
  { 
    id: 'sv-auto-email', cat: 'Automation', type: 'service', name: 'Email Automation', price: 1800, 
    desc: 'Intent classification, auto-drafting, and CRM logging.', icon: <Mail />,
    details: 'Stop wasting hours on inbox management. Our system classifies incoming intent and prepares draft responses directly in your CRM or local client.'
  },
  { 
    id: 'sv-auto-task', cat: 'Automation', type: 'service', name: 'Task Automation', price: 2500, 
    desc: 'Cross-platform data syncing (Sheets to ERP).', icon: <Zap />,
    details: 'Custom Python scripts or local n8n workflows that bridge the gap between your disparate data silos. Real-time, zero-cloud sync.'
  },
  { 
    id: 'sv-auto-voice', cat: 'Automation', type: 'service', name: 'Voice Assistant', price: 4500, 
    desc: 'Local STT/TTS + Twilio/Vapi integration.', icon: <Phone />,
    details: 'Low-latency voice interaction. We configure local Speech-to-Text and Text-to-Speech engines integrated with your PBX or telephony provider.'
  },
  { 
    id: 'sv-auto-doc', cat: 'Automation', type: 'service', name: 'Doc Processing', price: 3500, 
    desc: 'OCR + Structured data extraction (JSON output).', icon: <FileText />,
    details: 'Transform messy paper trails into clean data. High-accuracy OCR pipelines that feed structured JSON directly into your databases.'
  },
  { 
    id: 'sv-auto-re', cat: 'Automation', type: 'service', name: 'Real Estate Suite', price: 5000, 
    desc: 'Automated follow-up, lead scoring, and valuation bot.', icon: <MapPin />,
    details: 'Niche-specific AI. Tailored for agencies needing 24/7 lead qualification and property data analysis without recurring SaaS fees.'
  },

  // INFRASTRUCTURE LABOR
  { 
    id: 'sv-infra-sb', cat: 'Infrastructure', type: 'service', name: 'Small Biz Node Setup', price: 1500, 
    desc: 'Security hardening + Docker/Kubernetes setup.', icon: <Server />,
    details: 'Professional labor for 1 Node setups. We handle CUDA drivers, ROCm (if AMD), Docker containers, and basic internal networking security.'
  },
  { 
    id: 'sv-infra-pro', cat: 'Infrastructure', type: 'service', name: 'Professional Agent-GPU', price: 3500, 
    desc: 'Load balancing + Redundant storage setup.', icon: <HardDrive />,
    details: 'Agent-GPU cluster labor. Includes NVIDIA Fabric configuration, load balancing for inference requests, and ZFS redundant storage setup.'
  },
  { 
    id: 'sv-infra-comp', cat: 'Infrastructure', type: 'service', name: 'Compliance Hardening', price: 2500, 
    desc: 'SOC2 / HIPAA ready configuration labor.', icon: <ShieldCheck />,
    details: 'Specialized hardening for regulated industries. Includes full audit logs, encryption at rest/transit, and access control policies.'
  },

  // FINE-TUNING
  { 
    id: 'sv-ft-small', cat: 'Fine-Tuning', type: 'service', name: 'Small (3B–8B)', price: 5000, 
    desc: 'Style matching and specific terminology adaptation.', icon: <Layers />,
    details: 'Make the model speak your language. Perfect for brand voice matching or technical terminology in niche fields.'
  },
  { 
    id: 'sv-ft-med', cat: 'Fine-Tuning', type: 'service', name: 'Medium (13B–35B)', price: 12000, 
    desc: 'Complex logic, coding, medical/legal adaptation.', icon: <Layers />,
    details: 'Deeper reasoning capabilities. We clean your proprietary datasets and run full LoRA/QLoRA training cycles to embed domain logic.'
  },

  // MAINTENANCE
  { 
    id: 'sv-mnt-basic', cat: 'Maintenance', type: 'service', name: 'Basic Maintenance', price: 450, 
    desc: 'Remote monitoring + monthly updates.', icon: <Activity />,
    details: 'Billed monthly. Ensures your local models and drivers stay compatible and secure as the open-source landscape evolves.'
  },
  { 
    id: 'sv-mnt-sla', cat: 'Maintenance', type: 'service', name: 'Enterprise SLA', price: 5000, 
    desc: '24/7 Monitoring + On-site support.', icon: <Shield />,
    details: 'Billed monthly. Critical infrastructure protection. 1-hour remote response time and dedicated on-site engineering when hardware fails.'
  },
];

export const OPEN_SOURCE_MODELS: ModelInfo[] = [
  { name: 'OPEN CLAW', provider: 'SOVEREIGN', color: 'text-red-700', icon: '🦞' },
  { name: 'KIMI K2', provider: 'MOONSHOT AI', color: 'text-sky-500', icon: '🌙' },
  { name: 'GLM', provider: 'ZHIPU AI', color: 'text-purple-700', icon: '🧠' },
  { name: 'OLLAMA', provider: 'OLLAMA', color: 'text-slate-800', icon: '🦙' },
  { name: 'DEEPSEEK', provider: 'DEEPSEEK', color: 'text-blue-900', icon: '🐋' },
  { name: 'MISTRAL', provider: 'MISTRAL AI', color: 'text-orange-600', icon: '🌬️' },
  { name: 'GEMMA', provider: 'GOOGLE', color: 'text-indigo-600', icon: '💎' },
  { name: 'QWEN', provider: 'ALIBABA', color: 'text-emerald-800', icon: '🐉' },
];
