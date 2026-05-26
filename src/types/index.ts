export interface Material {
  id: number
  name: string
  material_type: string
  source: string
  owner: string
  risk_level: string
  risk_score: number
  description?: string
  created_at: string
  updated_at?: string
}

export interface Contract {
  id: number
  contract_no: string
  material_id: number
  start_date: string
  end_date: string
  status: string
  license_scope?: string
  license_fee?: number
  territory?: string
  created_at: string
  updated_at?: string
}

export interface Work {
  id: number
  work_no: string
  title: string
  author: string
  status: string
  publish_date?: string
  views: number
  likes: number
  platform?: string
  description?: string
  created_at: string
  updated_at?: string
}

export interface Reference {
  id: number
  work_id: number
  material_id: number
  contract_id: number
  status: string
  usage_description?: string
  created_at: string
  updated_at?: string
}

export interface Reminder {
  id: number
  contract_id: number
  material_id: number
  remind_date: string
  days_before_expiry: number
  status: string
  message?: string
  created_at: string
  sent_at?: string
}

export interface RenewalTask {
  id: number
  task_no: string
  contract_id: number
  material_id: number
  assignee: string
  deadline: string
  status: string
  priority: string
  description?: string
  created_at: string
  updated_at?: string
  completed_at?: string
}

export interface TakedownSuggestion {
  id: number
  suggestion_no: string
  work_id: number
  material_id: number
  contract_id: number
  reason: string
  status: string
  suggested_by: string
  created_at: string
  executed_at?: string
}

export interface SettlementImpact {
  id: number
  impact_no: string
  work_id: number
  material_id: number
  contract_id: number
  settlement_period: string
  estimated_loss?: number
  status: string
  description?: string
  created_at: string
  updated_at?: string
}

export interface RiskScore {
  material_id: number
  material_name: string
  risk_score: number
  risk_level: string
  affected_works_count: number
  days_to_expiry?: number
}

export interface ImpactWork {
  work_id: number
  work_title: string
  work_no: string
  material_id: number
  material_name: string
  contract_id: number
  contract_no: string
  impact_status: string
  estimated_loss?: number
}
