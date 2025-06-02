"use client";

import { mockData, Person } from "@/data/data";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { BreadcrumbNav } from "./BreadcrumbNav";
import { DonationSidebar } from "./DonationSidebar";
import { HeroSection } from "./HeroSection";
import { MoreYouKnowSection } from "./MoreYouKnowSection";
import { TabsSection } from "./TabsSection";

export default function PersonDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params as { id: string };
  const person = (mockData as Person[]).find((p) => p.id === id);

  const [activeTab, setActiveTab] = useState<
    "story" | "witness" | "questions" | "family"
  >("story");

  if (!person) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-2xl font-bold mb-4">Person Not Found</h1>
        <p>The person you are looking for does not exist.</p>
      </div>
    );
  }

  const donationProgress =
    person?.donationReceived && person?.donationGoal
      ? (person.donationReceived / person.donationGoal) * 100
      : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <BreadcrumbNav person={person} />
      <HeroSection person={person} />
      <div className="max-w-5xl mx-auto px-4 mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <section className="md:col-span-2 bg-white rounded-xl shadow p-6 flex flex-col gap-10">
          <TabsSection person={person} />
          <MoreYouKnowSection person={person} mockData={mockData} />
        </section>
        <DonationSidebar person={person} donationProgress={donationProgress} />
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
Let me know your preference, and I’ll scaffold the Feed page and components for you!
*/
