export type ApplicationStatus = 'applied' | 'interview' | 'offer' | 'rejected'

export interface Application {
    id:string,
    company:string,
    role:string,
    status: ApplicationStatus,
    applied_date: string,
    salary: string | null,
    job_url: string | null,
    notes: string | null
}
export interface AddApplicationsPageProps {
    onAddApplications: (newApp: Omit<Application, 'id'>) => void
}

export interface DashboardPageProps {
    applications : Application[]
    error : string | null
    isLoading : boolean
}


