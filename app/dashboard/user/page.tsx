"use client"
import { motion } from "framer-motion"
import Link from "next/link"
import UserDashboardLayout from "@/components/dashboard/user-dashboard-layout"
import { MapPin, CheckCircle, Clock, XCircle } from "lucide-react"

const bookingHistory = [
  {
    id: 1,
    bookingId: "BK-2025-001234",
    kosName: "Kos Nyaman Putra",
    location: "Jl. Merdeka No. 123, Malang",
    checkIn: "2025-02-01",
    duration: 3,
    totalPrice: 4500000,
    status: "Diterima",
    bookingDate: "2025-01-30",
  },
  {
    id: 2,
    bookingId: "BK-2025-001233",
    kosName: "Kos Putri Asri",
    location: "Jl. Ahmad Yani No. 45, Malang",
    checkIn: "2025-01-15",
    duration: 6,
    totalPrice: 10800000,
    status: "Menunggu",
    bookingDate: "2025-01-10",
  },
  {
    id: 3,
    bookingId: "BK-2025-001232",
    kosName: "Kos Campur Modern",
    location: "Jl. Diponegoro No. 78, Malang",
    checkIn: "2024-12-01",
    duration: 12,
    totalPrice: 24000000,
    status: "Ditolak",
    bookingDate: "2024-11-25",
  },
]

const statusConfig = {
  Diterima: { icon: CheckCircle, color: "text-success", bg: "bg-success bg-opacity-10" },
  Menunggu: { icon: Clock, color: "text-warning", bg: "bg-warning bg-opacity-10" },
  Ditolak: { icon: XCircle, color: "text-error", bg: "bg-error bg-opacity-10" },
}

export default function UserDashboardPage() {
  return (
    <UserDashboardLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Riwayat Booking</h1>
          <p className="text-muted-foreground">Kelola dan lihat semua pemesanan kos Anda</p>
        </div>

        {/* Booking List */}
        <div className="space-y-4">
          {bookingHistory.map((booking, index) => {
            const statusConfig_ = statusConfig[booking.status as keyof typeof statusConfig]
            const StatusIcon = statusConfig_.icon

            return (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-background rounded-xl border border-border p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  {/* Left Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-bold text-foreground mb-1">{booking.kosName}</h3>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <MapPin size={14} />
                          {booking.location}
                        </p>
                      </div>
                      <div
                        className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 ${statusConfig_.bg} ${statusConfig_.color}`}
                      >
                        <StatusIcon size={16} />
                        {booking.status}
                      </div>
                    </div>

                    {/* Details */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Nomor Booking</p>
                        <p className="font-semibold text-foreground">{booking.bookingId}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Check-in</p>
                        <p className="font-semibold text-foreground">
                          {new Date(booking.checkIn).toLocaleDateString("id-ID")}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Durasi</p>
                        <p className="font-semibold text-foreground">{booking.duration} bulan</p>
                      </div>
                    </div>
                  </div>

                  {/* Right Content */}
                  <div className="flex flex-col items-end gap-3">
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground mb-1">Total Pembayaran</p>
                      <p className="text-2xl font-bold text-primary">
                        Rp {(booking.totalPrice / 1000000).toFixed(1)}jt
                      </p>
                    </div>
                    <Link
                      href={`/booking/confirmation/${booking.id}`}
                      className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors text-sm font-semibold"
                    >
                      Lihat Detail
                    </Link>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Empty State */}
        {bookingHistory.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
            <p className="text-lg text-muted-foreground mb-4">Anda belum memiliki pemesanan</p>
            <Link
              href="/kos"
              className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-semibold"
            >
              Cari Kos Sekarang
            </Link>
          </motion.div>
        )}
      </motion.div>
    </UserDashboardLayout>
  )
}
