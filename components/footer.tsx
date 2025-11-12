"use client"

import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"
import { motion } from "framer-motion"

export default function Footer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <footer className="bg-foreground text-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8"
        >
          {/* Brand */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">KH</span>
              </div>
              <span className="font-bold text-lg">Kos Hunter</span>
            </div>
            <p className="text-gray-300 text-sm">Platform terpercaya untuk mencari dan memesan kos impianmu.</p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4">Menu</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              {[
                { label: "Home", href: "/" },
                { label: "Daftar Kos", href: "/kos" },
                { label: "Login", href: "/login" },
                { label: "Register", href: "/register" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors duration-300 inline-block relative group"
                  >
                    {item.label}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4">Hubungi Kami</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-center gap-2 hover:text-white transition-colors duration-300 cursor-pointer">
                <Phone size={16} />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors duration-300 cursor-pointer">
                <Mail size={16} />
                <span>info@koshunter.com</span>
              </li>
              <li className="flex items-start gap-2 hover:text-white transition-colors duration-300 cursor-pointer">
                <MapPin size={16} className="mt-0.5" />
                <span>Malang, Jawa Timur</span>
              </li>
            </ul>
          </motion.div>

          {/* Social */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4">Ikuti Kami</h4>
            <div className="flex gap-4">
              {["f", "ig", "tw"].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center hover:bg-primary-dark transition-colors duration-300 font-semibold"
                >
                  {social}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-gray-700 pt-8 text-center text-sm text-gray-300"
        >
          <p>&copy; 2025 Kos Hunter. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  )
}
