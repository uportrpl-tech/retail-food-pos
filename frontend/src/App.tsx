import { useEffect, useState } from 'react'
import './App.css'

interface HealthState {
  status: string
  service: string
  version: string
}

function App() {
  const [health, setHealth] = useState<HealthState | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  const checkHealth = async () => {
    setLoading(true)
    setError(null)
    try {
      // Try direct backend port first, or Nginx /api/ proxy
      const apiHost = window.location.hostname || 'localhost'
      let res: Response
      try {
        res = await fetch(`http://${apiHost}:8080/health`)
      } catch {
        res = await fetch('/api/health')
      }
      
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`)
      }
      const data: HealthState = await res.json()
      setHealth(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menghubungi backend')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    checkHealth()
  }, [])

  return (
    <div style={{
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      maxWidth: '800px',
      margin: '40px auto',
      padding: '24px',
      borderRadius: '16px',
      boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
      backgroundColor: '#ffffff',
      color: '#1a1a1a'
    }}>
      <header style={{ borderBottom: '1px solid #eaeaea', paddingBottom: '16px', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '28px', color: '#111' }}>🛒 Retail Food POS</h1>
          <p style={{ margin: '4px 0 0', color: '#666', fontSize: '14px' }}>Sprint 1: Walking Skeleton & System Initialization</p>
        </div>
        <span style={{
          padding: '6px 12px',
          borderRadius: '20px',
          backgroundColor: '#e6f4ea',
          color: '#137333',
          fontSize: '13px',
          fontWeight: '600'
        }}>
          v0.1.0
        </span>
      </header>

      <section style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '18px', color: '#333', marginBottom: '16px' }}>Status Backend API</h2>
        
        <div style={{
          padding: '20px',
          borderRadius: '12px',
          backgroundColor: loading ? '#f8f9fa' : error ? '#fce8e6' : '#e6f4ea',
          border: `1px solid ${loading ? '#dadce0' : error ? '#f2b8b5' : '#a8dab5'}`,
          transition: 'all 0.3s ease'
        }}>
          {loading && <p style={{ margin: 0, color: '#5f6368' }}>⏳ Menghubungi backend API...</p>}
          
          {error && (
            <div>
              <p style={{ margin: 0, fontWeight: 'bold', color: '#c5221f' }}>❌ Error Backend Connection</p>
              <p style={{ margin: '4px 0 0', fontSize: '14px', color: '#d93025' }}>{error}</p>
            </div>
          )}

          {health && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ height: '10px', width: '10px', borderRadius: '50%', backgroundColor: '#188038', display: 'inline-block' }}></span>
                <strong style={{ color: '#137333', fontSize: '16px' }}>Status: {health.status}</strong>
              </div>
              <p style={{ margin: 0, fontSize: '14px', color: '#3c4043' }}>
                <strong>Service:</strong> {health.service}
              </p>
              <p style={{ margin: 0, fontSize: '14px', color: '#3c4043' }}>
                <strong>Version:</strong> {health.version}
              </p>
            </div>
          )}
        </div>

        <button 
          onClick={checkHealth}
          style={{
            marginTop: '12px',
            padding: '8px 16px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: '#1a73e8',
            color: '#fff',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer'
          }}
        >
          🔄 Refresh Status Backend
        </button>
      </section>

      <section>
        <h2 style={{ fontSize: '18px', color: '#333', marginBottom: '16px' }}>Layanan Infrastruktur</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          <div style={{ padding: '16px', borderRadius: '10px', border: '1px solid #e0e0e0', backgroundColor: '#fafafa' }}>
            <h3 style={{ margin: '0 0 8px', fontSize: '15px' }}>🖥️ Frontend React</h3>
            <p style={{ margin: 0, fontSize: '13px', color: '#666' }}>Port: 3000 (Vite / Nginx)</p>
          </div>
          <div style={{ padding: '16px', borderRadius: '10px', border: '1px solid #e0e0e0', backgroundColor: '#fafafa' }}>
            <h3 style={{ margin: '0 0 8px', fontSize: '15px' }}>⚡ Backend API (Go)</h3>
            <p style={{ margin: 0, fontSize: '13px', color: '#666' }}>Port: 8080 (/health)</p>
          </div>
          <div style={{ padding: '16px', borderRadius: '10px', border: '1px solid #e0e0e0', backgroundColor: '#fafafa' }}>
            <h3 style={{ margin: '0 0 8px', fontSize: '15px' }}>🗄️ PostgreSQL</h3>
            <p style={{ margin: 0, fontSize: '13px', color: '#666' }}>Port: 5432 (retail_food)</p>
          </div>
          <div style={{ padding: '16px', borderRadius: '10px', border: '1px solid #e0e0e0', backgroundColor: '#fafafa' }}>
            <h3 style={{ margin: '0 0 8px', fontSize: '15px' }}>🛠️ Adminer (DB GUI)</h3>
            <p style={{ margin: 0, fontSize: '13px', color: '#666' }}>
              <a href="http://localhost:8081" target="_blank" rel="noreferrer" style={{ color: '#1a73e8' }}>http://localhost:8081</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
