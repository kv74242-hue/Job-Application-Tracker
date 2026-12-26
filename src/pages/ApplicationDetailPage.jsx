import { Link,useNavigate, useParams } from 'react-router-dom';
import { useState } from "react";
const editForm = {
    company: '',
    role: '',
    status: 'applied',
    appliedDate: '',
    salary: '',
    jobUrl: '',
    notes: ''
}



function formatAppliedDate(value) {
    if (typeof value !== 'number') {
        return value || ''
    }

    const date = new Date(value)
    if (Number.isNaN(date.getTime())) {
        return ''
    }

    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
}



function ApplicationDetailPage({ applications, onUpdate, updateError, onDelete }) {
    const { id } = useParams()
    const navigate = useNavigate()
    const application = applications.find((app) => app.id === id)

    const [isEditing, setIsEditing] = useState(false)
    const [form,setForm] = useState(editForm)
    const [error, setError] = useState('')
    if (!application) {
        return (
            <div>
                <p>No Applications Found!!</p>
                <Link to='/'>Go To Dashboard</Link>
            </div>
        )
    }
    

    function handleStartEdit() {
        setIsEditing(true)
        setForm({
            company: application.company ?? '',
            role: application.role ?? '',
            status: application.status ?? 'applied',
            appliedDate: formatAppliedDate(application.appliedDate),
            salary: application.salary ?? '',
            jobUrl: application.jobUrl ?? '',
            notes: application.notes ?? ''
        })
        setError('')
    }

    function handleChange(event) {
        const { name, value } = event.target
        setForm((current) => ({ ...current, [name]: value }))
        setError('')
    }


    const handleUpdate = async (event) => {
        event.preventDefault()
        const company = form.company.trim()
        const role = form.role.trim()
        if (!company || !role) {
            setError(`Company and Role are required!!`)
            return
        }

        try {
            await onUpdate(application.id, {
                ...form,
                company,
                role,
                salary: form.salary.trim(),
                jobUrl: form.jobUrl.trim(),
                notes: form.notes.trim()
            })
            setError('')
            setIsEditing(false)
        } catch {
            setError('')
        }
    }

    const handleDelete = () => {
        if (!window.confirm('Are you sure you want to delete this application?')) {
            return
        }

        onDelete(application.id)
        navigate('/')
    }
    if (isEditing) {
        return (
            <div>
                <h1>Edit Application</h1>
                <form onSubmit={handleUpdate} noValidate>
                    <label>
                        Company
                        <input
                            type="text"
                            name="company"
                            placeholder="Company..."
                            value={form.company}
                            onChange={handleChange}
                        />
                    </label>
                    <label>
                        Role
                        <input
                            type="text"
                            name="role"
                            placeholder="Role..."
                            value={form.role}
                            onChange={handleChange}
                        />
                    </label>
                    <label>
                        Status
                        <select
                            name="status"
                            value={form.status}
                            onChange={handleChange}
                        >
                            <option value='applied'>Applied</option>
                            <option value='interview'>Interview</option>
                            <option value='offer'>Offer</option>
                            <option value='rejected'>Rejected</option>
                        </select>
                    </label>
                    <label>
                        Applied Date
                        <input
                            type="date"
                            name="appliedDate"
                            value={form.appliedDate}
                            onChange={handleChange}
                        />
                    </label>
                    <label>
                        Salary
                        <input
                            type="text"
                            name="salary"
                            placeholder="Salary..."
                            value={form.salary}
                            onChange={handleChange}
                        />
                    </label>
                    <label>
                        Job URL
                        <input
                            type="url"
                            name="jobUrl"
                            placeholder="https://..."
                            value={form.jobUrl}
                            onChange={handleChange}
                        />
                    </label>
                    <label>
                        Notes
                        <textarea
                            name="notes"
                            placeholder="Notes..."
                            value={form.notes}
                            onChange={handleChange}
                        />
                    </label>
                    {error && <p role="alert" style={{color:'red'}}>{error}</p>}
                    {updateError && <p role="alert" style={{color:'red'}}>{updateError}</p>}
                    <button type="submit">Update</button>
                    <button type="button" onClick={() => setIsEditing(false)}>Cancel</button>
                </form>
            </div>
        )
    }

    return (
        <div>
            <h1>{application.company}</h1>
            <p>Role : {application.role}</p>
            <p>Status : {application.status}</p>
            <p>Applied Date : {formatAppliedDate(application.appliedDate)}</p>
            {application.salary && <p>Salary : {application.salary}</p> }
            {application.jobUrl && <a href={application.jobUrl} target='_blank' rel='noopener noreferrer'>LInk : {application.jobUrl}</a>}
            {application.notes &&<p>Notes : {application.notes}</p>}
            <button type="button" onClick={handleStartEdit}>Edit</button>
            <button type="button" onClick={handleDelete}>Delete</button>
        </div>

    )
}

export default ApplicationDetailPage