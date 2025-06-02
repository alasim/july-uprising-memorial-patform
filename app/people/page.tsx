"use client";

import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { mockData, Person } from "@/data/data";
import Link from "next/link";

export default function PeopleListPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-10 bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">People</h1>
          <span className="text-gray-500 text-sm">{mockData.length} total</span>
        </div>
      </div>
      <main className="container mx-auto px-4 py-8">
        <ScrollArea className="h-[calc(100vh-120px)] w-full">
          <div className="grid grid-cols-1 gap-6">
            {mockData.map((person: Person) => (
              <Link
                key={person.id}
                href={`/person/${person.id}`}
                className="block bg-white rounded-lg shadow hover:shadow-lg transition p-4 group"
              >
                <div className="flex gap-4 items-center">
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                    <img
                      src={person.photo}
                      alt={person.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-gray-900 group-hover:text-blue-700 transition">
                        {person.name}
                      </span>
                      <Badge
                        variant={
                          person.type === "martyr" ? "destructive" : "default"
                        }
                      >
                        {person.type.charAt(0).toUpperCase() +
                          person.type.slice(1)}
                      </Badge>
                    </div>
                    <div className="text-gray-600 text-sm mb-1">
                      {person.division}, {person.district}
                    </div>
                    <div className="text-gray-500 text-xs line-clamp-2">
                      {person.story}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </ScrollArea>
      </main>
    </div>
  );
}
