export interface Lead {
  id: string;
  first_name: string;
  last_name: string;
  company: string;
  title: string;
  linkedin_url?: string;
  company_url?: string;
  // enriched
  linkedin_summary?: string;
  company_summary?: string;
  // output
  first_line?: string;
  email_angle?: string;
  status: "pending" | "processing" | "done" | "error";
  error?: string;
}

export interface PersonalizeRequest {
  leads: Omit<Lead, "id" | "status" | "first_line" | "email_angle">[];
}

export interface PersonalizeResult {
  first_line: string;
  email_angle: string;
}
