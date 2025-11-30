"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Trophy, Medal, Award, TrendingUp, Star } from "lucide-react"

interface LeaderboardEntry {
  rank: number
  name: string
  points: number
  coursesCompleted: number
  streak: number
  avatar: string
}

const leaderboardData: LeaderboardEntry[] = [
  {
    rank: 1,
    name: "Sarah Johnson",
    points: 12500,
    coursesCompleted: 15,
    streak: 45,
    avatar: "SJ"
  },
  {
    rank: 2,
    name: "Michael Chen",
    points: 11800,
    coursesCompleted: 14,
    streak: 38,
    avatar: "MC"
  },
  {
    rank: 3,
    name: "Emma Williams",
    points: 11200,
    coursesCompleted: 13,
    streak: 42,
    avatar: "EW"
  },
  {
    rank: 4,
    name: "David Brown",
    points: 9800,
    coursesCompleted: 12,
    streak: 30,
    avatar: "DB"
  },
  {
    rank: 5,
    name: "Lisa Anderson",
    points: 9200,
    coursesCompleted: 11,
    streak: 28,
    avatar: "LA"
  },
  {
    rank: 6,
    name: "James Wilson",
    points: 8700,
    coursesCompleted: 10,
    streak: 25,
    avatar: "JW"
  },
  {
    rank: 7,
    name: "You",
    points: 6500,
    coursesCompleted: 8,
    streak: 12,
    avatar: "YO"
  }
]

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Trophy className="w-6 h-6 text-yellow-500" />
    case 2:
      return <Medal className="w-6 h-6 text-gray-400" />
    case 3:
      return <Award className="w-6 h-6 text-amber-600" />
    default:
      return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>
  }
}

const getRankGradient = (rank: number) => {
  switch (rank) {
    case 1:
      return "from-yellow-400 via-yellow-500 to-amber-500"
    case 2:
      return "from-gray-300 via-gray-400 to-gray-500"
    case 3:
      return "from-amber-500 via-amber-600 to-orange-600"
    default:
      return "from-purple-400 to-pink-400"
  }
}

export default function Leaderboard() {
  return (
    <section className="py-12 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            <span className="text-gradient-vibrant">Top Learners Leaderboard</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Compete with other learners and climb to the top! Earn points by completing courses and maintaining streaks.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-2 border-purple-200 bg-gradient-to-br from-white to-purple-50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl font-bold text-gradient-vibrant">
                  Weekly Rankings
                </CardTitle>
                <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  Live
                </Badge>
              </div>
              <CardDescription>
                Rankings update in real-time as learners complete courses
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {leaderboardData.map((entry, index) => {
                  const isCurrentUser = entry.name === "You"
                  return (
                    <motion.div
                      key={entry.rank}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.02, x: 5 }}
                      className={`flex items-center gap-4 p-4 rounded-lg border-2 transition-all ${
                        isCurrentUser
                          ? "bg-gradient-to-r from-purple-100 to-pink-100 border-purple-400 shadow-lg"
                          : entry.rank === 1
                          ? "bg-gradient-to-r from-yellow-50 border-yellow-300"
                          : entry.rank === 2
                          ? "bg-gradient-to-r from-gray-50 border-gray-300"
                          : entry.rank === 3
                          ? "bg-gradient-to-r from-amber-50 border-amber-300"
                          : "bg-white border-gray-200 hover:border-purple-300"
                      }`}
                    >
                      <div className="flex items-center justify-center w-12 h-12">
                        {getRankIcon(entry.rank)}
                      </div>
                      <Avatar className={`h-12 w-12 border-2 ${
                        entry.rank === 1 ? "border-yellow-500" :
                        entry.rank === 2 ? "border-gray-400" :
                        entry.rank === 3 ? "border-amber-600" :
                        "border-purple-400"
                      }`}>
                        <AvatarFallback className={`bg-gradient-to-br ${getRankGradient(entry.rank)} text-white font-bold`}>
                          {entry.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className={`font-bold text-lg ${
                            isCurrentUser ? "text-purple-700" : "text-gray-900"
                          }`}>
                            {entry.name}
                          </h3>
                          {isCurrentUser && (
                            <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 text-xs">
                              You
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500" />
                            {entry.points.toLocaleString()} pts
                          </span>
                          <span>{entry.coursesCompleted} courses</span>
                          <span className="flex items-center gap-1">
                            <span className="text-orange-500">🔥</span>
                            {entry.streak} days
                          </span>
                        </div>
                      </div>
                      {entry.rank <= 3 && (
                        <Badge className={`bg-gradient-to-r ${getRankGradient(entry.rank)} text-white border-0`}>
                          Top {entry.rank}
                        </Badge>
                      )}
                    </motion.div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <p className="text-sm text-muted-foreground">
            💡 <strong>Tip:</strong> Complete more courses and maintain your study streak to climb the leaderboard!
          </p>
        </motion.div>
      </div>
    </section>
  )
}

