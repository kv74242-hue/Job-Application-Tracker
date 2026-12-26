export async function updateApplication(id, updatedFields) {
  const response = await fetch(`/api/applications/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updatedFields),
  })

  if (!response.ok) {
    const body = await response.json().catch(() => null)
    throw new Error(body?.error || `Failed to update application (${response.status})`)
  }

  return response.json()
}
