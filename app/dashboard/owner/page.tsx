"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import OwnerDashboardLayout from "@/components/dashboard/owner-dashboard-layout"
import { Plus, Edit, Trash2, Eye } from "lucide-react"

const kosData = [
  {
    id: 1,
    name: "Kos Nyaman Putra",
    location: "Jl. Merdeka No. 123, Malang",
    price: 1500000,
    gender: "Putra",
    rooms: 12,
    occupied: 8,
  },
  {
    id: 2,
    name: "Kos Putri Asri",
    location: "Jl. Ahmad Yani No. 45, Malang",
    price: 1800000,
    gender: "Putri",
    rooms: 15,
    occupied: 12,
  },
]

export default function OwnerDashboardPage() {
  const [showModal, setShowModal] = useState(false)
  const [editingKos, setEditingKos] = useState<(typeof kosData)[0] | null>(null)

  const handleEdit = (kos: (typeof kosData)[0]) => {
    setEditingKos(kos)
    setShowModal(true)
  }

  const handleDelete = (id: number) => {
    if (confirm("Apakah Anda yakin ingin menghapus kos ini?")) {
      // Delete logic
    }
  }

  return (
    <OwnerDashboardLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Data Kos</h1>
            <p className="text-muted-foreground">Kelola data kos Anda</p>
          </div>
          <button
            onClick={() => {
              setEditingKos(null)
              setShowModal(true)
            }}
            className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-semibold"
          >
            <Plus size={20} />
            Tambah Kos
          </button>
        </div>

        {/* Table */}
        <div className="bg-background rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted border-b border-border">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Nama Kos</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Lokasi</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Harga</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Jenis</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Kamar</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {kosData.map((kos, index) => (
                  <motion.tr
                    key={kos.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="border-b border-border hover:bg-muted transition-colors"
                  >
                    <td className="px-6 py-4 font-semibold text-foreground">{kos.name}</td>
                    <td className="px-6 py-4 text-muted-foreground text-sm">{kos.location}</td>
                    <td className="px-6 py-4 font-semibold text-primary">Rp {(kos.price / 1000000).toFixed(1)}jt</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-primary-light text-primary rounded-full text-sm font-semibold">
                        {kos.gender}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className="font-semibold">{kos.occupied}</span>
                      <span className="text-muted-foreground">/{kos.rooms}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                          <Eye size={18} className="text-primary" />
                        </button>
                        <button
                          onClick={() => handleEdit(kos)}
                          className="p-2 hover:bg-muted rounded-lg transition-colors"
                        >
                          <Edit size={18} className="text-warning" />
                        </button>
                        <button
                          onClick={() => handleDelete(kos.id)}
                          className="p-2 hover:bg-muted rounded-lg transition-colors"
                        >
                          <Trash2 size={18} className="text-error" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal */}
        {showModal && (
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
              <h2 className="text-2xl font-bold text-foreground mb-6">{editingKos ? "Edit Kos" : "Tambah Kos Baru"}</h2>

              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Nama Kos</label>
                  <input
                    type="text"
                    defaultValue={editingKos?.name}
                    placeholder="Nama kos"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-input focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Lokasi</label>
                  <input
                    type="text"
                    defaultValue={editingKos?.location}
                    placeholder="Lokasi kos"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-input focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Harga per Bulan</label>
                  <input
                    type="number"
                    defaultValue={editingKos?.price}
                    placeholder="Harga"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-input focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Jenis Kamar</label>
                  <select
                    defaultValue={editingKos?.gender}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-input focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="Putra">Putra</option>
                    <option value="Putri">Putri</option>
                    <option value="Campur">Campur</option>
                  </select>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-4 py-3 border border-border text-foreground rounded-lg hover:bg-muted transition-colors font-semibold"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-semibold"
                  >
                    Simpan
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </OwnerDashboardLayout>
  )
}
