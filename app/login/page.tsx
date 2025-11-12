"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Mail, Lock, User } from "lucide-react"
import Navbar from "@/components/navbar"

export default function LoginPage() {
  const [role, setRole] = useState<"user" | "owner">("user")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulasi API call
    setTimeout(() => {
      setLoading(false)
      // Redirect based on role
      if (role === "user") {
        window.location.href = "/dashboard/user"
      } else {
        window.location.href = "/dashboard/owner"
      }
    }, 1000)
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] py-12 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Card */}
          <div className="bg-background rounded-2xl shadow-lg border border-border p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">KH</span>
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-2">Masuk ke Kos Hunter</h1>
              <p className="text-muted-foreground">Temukan kos impianmu sekarang</p>
            </div>

            {/* Role Selector */}
            <div className="flex gap-3 mb-8">
              <button
                onClick={() => setRole("user")}
                className={`flex-1 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  role === "user" ? "bg-primary text-white shadow-lg" : "bg-muted text-muted-foreground hover:bg-border"
                }`}
              >
                <User size={18} className="inline mr-2" />
                Pencari Kos
              </button>
              <button
                onClick={() => setRole("owner")}
                className={`flex-1 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  role === "owner"
                    ? "bg-primary text-white shadow-lg"
                    : "bg-muted text-muted-foreground hover:bg-border"
                }`}
              >
                <User size={18} className="inline mr-2" />
                Pemilik Kos
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-3.5 text-muted-foreground" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-input focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-3.5 text-muted-foreground" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-input focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                </div>
              </div>

              {/* Remember & Forgot */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-border" />
                  <span className="text-muted-foreground">Ingat saya</span>
                </label>
                <Link href="#" className="text-primary hover:text-primary-dark">
                  Lupa password?
                </Link>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Memproses..." : "Masuk"}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-background text-muted-foreground">atau</span>
              </div>
            </div>

            {/* Register Link */}
            <p className="text-center text-muted-foreground">
              Belum punya akun?{" "}
              <Link href="/register" className="text-primary font-semibold hover:text-primary-dark">
                Daftar sekarang
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
