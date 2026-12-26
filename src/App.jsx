import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import AddApplication from './pages/AddApplication.tsx'
import DashboardPage from './pages/DashboardPage.jsx'
import ApplicationDetailPage from './pages/ApplicationDetailPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import { useState,useEffect } from 'react'
import { updateApplication } from './api/applications.js'
import {getApplications,createApplications,updateApplications,deleteApplications} from './api/applications.js'
function App() {
  const [applications, setApplications] = useState([])
  const [isLoading,setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(()=> {
       try{
      
    } catch(err) {}
  },[])
  const onAddApplication = (newApp) => {
    setApplications((prev) => [...prev, newApp])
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

  const deleteApplication = (id) => {
    setApplications((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<DashboardPage applications={applications} />} />
          <Route path='/add' element={<AddApplication onAddApplications={onAddApplication} />} />
          <Route path='/applications/:id' element={<ApplicationDetailPage
            applications={applications}
            onUpdate={handleUpdateApplication}
            updateError={error}
            onDelete={deleteApplication} />} />
          <Route path='*' element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App