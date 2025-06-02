import { Person } from "@/app/page";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";
import { useState } from "react";

export function WitnessTab({ person }: { person: Person }) {
  const [witnessStories, setWitnessStories] = useState(
    person.witnessStories || []
  );
  const [newStory, setNewStory] = useState("");
  const [author, setAuthor] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!newStory.trim()) return;
    setSubmitting(true);
    setTimeout(() => {
      setWitnessStories([
        ...witnessStories,
        {
          id: Date.now().toString(),
          story: newStory,
          anonymous,
          author: anonymous ? undefined : author,
          approved: false,
          date: new Date().toISOString().slice(0, 10),
        },
      ]);
      setNewStory("");
      setAuthor("");
      setAnonymous(false);
      setSubmitting(false);
    }, 600);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-2">Witness Stories</h2>
        {witnessStories.length === 0 ? (
          <p>No witness stories yet.</p>
        ) : (
          <ul className="space-y-2">
            {witnessStories.map((ws) => (
              <li key={ws.id} className="bg-gray-50 p-3 rounded">
                <p className="mb-1">{ws.story}</p>
                <div className="text-xs text-gray-500 flex gap-2 items-center">
                  {ws.anonymous ? "Anonymous" : ws.author}
                  <span>{ws.date}</span>
                  {ws.approved && (
                    <Badge
                      variant="secondary"
                      className="bg-green-100 text-green-700 ml-2"
                    >
                      Approved
                    </Badge>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
      <Separator />
      <form onSubmit={handleSubmit} className="space-y-4">
        <h4 className="font-medium mb-3">Share Your Witness Story</h4>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="witness-anonymous"
            checked={anonymous}
            onCheckedChange={(checked) => setAnonymous(!!checked)}
          />
          <Label htmlFor="witness-anonymous" className="text-sm">
            Submit anonymously
          </Label>
        </div>
        {!anonymous && (
          <Input
            placeholder="Your name (optional)"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        )}
        <Textarea
          placeholder="Share what you witnessed..."
          value={newStory}
          onChange={(e) => setNewStory(e.target.value)}
          rows={3}
        />
        <Button
          type="submit"
          disabled={!newStory.trim() || submitting}
          size="sm"
          className="w-full"
        >
          <Send className="w-4 h-4 mr-2" />
          {submitting ? "Submitting..." : "Submit Story"}
        </Button>
        <p className="text-xs text-gray-500">
          Stories are reviewed before being published to ensure accuracy and
          respect.
        </p>
      </form>
    </div>
  );
}
