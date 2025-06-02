"use client";

import type { Person } from "@/app/page";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  Briefcase,
  CheckCircle,
  Clock,
  DollarSign,
  Heart,
  HelpCircle,
  MapPin,
  Send,
  Shield,
  User,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SuggestedActions } from "./suggested-actions";

interface DetailPanelProps {
  person: Person;
  onClose: () => void;
}

export function DetailPanel({ person, onClose }: DetailPanelProps) {
  const [activeTab, setActiveTab] = useState<
    "story" | "witness" | "questions" | "family"
  >("story");
  const [newWitnessStory, setNewWitnessStory] = useState("");
  const [witnessAuthor, setWitnessAuthor] = useState("");
  const [witnessAnonymous, setWitnessAnonymous] = useState(false);
  const [newQuestion, setNewQuestion] = useState("");
  const [questionAuthor, setQuestionAuthor] = useState("");
  const [questionAnonymous, setQuestionAnonymous] = useState(false);

  const donationProgress =
    person.donationReceived && person.donationGoal
      ? (person.donationReceived / person.donationGoal) * 100
      : 0;

  const submitWitnessStory = () => {
    // Mock submission
    console.log("Submitting witness story:", {
      story: newWitnessStory,
      author: witnessAnonymous ? null : witnessAuthor,
      anonymous: witnessAnonymous,
    });
    setNewWitnessStory("");
    setWitnessAuthor("");
    setWitnessAnonymous(false);
  };

  const submitQuestion = () => {
    // Mock submission
    console.log("Submitting question:", {
      question: newQuestion,
      author: questionAnonymous ? null : questionAuthor,
      anonymous: questionAnonymous,
    });
    setNewQuestion("");
    setQuestionAuthor("");
    setQuestionAnonymous(false);
  };

  return (
    <div className="fixed inset-0 z-[1001] bg-black/50 flex flex-col items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-hidden">
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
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
                      <Shield className="w-3 h-3 mr-1" />
                      Verified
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
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
            <Link href={`/person/${person.id}`} passHref legacyBehavior>
              <a target="_blank" rel="noopener noreferrer">
                <Button variant="secondary" size="sm" className="ml-2">
                  View Full Details
                </Button>
              </a>
            </Link>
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
                <DollarSign className="w-4 h-4 mr-2" />
                Donate Now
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

          <ScrollArea className="h-[400px]">
            {/* Story Tab */}
            {activeTab === "story" && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Personal Story</h3>
                  <p className="text-gray-700 leading-relaxed">
                    {person.story}
                  </p>
                </div>

                {person.type === "injured" && person.recoveryUpdates && (
                  <div>
                    <h3 className="font-semibold mb-2">Recovery Updates</h3>
                    <div className="space-y-3">
                      {person.recoveryUpdates.map((update, index) => (
                        <div
                          key={index}
                          className="border-l-2 border-orange-200 pl-4"
                        >
                          <div className="text-sm text-gray-500 mb-1">
                            {update.date}
                          </div>
                          <p className="text-gray-700">{update.update}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Witness Stories Tab */}
            {activeTab === "witness" && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-3">Witness Stories</h3>
                  {person.witnessStories.length > 0 ? (
                    <div className="space-y-3">
                      {person.witnessStories.map((story) => (
                        <div
                          key={story.id}
                          className="p-3 bg-blue-50 rounded-lg"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">
                              {story.anonymous ? "Anonymous" : story.author}
                            </span>
                            <div className="flex items-center gap-2">
                              {story.approved && (
                                <Badge
                                  variant="secondary"
                                  className="bg-green-100 text-green-700"
                                >
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                  Approved
                                </Badge>
                              )}
                              <span className="text-xs text-gray-500">
                                {story.date}
                              </span>
                            </div>
                          </div>
                          <p className="text-gray-700">{story.story}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center py-4">
                      No witness stories yet
                    </p>
                  )}
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-3">Share Your Witness Story</h4>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="witness-anonymous"
                        checked={witnessAnonymous}
                        onCheckedChange={setWitnessAnonymous}
                      />
                      <Label htmlFor="witness-anonymous" className="text-sm">
                        Submit anonymously
                      </Label>
                    </div>

                    {!witnessAnonymous && (
                      <Input
                        placeholder="Your name (optional)"
                        value={witnessAuthor}
                        onChange={(e) => setWitnessAuthor(e.target.value)}
                      />
                    )}

                    <Textarea
                      placeholder="Share what you witnessed..."
                      value={newWitnessStory}
                      onChange={(e) => setNewWitnessStory(e.target.value)}
                      rows={3}
                    />

                    <Button
                      onClick={submitWitnessStory}
                      disabled={!newWitnessStory.trim()}
                      size="sm"
                      className="w-full"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Submit Story
                    </Button>

                    <p className="text-xs text-gray-500">
                      Stories are reviewed before being published to ensure
                      accuracy and respect.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Questions Tab */}
            {activeTab === "questions" && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-3">Questions & Answers</h3>
                  {person.questions.length > 0 ? (
                    <div className="space-y-3">
                      {person.questions.map((qa) => (
                        <div key={qa.id} className="p-3 border rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">
                              {qa.anonymous ? "Anonymous" : qa.author}
                            </span>
                            <div className="flex items-center gap-2">
                              <Badge
                                variant={
                                  qa.status === "answered"
                                    ? "secondary"
                                    : "outline"
                                }
                                className={
                                  qa.status === "answered"
                                    ? "bg-green-100 text-green-700"
                                    : ""
                                }
                              >
                                {qa.status === "answered" ? (
                                  <>
                                    <CheckCircle className="w-3 h-3 mr-1" />
                                    Answered
                                  </>
                                ) : (
                                  <>
                                    <Clock className="w-3 h-3 mr-1" />
                                    Pending
                                  </>
                                )}
                              </Badge>
                              <span className="text-xs text-gray-500">
                                {qa.date}
                              </span>
                            </div>
                          </div>
                          <p className="text-gray-700 mb-2">{qa.question}</p>
                          {qa.answer && (
                            <div className="mt-2 p-2 bg-gray-50 rounded">
                              <p className="text-sm text-gray-700">
                                {qa.answer}
                              </p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center py-4">
                      No questions yet
                    </p>
                  )}
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-3">Ask a Question</h4>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="question-anonymous"
                        checked={questionAnonymous}
                        onCheckedChange={setQuestionAnonymous}
                      />
                      <Label htmlFor="question-anonymous" className="text-sm">
                        Ask anonymously
                      </Label>
                    </div>

                    {!questionAnonymous && (
                      <Input
                        placeholder="Your name (optional)"
                        value={questionAuthor}
                        onChange={(e) => setQuestionAuthor(e.target.value)}
                      />
                    )}

                    <Textarea
                      placeholder="What would you like to know?"
                      value={newQuestion}
                      onChange={(e) => setNewQuestion(e.target.value)}
                      rows={3}
                    />

                    <Button
                      onClick={submitQuestion}
                      disabled={!newQuestion.trim()}
                      size="sm"
                      className="w-full"
                    >
                      <HelpCircle className="w-4 h-4 mr-2" />
                      Submit Question
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Family Tab (Martyrs only) */}
            {activeTab === "family" && person.type === "martyr" && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">
                    How the Family is Doing
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {person.familyUpdate ||
                      "No family updates available at this time."}
                  </p>
                </div>
              </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>
      <SuggestedActions person={person} onClose={onClose} />
    </div>
  );
}
