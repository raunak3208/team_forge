"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ThumbsUp, X, MessageSquare, Heart, ArrowLeft, MapPin, Briefcase } from "lucide-react"
import { authUtils, type DiscoveryUser } from "@/lib/localStorage-auth"
import Link from "next/link"

export default function FullProfilePage() {
  const router = useRouter()
  const params = useParams()
  const userId = params.id as string
  const [user, setUser] = useState<DiscoveryUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [isAccepted, setIsAccepted] = useState(false)
  const [isRejected, setIsRejected] = useState(false)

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

  const skillColors = [
    "bg-blue-50 text-blue-700 border-blue-200",
    "bg-purple-50 text-purple-700 border-purple-200",
    "bg-pink-50 text-pink-700 border-pink-200",
    "bg-green-50 text-green-700 border-green-200",
    "bg-amber-50 text-amber-700 border-amber-200",
  ]

  useEffect(() => {
    const currentUser = authUtils.getCurrentUser()
    if (!currentUser) {
      router.push("/login")
      return
    }

    const allUsers = authUtils.getDiscoveryUsers()
    const foundUser = allUsers.find((u) => u.id === userId)

    if (!foundUser) {
      router.push("/discover")
      return
    }

    setUser(foundUser)
    const accepted = authUtils.getAcceptedProfiles()
    const rejected = authUtils.getRejectedProfiles()
    setIsAccepted(accepted.includes(userId))
    setIsRejected(rejected.includes(userId))
    setLoading(false)
  }, [userId, router])

  const handleAccept = () => {
    if (user) {
      authUtils.acceptProfile(user.id)
      setIsAccepted(true)
      setIsRejected(false)
    }
  }

  const handleReject = () => {
    if (user) {
      authUtils.rejectProfile(user.id)
      setIsRejected(true)
      setIsAccepted(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-outfit">Loading profile...</p>
        </div>
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Back Button with animation */}
        <Link href="/discover">
          <Button
            variant="ghost"
            className="mb-6 text-indigo-600 hover:bg-indigo-50 font-outfit flex items-center gap-2 animate-slide-up transition-all duration-300 hover:translate-x-[-4px]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Discovery
          </Button>
        </Link>

        <Card className="bg-white shadow-2xl border-0 overflow-hidden animate-fade-in">
          <div className="p-8">
            {/* Hero Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Profile Image */}
              <div className="flex flex-col justify-start animate-slide-up">
                <div className="relative h-96 rounded-lg overflow-hidden mb-4 hover:shadow-2xl transition-shadow duration-300">
                  <img
                    src={user.profileImage || "/placeholder.svg?height=400&width=400&query=profile"}
                    alt={user.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex items-center gap-1 bg-yellow-400 text-yellow-900 rounded-full px-3 py-1 font-bold text-sm animate-float">
                    ⭐ {user.rating.toFixed(1)}
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge
                      className={`${
                        categoryColors[user.category] || "bg-gray-100 text-gray-700"
                      } text-sm font-semibold px-4 py-2`}
                    >
                      {user.category}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Profile Info */}
              <div className="space-y-6 animate-slide-up animation-delay-200">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 font-space-grotesk mb-2">{user.name}</h1>
                  <p className="text-gray-600 text-lg font-outfit">{user.age} years old</p>
                </div>

                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-indigo-600" />
                  <p className="text-lg text-gray-700 font-outfit">{user.city}</p>
                </div>

                <div className="flex items-center gap-2">
                  <p className="text-lg text-gray-700 font-outfit">{user.gender}</p>
                </div>

                <div>
                  <p className="font-semibold text-gray-900 mb-2 font-outfit">Bio:</p>
                  <p className="text-gray-700 leading-relaxed font-outfit">{user.bio}</p>
                </div>
              </div>
            </div>

            {/* Skills Section */}
            <div className="bg-gray-50 rounded-lg p-6 mb-6 border border-gray-200 animate-slide-up animation-delay-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4 font-space-grotesk">Technical Skills</h2>
              <div className="flex flex-wrap gap-3 mb-4">
                {user.skills.map((skill, idx) => (
                  <Badge
                    key={idx}
                    className={`text-sm px-4 py-2 border font-medium ${skillColors[idx % skillColors.length]} hover:shadow-md transition-shadow duration-300`}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
              {user.primarySkill && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm font-semibold text-gray-600 mb-2">Primary Focus:</p>
                  <Badge className="bg-indigo-100 text-indigo-700 border-indigo-200 text-base px-4 py-2">
                    {user.primarySkill}
                  </Badge>
                </div>
              )}
            </div>

            {/* Domain Preference */}
            <div className="bg-gray-50 rounded-lg p-6 mb-6 border border-gray-200 animate-slide-up animation-delay-400">
              <h2 className="text-xl font-bold text-gray-900 mb-4 font-space-grotesk flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-indigo-600" />
                Domain Preference
              </h2>
              <Badge className="bg-indigo-100 text-indigo-700 border-indigo-200 text-base px-6 py-3 font-semibold">
                {user.domainPreference}
              </Badge>
            </div>

            {/* Interests Section */}
            {user.interests.length > 0 && (
              <div className="bg-gray-50 rounded-lg p-6 mb-8 border border-gray-200 animate-slide-up animation-delay-600">
                <h2 className="text-xl font-bold text-gray-900 mb-4 font-space-grotesk">Interests & Hobbies</h2>
                <div className="flex flex-wrap gap-3">
                  {user.interests.map((interest, idx) => (
                    <Badge
                      key={idx}
                      className={`text-sm px-4 py-2 border font-medium ${skillColors[idx % skillColors.length]} hover:shadow-md transition-shadow duration-300`}
                    >
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6 border-t border-gray-200 animate-slide-up animation-delay-800">
              <Button
                onClick={handleReject}
                variant={isRejected ? "default" : "outline"}
                className={`flex-1 h-14 rounded-full font-outfit font-bold flex items-center justify-center gap-2 transition-all duration-300 hover:scale-105 ${
                  isRejected
                    ? "bg-red-600 text-white hover:bg-red-700 shadow-lg"
                    : "border-3 border-red-500 text-red-600 hover:bg-red-50 bg-white"
                }`}
              >
                <X className="h-5 w-5" />
                {isRejected ? "❌ Rejected" : "Reject"}
              </Button>

              <Button className="flex-1 h-14 bg-indigo-600 hover:bg-indigo-700 text-white font-outfit font-bold flex items-center justify-center gap-2 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg">
                <MessageSquare className="h-5 w-5" />
                Message
              </Button>

              <Button
                onClick={handleAccept}
                variant={isAccepted ? "default" : "outline"}
                className={`flex-1 h-14 rounded-full font-outfit font-bold flex items-center justify-center gap-2 transition-all duration-300 hover:scale-105 ${
                  isAccepted
                    ? "bg-green-600 text-white hover:bg-green-700 shadow-lg"
                    : "border-3 border-green-600 text-green-600 hover:bg-green-50 bg-white"
                }`}
              >
                <ThumbsUp className="h-5 w-5" />
                {isAccepted ? "✓ Accepted" : "Accept"}
              </Button>

              <Button
                variant="outline"
                className="flex-1 h-14 border-2 border-gray-300 text-gray-700 hover:bg-gray-100 font-outfit font-bold flex items-center justify-center gap-2 rounded-full bg-white transition-all duration-300 hover:scale-105"
              >
                <Heart className="h-5 w-5" />
                Save
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
