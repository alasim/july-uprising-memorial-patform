import { Person } from "@/app/page";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { QuestionsTab } from "./QuestionsTab";
import { WitnessTab } from "./WitnessTab";

function StoryTab({ person }: { person: Person }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Story</h2>
      <p className="mb-4 text-gray-700 leading-relaxed">{person.story}</p>
      {person.type === "injured" && person.recoveryUpdates && (
        <div>
          <h3 className="font-semibold mb-2">Recovery Updates</h3>
          <div className="space-y-3">
            {person.recoveryUpdates.map((update, index) => (
              <div key={index} className="border-l-2 border-orange-200 pl-4">
                <div className="text-sm text-gray-500 mb-1">{update.date}</div>
                <p className="text-gray-700">{update.update}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      {person.type === "martyr" && person.familyUpdate && (
        <div className="mt-6">
          <h3 className="font-semibold mb-2">Family Update</h3>
          <p className="text-gray-700">{person.familyUpdate}</p>
        </div>
      )}
    </div>
  );
}

function FamilyTab({ person }: { person: Person }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Family Update</h2>
      <p>{person.familyUpdate || "No update available."}</p>
    </div>
  );
}

export function TabsSection({ person }: { person: Person }) {
  const [activeTab, setActiveTab] = useState<
    "story" | "witness" | "questions" | "family"
  >("story");
  return (
    <section>
      <div className="flex gap-1 mb-6 bg-gray-100 p-1 rounded-lg">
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
      {activeTab === "story" && <StoryTab person={person} />}
      {activeTab === "witness" && <WitnessTab person={person} />}
      {activeTab === "questions" && <QuestionsTab person={person} />}
      {activeTab === "family" && person.type === "martyr" && (
        <FamilyTab person={person} />
      )}
    </section>
  );
}
