"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import OwnerDashboardLayout from "@/components/dashboard/owner-dashboard-layout"
import { CheckCircle, XCircle, Clock } from "lucide-react"

const bookings = [
  {
    id: 1,
    bookingId: "BK-2025-001234",
    userName: "Ahmad Rizki",
    kosName: "Kos Nyaman Putra",
    checkIn: "2025-02-01",
    duration: 3,
    totalPrice: 4500000,
    status: "Menunggu",
    bookingDate: "2025-01-30",
  },
  {
    id: 2,
    bookingId: "BK-2025-001233",
    userName: "Budi Santoso",
    kosName: "Kos Nyaman Putra",
    checkIn: "2025-01-15",
    duration: 6,
    totalPrice: 9000000,
    status: "Diterima",
    bookingDate: "2025-01-10",
  },
  {
    id: 3,
    bookingId: "BK-2025-001232",
    userName: "Citra Dewi",
    kosName: "Kos Nyaman Putra",
    checkIn: "2024-12-01",
    duration: 12,
    totalPrice: 18000000,
    status: "Ditolak",
    bookingDate: "2024-11-25",
  },
]

const statusConfig = {
  Diterima: { icon: CheckCircle, color: "text-success", bg: "bg-success bg-opacity-10" },
  Menunggu: { icon: Clock, color: "text-warning", bg: "bg-warning bg-opacity-10" },
  Ditolak: { icon: XCircle, color: "text-error", bg: "bg-error bg-opacity-10" },
}

export default function BookingsPage() {
  const [selectedBooking, setSelectedBooking] = useState<(typeof bookings)[0] | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [newStatus, setNewStatus] = useState("")

  const handleStatusChange = (booking: (typeof bookings)[0]) => {
    setSelectedBooking(booking)
    setNewStatus(booking.status)
    setShowModal(true)
  }

  const handleSaveStatus = () => {
    // Save status logic
    setShowModal(false)
  }

  return (
    <OwnerDashboardLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Pemesanan</h1>
          <p className="text-muted-foreground">Kelola pemesanan dari pengguna</p>
        </div>

        {/* Table */}
        <div className="bg-background rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted border-b border-border">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">No. Booking</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Nama Pengguna</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Check-in</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Total</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking, index) => {
                  const statusConfig_ = statusConfig[booking.status as keyof typeof statusConfig]
                  const StatusIcon = statusConfig_.icon

                  return (
                    <motion.tr
                      key={booking.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="border-b border-border hover:bg-muted transition-colors"
                    >
                      <td className="px-6 py-4 font-semibold text-foreground">{booking.bookingId}</td>
                      <td className="px-6 py-4 text-foreground">{booking.userName}</td>
                      <td className="px-6 py-4 text-muted-foreground text-sm">
                        {new Date(booking.checkIn).toLocaleDateString("id-ID")}
                      </td>
                      <td className="px-6 py-4 font-semibold text-primary">
                        Rp {(booking.totalPrice / 1000000).toFixed(1)}jt
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 w-fit ${statusConfig_.bg} ${statusConfig_.color}`}
                        >
                          <StatusIcon size={16} />
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleStatusChange(booking)}
                          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors text-sm font-semibold"
                        >
                          Ubah Status
                        </button>
                      </td>
                    </motion.tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal */}
        {showModal && selectedBooking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              className="bg-background rounded-2xl shadow-lg max-w-md w-full p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl font-bold text-foreground mb-6">Ubah Status Pemesanan</h2>

              <div className="mb-6">
                <p className="text-sm text-muted-foreground mb-2">Booking ID: {selectedBooking.bookingId}</p>
                <p className="font-semibold text-foreground">{selectedBooking.userName}</p>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-foreground mb-3">Status Baru</label>
                <div className="space-y-2">
                  {["Menunggu", "Diterima", "Ditolak"].map((status) => (
                    <label
                      key={status}
                      className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted transition-colors"
                    >
                      <input
                        type="radio"
                        name="status"
                        value={status}
                        checked={newStatus === status}
                        onChange={(e) => setNewStatus(e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="font-semibold text-foreground">{status}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-3 border border-border text-foreground rounded-lg hover:bg-muted transition-colors font-semibold"
                >
                  Batal
                </button>
                <button
                  onClick={handleSaveStatus}
                  className="flex-1 px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-semibold"
                >
                  Simpan
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </OwnerDashboardLayout>
  )
}
