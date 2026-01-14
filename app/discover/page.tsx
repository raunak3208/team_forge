"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ThumbsUp, X, Filter, MessageSquare, Heart, Home, Users, Calendar, Settings, Phone, LogOut } from "lucide-react"
import { authUtils, type UserProfile } from "@/lib/localStorage-auth"
import Link from "next/link"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function DiscoverPage() {
  const router = useRouter()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [users, setUsers] = useState<UserProfile[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [accepted, setAccepted] = useState<string[]>([])
  const [rejected, setRejected] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [filteredUsers, setFilteredUsers] = useState<UserProfile[]>([])
  const [cardAnimation, setCardAnimation] = useState(true)

  const categoryColors: Record<string, string> = {
    Music: "bg-blue-100 text-blue-700 border-blue-200",
    Arts: "bg-purple-100 text-purple-700 border-purple-200",
    Dance: "bg-pink-100 text-pink-700 border-pink-200",
    Development: "bg-green-100 text-green-700 border-green-200",
    Design: "bg-indigo-100 text-indigo-700 border-indigo-200",
    Writing: "bg-amber-100 text-amber-700 border-amber-200",
    Photography: "bg-red-100 text-red-700 border-red-200",
    Business: "bg-cyan-100 text-cyan-700 border-cyan-200",
  }

  useEffect(() => {
    const currentUser = authUtils.getCurrentUser()
    if (!currentUser || !currentUser.onboarding_completed) {
      router.push("/login")
      return
    }

    const allUsers = authUtils.getDiscoveryUsers()
    const acceptedIds = authUtils.getAcceptedProfiles()
    const rejectedIds = authUtils.getRejectedProfiles()

    setUsers(allUsers)
    setFilteredUsers(allUsers)
    setAccepted(acceptedIds)
    setRejected(rejectedIds)
    setLoading(false)
  }, [router])

  const handleReject = () => {
    if (currentIndex >= filteredUsers.length) return

    setCardAnimation(false)
    setTimeout(() => {
      const userId = filteredUsers[currentIndex].id
      authUtils.rejectProfile(userId)
      setRejected([...rejected, userId])
      setCurrentIndex(currentIndex + 1)
      setCardAnimation(true)
    }, 300)
  }

  const handleAccept = () => {
    if (currentIndex >= filteredUsers.length) return

    setCardAnimation(false)
    setTimeout(() => {
      const userId = filteredUsers[currentIndex].id
      authUtils.acceptProfile(userId)
      setAccepted([...accepted, userId])
      setCurrentIndex(currentIndex + 1)
      setCardAnimation(true)
    }, 300)
  }

  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category)
    setCurrentIndex(0)

    if (category === "All") {
      setFilteredUsers(users)
    } else {
      setFilteredUsers(users.filter((u) => u.category === category))
    }
  }

  const handleLogout = () => {
    authUtils.logout()
    router.push("/login")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-outfit">Loading profiles...</p>
        </div>
      </div>
    )
  }

  const currentUser = filteredUsers[currentIndex]
  const isFinished = currentIndex >= filteredUsers.length
  const categories = ["All", "Development", "Design", "Music", "Arts", "Dance", "Writing", "Photography", "Business"]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex relative overflow-hidden">
      <div className="w-64 bg-gradient-to-b from-indigo-50 to-purple-50 border-r border-indigo-200 fixed left-0 top-0 h-screen flex flex-col p-6 z-50">
        <div className="mb-8">
          <h1 className="text-indigo-900 text-2xl font-bold font-space-grotesk">TEAMFORGE</h1>
        </div>

        <nav className="flex-1 space-y-4">
          <Link href="/dashboard">
            <Button
              variant="ghost"
              className="w-full justify-start text-indigo-900 hover:bg-indigo-100/50 font-outfit text-lg"
            >
              <Home className="h-5 w-5 mr-3" />
              HOME
            </Button>
          </Link>
          <Button
            variant="ghost"
            className="w-full justify-start text-indigo-900 hover:bg-indigo-100/50 font-outfit text-lg"
          >
            <Users className="h-5 w-5 mr-3" />
            TEAM
          </Button>
          <Button
            variant="ghost"
            className="w-full justify-start text-indigo-900 hover:bg-indigo-100/50 font-outfit text-lg"
          >
            <Calendar className="h-5 w-5 mr-3" />
            EVENTS
          </Button>
          <Button
            variant="ghost"
            className="w-full justify-start text-indigo-900 hover:bg-indigo-100/50 font-outfit text-lg"
          >
            <Settings className="h-5 w-5 mr-3" />
            SETTINGS
          </Button>
        </nav>

        <div className="space-y-3">
          <Button className="w-full bg-indigo-600 text-white hover:bg-indigo-700 font-outfit font-semibold text-lg">
            <Phone className="h-5 w-5 mr-2" />
            CONTACT US
          </Button>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full text-indigo-900 border-indigo-300 hover:bg-indigo-100 font-outfit bg-white"
          >
            <LogOut className="h-5 w-5 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      <div className="flex-1 ml-64 relative overflow-hidden pb-12">
        {/* Background Blobs */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-10 w-96 h-96 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        </div>

        <div className="relative z-10">
          {/* Header */}
          <header className="bg-white/80 backdrop-blur-xl border-b border-gray-100 shadow-sm sticky top-0 z-40">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900 font-space-grotesk">Discover Teammates</h2>

                {/* Stats */}
                {!isFinished && (
                  <div className="flex items-center gap-6 text-sm font-medium">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <span>
                        Accepted: <span className="font-bold text-green-600">{accepted.length}</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <span>
                        Rejected: <span className="font-bold text-red-600">{rejected.length}</span>
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Category Filter */}
              {!isFinished && (
                <div className="flex items-center gap-3">
                  <Filter className="h-5 w-5 text-gray-600" />
                  <Select value={selectedCategory} onValueChange={handleCategoryFilter}>
                    <SelectTrigger className="w-48 bg-white border-2 border-gray-200 focus:border-indigo-500 text-gray-900">
                      <SelectValue placeholder="Filter by category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>
          </header>

          {/* Main Content */}
          <div className="container mx-auto px-4 py-8">
            {!isFinished ? (
              <>
                {/* Horizontal Profile Card with Animation */}
                {currentUser && (
                  <Card
                    className={`max-w-5xl mx-auto shadow-2xl overflow-hidden bg-white border-0 transition-all duration-300 ${cardAnimation ? "animate-fade-in scale-100 opacity-100" : "scale-95 opacity-0"}`}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8">
                      {/* Left: Image Section */}
                      <div className="flex flex-col justify-center animate-slide-up">
                        <div className="relative h-96 rounded-lg overflow-hidden mb-4 hover:shadow-lg transition-shadow duration-300">
                          <img
                            src={currentUser.profileImage || "/placeholder.svg?height=400&width=400&query=profile"}
                            alt={currentUser.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

                          {/* Rating Badge */}
                          <div className="absolute top-4 left-4 flex items-center gap-1 bg-yellow-400 text-yellow-900 rounded-full px-3 py-1 font-bold text-sm animate-float">
                            ⭐ {(currentUser.rating || 0).toFixed(1)}
                          </div>

                          {/* Category Badge */}
                          <div className="absolute top-4 right-4">
                            <Badge
                              className={`${
                                categoryColors[currentUser.category] || "bg-gray-100 text-gray-700"
                              } text-sm font-semibold px-4 py-2`}
                            >
                              {currentUser.category}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      {/* Right: Details Section */}
                      <div className="flex flex-col justify-between space-y-4 animate-slide-up animation-delay-200">
                        {/* Basic Info */}
                        <div>
                          <h2 className="text-3xl font-bold text-gray-900 font-space-grotesk">
                            {currentUser.name}, {currentUser.age}
                          </h2>
                          <p className="text-gray-600 text-lg font-outfit">📍 {currentUser.city}</p>
                          <p className="text-sm text-gray-500 mt-1 font-outfit">{currentUser.gender}</p>
                        </div>

                        {/* Education / Bio */}
                        <div>
                          <p className="font-semibold text-gray-900 mb-1 font-outfit">About:</p>
                          <p className="text-gray-700 text-sm line-clamp-2 font-outfit">{currentUser.bio}</p>
                        </div>

                        {/* Technical Skills */}
                        <div>
                          <p className="font-semibold text-gray-900 mb-2 font-outfit">Skills:</p>
                          <div className="flex flex-wrap gap-2">
                            {(currentUser.skills || []).slice(0, 4).map((skill, idx) => (
                              <Badge key={idx} className="bg-blue-100 text-blue-700 border-blue-200 font-outfit">
                                {skill}
                              </Badge>
                            ))}
                            {(currentUser.skills || []).length > 4 && (
                              <Badge className="bg-gray-100 text-gray-700 border-gray-200 font-outfit">
                                +{(currentUser.skills || []).length - 4}
                              </Badge>
                            )}
                          </div>
                        </div>

                        {/* Domain Preference */}
                        <div>
                          <p className="font-semibold text-gray-900 mb-2 font-outfit">Looking For:</p>
                          <Badge className="bg-indigo-100 text-indigo-700 border-indigo-200 font-outfit">
                            {currentUser.domainPreference}
                          </Badge>
                        </div>

                        {/* Interests */}
                        <div>
                          <p className="font-semibold text-gray-900 mb-2 font-outfit">Interests:</p>
                          <div className="flex flex-wrap gap-2">
                            {currentUser.interests.slice(0, 3).map((interest, idx) => (
                              <Badge key={idx} className="bg-purple-100 text-purple-700 border-purple-200 font-outfit">
                                {interest}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <Link href={`/discover/${currentUser.id}`}>
                          <Button className="w-full border-2 border-indigo-600 bg-indigo-600 text-white hover:bg-indigo-700 hover:border-indigo-700 font-outfit font-semibold px-4 py-2 transition-all duration-300 hover:shadow-lg">
                            View Full Profile →
                          </Button>
                        </Link>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="bg-gray-50 px-8 py-6 flex gap-4 justify-center border-t border-gray-100 animate-slide-up animation-delay-400">
                      <Button
                        onClick={handleReject}
                        variant="outline"
                        className="flex-1 h-14 rounded-full border-3 border-red-500 text-red-600 hover:bg-red-50 font-outfit font-bold flex items-center justify-center gap-2 bg-transparent transition-all duration-200 hover:scale-105"
                      >
                        <X className="h-5 w-5" />
                        Reject
                      </Button>

                      <Button className="flex-1 h-14 bg-indigo-600 hover:bg-indigo-700 text-white font-outfit font-bold flex items-center justify-center gap-2 rounded-full transition-all duration-200 hover:scale-105">
                        <MessageSquare className="h-5 w-5" />
                        Message
                      </Button>

                      <Button
                        onClick={handleAccept}
                        className="flex-1 h-14 rounded-full bg-green-600 hover:bg-green-700 text-white font-outfit font-bold flex items-center justify-center gap-2 transition-all duration-200 hover:scale-105"
                      >
                        <ThumbsUp className="h-5 w-5" />
                        Accept
                      </Button>

                      <Button
                        variant="outline"
                        className="flex-1 h-14 border-2 border-gray-300 text-gray-700 hover:bg-gray-100 font-outfit font-bold flex items-center justify-center gap-2 rounded-full bg-transparent transition-all duration-200 hover:scale-105"
                      >
                        <Heart className="h-5 w-5" />
                        Save
                      </Button>
                    </div>
                  </Card>
                )}
              </>
            ) : (
              // Finished State
              <div className="text-center max-w-2xl mx-auto animate-fade-in">
                <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-2xl p-8 mb-8">
                  <div className="text-6xl mb-6">🎉</div>
                  <h2 className="text-4xl font-bold text-gray-900 mb-4 font-space-grotesk">
                    You've Reviewed All Profiles!
                  </h2>
                  <p className="text-lg text-gray-600 font-outfit mb-8">
                    Great job! You accepted <span className="font-bold text-green-600">{accepted.length}</span> profiles
                    and passed on <span className="font-bold text-red-600">{rejected.length}</span>.
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-green-50 rounded-lg p-4 border-2 border-green-200">
                      <p className="text-green-700 font-semibold font-outfit">Accepted</p>
                      <p className="text-3xl font-bold text-green-600">{accepted.length}</p>
                    </div>
                    <div className="bg-red-50 rounded-lg p-4 border-2 border-red-200">
                      <p className="text-red-700 font-semibold font-outfit">Passed</p>
                      <p className="text-3xl font-bold text-red-600">{rejected.length}</p>
                    </div>
                  </div>
                </Card>

                <div className="flex flex-col gap-3">
                  <Link href="/dashboard" className="w-full">
                    <Button className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white text-lg font-outfit font-bold rounded-xl">
                      Back to Dashboard
                    </Button>
                  </Link>
                  <Button
                    onClick={() => {
                      setCurrentIndex(0)
                      localStorage.removeItem("teamforge_accepted")
                      localStorage.removeItem("teamforge_rejected")
                      setAccepted([])
                      setRejected([])
                    }}
                    variant="outline"
                    className="w-full h-12 border-2 border-indigo-300 text-indigo-600 hover:bg-indigo-50 text-lg font-outfit font-bold rounded-xl"
                  >
                    Review Again
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
