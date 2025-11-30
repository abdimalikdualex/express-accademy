"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MessageCircle, Heart, Share2, TrendingUp, Users, Award } from "lucide-react"

interface SocialPost {
  id: number
  user: {
    name: string
    avatar: string
    role: string
  }
  content: string
  course?: string
  likes: number
  comments: number
  shares: number
  timeAgo: string
  isLiked: boolean
}

const socialPosts: SocialPost[] = [
  {
    id: 1,
    user: {
      name: "Sarah Johnson",
      avatar: "/placeholder-user.jpg",
      role: "Student",
    },
    content: "Just completed the Web Design Masterclass! The CSS Grid section was mind-blowing. Highly recommend! 🎨✨",
    course: "Web Design Masterclass",
    likes: 42,
    comments: 8,
    shares: 3,
    timeAgo: "2 hours ago",
    isLiked: false,
  },
  {
    id: 2,
    user: {
      name: "Michael Chen",
      avatar: "/placeholder-user.jpg",
      role: "Student",
    },
    content: "Finally got my certificate for Advanced English! Thanks to Mr. Abdijabar for the amazing course. 📜",
    course: "Advanced English for Professionals",
    likes: 67,
    comments: 12,
    shares: 5,
    timeAgo: "5 hours ago",
    isLiked: true,
  },
  {
    id: 3,
    user: {
      name: "Emma Wilson",
      avatar: "/placeholder-user.jpg",
      role: "Student",
    },
    content: "Started learning Kiswahili today. The pronunciation guide is so helpful! Asante sana! 🇹🇿",
    course: "Kiswahili for Beginners",
    likes: 35,
    comments: 6,
    shares: 2,
    timeAgo: "1 day ago",
    isLiked: false,
  },
]

export default function SocialLearning() {
  return (
    <section className="py-12 bg-gradient-to-br from-violet-50 via-white to-purple-50">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <Users className="w-8 h-8 text-primary mr-2" />
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              <span className="text-gradient">Learning Community</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Connect with fellow learners, share achievements, and learn together
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-6">
          {socialPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden border-2 border-violet-200 hover:border-violet-400 transition-all hover:shadow-lg">
                <CardHeader>
                  <div className="flex items-start space-x-4">
                    <Avatar className="w-12 h-12 border-2 border-primary">
                      <AvatarImage src={post.user.avatar} alt={post.user.name} />
                      <AvatarFallback>{post.user.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <CardTitle className="text-lg">{post.user.name}</CardTitle>
                        <Badge variant="secondary" className="text-xs">
                          {post.user.role}
                        </Badge>
                      </div>
                      <CardDescription className="text-sm">{post.timeAgo}</CardDescription>
                      {post.course && (
                        <Badge className="mt-2 bg-gradient-to-r from-violet-500 to-purple-500 text-white">
                          {post.course}
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground mb-4">{post.content}</p>
                  <div className="flex items-center space-x-6">
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`flex items-center space-x-2 ${
                        post.isLiked ? "text-rose-500" : "text-muted-foreground"
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${post.isLiked ? "fill-current" : ""}`} />
                      <span>{post.likes}</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                      <MessageCircle className="w-4 h-4" />
                      <span>{post.comments}</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                      <Share2 className="w-4 h-4" />
                      <span>{post.shares}</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Card className="max-w-2xl mx-auto bg-gradient-to-r from-violet-500 to-purple-500 text-white border-0">
            <CardContent className="pt-6">
              <div className="flex items-center justify-center space-x-4">
                <TrendingUp className="w-8 h-8" />
                <div>
                  <h3 className="text-xl font-bold mb-1">Join the Community</h3>
                  <p className="text-violet-100">Share your learning journey and connect with others</p>
                </div>
                <Button variant="secondary" className="ml-4">
                  Join Now
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

