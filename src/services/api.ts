const BASE_URL = '/api/v1'

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.detail || `HTTP ${res.status}`)
  }
  if (res.status === 204) {
    return undefined as T
  }
  return res.json()
}

export const materialsApi = {
  list: (params?: { skip?: number; limit?: number; material_type?: string }) =>
    request<Material[]>(`/materials?${new URLSearchParams(params as Record<string, string>)}`),
  get: (id: number) => request<Material>(`/materials/${id}`),
  create: (data: Partial<Material>) => request<Material>('/materials', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: Partial<Material>) => request<Material>(`/materials/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: (id: number) => request<void>(`/materials/${id}`, { method: 'DELETE' }),
}

export const contractsApi = {
  list: (params?: { skip?: number; limit?: number; status?: string }) =>
    request<Contract[]>(`/contracts?${new URLSearchParams(params as Record<string, string>)}`),
  get: (id: number) => request<Contract>(`/contracts/${id}`),
}

export const worksApi = {
  list: (params?: { skip?: number; limit?: number; status?: string }) =>
    request<Work[]>(`/works?${new URLSearchParams(params as Record<string, string>)}`),
  get: (id: number) => request<Work>(`/works/${id}`),
}

export const referencesApi = {
  list: (params?: { skip?: number; limit?: number; work_id?: number; material_id?: number }) =>
    request<Reference[]>(`/references?${new URLSearchParams(params as Record<string, string>)}`),
}

export const remindersApi = {
  list: (params?: { skip?: number; limit?: number; status?: string }) =>
    request<Reminder[]>(`/reminders?${new URLSearchParams(params as Record<string, string>)}`),
}

export const renewalsApi = {
  list: (params?: { skip?: number; limit?: number; status?: string }) =>
    request<RenewalTask[]>(`/renewals?${new URLSearchParams(params as Record<string, string>)}`),
  update: (id: number, data: Partial<RenewalTask>) => request<RenewalTask>(`/renewals/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
}

export const takedownsApi = {
  list: (params?: { skip?: number; limit?: number; status?: string }) =>
    request<TakedownSuggestion[]>(`/takedowns?${new URLSearchParams(params as Record<string, string>)}`),
}

export const settlementsApi = {
  list: (params?: { skip?: number; limit?: number; work_id?: number; material_id?: number }) =>
    request<SettlementImpact[]>(`/settlements?${new URLSearchParams(params as Record<string, string>)}`),
}

export const riskApi = {
  scores: () => request<RiskScore[]>('/risk/scores'),
  impactWorks: (materialId: number) => request<ImpactWork[]>(`/risk/impact-works/${materialId}`),
}

export const auditApi = {
  list: (params?: { skip?: number; limit?: number }) =>
    request<any[]>(`/audit-logs?${new URLSearchParams(params as Record<string, string>)}`),
}

import type { Material, Contract, Work, Reference, Reminder, RenewalTask, TakedownSuggestion, SettlementImpact, RiskScore, ImpactWork } from '../types'
