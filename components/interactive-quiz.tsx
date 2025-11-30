"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Brain, CheckCircle, XCircle, Trophy, Sparkles } from "lucide-react"

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

const sampleQuestions: Question[] = [
  {
    id: 1,
    question: "What is the correct way to say 'Hello' in Kiswahili?",
    options: ["Jambo", "Hola", "Bonjour", "Salam"],
    correctAnswer: 0,
    explanation: "Jambo is the common greeting in Kiswahili, meaning 'Hello' or 'How are you?'"
  },
  {
    id: 2,
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    correctAnswer: 1,
    explanation: "The <a> tag (anchor tag) is used to create hyperlinks in HTML."
  },
  {
    id: 3,
    question: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Colorful Style Sheets"
    ],
    correctAnswer: 2,
    explanation: "CSS stands for Cascading Style Sheets, used for styling web pages."
  }
]

export default function InteractiveQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [answered, setAnswered] = useState(false)

  const handleAnswer = (answerIndex: number) => {
    if (answered) return
    
    setSelectedAnswer(answerIndex)
    setAnswered(true)
    
    if (answerIndex === sampleQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1)
    }
  }

  const handleNext = () => {
    if (currentQuestion < sampleQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setAnswered(false)
    } else {
      setShowResult(true)
    }
  }

  const handleRestart = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setScore(0)
    setShowResult(false)
    setAnswered(false)
  }

  if (showResult) {
    const percentage = Math.round((score / sampleQuestions.length) * 100)
    return (
      <section className="py-12 bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50">
        <div className="container px-4 mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto"
          >
            <Card className="border-2 border-purple-300 bg-gradient-to-br from-white to-purple-50">
              <CardHeader className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="mx-auto mb-4"
                >
                  {percentage >= 70 ? (
                    <Trophy className="w-20 h-20 text-yellow-500" />
                  ) : (
                    <Brain className="w-20 h-20 text-purple-500" />
                  )}
                </motion.div>
                <CardTitle className="text-3xl font-bold text-gradient-vibrant">
                  Quiz Complete! 🎉
                </CardTitle>
                <CardDescription className="text-lg mt-2">
                  You scored {score} out of {sampleQuestions.length}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-6xl font-bold text-gradient-vibrant mb-2">
                    {percentage}%
                  </div>
                  <Badge
                    className={`text-lg px-4 py-2 ${
                      percentage >= 70
                        ? "bg-gradient-to-r from-green-500 to-emerald-500"
                        : percentage >= 50
                        ? "bg-gradient-to-r from-yellow-500 to-orange-500"
                        : "bg-gradient-to-r from-red-500 to-pink-500"
                    } text-white border-0`}
                  >
                    {percentage >= 70 ? "Excellent!" : percentage >= 50 ? "Good Job!" : "Keep Learning!"}
                  </Badge>
                </div>
                <Button
                  onClick={handleRestart}
                  className="w-full gradient-primary text-white hover:opacity-90 glow-effect"
                  size="lg"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Try Again
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    )
  }

  const question = sampleQuestions[currentQuestion]
  const progress = ((currentQuestion + 1) / sampleQuestions.length) * 100

  return (
    <section className="py-12 bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            <span className="text-gradient-vibrant">Interactive Quiz Challenge</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Test your knowledge with our interactive quizzes and earn points!
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <Card className="border-2 border-purple-300 bg-gradient-to-br from-white to-purple-50">
            <CardHeader>
              <div className="flex items-center justify-between mb-4">
                <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                  Question {currentQuestion + 1} of {sampleQuestions.length}
                </Badge>
                <Badge className="bg-gradient-to-r from-violet-500 to-purple-500 text-white border-0">
                  Score: {score}/{currentQuestion + (answered ? 1 : 0)}
                </Badge>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                  className="h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
                />
              </div>
              <CardTitle className="text-2xl font-bold text-purple-900">
                {question.question}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestion}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-3"
                >
                  {question.options.map((option, index) => {
                    const isSelected = selectedAnswer === index
                    const isCorrect = index === question.correctAnswer
                    const showFeedback = answered

                    return (
                      <motion.div
                        key={index}
                        whileHover={!answered ? { scale: 1.02, x: 5 } : {}}
                        whileTap={!answered ? { scale: 0.98 } : {}}
                      >
                        <Button
                          onClick={() => handleAnswer(index)}
                          disabled={answered}
                          variant="outline"
                          className={`w-full justify-start h-auto p-4 text-left border-2 transition-all ${
                            showFeedback
                              ? isCorrect
                                ? "border-green-500 bg-green-50 text-green-900"
                                : isSelected
                                ? "border-red-500 bg-red-50 text-red-900"
                                : "border-gray-200"
                              : isSelected
                              ? "border-purple-500 bg-purple-50"
                              : "border-gray-200 hover:border-purple-300"
                          }`}
                        >
                          <div className="flex items-center justify-between w-full">
                            <span className="font-medium">{option}</span>
                            {showFeedback && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring" }}
                              >
                                {isCorrect ? (
                                  <CheckCircle className="w-5 h-5 text-green-500" />
                                ) : isSelected ? (
                                  <XCircle className="w-5 h-5 text-red-500" />
                                ) : null}
                              </motion.div>
                            )}
                          </div>
                        </Button>
                      </motion.div>
                    )
                  })}
                </motion.div>
              </AnimatePresence>

              {answered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-lg bg-purple-100 border border-purple-300"
                >
                  <p className="text-sm font-medium text-purple-900">
                    <strong>Explanation:</strong> {question.explanation}
                  </p>
                </motion.div>
              )}

              {answered && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <Button
                    onClick={handleNext}
                    className="w-full gradient-primary text-white hover:opacity-90 glow-effect"
                    size="lg"
                  >
                    {currentQuestion < sampleQuestions.length - 1 ? "Next Question" : "View Results"}
                  </Button>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

