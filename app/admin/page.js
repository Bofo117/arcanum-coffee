'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { LogOut, Mail, MessageSquare, Download, RefreshCw } from 'lucide-react'
import toast from 'react-hot-toast'

export default function AdminDashboard() {
  const [data, setData] = useState({ newsletter: [], contacts: [] })
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('newsletter')
  const router = useRouter()

  const fetchData = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/admin/data')
      
      if (response.status === 401) {
        router.push('/admin/login')
        return
      }
      
      const result = await response.json()
      setData(result)
    } catch (error) {
      toast.error('Failed to fetch data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleLogout = async () => {
    document.cookie = 'admin_auth=; path=/; max-age=0'
    router.push('/admin/login')
  }

  const exportToCSV = (type) => {
    const items = type === 'newsletter' ? data.newsletter : data.contacts
    if (items.length === 0) return

    let csv = ''
    if (type === 'newsletter') {
      csv = 'ID,Email,Created At\n'
      items.forEach(item => {
        csv += `${item.id},"${item.email}","${new Date(item.created_at).toLocaleString()}"\n`
      })
    } else {
      csv = 'ID,Name,Email,Message,Created At\n'
      items.forEach(item => {
        csv += `${item.id},"${item.name}","${item.email}","${item.message.replace(/"/g, '""')}","${new Date(item.created_at).toLocaleString()}"\n`
      })
    }

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `arcanum_${type}_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-coffee-dark">
      <nav className="bg-coffee-dark/95 backdrop-blur-md border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">☕</span>
            <h1 className="text-xl font-display text-white">Arcanum Admin</h1>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-white/70 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center gap-3 mb-2">
              <Mail className="w-6 h-6 text-gold" />
              <h3 className="text-lg text-white">Newsletter Subscribers</h3>
            </div>
            <p className="text-3xl font-bold text-gold">{data.newsletter.length}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center gap-3 mb-2">
              <MessageSquare className="w-6 h-6 text-gold" />
              <h3 className="text-lg text-white">Contact Messages</h3>
            </div>
            <p className="text-3xl font-bold text-gold">{data.contacts.length}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab('newsletter')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'newsletter'
                ? 'gradient-gold text-coffee-dark'
                : 'bg-white/10 text-white/70 hover:text-white'
            }`}
          >
            Newsletter ({data.newsletter.length})
          </button>
          <button
            onClick={() => setActiveTab('contacts')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'contacts'
                ? 'gradient-gold text-coffee-dark'
                : 'bg-white/10 text-white/70 hover:text-white'
            }`}
          >
            Contacts ({data.contacts.length})
          </button>
          
          <div className="ml-auto flex gap-2">
            <button
              onClick={fetchData}
              className="p-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all"
              title="Refresh data"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
            <button
              onClick={() => exportToCSV(activeTab)}
              className="flex items-center gap-2 px-4 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all"
            >
              <Download className="w-5 h-5" />
              Export CSV
            </button>
          </div>
        </div>

        {/* Data Table */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin text-4xl mb-4">☕</div>
            <p className="text-white/70">Loading data...</p>
          </div>
        ) : (
          <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 overflow-hidden">
            <div className="overflow-x-auto">
              {activeTab === 'newsletter' ? (
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left p-4 text-white/70 font-medium">ID</th>
                      <th className="text-left p-4 text-white/70 font-medium">Email</th>
                      <th className="text-left p-4 text-white/70 font-medium">Subscribed At</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.newsletter.length === 0 ? (
                      <tr>
                        <td colSpan="3" className="text-center p-8 text-white/50">
                          No newsletter subscribers yet
                        </td>
                      </tr>
                    ) : (
                      data.newsletter.map((subscriber) => (
                        <tr key={subscriber.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                          <td className="p-4 text-white/50">{subscriber.id}</td>
                          <td className="p-4 text-white">{subscriber.email}</td>
                          <td className="p-4 text-white/70">
                            {new Date(subscriber.created_at).toLocaleString()}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              ) : (
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left p-4 text-white/70 font-medium">ID</th>
                      <th className="text-left p-4 text-white/70 font-medium">Name</th>
                      <th className="text-left p-4 text-white/70 font-medium">Email</th>
                      <th className="text-left p-4 text-white/70 font-medium">Message</th>
                      <th className="text-left p-4 text-white/70 font-medium">Received At</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.contacts.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-center p-8 text-white/50">
                          No contact messages yet
                        </td>
                      </tr>
                    ) : (
                      data.contacts.map((contact) => (
                        <tr key={contact.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                          <td className="p-4 text-white/50">{contact.id}</td>
                          <td className="p-4 text-white">{contact.name}</td>
                          <td className="p-4 text-white">{contact.email}</td>
                          <td className="p-4 text-white/70 max-w-xs truncate">{contact.message}</td>
                          <td className="p-4 text-white/70">
                            {new Date(contact.created_at).toLocaleString()}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}