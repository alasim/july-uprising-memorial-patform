"use client";

import { Person, mockData } from "@/app/page";
import { SuggestedActions } from "@/components/suggested-actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Briefcase,
  DollarSign,
  Heart,
  MapPin,
  Shield,
  User,
} from "lucide-react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useState } from "react";

export default function PersonDetailsPage() {
  const params = useParams();
  const { id } = params as { id: string };
  const person = (mockData as Person[]).find((p) => p.id === id);

  const [activeTab, setActiveTab] = useState<
    "story" | "witness" | "questions" | "family"
  >("story");
  const donationProgress =
    person?.donationReceived && person?.donationGoal
      ? (person.donationReceived / person.donationGoal) * 100
      : 0;

  if (!person) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-2xl font-bold mb-4">Person Not Found</h1>
        <p>The person you are looking for does not exist.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-hidden">
        <CardHeader className="pb-4">
          <div className="flex items-start gap-4">
            {person.photo && (
              <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-gray-200">
                <Image
                  src={person.photo || "/placeholder.svg"}
                  alt={person.name}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <CardTitle className="text-xl">{person.name}</CardTitle>
                {person.verified && (
                  <Badge
                    variant="secondary"
                    className="bg-green-100 text-green-700"
                  >
                    <Shield className="w-3 h-3 mr-1" /> Verified
                  </Badge>
                )}
              </div>
              <Badge
                variant={person.type === "martyr" ? "destructive" : "default"}
                className={
                  person.type === "martyr"
                    ? "bg-red-100 text-red-700"
                    : "bg-orange-100 text-orange-700"
                }
              >
                {person.type === "martyr" ? "Martyr" : "Injured"}
              </Badge>
            </div>
          </div>

          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gray-500" />
              <span>
                {person.district}, {person.division}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-gray-500" />
              <span>
                {person.gender}, {person.age} years
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-gray-500" />
              <span>{person.profession}</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-gray-500" />
              <span>{person.supportCount} supporters</span>
            </div>
          </div>

          {/* Donation Progress for Injured */}
          {person.type === "injured" && person.donationGoal && (
            <div className="mt-4 p-3 bg-orange-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">
                  Medical Fund Progress
                </span>
                <span className="text-sm text-gray-600">
                  ৳{person.donationReceived?.toLocaleString()} / ৳
                  {person.donationGoal.toLocaleString()}
                </span>
              </div>
              <Progress value={donationProgress} className="h-2" />
              <Button
                size="sm"
                className="w-full mt-2 bg-orange-600 hover:bg-orange-700"
              >
                <DollarSign className="w-4 h-4 mr-2" /> Donate Now
              </Button>
            </div>
          )}
        </CardHeader>
        <CardContent>
          {/* Tabs */}
          <div className="flex gap-1 mb-4 bg-gray-100 p-1 rounded-lg">
            <Button
              variant={activeTab === "story" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("story")}
              className="flex-1"
            >
              Story
            </Button>
            <Button
              variant={activeTab === "witness" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("witness")}
              className="flex-1"
            >
              Witness ({person.witnessStories.length})
            </Button>
            <Button
              variant={activeTab === "questions" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("questions")}
              className="flex-1"
            >
              Q&A ({person.questions.length})
            </Button>
            {person.type === "martyr" && (
              <Button
                variant={activeTab === "family" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("family")}
                className="flex-1"
              >
                Family
              </Button>
            )}
          </div>
          {/* Tab Content */}
          {activeTab === "story" && (
            <div>
              <h2 className="text-lg font-semibold mb-2">Story</h2>
              <p>{person.story}</p>
            </div>
          )}
          {activeTab === "witness" && (
            <div>
              <h2 className="text-lg font-semibold mb-2">Witness Stories</h2>
              {person.witnessStories.length === 0 ? (
                <p>No witness stories yet.</p>
              ) : (
                <ul className="space-y-2">
                  {person.witnessStories.map((ws) => (
                    <li key={ws.id} className="bg-gray-50 p-2 rounded">
                      <p className="mb-1">{ws.story}</p>
                      <div className="text-xs text-gray-500 flex gap-2">
                        {ws.anonymous ? "Anonymous" : ws.author}
                        <span>{ws.date}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
          {activeTab === "questions" && (
            <div>
              <h2 className="text-lg font-semibold mb-2">
                Questions & Answers
              </h2>
              {person.questions.length === 0 ? (
                <p>No questions yet.</p>
              ) : (
                <ul className="space-y-2">
                  {person.questions.map((q) => (
                    <li key={q.id} className="bg-gray-50 p-2 rounded">
                      <p className="mb-1 font-medium">Q: {q.question}</p>
                      {q.answer ? (
                        <p className="text-green-700">A: {q.answer}</p>
                      ) : (
                        <p className="text-gray-400">No answer yet.</p>
                      )}
                      <div className="text-xs text-gray-500 flex gap-2">
                        {q.anonymous ? "Anonymous" : q.author}
                        <span>{q.date}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
          {activeTab === "family" && person.type === "martyr" && (
            <div>
              <h2 className="text-lg font-semibold mb-2">Family Update</h2>
              <p>{person.familyUpdate || "No update available."}</p>
            </div>
          )}
        </CardContent>
      </Card>
      <SuggestedActions person={person} onClose={() => {}} />
    </div>
  );
}
