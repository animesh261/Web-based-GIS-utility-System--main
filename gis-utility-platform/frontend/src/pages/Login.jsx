import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Login() {
  const [isLoading, setIsLoading] = useState(false)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  }

  const buttonVariants = {
    initial: { scale: 1 },
    hover: { scale: 1.02 },
    tap: { scale: 0.98 }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4 sm:p-6">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-0 left-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
        animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, delay: 1 }}
      />

      <motion.div
        className="relative max-w-md w-full"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 p-6 sm:p-8 md:p-10"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="mb-8 text-center">
            <motion.h1
              className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-brand-400 to-blue-400 bg-clip-text text-transparent mb-2"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Welcome Back
            </motion.h1>
            <p className="text-slate-300 text-sm sm:text-base">Sign in to your account</p>
          </motion.div>

          <form className="space-y-5 sm:space-y-6" onSubmit={handleSubmit}>
            {/* Email Input */}
            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-slate-200 mb-2">Email</label>
              <motion.input
                whileFocus={{ scale: 1.02 }}
                className="w-full px-4 sm:px-5 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition duration-200"
                placeholder="you@example.com"
                type="email"
                required
              />
            </motion.div>

            {/* Password Input */}
            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-slate-200 mb-2">Password</label>
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="password"
                className="w-full px-4 sm:px-5 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition duration-200"
                placeholder="••••••••"
                required
              />
            </motion.div>

            {/* Sign In Button */}
            <motion.button
              variants={itemVariants}
              type="submit"
              whileHover="hover"
              whileTap="tap"
              initial="initial"
              animate="initial"
              className="relative w-full bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 text-white font-semibold py-3 sm:py-3.5 rounded-lg transition duration-200 overflow-hidden group mt-6 sm:mt-8"
              disabled={isLoading}
            >
              <motion.div
                className="absolute inset-0 bg-white/20"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.5 }}
              />
              <motion.span
                className="relative flex items-center justify-center gap-2"
                animate={{ opacity: isLoading ? 0 : 1 }}
              >
                {isLoading ? "Signing in..." : "Sign in"}
              </motion.span>
              {isLoading && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                </motion.div>
              )}
            </motion.button>
          </form>

          {/* Footer */}
          <motion.div variants={itemVariants} className="mt-6 sm:mt-8 text-center">
            <p className="text-slate-400 text-xs sm:text-sm">
              Don't have an account?{' '}
              <motion.a
                href="#"
                className="text-brand-400 hover:text-brand-300 font-semibold transition"
                whileHover={{ x: 2 }}
              >
                Sign up
              </motion.a>
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}

