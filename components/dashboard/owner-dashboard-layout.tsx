"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Menu, X, LogOut, Building2, Zap, ShoppingCart, BarChart3, User } from "lucide-react"

interface OwnerDashboardLayoutProps {
  children: React.ReactNode
}

export default function OwnerDashboardLayout({ children }: OwnerDashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const menuItems = [
    { label: "Data Kos", href: "/dashboard/owner", icon: Building2 },
    { label: "Data Fasilitas", href: "/dashboard/owner/facilities", icon: Zap },
    { label: "Pemesanan", href: "/dashboard/owner/bookings", icon: ShoppingCart },
    { label: "Histori Transaksi", href: "/dashboard/owner/transactions", icon: BarChart3 },
    { label: "Profil", href: "/dashboard/owner/profile", icon: User },
  ]

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: sidebarOpen ? 0 : -300 }}
        transition={{ duration: 0.3 }}
        className="fixed md:static md:translate-x-0 z-40 w-64 h-screen bg-foreground text-white flex flex-col"
      >
        {/* Logo */}
        <div className="p-6 border-b border-gray-700">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">KH</span>
            </div>
            <span className="font-bold text-lg">Kos Hunter</span>
          </Link>
        </div>

        {/* Menu */}
        <nav className="flex-1 p-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors"
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        {/* Logout */}
        <div className="p-6 border-t border-gray-700">
          <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-error rounded-lg hover:bg-opacity-90 transition-colors font-semibold">
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="bg-background border-b border-border px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-semibold text-foreground">Budi Santoso</p>
              <p className="text-sm text-muted-foreground">Pemilik Kos</p>
            </div>
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold">
              BS
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">{children}</div>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-30" onClick={() => setSidebarOpen(false)} />
      )}
    </div>
  )
}
