const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/applications';

export async function getApplications() {
  const res = await fetch(`${API_URL}`, {
    method: 'GET',
  })
  if (!res.ok) {
    throw new Error(`No application to create`)
  }
  return res.json()
}

export async function createApplication(application) {
  const res = await fetch(`${API_URL}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(application)
  })

  if (!res.ok) {
    throw new Error('No Applications found')
  }

  return res.json()
}

export async function deleteApplication(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  })

  if (!res.ok) {
    throw new Error('Not deleted')
  }
}

export async function updateApplication(id, updatedFields) {
  const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updatedFields),
  })
 
   const body = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(body?.error || `Failed to update application (${response.status})`)
  }

  return body
}

