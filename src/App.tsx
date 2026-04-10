import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState, Suspense, lazy } from 'react'
import { useDarkMode } from './hooks/useDarkMode'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import SearchModal from './components/ui/SearchModal'
import './index.css'
import articlesData from './data/articles.json'
import type { Article } from './types'

// Pages
import Home from './pages/Home'
import Articles from './pages/Articles'
import ArticleDetail from './pages/ArticleDetail'
import Resources from './pages/Resources'
import About from './pages/About'
import Newsletter from './pages/Newsletter'
import AdminLogin from './pages/Admin/AdminLogin'
import AdminDashboard, { AdminLayout } from './pages/Admin/AdminDashboard'
import ArticleManager from './pages/Admin/ArticleManager'
import SubscriberManager from './pages/Admin/SubscriberManager'
import AdminSettings from './pages/Admin/AdminSettings'

const articles = articlesData as Article[]

function PublicLayout({ children }: { children: React.ReactNode }) {
  const { dark, toggle } = useDarkMode()
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col">
      <Header dark={dark} onToggleDark={toggle} onSearchOpen={() => setSearchOpen(true)} />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} articles={articles} />
    </div>
  )
}

export default function App() {
  const { dark, toggle } = useDarkMode()

  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={
          <PublicLayout><Home /></PublicLayout>
        } />
        <Route path="/articles" element={
          <PublicLayout><Articles /></PublicLayout>
        } />
        <Route path="/articles/:slug" element={
          <PublicLayout><ArticleDetail /></PublicLayout>
        } />
        <Route path="/resources" element={
          <PublicLayout><Resources /></PublicLayout>
        } />
        <Route path="/about" element={
          <PublicLayout><About /></PublicLayout>
        } />
        <Route path="/newsletter" element={
          <PublicLayout><Newsletter /></PublicLayout>
        } />

        {/* Admin routes */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard"   element={<AdminDashboard />} />
          <Route path="articles"    element={<ArticleManager />} />
          <Route path="subscribers" element={<SubscriberManager />} />
          <Route path="settings"    element={<AdminSettings />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={
          <PublicLayout>
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center py-20">
                <div className="text-8xl mb-4">🔍</div>
                <h1 className="font-bold text-navy-900 dark:text-white text-3xl mb-3">Page not found</h1>
                <p className="text-steel-500 dark:text-steel-400 mb-6">The page you're looking for doesn't exist.</p>
                <a href="/" className="btn btn-primary px-6 py-3 rounded-xl">Go Home</a>
              </div>
            </div>
          </PublicLayout>
        } />
      </Routes>
    </BrowserRouter>
  )
}
