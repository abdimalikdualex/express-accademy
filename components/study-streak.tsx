"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Flame, Calendar, Trophy, Zap } from "lucide-react"

export default function StudyStreak() {
  const currentStreak = 12
  const longestStreak = 28
  const weeklyGoal = 5
  const weeklyProgress = 4

  return (
    <section className="py-12 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            <span className="text-gradient-vibrant">Keep Your Streak Alive! 🔥</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Build a learning habit and maintain your study streak to unlock exclusive rewards
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <Card className="relative overflow-hidden border-2 border-purple-200 hover:border-purple-400 transition-all bg-gradient-to-br from-purple-50 to-pink-50">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10" />
              <CardHeader className="relative">
                <div className="flex items-center justify-between mb-2">
                  <Flame className="w-8 h-8 text-orange-500" />
                  <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white border-0">
                    Active
                  </Badge>
                </div>
                <CardTitle className="text-2xl font-bold text-purple-700">
                  {currentStreak} Days
                </CardTitle>
                <CardDescription>Current Streak</CardDescription>
              </CardHeader>
              <CardContent className="relative">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>Keep learning daily!</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <Card className="relative overflow-hidden border-2 border-pink-200 hover:border-pink-400 transition-all bg-gradient-to-br from-pink-50 to-orange-50">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-orange-500/10" />
              <CardHeader className="relative">
                <div className="flex items-center justify-between mb-2">
                  <Trophy className="w-8 h-8 text-pink-500" />
                  <Badge className="bg-gradient-to-r from-pink-500 to-rose-500 text-white border-0">
                    Best
                  </Badge>
                </div>
                <CardTitle className="text-2xl font-bold text-pink-700">
                  {longestStreak} Days
                </CardTitle>
                <CardDescription>Longest Streak</CardDescription>
              </CardHeader>
              <CardContent className="relative">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Zap className="w-4 h-4" />
                  <span>Your personal record!</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <Card className="relative overflow-hidden border-2 border-orange-200 hover:border-orange-400 transition-all bg-gradient-to-br from-orange-50 to-yellow-50">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-yellow-500/10" />
              <CardHeader className="relative">
                <div className="flex items-center justify-between mb-2">
                  <Calendar className="w-8 h-8 text-orange-500" />
                  <Badge className="bg-gradient-to-r from-orange-500 to-amber-500 text-white border-0">
                    {Math.round((weeklyProgress / weeklyGoal) * 100)}%
                  </Badge>
                </div>
                <CardTitle className="text-2xl font-bold text-orange-700">
                  {weeklyProgress}/{weeklyGoal}
                </CardTitle>
                <CardDescription>This Week</CardDescription>
              </CardHeader>
              <CardContent className="relative">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(weeklyProgress / weeklyGoal) * 100}%` }}
                    transition={{ duration: 1, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="h-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <Card className="relative overflow-hidden border-2 border-violet-200 hover:border-violet-400 transition-all bg-gradient-to-br from-violet-50 to-purple-50">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-purple-500/10" />
              <CardHeader className="relative">
                <div className="flex items-center justify-between mb-2">
                  <Zap className="w-8 h-8 text-violet-500" />
                  <Badge className="bg-gradient-to-r from-violet-500 to-purple-500 text-white border-0">
                    Next
                  </Badge>
                </div>
                <CardTitle className="text-2xl font-bold text-violet-700">
                  {currentStreak + 1} Days
                </CardTitle>
                <CardDescription>Next Milestone</CardDescription>
              </CardHeader>
              <CardContent className="relative">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Flame className="w-4 h-4 text-orange-500" />
                  <span>Just 1 more day!</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <p className="text-sm text-muted-foreground">
            💡 <strong>Tip:</strong> Study for at least 15 minutes daily to maintain your streak!
          </p>
        </motion.div>
      </div>
    </section>
  )
}

