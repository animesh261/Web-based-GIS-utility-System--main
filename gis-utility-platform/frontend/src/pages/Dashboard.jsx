import { motion } from 'framer-motion'
import { ArrowUpRight, TrendingUp, Users, AlertCircle, Zap } from 'lucide-react'

const Card = ({ title, value, trend, icon: Icon, delay = 0, color = 'blue' }) => {
  const colorClasses = {
    blue: 'from-blue-500/10 to-blue-600/5 border-blue-200/30',
    emerald: 'from-emerald-500/10 to-emerald-600/5 border-emerald-200/30',
    purple: 'from-purple-500/10 to-purple-600/5 border-purple-200/30',
    amber: 'from-amber-500/10 to-amber-600/5 border-amber-200/30'
  }

  const iconColors = {
    blue: 'text-blue-600',
    emerald: 'text-emerald-600',
    purple: 'text-purple-600',
    amber: 'text-amber-600'
  }

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay, duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className={`bg-gradient-to-br ${colorClasses[color]} backdrop-blur-sm border rounded-2xl p-5 sm:p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer group`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-xs sm:text-sm font-medium text-slate-600 uppercase tracking-wide">{title}</p>
          <div className="flex items-baseline gap-2 mt-2 sm:mt-3">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900">{value}</h3>
            {trend && (
              <motion.span className="flex items-center gap-1 text-xs sm:text-sm font-semibold text-emerald-600 bg-emerald-50 px-2 sm:px-3 py-1 rounded-full"
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <ArrowUpRight size={14} />
                {trend}
              </motion.span>
            )}
          </div>
        </div>
        <motion.div
          className={`${iconColors[color]} opacity-20 group-hover:opacity-40 transition-opacity`}
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Icon size={32} />
        </motion.div>
      </div>
    </motion.div>
  )
}

const ChartCard = ({ title, children, delay = 0 }) => (
  <motion.div
    initial={{ y: 20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ delay, duration: 0.5, ease: "easeOut" }}
    className="bg-white border border-slate-200/50 rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
  >
    <div className="mb-6">
      <h3 className="text-base sm:text-lg font-bold text-slate-900">{title}</h3>
    </div>
    <div className="w-full">
      {children}
    </div>
  </motion.div>
)

const WelcomeBanner = () => (
  <motion.div
    initial={{ y: 20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.6 }}
    className="relative bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500 rounded-2xl p-6 sm:p-8 lg:p-10 text-white overflow-hidden shadow-xl"
  >
    {/* Animated background elements */}
    <motion.div
      className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"
      animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
      transition={{ duration: 6, repeat: Infinity }}
    />
    <motion.div
      className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-2xl"
      animate={{ x: [0, -15, 0], y: [0, 15, 0] }}
      transition={{ duration: 8, repeat: Infinity }}
    />

    <div className="relative z-10">
      <motion.h2
        className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 sm:mb-3"
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Welcome to your dashboard!
      </motion.h2>
      <p className="text-sm sm:text-base text-white/90 mb-4 sm:mb-6 max-w-2xl leading-relaxed">
        This is your admin dashboard designed to reflect an overview of the most important metrics for the team. Please add comments on what you want changed.
      </p>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-white/20 hover:bg-white/30 text-white font-semibold py-2 sm:py-2.5 px-4 sm:px-6 rounded-lg backdrop-blur-sm border border-white/30 transition duration-200 text-sm sm:text-base"
      >
        Learn more →
      </motion.button>
    </div>
  </motion.div>
)

