"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Mail, Lock, User, Phone } from "lucide-react"
import Navbar from "@/components/navbar"

export default function RegisterPage() {
  const [role, setRole] = useState<"user" | "owner">("user")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      alert("Password tidak cocok!")
      return
    }
    setLoading(true)
    // Simulasi API call
    setTimeout(() => {
      setLoading(false)
      window.location.href = "/login"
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
              <h1 className="text-2xl font-bold text-foreground mb-2">Daftar di Kos Hunter</h1>
              <p className="text-muted-foreground">Buat akun baru untuk memulai</p>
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
            <form onSubmit={handleRegister} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Nama Lengkap</label>
                <div className="relative">
                  <User size={18} className="absolute left-3 top-3.5 text-muted-foreground" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Nama Anda"
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-input focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-3.5 text-muted-foreground" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="nama@email.com"
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-input focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Nomor Telepon</label>
                <div className="relative">
                  <Phone size={18} className="absolute left-3 top-3.5 text-muted-foreground" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+62 812-3456-7890"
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
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-input focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Konfirmasi Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-3.5 text-muted-foreground" />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-input focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                </div>
              </div>

              {/* Terms */}
              <label className="flex items-start gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-border mt-1" required />
                <span className="text-sm text-muted-foreground">
                  Saya setuju dengan{" "}
                  <Link href="#" className="text-primary hover:text-primary-dark">
                    Syarat & Ketentuan
                  </Link>
                </span>
              </label>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Memproses..." : "Daftar"}
              </button>
            </form>

            {/* Login Link */}
            <p className="text-center text-muted-foreground mt-6">
              Sudah punya akun?{" "}
              <Link href="/login" className="text-primary font-semibold hover:text-primary-dark">
                Masuk di sini
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
