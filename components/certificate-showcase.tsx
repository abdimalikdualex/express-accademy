"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Award, Download, Share2, CheckCircle, Star } from "lucide-react"

interface Certificate {
  id: number
  courseName: string
  date: string
  instructor: string
  level: string
  certificateId: string
  color: string
}

const certificates: Certificate[] = [
  {
    id: 1,
    courseName: "Advanced English for Professionals",
    date: "March 15, 2024",
    instructor: "Mr. Abdijabar",
    level: "Advanced",
    certificateId: "CERT-ENG-2024-001",
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 2,
    courseName: "Web Design Masterclass",
    date: "February 28, 2024",
    instructor: "ABDULMALIK OMAR DUALE",
    level: "All Levels",
    certificateId: "CERT-WEB-2024-002",
    color: "from-purple-500 to-pink-500"
  },
  {
    id: 3,
    courseName: "Kiswahili for Beginners",
    date: "January 20, 2024",
    instructor: "Mr. Abdijabar",
    level: "Beginner",
    certificateId: "CERT-KIS-2024-003",
    color: "from-green-500 to-emerald-500"
  }
]

export default function CertificateShowcase() {
  return (
    <section className="py-12 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            <span className="text-gradient-vibrant">Your Certificates of Achievement</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Showcase your learning achievements with verified certificates. Download and share your accomplishments!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate, index) => (
            <motion.div
              key={certificate.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <Card className={`relative overflow-hidden border-2 h-full ${
                certificate.id === 1 ? "border-blue-300 bg-gradient-to-br from-white to-blue-50" :
                certificate.id === 2 ? "border-purple-300 bg-gradient-to-br from-white to-purple-50" :
                "border-green-300 bg-gradient-to-br from-white to-green-50"
              }`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${certificate.color} opacity-5`} />
                <CardHeader className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-full bg-gradient-to-br ${certificate.color} glow-effect`}>
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <Badge className={`bg-gradient-to-r ${certificate.color} text-white border-0`}>
                      Verified
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 mb-2">
                    {certificate.courseName}
                  </CardTitle>
                  <CardDescription className="space-y-1">
                    <p className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Completed on {certificate.date}
                    </p>
                    <p className="text-sm">Instructor: {certificate.instructor}</p>
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative space-y-4">
                  <div className="p-4 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-muted-foreground">Certificate ID</span>
                      <Star className="w-4 h-4 text-yellow-500" />
                    </div>
                    <p className="font-mono text-sm font-bold text-gray-900">
                      {certificate.certificateId}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="flex-1 justify-center">
                      {certificate.level}
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="flex-1 border-2 hover:bg-gray-100"
                      size="sm"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1 border-2 hover:bg-gray-100"
                      size="sm"
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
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
          className="mt-8 text-center"
        >
          <p className="text-sm text-muted-foreground mb-4">
            🎓 Complete more courses to earn additional certificates!
          </p>
          <Button
            className="gradient-vibrant text-white hover:opacity-90 glow-effect"
            size="lg"
          >
            Browse Courses
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

