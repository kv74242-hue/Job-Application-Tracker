export type ApplicationStatus = 'applied' | 'interview' | 'offer' | 'rejected'

export interface Application {
    id:string,
    company:string,
    role:string,
    status: ApplicationStatus,
    appliedDate : string,
    salary: string,
    jobUrl : string,
    notes: string
}
export interface AddApplicationsPageProps {
    onAddApplications: (newApp: Application) => void
}

export interface DashboardPageProps {
    applications : Application[]
}


