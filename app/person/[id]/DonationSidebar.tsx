import { Person } from "@/app/page";
import { SuggestedActions } from "@/components/suggested-actions";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Briefcase, DollarSign, Heart, MapPin, User, X } from "lucide-react";
import { useState } from "react";
import { Donation, DonationForm } from "./DonationForm";

export function DonationSidebar({
  person,
  donationProgress,
}: {
  person: Person;
  donationProgress: number;
}) {
  // Mocked initial donations
  const [donations, setDonations] = useState<Donation[]>([
    {
      id: "1",
      name: "Rahim",
      amount: 500,
      message: "Get well soon!",
      date: "2024-06-01",
    },
    {
      id: "2",
      name: "Ayesha",
      amount: 1000,
      message: "Praying for your recovery.",
      date: "2024-06-02",
    },
    {
      id: "3",
      name: undefined,
      amount: 200,
      message: "Stay strong!",
      date: "2024-06-03",
    },
    {
      id: "4",
      name: "Faruk",
      amount: 300,
      message: "Small help, big prayers.",
      date: "2024-06-04",
    },
  ]);
  const [received, setReceived] = useState(
    person.donationReceived || donations.reduce((sum, d) => sum + d.amount, 0)
  );
  const [showForm, setShowForm] = useState(false);

  function handleDonate(donation: Donation) {
    setDonations((prev) => [donation, ...prev]);
    setReceived((prev) => prev + donation.amount);
    setShowForm(false);
  }

  return (
    <aside className="bg-white rounded-xl shadow p-6 flex flex-col gap-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Quick Info</h3>
        <div className="flex flex-col gap-2 text-sm text-gray-700">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-gray-400" />
            <span>
              {person.gender}, {person.age} years
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span>
              {person.district}, {person.division}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-gray-400" />
            <span>{person.profession}</span>
          </div>
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-gray-400" />
            <span>{person.supportCount} supporters</span>
          </div>
        </div>
      </div>
      {/* Donation Progress for Injured */}
      {person.type === "injured" && person.donationGoal && (
        <div className="bg-orange-50 rounded-lg p-4 flex flex-col gap-4">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-base font-semibold text-orange-800">
                Medical Fund
              </span>
              <span className="text-sm text-gray-600">
                ৳{received.toLocaleString()} / ৳
                {person.donationGoal.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <Progress
                value={Math.min((received / person.donationGoal) * 100, 100)}
                className="h-3 flex-1"
              />
              <span className="text-xs text-gray-700 font-semibold min-w-[40px] text-right">
                {Math.round((received / person.donationGoal) * 100)}%
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
              <span>Donors:</span>
              <span className="font-semibold text-gray-700">
                {donations.length}
              </span>
            </div>
          </div>
          {/* Recent Donations */}
          <div>
            <h4 className="text-xs font-semibold text-orange-700 mb-1">
              Recent Donations
            </h4>
            <ul className="space-y-1 text-xs max-h-32 overflow-y-auto">
              {donations.slice(0, 6).map((d) => (
                <li key={d.id}>
                  <span className="font-semibold">{d.name || "Anonymous"}</span>
                  : "{d.message || "No message"}"{" "}
                  <span className="text-gray-400">৳{d.amount}</span>
                </li>
              ))}
            </ul>
          </div>
          {!showForm ? (
            <Button
              size="sm"
              className="w-full mt-1 bg-orange-600 hover:bg-orange-700"
              onClick={() => setShowForm(true)}
            >
              <DollarSign className="w-4 h-4 mr-2" /> Donate Now
            </Button>
          ) : (
            <div className="relative mt-2">
              <Button
                size="icon"
                variant="ghost"
                className="absolute top-0 right-0 z-10"
                onClick={() => setShowForm(false)}
                aria-label="Close donation form"
              >
                <X className="w-4 h-4" />
              </Button>
              <DonationForm onDonate={handleDonate} />
            </div>
          )}
        </div>
      )}
      {/* Suggested Actions */}
      <SuggestedActions person={person} onClose={() => {}} />
    </aside>
  );
}
