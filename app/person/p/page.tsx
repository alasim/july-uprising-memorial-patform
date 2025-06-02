"use client";

import { DonationForm } from "@/app/person/[id]/DonationForm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import {
  DollarSign,
  Heart,
  HelpCircle,
  PlusCircle,
  Send,
  User,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";

// Mock people data (replace with real data source)
const people: any[] = [
  {
    id: "1",
    name: "Abu Sayed",
    type: "martyr",
    photo: "/placeholder.svg?height=200&width=200",
    division: "Dhaka",
    district: "Dhaka",
    union: "Ramna",
    age: 25,
    gender: "male",
    profession: "Student",
    story:
      "Abu Sayed was a brave student who stood for justice during the July uprising. His sacrifice will never be forgotten.",
    coordinates: [23.7465, 90.3763],
    verified: true,
    familyUpdate:
      "His family is receiving support from the community. His mother says his sacrifice gives her strength to continue.",
    supportCount: 1247,
    witnessStories: [],
    questions: [],
  },
  {
    id: "2",
    name: "Fatima Khatun",
    type: "injured",
    photo: "/placeholder.svg?height=200&width=200",
    division: "Chittagong",
    district: "Chittagong",
    union: "Panchlaish",
    age: 22,
    gender: "female",
    profession: "Teacher",
    story:
      "Fatima was injured while helping other protesters. She continues to recover with determination.",
    coordinates: [22.3569, 91.7832],
    verified: true,
    donationReceived: 75000,
    donationGoal: 150000,
    recoveryUpdates: [],
    supportCount: 892,
    witnessStories: [],
    questions: [],
  },
];

// Mock feed data
const feedItems = [
  {
    id: "f1",
    type: "story",
    personId: "1",
    author: "Rahim Ahmed",
    time: "2 hours ago",
    content:
      "I was there when Abu Sayed made his final stand. His courage inspired us all.",
  },
  {
    id: "f2",
    type: "donation",
    personId: "2",
    author: "Ayesha",
    time: "3 hours ago",
    content: "Donated ৳1000 to Fatima Khatun. Praying for your recovery!",
  },
  {
    id: "f3",
    type: "question",
    personId: "2",
    author: "Anonymous",
    time: "5 hours ago",
    content: "What type of medical support does she need?",
  },
  {
    id: "f4",
    type: "followup",
    personId: "2",
    author: "Fatima Khatun",
    time: "1 day ago",
    content:
      "Physical therapy is going well. Able to walk short distances now.",
  },
];

