import { useState, type ChangeEvent, type FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import type { AddApplicationsPageProps, Application } from "../ApplicationProps.ts"
type ApplicationForm = Omit<Application, 'id' | 'salary' | 'job_url' | 'notes'> & {
    salary: string
    job_url: string
    notes: string
}

const initialForm: ApplicationForm = {
    company: "",
    role: "",
    status: "applied",
    applied_date: "",
    salary: "",
    job_url: "",
    notes: ""
}

function AddApplication({ onAddApplications }: AddApplicationsPageProps) {
    const [form, setForm] = useState(initialForm)
    const [error, setError] = useState('')
    const navigate = useNavigate()

    function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
        const { name, value } = event.target
        setForm((current) => ({ ...current, [name]: value }))
        setError('')
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (!form.company.trim() || !form.role.trim()) {
            setError('Valid Company and Role are required')
            return
        }

        onAddApplications({
            company: form.company.trim(),
            role: form.role.trim(),
            status: form.status,
            applied_date: form.applied_date || new Date().toISOString().split('T')[0],
            salary: form.salary.trim(),
            job_url: form.job_url.trim(),
            notes: form.notes.trim()
        })
        navigate('/')
    }

    return (
        <div>
            <h1> Add Application </h1>
            <form onSubmit={handleSubmit}>
                <label>
                    Company
                    <input type="text" name="company" value={form.company} onChange={handleChange} />
                </label>
                <label>
                    Role
                    <input type="text" name="role" value={form.role} onChange={handleChange} />
                </label>
                <label>
                    Status
                    <select name="status" value={form.status} onChange={handleChange}>
                        <option value='applied'>Applied</option>
                        <option value='interview'>Interview</option>
                        <option value='offer'>Offer</option>
                        <option value='rejected'>Rejected</option>
                    </select>
                </label>
                <label>
                    Applied Date
                    <input type="date" name="applied_date" value={form.applied_date} onChange={handleChange} />
                </label>
                <label>
                    Salary
                    <input type="text" name="salary" value={form.salary} onChange={handleChange} />
                </label>
                <label>
                    Job Url
                    <input type="url" name="job_url" value={form.job_url} onChange={handleChange} />
                </label>
                <label>
                    Notes
                    <textarea name="notes" value={form.notes} onChange={handleChange} />
                </label>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <button type="submit">Save Application</button>
            </form>
        </div>
    )
}
export default AddApplication
