"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Award, Star, Target, Zap, BookOpen, Flame, Crown } from "lucide-react"

interface Achievement {
  id: number
  title: string
  description: string
  icon: React.ReactNode
  unlocked: boolean
  progress?: number
  color: string
}

const achievements: Achievement[] = [
  {
    id: 1,
    title: "First Steps",
    description: "Complete your first course",
    icon: <BookOpen className="w-6 h-6" />,
    unlocked: true,
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    title: "Week Warrior",
    description: "Learn for 7 consecutive days",
    icon: <Flame className="w-6 h-6" />,
    unlocked: true,
    color: "from-orange-500 to-red-500",
  },
  {
    id: 3,
    title: "Speed Learner",
    description: "Complete 5 lessons in one day",
    icon: <Zap className="w-6 h-6" />,
    unlocked: false,
    progress: 60,
    color: "from-yellow-500 to-amber-500",
  },
  {
    id: 4,
    title: "Perfect Score",
    description: "Get 100% on 10 quizzes",
    icon: <Target className="w-6 h-6" />,
    unlocked: false,
    progress: 40,
    color: "from-green-500 to-emerald-500",
  },
  {
    id: 5,
    title: "Top Student",
    description: "Be in top 10% of students",
    icon: <Star className="w-6 h-6" />,
    unlocked: false,
    progress: 75,
    color: "from-purple-500 to-pink-500",
  },
  {
    id: 6,
    title: "Master",
    description: "Complete 10 courses",
    icon: <Crown className="w-6 h-6" />,
    unlocked: false,
    progress: 30,
    color: "from-indigo-500 to-violet-500",
  },
  {
    id: 7,
    title: "Champion",
    description: "Earn 50 achievements",
    icon: <Trophy className="w-6 h-6" />,
    unlocked: false,
    progress: 20,
    color: "from-rose-500 to-red-500",
  },
  {
    id: 8,
    title: "Legend",
    description: "Complete 1000 hours of learning",
    icon: <Award className="w-6 h-6" />,
    unlocked: false,
    progress: 5,
    color: "from-teal-500 to-cyan-500",
  },
]

export default function AchievementBadges() {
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
            <span className="text-gradient-vibrant">Achievement Badges</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Unlock achievements as you progress through your learning journey. Collect them all!
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-4">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <Card
                className={`relative overflow-hidden border-2 transition-all ${
                  achievement.unlocked
                    ? `border-${achievement.color.split(" ")[1]} shadow-lg`
                    : "border-gray-200 opacity-60"
                }`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-10 ${
                    achievement.unlocked ? "opacity-20" : "opacity-5"
                  }`}
                />
                <CardHeader className="relative text-center pb-2">
                  <div
                    className={`mx-auto mb-3 p-4 rounded-full bg-gradient-to-br ${achievement.color} ${
                      achievement.unlocked ? "glow-effect" : "opacity-50"
                    }`}
                  >
                    <div className="text-white">{achievement.icon}</div>
                  </div>
                  <CardTitle className="text-sm font-bold">{achievement.title}</CardTitle>
                </CardHeader>
                <CardContent className="relative pt-0">
                  <CardDescription className="text-xs text-center mb-3">
                    {achievement.description}
                  </CardDescription>
                  {!achievement.unlocked && achievement.progress && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Progress</span>
                        <span>{achievement.progress}%</span>
                      </div>
                      <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${achievement.progress}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          viewport={{ once: true }}
                          className={`h-full bg-gradient-to-r ${achievement.color}`}
                        />
                      </div>
                    </div>
                  )}
                  {achievement.unlocked && (
                    <Badge
                      className={`w-full bg-gradient-to-r ${achievement.color} text-white border-0`}
                    >
                      Unlocked! 🎉
                    </Badge>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

