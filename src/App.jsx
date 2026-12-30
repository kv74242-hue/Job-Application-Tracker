import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AddApplication from './pages/AddApplication.tsx'
import DashboardPage from './pages/DashboardPage.jsx'
import ApplicationDetailPage from './pages/ApplicationDetailPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import { useState, useEffect } from 'react'
import { getApplications, createApplication, updateApplication, deleteApplication } from './api/applications.js'
import Layout from './components/Layout.jsx'
function App() {
  const [applications, setApplications] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadApplications() {
      setError(null)
      try {
        const data = await getApplications()
        setApplications(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }
    loadApplications()
  }, [])

  const handleCreateApplications = async (newApp) => {
    setError(null)
    try {
      const createdApp = await createApplication(newApp)
      setApplications((prev) => [createdApp, ...prev])
    } catch (err) {
      setError(`Error : ${err.message}`)
    }
  }

  const handleUpdateApplication = async (id, updatedFields) => {
    setError(null)
    try {
      const updatedApp = await updateApplication(id, updatedFields)
      setApplications((prev) =>
        prev.map((item) => item.id === id ? updatedApp : item))
    } catch (err) {
      setError(`Error : ${err.message}`)
    }
  }

  const handleDeleteApplication = async (id) => {
    setError(null)
    try {
      await deleteApplication(id)
      setApplications((prev) => prev.filter((item) => item.id !== id))
    } catch (err) {
      setError(`Error : ${err.message}`)
    }
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/'
          element={<Layout />}>
          <Route index 
          element=
          {<DashboardPage applications={applications}
                          isLoading={isLoading}
                          error={error} />} />
          <Route path='/add' element={<AddApplication onAddApplications={handleCreateApplications} />} />
          <Route path='/applications/:id' element={<ApplicationDetailPage
            applications={applications}
            isLoading={isLoading}
            onUpdate={handleUpdateApplication}
            onDelete={handleDeleteApplication}
            updateError={error} />} />
          <Route path='*' element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App