function FeedItem({ item }: { item: any }) {
  let icon = <User className="w-5 h-5 text-gray-400" />;
  let badge = null;
  let actionButton = null;
  const [questionText, setQuestionText] = useState("");
  const [followupText, setFollowupText] = useState("");

  if (item.type === "story") {
    icon = <Heart className="w-5 h-5 text-red-500" />;
    badge = <Badge variant="destructive">Story</Badge>;
    actionButton = (
      <Link href="/story-submission">
        <Button variant="outline" size="sm" className="w-full">
          <Heart className="w-4 h-4 mr-2" />
          Submit Story
        </Button>
      </Link>
    );
  } else if (item.type === "donation") {
    icon = <DollarSign className="w-5 h-5 text-orange-500" />;
    badge = <Badge variant="outline">Donation</Badge>;
    actionButton = (
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline" size="sm" className="w-full">
            <DollarSign className="w-4 h-4 mr-2" />
            Donate Now
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Make a Donation</DialogTitle>
          </DialogHeader>
          <DonationForm
            onDonate={(donation) =>
              console.log("Donation submitted:", donation)
            }
          />
        </DialogContent>
      </Dialog>
    );
  } else if (item.type === "question") {
    icon = <HelpCircle className="w-5 h-5 text-blue-500" />;
    badge = <Badge variant="secondary">Q&A</Badge>;
    actionButton = (
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline" size="sm" className="w-full">
            <HelpCircle className="w-4 h-4 mr-2" />
            Ask Question
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Ask a Question</DialogTitle>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              console.log("Question submitted:", { question: questionText });
              setQuestionText("");
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="question">Your Question</Label>
              <Textarea
                id="question"
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="mt-2 w-full">
              <Send className="w-4 h-4 mr-2" />
              Submit Question
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    );
  } else if (item.type === "followup") {
    icon = <PlusCircle className="w-5 h-5 text-green-600" />;
    badge = <Badge variant="default">Follow-up</Badge>;
    actionButton = (
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline" size="sm" className="w-full">
            <PlusCircle className="w-4 h-4 mr-2" />
            Submit Follow-up
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Submit a Follow-up</DialogTitle>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              console.log("Follow-up submitted:", { followup: followupText });
              setFollowupText("");
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="followup">Your Follow-up</Label>
              <Textarea
                id="followup"
                value={followupText}
                onChange={(e) => setFollowupText(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="mt-2 w-full">
              <Send className="w-4 h-4 mr-2" />
              Submit Follow-up
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-5 flex gap-4 mb-4">
      <div className="flex flex-col items-center gap-2">
        {icon}
        <span className="text-xs text-gray-400">{item.time}</span>
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-semibold text-gray-900">{item.author}</span>
          {badge}
        </div>
        <div className="text-gray-700 mb-2 whitespace-pre-line">
          {item.content}
        </div>
        <div className="flex items-center justify-end mt-4 pt-4 border-t">
          <div className="w-48">{actionButton}</div>
        </div>
      </div>
    </div>
  );
}

export default function PersonPage() {
  const params = useParams();
  const person = people.find((p) => p.id === params.id);
  const personFeed = feedItems.filter((item) => item.personId === params.id);

  if (!person) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Person Not Found</h1>
          <p className="text-gray-500">
            The person you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">{person.name}</h1>
              <p className="text-gray-500 text-sm">
                {person.type === "martyr" ? "Martyr" : "Injured"} • {person.age}{" "}
                years • {person.profession}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Heart className="w-4 h-4 mr-2" />
                Support ({person.supportCount})
              </Button>
              <Button variant="default" size="sm">
                <DollarSign className="w-4 h-4 mr-2" />
                Donate
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-4">
        <div className="grid grid-cols-3 gap-6">
          {/* Left Column: Person Info */}
          <div className="col-span-1">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="aspect-square w-full rounded-lg overflow-hidden mb-4">
                <img
                  src={person.photo}
                  alt={person.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900">Location</h3>
                  <p className="text-gray-600">
                    {person.division}, {person.district}
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Story</h3>
                  <p className="text-gray-600 whitespace-pre-line">
                    {person.story}
                  </p>
                </div>
                {person.type === "injured" && (
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Donation Progress
                    </h3>
                    <div className="mt-2">
                      <div className="h-2 bg-gray-200 rounded-full">
                        <div
                          className="h-2 bg-green-500 rounded-full"
                          style={{
                            width: `${
                              (person.donationReceived / person.donationGoal) *
                              100
                            }%`,
                          }}
                        />
                      </div>
                      <div className="flex justify-between text-sm mt-1">
                        <span>৳{person.donationReceived}</span>
                        <span>৳{person.donationGoal}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Feed */}
          <div className="col-span-2">
            <ScrollArea className="h-[calc(100vh-200px)]">
              {personFeed.length === 0 ? (
                <div className="text-gray-500 text-center py-10">
                  No activity yet.
                </div>
              ) : (
                personFeed.map((item) => <FeedItem key={item.id} item={item} />)
              )}
            </ScrollArea>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 
How to Start
Create a new Feed page (e.g., /feed).
Design the layout: left sidebar (people list), right main feed.
Create a FeedItem component for each activity type.
Mock some feed data to start.
Add actions (buttons/forms) for each feed item type.
Would you like to:
Start with a global feed (all people, all activity)?
Or a person-specific feed (select a person, see their feed)?
Or both (with a toggle)?
Let me know your preference, and I'll scaffold the Feed page and components for you!
*/
