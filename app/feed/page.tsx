"use client";

import { DonationForm } from "@/app/person/[id]/DonationForm";
import { FilterPanel } from "@/components/filter-panel";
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
  // Add more mock people as needed
];

// Mock feed data
const feedItems = [
  {
    id: "f_request1",
    type: "request",
    personId: "2",
    author: "System",
    time: "Just now",
    content:
      "Fatima Khatun needs urgent medical support. Please consider donating to help her recovery.",
  },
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
  {
    id: "f5",
    type: "request",
    personId: "1",
    author: "System",
    time: "Just now",
    content:
      "Abu Sayed needs urgent medical support. Please consider donating to help him recover.",
  },

  // Add more feed items as needed
];

function FeedItem({ item }: { item: any }) {
  const person = people.find((p) => p.id === item.personId);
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
          <Button variant="outline" size="sm">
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
  } else if (item.type === "request") {
    icon = <DollarSign className="w-5 h-5 text-amber-600 animate-bounce" />;
    badge = (
      <Badge
        variant="outline"
        className="bg-yellow-100 text-yellow-800 border-yellow-400"
      >
        Needs Support
      </Badge>
    );
    actionButton = (
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="default" size="sm" className="w-full">
            <DollarSign className="w-4 h-4 mr-2" />
            Donate Now
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Support {person ? person.name : "this person"}
            </DialogTitle>
          </DialogHeader>
          <DonationForm
            onDonate={(donation) =>
              console.log("Donation submitted:", donation)
            }
          />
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
        <div className="flex items-center justify-between mt-4 pt-4 border-t">
          {person && (
            <Link
              href={`/person/${person.id}`}
              className="text-blue-700 hover:underline text-sm"
            >
              About: {person.name}
            </Link>
          )}
          <div className="w-48">{actionButton}</div>
        </div>
      </div>
    </div>
  );
}

export default function FeedPage() {
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    type: "all" as "all" | "martyr" | "injured",
    division: "all",
    district: "all",
    gender: "all",
    ageGroup: "all",
    search: "",
  });

  const filteredFeed = feedItems.filter((item) => {
    const person = people.find((p) => p.id === item.personId);
    if (!person) return false;

    if (filters.type !== "all" && person.type !== filters.type) return false;
    if (filters.division !== "all" && person.division !== filters.division)
      return false;
    if (filters.district !== "all" && person.district !== filters.district)
      return false;
    if (filters.gender !== "all" && person.gender !== filters.gender)
      return false;
    if (
      filters.search &&
      !person.name.toLowerCase().includes(filters.search.toLowerCase())
    )
      return false;

    return true;
  });

  return (
    <div className="min-h-screen">
      {/* Header with Filter Panel */}
      <div className="sticky top-0 z-10 bg-white border-b">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Feed</h1>
              <p className="text-gray-500 text-sm">
                {filteredFeed.length} items found
              </p>
            </div>
            <FilterPanel
              filters={filters}
              onFiltersChange={setFilters}
              totalCount={filteredFeed.length}
            />
          </div>
        </div>
      </div>

      {/* Main Feed */}
      <ScrollArea className="h-[calc(100vh-200px)] w-full">
        {filteredFeed.length === 0 ? (
          <div className="text-gray-500 text-center py-10">
            No activity found matching your filters.
          </div>
        ) : (
          filteredFeed.map((item) => <FeedItem key={item.id} item={item} />)
        )}
      </ScrollArea>
    </div>
  );
}
