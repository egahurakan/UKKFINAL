"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { CheckCircle, Download, Printer, MapPin, Calendar, DollarSign } from "lucide-react"

export default function BookingConfirmationPage({ params }: { params: { id: string } }) {
  const bookingData = {
    bookingId: "BK-2025-001234",
    kosName: "Kos Nyaman Putra",
    location: "Jl. Merdeka No. 123, Malang",
    checkIn: "2025-02-01",
    duration: 3,
    pricePerMonth: 1500000,
    totalPrice: 4500000,
    status: "Menunggu Konfirmasi",
    bookingDate: "2025-01-30",
  }

  const handlePrint = () => {
    window.print()
  }

  const handleDownloadPDF = () => {
    // Simulasi download PDF
    alert("PDF akan diunduh...")
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="py-12 md:py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-background rounded-2xl shadow-lg border border-border p-8"
          >
            {/* Success Header */}
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex justify-center mb-4"
              >
                <CheckCircle size={64} className="text-success" />
              </motion.div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Pemesanan Berhasil!</h1>
              <p className="text-muted-foreground">Terima kasih telah memesan kos di Kos Hunter</p>
            </div>

            {/* Booking ID */}
            <div className="bg-muted rounded-lg p-4 mb-8 text-center">
              <p className="text-sm text-muted-foreground mb-1">Nomor Pemesanan</p>
              <p className="text-2xl font-bold text-primary">{bookingData.bookingId}</p>
            </div>

            {/* Booking Details */}
            <div className="space-y-4 mb-8">
              <div className="border border-border rounded-lg p-4">
                <h3 className="font-semibold text-foreground mb-4">Detail Pemesanan</h3>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin size={20} className="text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Nama Kos</p>
                      <p className="font-semibold text-foreground">{bookingData.kosName}</p>
                      <p className="text-sm text-muted-foreground">{bookingData.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar size={20} className="text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Tanggal Check-in</p>
                      <p className="font-semibold text-foreground">
                        {new Date(bookingData.checkIn).toLocaleDateString("id-ID", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <DollarSign size={20} className="text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Durasi & Harga</p>
                      <p className="font-semibold text-foreground">
                        {bookingData.duration} bulan × Rp {(bookingData.pricePerMonth / 1000000).toFixed(1)}jt
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Price Summary */}
              <div className="bg-primary-light rounded-lg p-4">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-foreground">Subtotal</span>
                  <span className="font-semibold">Rp {(bookingData.totalPrice / 1000000).toFixed(1)}jt</span>
                </div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-foreground">Biaya Admin</span>
                  <span className="font-semibold">Rp 0</span>
                </div>
                <div className="border-t border-primary pt-3 flex justify-between items-center">
                  <span className="font-bold text-foreground">Total Pembayaran</span>
                  <span className="font-bold text-primary text-xl">
                    Rp {(bookingData.totalPrice / 1000000).toFixed(1)}jt
                  </span>
                </div>
              </div>

              {/* Status */}
              <div className="bg-warning bg-opacity-10 border border-warning rounded-lg p-4">
                <p className="text-sm text-warning font-semibold">Status: {bookingData.status}</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Pemilik kos akan mengkonfirmasi pemesanan Anda dalam 24 jam
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <button
                onClick={handlePrint}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary-light transition-colors font-semibold"
              >
                <Printer size={18} />
                Cetak Nota
              </button>
              <button
                onClick={handleDownloadPDF}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-semibold"
              >
                <Download size={18} />
                Download PDF
              </button>
            </div>

            {/* Next Steps */}
            <div className="bg-muted rounded-lg p-6 mb-8">
              <h3 className="font-semibold text-foreground mb-4">Langkah Selanjutnya</h3>
              <ol className="space-y-3 text-sm">
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                    1
                  </span>
                  <span className="text-foreground">Tunggu konfirmasi dari pemilik kos</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                    2
                  </span>
                  <span className="text-foreground">Lakukan pembayaran sesuai instruksi</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                    3
                  </span>
                  <span className="text-foreground">Selesai! Siap untuk check-in</span>
                </li>
              </ol>
            </div>

            {/* Navigation Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/kos"
                className="flex-1 text-center px-6 py-3 border border-border text-foreground rounded-lg hover:bg-muted transition-colors font-semibold"
              >
                Lanjut Cari Kos
              </Link>
              <Link
                href="/dashboard/user"
                className="flex-1 text-center px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-semibold"
              >
                Lihat Riwayat Booking
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
