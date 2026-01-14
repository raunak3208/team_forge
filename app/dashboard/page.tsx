"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { LogoutButton } from "@/components/logout-button"
import { MapPin, Sparkles, Code, Zap, Heart, ThumbsDown, Users, Cpu, ArrowRight } from "lucide-react"
import Link from "next/link"
import { authUtils } from "@/lib/localStorage-auth"

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [acceptedCount, setAcceptedCount] = useState(0)
  const [rejectedCount, setRejectedCount] = useState(0)
  const router = useRouter()

  useEffect(() => {
    const currentUser = authUtils.getCurrentUser()
    if (!currentUser) {
      router.push("/login")
      return
    }

    if (!currentUser.onboarding_completed) {
      router.push("/onboarding")
      return
    }

    setUser(currentUser)
    setAcceptedCount(authUtils.getAcceptedProfiles().length)
    setRejectedCount(authUtils.getRejectedProfiles().length)
    setLoading(false)
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium font-outfit">Loading your profile...</p>
        </div>
      </div>
    )
  }

  if (!user) return null

  const categoryColors: Record<string, string> = {
    Music: "bg-blue-100 text-blue-700 border-blue-300",
    Arts: "bg-purple-100 text-purple-700 border-purple-300",
    Dance: "bg-pink-100 text-pink-700 border-pink-300",
    Development: "bg-green-100 text-green-700 border-green-300",
    Design: "bg-indigo-100 text-indigo-700 border-indigo-300",
    Writing: "bg-amber-100 text-amber-700 border-amber-300",
    Photography: "bg-red-100 text-red-700 border-red-300",
    Business: "bg-cyan-100 text-cyan-700 border-cyan-300",
  }

  const skillColors = [
    "bg-blue-50 text-blue-700 border-blue-200",
    "bg-purple-50 text-purple-700 border-purple-200",
    "bg-pink-50 text-pink-700 border-pink-200",
    "bg-green-50 text-green-700 border-green-200",
    "bg-amber-50 text-amber-700 border-amber-200",
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Enhanced Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity animate-pulse"></div>
              <div className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-2 rounded-xl shadow-lg">
                <Zap className="h-5 w-5 text-white" />
              </div>
            </div>
            <span className="text-2xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-space-grotesk">
              TeamForge
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button className="bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 shadow-md flex items-center gap-2 font-outfit">
                <ArrowRight className="h-4 w-4 rotate-180" />
                Home
              </Button>
            </Link>
            <Link href="/discover">
              <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg flex items-center gap-2 border-0 font-outfit">
                <Sparkles className="h-4 w-4" />
                Discover Teammates
              </Button>
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-24">
        {/* Hero Profile Section */}
        <div className="mb-12">
          <Card className="bg-white shadow-2xl border-0 overflow-hidden">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row gap-8">
                {/* Avatar and Basic Info */}
                <div className="flex flex-col items-center md:items-start gap-6 md:w-1/3">
                  <Avatar className="h-40 w-40 ring-4 ring-indigo-500/30 shadow-xl">
                    <AvatarImage src={user.profileImage || "/placeholder.svg"} />
                    <AvatarFallback className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-5xl font-bold font-space-grotesk">
                      {user.name?.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>

                  <div className="w-full md:w-auto text-center md:text-left">
                    <h2 className="text-4xl font-bold text-gray-900 mb-1 font-space-grotesk">{user.name}</h2>
                    <p className="text-gray-500 text-sm mb-4 font-outfit">{user.email}</p>
                    {user.category && (
                      <Badge
                        className={`text-sm px-4 py-2 border font-semibold ${categoryColors[user.category] || "bg-gray-100 text-gray-700"}`}
                      >
                        {user.category}
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex-1">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-bold text-gray-600 uppercase tracking-wider mb-3 font-poppins">
                        About
                      </h3>
                      <p className="text-gray-700 leading-relaxed text-lg font-outfit">
                        {user.bio || "No bio added yet"}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gray-200">
                      {user.age && (
                        <div>
                          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 font-poppins">
                            Age
                          </p>
                          <p className="text-gray-900 text-2xl font-bold font-poppins">{user.age}</p>
                        </div>
                      )}
                      {user.gender && (
                        <div>
                          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 font-poppins">
                            Gender
                          </p>
                          <p className="text-gray-900 text-2xl font-bold font-poppins">{user.gender}</p>
                        </div>
                      )}
                      {user.city && (
                        <div className="col-span-2">
                          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2 font-poppins">
                            <MapPin className="h-4 w-4 text-indigo-600" /> Location
                          </p>
                          <p className="text-gray-900 text-xl font-semibold font-outfit">{user.city}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold font-poppins">Accepted</p>
                  <p className="text-4xl font-bold text-green-600 mt-2 font-space-grotesk">{acceptedCount}</p>
                </div>
                <div className="p-4 bg-green-100 rounded-2xl">
                  <Heart className="h-8 w-8 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold font-poppins">Rejected</p>
                  <p className="text-4xl font-bold text-red-600 mt-2 font-space-grotesk">{rejectedCount}</p>
                </div>
                <div className="p-4 bg-red-100 rounded-2xl">
                  <ThumbsDown className="h-8 w-8 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold font-poppins">Remaining</p>
                  <p className="text-4xl font-bold text-indigo-600 mt-2 font-space-grotesk">
                    {10 - acceptedCount - rejectedCount}
                  </p>
                </div>
                <div className="p-4 bg-indigo-100 rounded-2xl">
                  <Users className="h-8 w-8 text-indigo-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Skills Section */}
        {user.skills && user.skills.length > 0 && (
          <div className="mb-12">
            <Card className="bg-white border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-gray-900 flex items-center gap-2 font-space-grotesk">
                  <div className="p-2 bg-indigo-100 rounded-lg">
                    <Code className="h-5 w-5 text-indigo-600" />
                  </div>
                  Technical Skills
                </CardTitle>
                <CardDescription className="text-gray-600 font-outfit">
                  {user.primarySkill && `Primary focus: ${user.primarySkill}`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {user.skills.map((skill: string, idx: number) => (
                    <Badge
                      key={idx}
                      className={`text-sm px-4 py-2 border font-medium ${skillColors[idx % skillColors.length]}`}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Domain Preference */}
        {user.domainPreference && (
          <div className="mb-12">
            <Card className="bg-white border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-gray-900 flex items-center gap-2 font-space-grotesk">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Cpu className="h-5 w-5 text-purple-600" />
                  </div>
                  Domain Preference
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Badge
                  className={`text-base px-6 py-3 border font-semibold ${categoryColors[user.domainPreference] || "bg-gray-100 text-gray-700"}`}
                >
                  {user.domainPreference}
                </Badge>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Interests Section */}
        {user.interests && user.interests.length > 0 && (
          <div className="mb-12">
            <Card className="bg-white border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-gray-900 flex items-center gap-2 font-space-grotesk">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <Sparkles className="h-5 w-5 text-yellow-600" />
                  </div>
                  Interests & Hobbies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {user.interests.map((interest: string, idx: number) => (
                    <Badge
                      key={idx}
                      className={`text-sm px-4 py-2 border font-medium ${skillColors[idx % skillColors.length]}`}
                    >
                      {interest}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* CTA Section */}
        <div className="text-center py-16 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl border border-indigo-200 shadow-xl">
          <h2 className="text-4xl font-black text-gray-900 mb-4 font-space-grotesk">Find Your Perfect Teammates</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed font-outfit">
            Discover talented creators across Music, Arts, Dance, Development, Design, Writing, Photography, and
            Business. Swipe right to accept, left to pass!
          </p>
          <Link href="/discover">
            <Button
              size="lg"
              className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-700 hover:via-purple-700 hover:to-pink-700 text-white text-lg h-14 px-10 border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 font-outfit font-semibold"
            >
              <Sparkles className="h-5 w-5 mr-2" />
              Start Swiping Now
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
