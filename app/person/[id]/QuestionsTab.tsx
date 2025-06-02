import { Person } from "@/app/page";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { HelpCircle } from "lucide-react";
import { useState } from "react";

export function QuestionsTab({ person }: { person: Person }) {
  const [questions, setQuestions] = useState(person.questions || []);
  const [newQuestion, setNewQuestion] = useState("");
  const [author, setAuthor] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    setSubmitting(true);
    setTimeout(() => {
      setQuestions([
        ...questions,
        {
          id: Date.now().toString(),
          question: newQuestion,
          anonymous,
          author: anonymous ? undefined : author,
          status: "pending",
          date: new Date().toISOString().slice(0, 10),
        },
      ]);
      setNewQuestion("");
      setAuthor("");
      setAnonymous(false);
      setSubmitting(false);
    }, 600);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-2">Questions & Answers</h2>
        {questions.length === 0 ? (
          <p>No questions yet.</p>
        ) : (
          <ul className="space-y-2">
            {questions.map((q) => (
              <li key={q.id} className="bg-gray-50 p-3 rounded">
                <p className="mb-1 font-medium">Q: {q.question}</p>
                {q.answer ? (
                  <p className="text-green-700">A: {q.answer}</p>
                ) : (
                  <p className="text-gray-400">No answer yet.</p>
                )}
                <div className="text-xs text-gray-500 flex gap-2 items-center">
                  {q.anonymous ? "Anonymous" : q.author}
                  <span>{q.date}</span>
                  <Badge
                    variant={q.status === "answered" ? "secondary" : "outline"}
                    className={
                      q.status === "answered"
                        ? "bg-green-100 text-green-700"
                        : ""
                    }
                  >
                    {q.status === "answered" ? "Answered" : "Pending"}
                  </Badge>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
      <Separator />
      <form onSubmit={handleSubmit} className="space-y-4">
        <h4 className="font-medium mb-3">Ask a Question</h4>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="question-anonymous"
            checked={anonymous}
            onCheckedChange={(checked) => setAnonymous(!!checked)}
          />
          <Label htmlFor="question-anonymous" className="text-sm">
            Ask anonymously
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
          placeholder="What would you like to know?"
          value={newQuestion}
          onChange={(e) => setNewQuestion(e.target.value)}
          rows={3}
        />
        <Button
          type="submit"
          disabled={!newQuestion.trim() || submitting}
          size="sm"
          className="w-full"
        >
          <HelpCircle className="w-4 h-4 mr-2" />
          {submitting ? "Submitting..." : "Submit Question"}
        </Button>
      </form>
    </div>
  );
}
