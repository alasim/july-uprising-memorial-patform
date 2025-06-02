import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

export interface Donation {
  id: string;
  name?: string;
  amount: number;
  message?: string;
  date: string;
}

export function DonationForm({
  onDonate,
}: {
  onDonate: (donation: Donation) => void;
}) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) return;
    setSubmitting(true);
    setTimeout(() => {
      onDonate({
        id: Date.now().toString(),
        name: name.trim() || undefined,
        amount: Number(amount),
        message: message.trim() || undefined,
        date: new Date().toISOString().slice(0, 10),
      });
      setName("");
      setAmount("");
      setMessage("");
      setSubmitting(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
    }, 600);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h4 className="font-medium mb-3">Make a Donation</h4>
      <div className="space-y-2">
        <Label htmlFor="donor-name">Your Name (optional)</Label>
        <Input
          id="donor-name"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="donation-amount">Amount (৳)</Label>
        <Input
          id="donation-amount"
          type="number"
          min={1}
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="donation-message">Message (optional)</Label>
        <Textarea
          id="donation-message"
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={2}
        />
      </div>
      <Button
        type="submit"
        disabled={
          !amount || isNaN(Number(amount)) || Number(amount) <= 0 || submitting
        }
        className="w-full"
      >
        {submitting ? "Submitting..." : "Donate"}
      </Button>
      {success && (
        <div className="text-green-700 text-sm text-center">
          Thank you for your donation!
        </div>
      )}
    </form>
  );
}
