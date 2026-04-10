export type Region =
  | "Europe"
  | "Americas"
  | "Asia-Pacific"
  | "Middle East"
  | "Africa"
  | "Central Asia"
  | "Caucasus";

export type RiskLevel = "low" | "medium" | "high" | "critical";

export type ComplianceStatus =
  | "compliant"
  | "in-progress"
  | "needs-attention"
  | "non-compliant";

export type RegCategory =
  | "Financial Services"
  | "Data Privacy"
  | "AML/KYC"
  | "Tax"
  | "Employment"
  | "Environmental"
  | "Healthcare"
  | "Securities"
  | "Insurance"
  | "Consumer Protection"
  | "Cybersecurity"
  | "Corporate Governance"
  | "Other";

export type UpdateType = "new" | "amendment" | "consultation" | "enforcement" | "repeal";

export interface Country {
  id: string;
  name: string;
  code: string;
  flag: string;
  region: Region;
  riskLevel: RiskLevel;
  regulatoryBody: string;
  lastUpdated: string;
  totalRegulations: number;
  activeAlerts: number;
  complianceScore: number;
  currency: string;
  keyFrameworks: string[];
  capital: string;
}

export interface Regulation {
  id: string;
  title: string;
  shortTitle: string;
  countryCode: string;
  countryName: string;
  category: RegCategory;
  status: "active" | "pending" | "amended" | "repealed";
  effectiveDate: string;
  lastAmended: string;
  description: string;
  regulatoryBody: string;
  impactLevel: RiskLevel;
  affectedSectors: string[];
  referenceId: string;
}

export interface RegulatoryUpdate {
  id: string;
  title: string;
  countryCode: string;
  countryName: string;
  category: RegCategory;
  type: UpdateType;
  date: string;
  summary: string;
  impactLevel: RiskLevel;
  isRead: boolean;
  isBookmarked: boolean;
  source: string;
  tags: string[];
}

export interface ComplianceItem {
  id: string;
  regulationTitle: string;
  referenceId: string;
  countryCode: string;
  countryName: string;
  category: RegCategory;
  status: ComplianceStatus;
  dueDate: string;
  assignedTeam: string;
  progress: number;
  notes: string;
  lastReviewed: string;
  priority: RiskLevel;
}

export interface Alert {
  id: string;
  title: string;
  countryCode: string;
  countryName: string;
  category: RegCategory;
  severity: RiskLevel;
  date: string;
  description: string;
  isAcknowledged: boolean;
  deadline?: string;
}

export interface DashboardStats {
  totalCountries: number;
  totalRegulations: number;
  activeAlerts: number;
  complianceRate: number;
  updatesThisMonth: number;
  highRiskItems: number;
}
