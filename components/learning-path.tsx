"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Circle, Lock, ArrowRight } from "lucide-react"
import { Progress } from "@/components/ui/progress"

interface LearningStep {
  id: number
  title: string
  description: string
  status: "completed" | "current" | "locked"
  duration: string
  lessons: number
}

const learningPath: LearningStep[] = [
  {
    id: 1,
    title: "Foundation Basics",
    description: "Learn the fundamentals and build a strong foundation",
    status: "completed",
    duration: "2 weeks",
    lessons: 12,
  },
  {
    id: 2,
    title: "Intermediate Skills",
    description: "Advance your knowledge with practical applications",
    status: "completed",
    duration: "3 weeks",
    lessons: 18,
  },
  {
    id: 3,
    title: "Advanced Techniques",
    description: "Master complex concepts and real-world scenarios",
    status: "current",
    duration: "4 weeks",
    lessons: 24,
  },
  {
    id: 4,
    title: "Expert Mastery",
    description: "Become an expert with advanced projects",
    status: "locked",
    duration: "5 weeks",
    lessons: 30,
  },
  {
    id: 5,
    title: "Certification",
    description: "Complete final project and earn your certificate",
    status: "locked",
    duration: "1 week",
    lessons: 5,
  },
]

export default function LearningPath() {
  const currentStep = learningPath.find((step) => step.status === "current")
  const completedSteps = learningPath.filter((step) => step.status === "completed").length
  const totalProgress = (completedSteps / learningPath.length) * 100

  return (
    <section className="py-12 bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            <span className="text-gradient">Your Learning Path</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
            Follow a structured path designed to take you from beginner to expert
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex justify-between mb-2 text-sm">
              <span className="font-medium">Overall Progress</span>
              <span className="font-bold text-primary">{Math.round(totalProgress)}%</span>
            </div>
            <Progress value={totalProgress} className="h-3" />
          </div>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-6">
          {learningPath.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {index < learningPath.length - 1 && (
                <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-gradient-to-b from-emerald-400 to-teal-400 opacity-30" />
              )}
              <Card
                className={`relative overflow-hidden transition-all ${
                  step.status === "current"
                    ? "border-2 border-primary shadow-lg glow-effect"
                    : step.status === "completed"
                      ? "border-2 border-emerald-500"
                      : "border border-gray-200 opacity-60"
                }`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${
                    step.status === "completed"
                      ? "from-emerald-500/10 to-teal-500/10"
                      : step.status === "current"
                        ? "from-cyan-500/20 to-blue-500/20"
                        : "from-gray-200/10 to-gray-300/10"
                  }`}
                />
                <CardHeader className="relative">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div
                        className={`flex items-center justify-center w-12 h-12 rounded-full ${
                          step.status === "completed"
                            ? "bg-gradient-to-br from-emerald-500 to-teal-500 text-white"
                            : step.status === "current"
                              ? "bg-gradient-to-br from-cyan-500 to-blue-500 text-white animate-pulse-slow"
                              : "bg-gray-200 text-gray-400"
                        }`}
                      >
                        {step.status === "completed" ? (
                          <CheckCircle2 className="w-6 h-6" />
                        ) : step.status === "current" ? (
                          <Circle className="w-6 h-6 fill-current" />
                        ) : (
                          <Lock className="w-6 h-6" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <CardTitle className="text-xl">{step.title}</CardTitle>
                          {step.status === "current" && (
                            <Badge className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                              Current
                            </Badge>
                          )}
                          {step.status === "completed" && (
                            <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
                              Completed
                            </Badge>
                          )}
                        </div>
                        <CardDescription className="text-base">{step.description}</CardDescription>
                        <div className="flex items-center space-x-4 mt-3 text-sm text-muted-foreground">
                          <span>⏱️ {step.duration}</span>
                          <span>📚 {step.lessons} lessons</span>
                        </div>
                      </div>
                    </div>
                    {step.status === "current" && (
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <ArrowRight className="w-6 h-6 text-primary" />
                      </motion.div>
                    )}
                  </div>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

