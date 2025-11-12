"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { MapPin, Star, Wifi, Tv, Sofa, Wind, Send } from "lucide-react"

const kosDetail = {
  id: 1,
  name: "Kos Nyaman Putra",
  location: "Jl. Merdeka No. 123, Malang",
  price: 1500000,
  gender: "Putra",
  rating: 4.8,
  reviews: 124,
  image: "/dormitory-room-for-male-students.jpg",
  description:
    "Kos yang nyaman dan strategis dengan fasilitas lengkap. Cocok untuk mahasiswa dan pekerja muda yang mencari tempat tinggal berkualitas dengan harga terjangkau.",
  facilities: [
    { icon: Wifi, name: "WiFi Gratis" },
    { icon: Tv, name: "TV Kabel" },
    { icon: Sofa, name: "Ruang Tamu" },
    { icon: Wind, name: "AC" },
  ],
  comments: [
    {
      id: 1,
      author: "Ahmad Rizki",
      role: "user",
      rating: 5,
      text: "Kos yang sangat nyaman dan bersih. Pemilik sangat responsif dan membantu.",
      date: "2 hari lalu",
      replies: [
        {
          id: 1,
          author: "Pemilik Kos",
          role: "owner",
          text: "Terima kasih atas ulasan positifnya! Kami senang Anda puas dengan layanan kami.",
          date: "1 hari lalu",
        },
      ],
    },
    {
      id: 2,
      author: "Budi Santoso",
      role: "user",
      rating: 4,
      text: "Lokasi strategis, dekat dengan kampus. Hanya saja air kadang kurang deras.",
      date: "1 minggu lalu",
      replies: [],
    },
  ],
}

export default function KosDetailPage({ params }: { params: { id: string } }) {
  const [newComment, setNewComment] = useState("")
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [bookingData, setBookingData] = useState({
    checkIn: "",
    duration: 1,
  })

  const handleBooking = () => {
    // Redirect to booking confirmation
    window.location.href = `/booking/confirmation/${kosDetail.id}`
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative h-96 md:h-[500px] overflow-hidden bg-muted"
      >
        <Image src={kosDetail.image || "/placeholder.svg"} alt={kosDetail.name} fill className="object-cover" />
      </motion.div>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              {/* Header */}
              <div className="mb-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{kosDetail.name}</h1>
                    <div className="flex items-center gap-2 text-muted-foreground mb-4">
                      <MapPin size={18} />
                      <span>{kosDetail.location}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-primary mb-2">
                      Rp {(kosDetail.price / 1000000).toFixed(1)}jt
                    </p>
                    <p className="text-sm text-muted-foreground">per bulan</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Star size={20} className="fill-warning text-warning" />
                    <span className="font-bold text-lg">{kosDetail.rating}</span>
                  </div>
                  <span className="text-muted-foreground">({kosDetail.reviews} ulasan)</span>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">Tentang Kos</h2>
                <p className="text-muted-foreground leading-relaxed">{kosDetail.description}</p>
              </div>

              {/* Facilities */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">Fasilitas</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {kosDetail.facilities.map((facility, index) => {
                    const Icon = facility.icon
                    return (
                      <motion.div
                        key={index}
                        whileHover={{ y: -4 }}
                        className="p-4 bg-muted rounded-xl text-center hover:shadow-md transition-shadow"
                      >
                        <Icon size={24} className="text-primary mx-auto mb-2" />
                        <p className="text-sm font-semibold text-foreground">{facility.name}</p>
                      </motion.div>
                    )
                  })}
                </div>
              </div>

              {/* Comments Section */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">Ulasan & Komentar</h2>

                {/* Add Comment */}
                <div className="bg-muted rounded-xl p-6 mb-8">
                  <h3 className="font-semibold text-foreground mb-4">Tambah Komentar</h3>
                  <div className="flex gap-3">
                    <textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Bagikan pengalaman Anda tentang kos ini..."
                      className="flex-1 px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                      rows={3}
                    />
                    <button className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors self-end">
                      <Send size={18} />
                    </button>
                  </div>
                </div>

                {/* Comments List */}
                <div className="space-y-6">
                  {kosDetail.comments.map((comment) => (
                    <motion.div
                      key={comment.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      viewport={{ once: true }}
                      className="border border-border rounded-xl p-6"
                    >
                      {/* Comment Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="font-semibold text-foreground">{comment.author}</p>
                          <p className="text-sm text-muted-foreground">{comment.date}</p>
                        </div>
                        <div className="flex gap-1">
                          {[...Array(comment.rating)].map((_, i) => (
                            <Star key={i} size={16} className="fill-warning text-warning" />
                          ))}
                        </div>
                      </div>

                      {/* Comment Text */}
                      <p className="text-foreground mb-4">{comment.text}</p>

                      {/* Replies */}
                      {comment.replies.length > 0 && (
                        <div className="mt-4 pl-4 border-l-2 border-primary space-y-4">
                          {comment.replies.map((reply) => (
                            <div key={reply.id}>
                              <p className="font-semibold text-foreground text-sm mb-1">{reply.author}</p>
                              <p className="text-sm text-muted-foreground mb-2">{reply.date}</p>
                              <p className="text-sm text-foreground">{reply.text}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Sidebar - Booking Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1"
            >
              <div className="bg-background rounded-2xl shadow-lg border border-border p-6 sticky top-20">
                <h3 className="text-xl font-bold text-foreground mb-6">Pesan Sekarang</h3>

                {/* Booking Form */}
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Tanggal Check-in</label>
                    <input
                      type="date"
                      value={bookingData.checkIn}
                      onChange={(e) => setBookingData({ ...bookingData, checkIn: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-input focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Durasi (bulan)</label>
                    <select
                      value={bookingData.duration}
                      onChange={(e) => setBookingData({ ...bookingData, duration: Number.parseInt(e.target.value) })}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-input focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      {[1, 2, 3, 6, 12].map((month) => (
                        <option key={month} value={month}>
                          {month} bulan
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Price Summary */}
                <div className="bg-muted rounded-lg p-4 mb-6 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Harga per bulan</span>
                    <span className="font-semibold">Rp {(kosDetail.price / 1000000).toFixed(1)}jt</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Durasi</span>
                    <span className="font-semibold">{bookingData.duration} bulan</span>
                  </div>
                  <div className="border-t border-border pt-2 flex justify-between">
                    <span className="font-semibold text-foreground">Total</span>
                    <span className="font-bold text-primary text-lg">
                      Rp {((kosDetail.price * bookingData.duration) / 1000000).toFixed(1)}jt
                    </span>
                  </div>
                </div>

                {/* Booking Button */}
                <button
                  onClick={handleBooking}
                  className="w-full py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-all duration-300 font-semibold shadow-lg hover:shadow-xl"
                >
                  Booking Sekarang
                </button>

                {/* Info */}
                <p className="text-xs text-muted-foreground text-center mt-4">
                  Anda tidak akan dikenakan biaya sampai konfirmasi
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
