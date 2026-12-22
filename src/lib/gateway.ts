import { appointments, applications, articles, patients, practitioners, type Practitioner } from '../data/mock'

/** Phase 2 boundary: UI consumes typed results; replace only this adapter with authorized API calls. */
export type Result<T> = { status: 'success'; data: T } | { status: 'error'; message: string }
export type Paginated<T> = { items: T[]; total: number; nextCursor: string | null }
export type RequestContext = { role: 'patient' | 'practitioner' | 'admin' | 'developer'; actorId: string }
export type Appointment = (typeof appointments)[number]
export type Patient = (typeof patients)[number]
export type Application = (typeof applications)[number]
export type Article = (typeof articles)[number]
export type AuditEvent = { id: string; action: string; actorId: string; occurredAt: string; resourceId: string }

export interface HealthcareGateway {
  listPractitioners(query?: string): Promise<Result<Paginated<Practitioner>>>
  listArticles(query?: string): Promise<Result<Paginated<Article>>>
  listAppointments(context: RequestContext): Promise<Result<Paginated<Appointment>>>
  listPatients(context: RequestContext): Promise<Result<Paginated<Patient>>>
  listApplications(context: RequestContext): Promise<Result<Paginated<Application>>>
}

const page = <T,>(items: T[]): Result<Paginated<T>> => ({ status: 'success', data: { items, total: items.length, nextCursor: null } })

/** Demo adapter only. Context is descriptive, not access control. Never use this adapter for real data. */
export const demoGateway: HealthcareGateway = {
  async listPractitioners(query = '') { return page(practitioners.filter(p => `${p.name} ${p.specialty}`.toLowerCase().includes(query.toLowerCase()))) },
  async listArticles(query = '') { return page(articles.filter(a => a.title.toLowerCase().includes(query.toLowerCase()))) },
  async listAppointments() { return page(appointments) },
  async listPatients() { return page(patients) },
  async listApplications() { return page(applications) },
}
