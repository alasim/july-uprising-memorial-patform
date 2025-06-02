import { Person } from "@/app/page";
import { Badge } from "@/components/ui/badge";
import { Shield } from "lucide-react";
import Image from "next/image";

export function HeroSection({ person }: { person: Person }) {
  return (
    <div className="max-w-5xl mx-auto px-4 mt-6 flex flex-col md:flex-row items-center md:items-end gap-8">
      <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-white shadow-lg bg-white">
        <Image
          src={person.photo || "/placeholder.svg"}
          alt={person.name}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex-1 flex flex-col items-center md:items-start gap-2">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            {person.name}
          </h1>
          {person.verified && (
            <Badge variant="secondary" className="bg-green-100 text-green-700">
              <Shield className="w-4 h-4 mr-1" /> Verified
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-3 mt-2">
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
          <span className="text-gray-600">{person.profession}</span>
          <span className="text-gray-400">|</span>
          <span className="text-gray-600">
            {person.district}, {person.division}
          </span>
        </div>
      </div>
    </div>
  );
}
