"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sparkles, TrendingUp, Clock, Users } from "lucide-react"

interface RecommendedCourse {
  id: number
  title: string
  description: string
  image: string
  price: number
  category: string
  instructor: string
  level: string
  rating: number
  students: number
  reason: string
  matchScore: number
}

const recommendedCourses: RecommendedCourse[] = [
  {
    id: 1,
    title: "Advanced React Development",
    description: "Master React hooks, context, and advanced patterns for building scalable applications.",
    image: "/placeholder.svg?height=400&width=600",
    price: 99.99,
    category: "Web Development",
    instructor: "ABDULMALIK OMAR DUALE",
    level: "Advanced",
    rating: 4.9,
    students: 1250,
    reason: "Based on your interest in Web Design",
    matchScore: 95,
  },
  {
    id: 2,
    title: "UI/UX Design Principles",
    description: "Learn modern design principles and create stunning user interfaces.",
    image: "/placeholder.svg?height=400&width=600",
    price: 89.99,
    category: "Design",
    instructor: "ABDULMALIK OMAR DUALE",
    level: "Intermediate",
    rating: 4.8,
    students: 980,
    reason: "Complements your current courses",
    matchScore: 88,
  },
  {
    id: 3,
    title: "Business English Communication",
    description: "Enhance your professional English skills for business environments.",
    image: "/placeholder.svg?height=400&width=600",
    price: 79.99,
    category: "English",
    instructor: "Mr. Abdijabar",
    level: "Intermediate",
    rating: 4.7,
    students: 650,
    reason: "Perfect next step after Advanced English",
    matchScore: 92,
  },
]

const exchangeRate = 130

export default function CourseRecommendations() {
  return (
    <section className="py-12 bg-gradient-to-br from-rose-50 via-white to-amber-50">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 text-primary mr-2" />
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              <span className="text-gradient">Recommended For You</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Personalized course recommendations based on your learning history and interests
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recommendedCourses.map((course, index) => {
            const kshPrice = Math.round(course.price * exchangeRate)

            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <Card className="h-full overflow-hidden border-2 border-primary/20 hover:border-primary/50 transition-all relative">
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-gradient-to-r from-rose-500 to-amber-500 text-white">
                      {course.matchScore}% Match
                    </Badge>
                  </div>
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={course.image || "/placeholder.svg"}
                      alt={course.title}
                      fill
                      className="object-cover transition-transform hover:scale-110 duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <Badge className="bg-white/90 text-primary mb-2">{course.category}</Badge>
                      <p className="text-white text-sm font-medium">{course.reason}</p>
                    </div>
                  </div>
                  <CardHeader>
                    <h3 className="text-xl font-bold text-primary">{course.title}</h3>
                    <p className="text-muted-foreground line-clamp-2">{course.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <TrendingUp className="w-4 h-4 mr-1 text-amber-500" />
                          <span className="text-sm font-medium">{course.rating}</span>
                        </div>
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-1 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">{course.students}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">{course.level}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold text-primary">${course.price}</span>
                        <span className="text-sm text-muted-foreground block">KSH {kshPrice}</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button
                      className="w-full bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white"
                      asChild
                    >
                      <Link href={`/courses/${course.id}`}>Enroll Now</Link>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

