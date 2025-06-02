"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, MapPin, Send, Eye, EyeOff, CheckCircle } from "lucide-react"
import Link from "next/link"
import dynamic from "next/dynamic"

const MapSelector = dynamic(() => import("@/components/map-selector"), {
  ssr: false,
  loading: () => <div className="w-full h-64 bg-slate-100 animate-pulse rounded-lg" />,
})

export default function StorySubmissionPage() {
  const [formData, setFormData] = useState({
    name: "",
    anonymous: false,
    storyType: "",
    title: "",
    story: "",
    location: null as [number, number] | null,
    division: "",
    district: "",
    consent: false,
    visibility: "public",
  })
  const [preview, setPreview] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Submitting story:", formData)
    setSubmitted(true)
    // Mock submission delay
    setTimeout(() => {
      setSubmitted(false)
      // Reset form
      setFormData({
        name: "",
        anonymous: false,
        storyType: "",
        title: "",
        story: "",
        location: null,
        division: "",
        district: "",
        consent: false,
        visibility: "public",
      })
      setPreview(false)
    }, 2000)
  }

  const updateFormData = (key: string, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Story Submitted Successfully!</h2>
            <p className="text-gray-600 mb-4">
              Thank you for sharing your story. It will be reviewed and published within 24-48 hours.
            </p>
            <Link href="/">
              <Button className="w-full">Return to Map</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Link href="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Map
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Share Your Story</h1>
            <p className="text-gray-600">Help us document the July Uprising by sharing your experience</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Story Submission Form
                <Button variant="outline" size="sm" onClick={() => setPreview(!preview)}>
                  {preview ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
                  {preview ? "Edit" : "Preview"}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {!preview ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Anonymous Toggle */}
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="anonymous"
                      checked={formData.anonymous}
                      onCheckedChange={(checked) => updateFormData("anonymous", checked)}
                    />
                    <Label htmlFor="anonymous">Submit anonymously</Label>
                  </div>

                  {/* Name */}
                  {!formData.anonymous && (
                    <div className="space-y-2">
                      <Label htmlFor="name">Your Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => updateFormData("name", e.target.value)}
                        placeholder="Enter your name"
                      />
                    </div>
                  )}

                  {/* Story Type */}
                  <div className="space-y-2">
                    <Label>Story Type</Label>
                    <Select value={formData.storyType} onValueChange={(value) => updateFormData("storyType", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select story type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="witness">I was a witness</SelectItem>
                        <SelectItem value="participant">I participated</SelectItem>
                        <SelectItem value="family">Family member story</SelectItem>
                        <SelectItem value="community">Community impact</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Title */}
                  <div className="space-y-2">
                    <Label htmlFor="title">Story Title</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => updateFormData("title", e.target.value)}
                      placeholder="Brief title for your story"
                      required
                    />
                  </div>

                  {/* Story */}
                  <div className="space-y-2">
                    <Label htmlFor="story">Your Story</Label>
                    <Textarea
                      id="story"
                      value={formData.story}
                      onChange={(e) => updateFormData("story", e.target.value)}
                      placeholder="Share your experience in detail..."
                      rows={6}
                      required
                    />
                  </div>

                  {/* Location */}
                  <div className="space-y-2">
                    <Label>Location</Label>
                    <div className="grid grid-cols-2 gap-2">
                      <Select value={formData.division} onValueChange={(value) => updateFormData("division", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Division" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="dhaka">Dhaka</SelectItem>
                          <SelectItem value="chittagong">Chittagong</SelectItem>
                          <SelectItem value="sylhet">Sylhet</SelectItem>
                          <SelectItem value="rajshahi">Rajshahi</SelectItem>
                          <SelectItem value="khulna">Khulna</SelectItem>
                          <SelectItem value="barisal">Barisal</SelectItem>
                          <SelectItem value="rangpur">Rangpur</SelectItem>
                          <SelectItem value="mymensingh">Mymensingh</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={formData.district} onValueChange={(value) => updateFormData("district", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="District" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="dhaka">Dhaka</SelectItem>
                          <SelectItem value="chittagong">Chittagong</SelectItem>
                          <SelectItem value="sylhet">Sylhet</SelectItem>
                          <SelectItem value="comilla">Comilla</SelectItem>
                          <SelectItem value="khulna">Khulna</SelectItem>
                          <SelectItem value="barisal">Barisal</SelectItem>
                          <SelectItem value="rajshahi">Rajshahi</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Visibility */}
                  <div className="space-y-2">
                    <Label>Visibility</Label>
                    <Select value={formData.visibility} onValueChange={(value) => updateFormData("visibility", value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">Public - Anyone can see</SelectItem>
                        <SelectItem value="moderated">Moderated - Review before publishing</SelectItem>
                        <SelectItem value="private">Private - Only for documentation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Consent */}
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="consent"
                      checked={formData.consent}
                      onCheckedChange={(checked) => updateFormData("consent", checked)}
                      required
                    />
                    <Label htmlFor="consent" className="text-sm leading-relaxed">
                      I consent to sharing this story and understand it will be reviewed for accuracy and
                      appropriateness before publication. I confirm this information is truthful to the best of my
                      knowledge.
                    </Label>
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={!formData.consent || !formData.title || !formData.story}
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Submit Story
                  </Button>
                </form>
              ) : (
                /* Preview */
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg bg-blue-50">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">Preview Mode</Badge>
                      <Badge variant="secondary">{formData.storyType || "No type selected"}</Badge>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{formData.title || "No title"}</h3>
                    <p className="text-sm text-gray-600 mb-2">
                      By: {formData.anonymous ? "Anonymous" : formData.name || "No name provided"}
                    </p>
                    {(formData.division || formData.district) && (
                      <div className="flex items-center gap-1 text-sm text-gray-500 mb-3">
                        <MapPin className="w-3 h-3" />
                        {formData.district && formData.division
                          ? `${formData.district}, ${formData.division}`
                          : formData.division || formData.district}
                      </div>
                    )}
                    <p className="text-gray-700 whitespace-pre-wrap">{formData.story || "No story content provided"}</p>
                    <div className="mt-3 pt-3 border-t">
                      <Badge variant="outline" className="text-xs">
                        Visibility: {formData.visibility}
                      </Badge>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Map Selector */}
          <Card>
            <CardHeader>
              <CardTitle>Select Location (Optional)</CardTitle>
              <p className="text-sm text-gray-600">Click on the map to mark the specific location of your story</p>
            </CardHeader>
            <CardContent>
              <MapSelector
                onLocationSelect={(coords) => updateFormData("location", coords)}
                selectedLocation={formData.location}
              />
              {formData.location && (
                <div className="mt-2 text-sm text-gray-600">
                  Selected: {formData.location[0].toFixed(4)}, {formData.location[1].toFixed(4)}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Guidelines */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Submission Guidelines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-medium mb-2">What to Include:</h4>
                <ul className="space-y-1 text-gray-600">
                  <li>• Factual, first-hand experiences</li>
                  <li>• Specific dates and locations when possible</li>
                  <li>• Respectful language and tone</li>
                  <li>• Context that helps others understand</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Review Process:</h4>
                <ul className="space-y-1 text-gray-600">
                  <li>• All submissions are reviewed for accuracy</li>
                  <li>• Stories are checked for respectful content</li>
                  <li>• Publication typically takes 24-48 hours</li>
                  <li>• You'll be notified of the status</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
