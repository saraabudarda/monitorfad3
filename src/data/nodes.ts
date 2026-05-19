import {
  Globe, Database, Video, FileSpreadsheet,
  ArrowDownUp, Clock, Link2,
  Building2, CalendarRange, Users, GraduationCap, Timer, KeyRound,
  ShieldCheck, LayoutDashboard, BarChart3, ListFilter, Table, AlertTriangle,
  Calculator, Bot, Mail, CalendarClock, Sparkles,
  UserCog, UserCheck, Shield,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type LayerType = 'source' | 'sync' | 'database' | 'dashboard' | 'agent' | 'users';

export interface WorkflowNode {
  id: string;
  layer: LayerType;
  name: string;
  description: string;
  icon: LucideIcon;
  explanation: string;
  badge?: string;            // e.g. "Sara — logic", "Supabase auth"
  badgeColor?: string;       // CSS color for the badge
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
}

export interface FlowLabel {
  afterLayer: LayerType;
  text: string;
}

// ─── FLOW LABELS between layers ────────────────────────────────────────
export const flowLabels: FlowLabel[] = [
  { afterLayer: 'source',    text: 'proxy syncs twice daily (10am + 2pm)' },
  { afterLayer: 'sync',      text: 'structured data stored in Supabase PostgreSQL' },
  { afterLayer: 'database',  text: '' },
  { afterLayer: 'dashboard', text: 'delayed employees trigger AI agent every Monday' },
  { afterLayer: 'agent',     text: 'users receive and act' },
];

// ─── NODES ─────────────────────────────────────────────────────────────

export const nodes: WorkflowNode[] = [

  // LAYER 1 — DATA SOURCE (Moodle LMS — Enrico Manages)
  {
    id: 'src-1', layer: 'source',
    name: 'Moodle platform',
    description: 'Open-source LMS on Time Vision server',
    icon: Globe,
    explanation: 'The core learning management system hosted on Time Vision\'s own servers. Moodle manages all e-learning courses, user enrollments, and tracks learner activity for government-funded training programmes.',
  },
  {
    id: 'src-2', layer: 'source',
    name: 'MySQL database',
    description: 'All session logs: who watched what, for how long',
    icon: Database,
    explanation: 'Moodle\'s underlying MySQL database stores granular session logs. Every video view, page interaction, and quiz attempt is recorded with timestamps, allowing precise tracking of training hours per employee.',
  },
  {
    id: 'src-3', layer: 'source',
    name: 'Course content',
    description: 'Training videos per government programme',
    icon: Video,
    explanation: 'The actual educational content — video lessons organized by government-approved training programmes. Each course maps to a specific "Fondo" (fund) with defined hour requirements that companies must meet.',
  },
  {
    id: 'src-4', layer: 'source',
    name: 'CSV / company data',
    description: 'Company info, employer list, CMO per person',
    icon: FileSpreadsheet,
    explanation: 'Supplementary data imported from spreadsheets: company registrations, VAT numbers, employee lists with their Codice Fiscale (Italian tax codes), and the cost per hour (CMO) for each worker under their training plan.',
  },

  // LAYER 2 — SYNC LAYER (Proxy Bridge — Enrico Built)
  {
    id: 'sync-1', layer: 'sync',
    name: 'Proxy client',
    description: 'Reads MySQL, maps fields, pushes to Supabase',
    icon: ArrowDownUp,
    explanation: 'A custom-built synchronization client that connects to the Moodle MySQL database, reads the raw session and user data, transforms it into the Supabase-compatible schema, and pushes it via the Supabase REST API.',
  },
  {
    id: 'sync-2', layer: 'sync',
    name: 'Cron job',
    description: 'Runs at 10am and 2pm on working days',
    icon: Clock,
    explanation: 'An automated scheduled task that triggers the proxy client twice daily — at 10:00 and 14:00 on working days. This ensures the dashboard always has near-real-time data without overloading the Moodle server.',
  },
  {
    id: 'sync-3', layer: 'sync',
    name: 'Field mapping',
    description: 'Codice fiscale (CF) links employee to company',
    icon: Link2,
    explanation: 'The critical data transformation layer. It uses the Italian Codice Fiscale (tax code) as the primary key to link employees across systems — joining Moodle user records with company data and training plans.',
  },

  // LAYER 3 — DATABASE (Supabase Pro — PostgreSQL)
  {
    id: 'db-1', layer: 'database',
    name: 'Companies table',
    description: 'ID, name, VAT, plan ID, supervisor',
    icon: Building2,
    explanation: 'Stores all registered companies with their identifying information: unique ID, company name, VAT number (Partita IVA), the active training plan they\'re enrolled in, and the assigned supervisor/tutor.',
  },
  {
    id: 'db-2', layer: 'database',
    name: 'Plans table',
    description: 'Plan name, start date, end date, total hours',
    icon: CalendarRange,
    explanation: 'Defines each government training plan: its official name, the validity period (start/end dates), and the total mandatory training hours. This is the reference for calculating whether companies are on track.',
  },
  {
    id: 'db-3', layer: 'database',
    name: 'Employers table',
    description: 'CF, name, email, CMO (cost/hour), plan FK',
    icon: Users,
    explanation: 'Individual employee records linked to their company via the Codice Fiscale. Stores personal details, email for notifications, their hourly cost (CMO — Costo Medio Orario), and a foreign key to their training plan.',
  },
  {
    id: 'db-4', layer: 'database',
    name: 'Courses table',
    description: 'Course name, class ID, platform, linked to plan',
    icon: GraduationCap,
    explanation: 'Maps each training course to its platform (Moodle class ID), the content type, and which training plan it belongs to. This allows the dashboard to show per-course progress breakdowns.',
  },
  {
    id: 'db-5', layer: 'database',
    name: 'Session logs table',
    description: 'Start, end, seconds watched, per employer per course',
    icon: Timer,
    explanation: 'The most granular data table. Every individual viewing session is recorded: when the employee started watching, when they stopped, total seconds consumed, broken down by employee and course. This powers all KPI calculations.',
  },
  {
    id: 'db-6', layer: 'database',
    name: 'Tutors table',
    description: 'Login credentials, company access (1 or many)',
    icon: KeyRound,
    explanation: 'Stores tutor/HR manager accounts with their login credentials and access control. Each tutor can be assigned to one or multiple companies, and they only see data for their assigned companies through Row Level Security.',
  },

  // LAYER 4 — DASHBOARD PLATFORM (Next.js + TypeScript + Tailwind — Sara Builds)
  {
    id: 'dash-1', layer: 'dashboard',
    name: 'Auth system',
    description: 'Tutors log in, see only their company',
    icon: ShieldCheck,
    explanation: 'A role-based authentication system built with Supabase Auth. Tutors log in with their credentials and are automatically scoped to see only data for their assigned companies — enforced at the database level via RLS policies.',
    badge: 'Supabase auth',
    badgeColor: '#22d3ee',
  },
  {
    id: 'dash-2', layer: 'dashboard',
    name: 'Company overview',
    description: 'Plan name, employers count, dates, days left',
    icon: LayoutDashboard,
    explanation: 'The main landing page after login. Shows a high-level snapshot of the company: active plan name, total number of enrolled employees, plan start/end dates, and a countdown of remaining days — immediately highlighting urgency.',
    badge: 'Sara builds',
    badgeColor: '#fbbf24',
  },
  {
    id: 'dash-3', layer: 'dashboard',
    name: 'KPI cards',
    description: 'Hours planned vs done, economic risk (euros)',
    icon: BarChart3,
    explanation: 'Real-time KPI widgets showing: total planned hours vs. completed hours, the percentage completion rate, and crucially — the economic risk in euros. If employees don\'t complete their training, the company loses the government funding.',
    badge: 'Sara builds',
    badgeColor: '#fbbf24',
  },
  {
    id: 'dash-4', layer: 'dashboard',
    name: 'Course switcher',
    description: 'Dropdown per course — different progress per course',
    icon: ListFilter,
    explanation: 'A dynamic dropdown that lets tutors filter the entire dashboard by individual courses. Each course shows its own completion metrics, allowing identification of which specific training modules are lagging behind.',
    badge: 'Sara builds',
    badgeColor: '#fbbf24',
  },
  {
    id: 'dash-5', layer: 'dashboard',
    name: 'Employer table',
    description: 'Every employee: hours done, hours expected, status',
    icon: Table,
    explanation: 'A detailed, sortable data table listing every employee with their individual progress: hours completed, hours expected by today\'s date, and a color-coded status indicator (on track / behind / at risk).',
    badge: 'Sara builds',
    badgeColor: '#fbbf24',
  },
  {
    id: 'dash-6', layer: 'dashboard',
    name: 'Delay detection',
    description: 'Flag who is behind today\'s expected pace',
    icon: AlertTriangle,
    explanation: 'An intelligent algorithm that compares each employee\'s actual viewing hours against the expected linear pace. It calculates exactly how many hours behind they are and flags at-risk employees before it\'s too late.',
    badge: 'Sara — logic',
    badgeColor: '#fbbf24',
  },

  // LAYER 5 — AI AGENT (Automated Email Alerts — Sara + Team)
  {
    id: 'ai-1', layer: 'agent',
    name: 'Delay calculator',
    description: 'Hours done vs expected — computes extra hours needed',
    icon: Calculator,
    explanation: 'Takes the delay detection output and computes actionable numbers: exactly how many additional hours each employee needs to complete this week to get back on track. Factors in remaining plan days and course difficulty.',
    badge: 'Sara — logic',
    badgeColor: '#fb7185',
  },
  {
    id: 'ai-2', layer: 'agent',
    name: 'Email agent',
    description: 'Generates personalised message per employer',
    icon: Bot,
    explanation: 'An AI-powered agent that uses an LLM prompt to generate personalised, encouraging email messages for each delayed employee. The tone is professional but motivating — "you need 1h 50m today to catch up" — with specific action items.',
    badge: 'Sara — LLM prompt',
    badgeColor: '#fb7185',
  },
  {
    id: 'ai-3', layer: 'agent',
    name: 'SMTP sender',
    description: 'Sends every Monday via configured credentials',
    icon: Mail,
    explanation: 'The email delivery infrastructure. Connects to the configured SMTP server with secure credentials and sends the personalized emails. Handles rate limiting, delivery confirmations, and bounce tracking.',
  },
  {
    id: 'ai-4', layer: 'agent',
    name: 'Weekly cron',
    description: 'Triggers every Monday automatically',
    icon: CalendarClock,
    explanation: 'A scheduled automation that fires every Monday morning. It orchestrates the full AI email pipeline: calculate delays → generate messages → send emails. Fully autonomous once configured — zero manual intervention.',
  },
  {
    id: 'ai-5', layer: 'agent',
    name: 'Course recommender',
    description: 'Suggests best courses to company & employees',
    icon: Sparkles,
    explanation: 'A future AI agent that analyzes employee skill gaps, training history, and company objectives to recommend the most relevant courses. It will use collaborative filtering and content-based matching to suggest optimal learning paths — helping companies maximize their training budget and employees focus on high-impact courses.',
    badge: 'Coming soon',
    badgeColor: '#a78bfa',
  },

  // LAYER 6 — END USERS
  {
    id: 'usr-1', layer: 'users',
    name: 'Tutor / HR manager',
    description: 'Logs in, monitors all employees, sees financial risk',
    icon: UserCog,
    explanation: 'The primary dashboard user. HR managers and assigned tutors log in to monitor training progress across all employees in their companies. They see real-time KPIs, financial risk exposure, and can identify who needs intervention.',
  },
  {
    id: 'usr-2', layer: 'users',
    name: 'Employee',
    description: 'Receives weekly email: "you need 1h 50m today to catch up"',
    icon: UserCheck,
    explanation: 'The end learner who receives automated, personalized nudge emails every Monday. Each email clearly states their current progress and exactly how much time they need to dedicate today to stay on track with their training plan.',
  },
  {
    id: 'usr-3', layer: 'users',
    name: 'Time Vision admin',
    description: 'Sees all 2,000 companies — super admin view',
    icon: Shield,
    explanation: 'The platform super-administrator with unrestricted access. Can view aggregated data across all 2,000+ companies on the platform, monitor system health, manage tutor assignments, and oversee the entire training ecosystem.',
  },
];

// ─── EDGES ─────────────────────────────────────────────────────────────

export const edges: WorkflowEdge[] = [
  // Source → Sync
  { id: 'e-src1-sync1', source: 'src-1', target: 'sync-1' },
  { id: 'e-src2-sync1', source: 'src-2', target: 'sync-1' },
  { id: 'e-src4-sync3', source: 'src-4', target: 'sync-3' },

  // Sync → Database
  { id: 'e-sync1-db5', source: 'sync-1', target: 'db-5' },
  { id: 'e-sync3-db3', source: 'sync-3', target: 'db-3' },
  { id: 'e-sync3-db1', source: 'sync-3', target: 'db-1' },

  // Database → Dashboard
  { id: 'e-db6-dash1', source: 'db-6', target: 'dash-1' },
  { id: 'e-db1-dash2', source: 'db-1', target: 'dash-2' },
  { id: 'e-db5-dash3', source: 'db-5', target: 'dash-3' },
  { id: 'e-db4-dash4', source: 'db-4', target: 'dash-4' },
  { id: 'e-db3-dash5', source: 'db-3', target: 'dash-5' },

  // Dashboard → AI Agent
  { id: 'e-dash6-ai1', source: 'dash-6', target: 'ai-1' },
  { id: 'e-ai1-ai2',   source: 'ai-1',   target: 'ai-2' },
  { id: 'e-ai2-ai3',   source: 'ai-2',   target: 'ai-3' },
  { id: 'e-ai4-ai1',   source: 'ai-4',   target: 'ai-1' },

  // AI Agent → End Users
  { id: 'e-dash1-usr1', source: 'dash-1', target: 'usr-1' },
  { id: 'e-ai3-usr2',   source: 'ai-3',   target: 'usr-2' },
  { id: 'e-dash1-usr3', source: 'dash-1', target: 'usr-3' },
];

// ─── SIMULATION STEPS ──────────────────────────────────────────────────

export const simulationSteps = [
  // Step 1: Data originates in Moodle
  { nodes: ['src-1', 'src-2', 'src-3', 'src-4'], edges: [] },
  // Step 2: Proxy syncs data
  { nodes: ['sync-1', 'sync-2', 'sync-3'], edges: ['e-src1-sync1', 'e-src2-sync1', 'e-src4-sync3'] },
  // Step 3: Data lands in Supabase tables
  { nodes: ['db-1', 'db-2', 'db-3', 'db-4', 'db-5', 'db-6'], edges: ['e-sync1-db5', 'e-sync3-db3', 'e-sync3-db1'] },
  // Step 4: Dashboard reads from DB
  { nodes: ['dash-1', 'dash-2', 'dash-3', 'dash-4', 'dash-5'], edges: ['e-db6-dash1', 'e-db1-dash2', 'e-db5-dash3', 'e-db4-dash4', 'e-db3-dash5'] },
  // Step 5: Delay detection flags employees
  { nodes: ['dash-6'], edges: [] },
  // Step 6: AI agent pipeline fires
  { nodes: ['ai-4', 'ai-1'], edges: ['e-dash6-ai1', 'e-ai4-ai1'] },
  // Step 7: Email generation
  { nodes: ['ai-2'], edges: ['e-ai1-ai2'] },
  // Step 8: Emails sent
  { nodes: ['ai-3'], edges: ['e-ai2-ai3'] },
  // Step 9: End users receive
  { nodes: ['usr-1', 'usr-2', 'usr-3'], edges: ['e-dash1-usr1', 'e-ai3-usr2', 'e-dash1-usr3'] },
];

// ─── LAYER CONFIG ──────────────────────────────────────────────────────

export const layerOrder: LayerType[] = ['source', 'sync', 'database', 'dashboard', 'agent', 'users'];

export const layerConfig: Record<LayerType, {
  label: string;
  subtitle: string;
  colorVar: string;
  lightColor: string;
  darkColor: string;
  borderColor: string;
}> = {
  source: {
    label: 'DATA SOURCE',
    subtitle: 'Moodle LMS (Enrico Manages)',
    colorVar: 'source',
    lightColor: '#22d3ee',
    darkColor: '#0e7490',
    borderColor: 'border-source-dark',
  },
  sync: {
    label: 'SYNC LAYER',
    subtitle: 'Proxy Bridge (Enrico Built)',
    colorVar: 'sync',
    lightColor: '#4ade80',
    darkColor: '#15803d',
    borderColor: 'border-sync-dark',
  },
  database: {
    label: 'DATABASE',
    subtitle: 'Supabase Pro (PostgreSQL)',
    colorVar: 'database',
    lightColor: '#2dd4bf',
    darkColor: '#0f766e',
    borderColor: 'border-database-dark',
  },
  dashboard: {
    label: 'DASHBOARD PLATFORM',
    subtitle: 'Next.js + TypeScript + Tailwind (Sara Builds)',
    colorVar: 'dashboard',
    lightColor: '#fbbf24',
    darkColor: '#b45309',
    borderColor: 'border-dashboard-dark',
  },
  agent: {
    label: 'AI AGENT',
    subtitle: 'Automated Email Alerts (Sara + Team)',
    colorVar: 'agent',
    lightColor: '#fb7185',
    darkColor: '#be123c',
    borderColor: 'border-agent-dark',
  },
  users: {
    label: 'END USERS',
    subtitle: '',
    colorVar: 'users',
    lightColor: '#a3e635',
    darkColor: '#4d7c0f',
    borderColor: 'border-users-dark',
  },
};