const StatChart = ({ title, percentage, color = 'purple' }) => {
  const colorMap = {
    purple: 'from-purple-600 to-purple-400',
    cyan: 'from-cyan-600 to-cyan-400',
    pink: 'from-pink-600 to-pink-400'
  }

  return (
    <div>
      <p className="text-xs uppercase font-semibold text-slate-500 mb-2">{title}</p>
      <p className="text-2xl font-bold text-slate-900 mb-3">{percentage}</p>
      <motion.div
        className="h-1 bg-slate-200 rounded-full overflow-hidden"
        initial={{ width: 0 }}
        animate={{ width: '100%' }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <motion.div
          className={`h-full bg-gradient-to-r ${colorMap[color]} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.5, delay: 0.3 }}
        />
      </motion.div>
    </div>
  )
}

const CircleChart = () => (
  <div className="h-48 sm:h-56 lg:h-64 flex items-center justify-center">
    <div className="relative w-32 h-32 sm:w-40 sm:h-40">
      <svg viewBox="0 0 120 120" className="w-full h-full transform -rotate-90">
        <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" strokeWidth="8" />
        <motion.circle
          cx="60"
          cy="60"
          r="50"
          fill="none"
          stroke="#ec4899"
          strokeWidth="8"
          strokeDasharray="157 314"
          strokeLinecap="round"
          animate={{ strokeDashoffset: [0, -314] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xs uppercase text-slate-500 font-semibold">1,200</p>
          <p className="text-sm font-bold text-slate-900">50%</p>
        </div>
      </div>
    </div>
  </div>
)

export default function Dashboard() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  return (
    <motion.div
      className="space-y-6 sm:space-y-8 p-4 sm:p-6 bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Welcome Banner */}
      <WelcomeBanner />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <Card
          title="Open Complaints"
          value="12"
          trend="↑ 11% Since yesterday"
          icon={AlertCircle}
          delay={0}
          color="purple"
        />
        <Card
          title="SLA Breaches Today"
          value="1"
          trend="↓ 8% vs last week"
          icon={TrendingUp}
          delay={0.1}
          color="amber"
        />
        <Card
          title="Avg Response (7d)"
          value="48m"
          trend="↑ 5% improvement"
          icon={Zap}
          delay={0.2}
          color="emerald"
        />
        <Card
          title="Worker Utilization"
          value="72%"
          trend="↑ 3% Since yesterday"
          icon={Users}
          delay={0.3}
          color="blue"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard title="Chart Title" delay={0.4}>
          <div className="space-y-4">
            <StatChart title="Chart Title" percentage="2,643" color="purple" />
            <StatChart title="Chart Title" percentage="2,643" color="cyan" />
            <StatChart title="Chart Title" percentage="2,643" color="pink" />
          </div>
        </ChartCard>

        <ChartCard title="Chart Title" delay={0.5}>
          <div className="space-y-4">
            <StatChart title="Chart Title" percentage="2,643" color="purple" />
            <StatChart title="Chart Title" percentage="2,643" color="cyan" />
            <StatChart title="Chart Title" percentage="2,643" color="pink" />
          </div>
        </ChartCard>

        <ChartCard title="Chart Title" delay={0.6}>
          <div className="space-y-4">
            <StatChart title="Chart Title" percentage="2,643" color="purple" />
            <StatChart title="Chart Title" percentage="2,643" color="cyan" />
            <StatChart title="Chart Title" percentage="2,643" color="pink" />
          </div>
        </ChartCard>
      </div>

      {/* Bottom Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Chart Title" delay={0.7}>
          <div className="h-48 sm:h-56 lg:h-64 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl flex items-end justify-around p-4 sm:p-6">
            {[65, 45, 75, 85, 55, 70, 80, 75].map((height, i) => (
              <motion.div
                key={i}
                className="flex gap-2 sm:gap-3"
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 0.8, delay: 0.1 + i * 0.05 }}
              >
                <div className="w-6 sm:w-7 bg-gradient-to-t from-purple-600 to-purple-400 rounded-t-lg shadow-md" />
                <div className="w-6 sm:w-7 bg-gradient-to-t from-emerald-400 to-emerald-300 rounded-t-lg shadow-md" />
              </motion.div>
            ))}
          </div>
        </ChartCard>

        <ChartCard title="Chart Title" delay={0.8}>
          <CircleChart />
        </ChartCard>
      </div>
    </motion.div>
  )
}

