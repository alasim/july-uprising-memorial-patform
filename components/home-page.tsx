"use client";

import FeedPage from "@/app/feed/page";
import PeopleListPage from "@/app/people/page";
import { DetailPanel } from "@/components/detail-panel";
import { FilterPanel } from "@/components/filter-panel";
import { Button } from "@/components/ui/button";
import { mockData, Person } from "@/data/data";
import { cn } from "@/lib/utils";
import { Dock, Users } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Dynamically import map to avoid SSR issues
const MapViewer = dynamic(() => import("@/components/map-viewer"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-screen flex items-center justify-center bg-slate-100">
      <div className="text-center">
        <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
        <p className="mt-2">Loading map...</p>
      </div>
    </div>
  ),
});

export default function HomePage() {
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const [filteredData, setFilteredData] = useState<Person[]>(mockData);
  const [showClusters, setShowClusters] = useState(true);
  const [showFeed, setShowFeed] = useState(false);
  const [showPeople, setShowPeople] = useState(false);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [filters, setFilters] = useState({
    type: "all" as "all" | "martyr" | "injured",
    division: "all",
    district: "all",
    gender: "all",
    ageGroup: "all",
    search: "",
  });

  useEffect(() => {
    let filtered = mockData;

    if (filters.type !== "all") {
      filtered = filtered.filter(
        (person: Person) => person.type === filters.type
      );
    }

    if (filters.division !== "all") {
      filtered = filtered.filter(
        (person: Person) => person.division === filters.division
      );
    }

    if (filters.district !== "all") {
      filtered = filtered.filter(
        (person: Person) => person.district === filters.district
      );
    }

    if (filters.gender !== "all") {
      filtered = filtered.filter(
        (person: Person) => person.gender === filters.gender
      );
    }

    if (filters.search) {
      filtered = filtered.filter((person: Person) =>
        person.name.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    setFilteredData(filtered);
  }, [filters]);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-[1001] h-16 bg-white/95 backdrop-blur-sm border-b border-gray-200 px-4 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant={showFeed ? "secondary" : "ghost"}
              onClick={() => setShowFeed(!showFeed)}
            >
              <Dock className="w-4 h-4" />
              Feed
            </Button>
          </div>
          <div>
            <h1 className="text-lg text-center font-bold text-gray-900">
              July Uprising Memorial
            </h1>
            <p className="text-sm text-gray-600">
              Remembering the martyrs and supporting the injured
            </p>
          </div>
          <div className="flex items-center gap-2">
            {/* <Button
              variant={showClusters ? "default" : "outline"}
              size="sm"
              onClick={() => setShowClusters(!showClusters)}
            >
              <Users className="w-4 h-4 mr-2" />
              Clusters
            </Button> */}
            <Button
              variant={showPeople ? "secondary" : "ghost"}
              onClick={() => setShowPeople(!showPeople)}
            >
              <Users className="w-4 h-4" />
              People
            </Button>
            {/* Filter Panel */}
            <FilterPanel
              filters={filters}
              onFiltersChange={setFilters}
              totalCount={filteredData.length}
            />
          </div>
        </div>
      </div>
      <div
        className={cn(
          "max-h-[calc(100vh-100px)] z-[100] absolute top-20 left-4 rounded-md h-full max-w-lg w-full bg-white/95 backdrop-blur-sm border-r border-gray-200 transition-all duration-300",
          showFeed ? "translate-x-0" : "-translate-x-full -left-4"
        )}
      >
        <FeedPage />
      </div>
      <div
        className={cn(
          "max-h-[calc(100vh-100px)] z-[100] absolute top-20 right-4 rounded-md h-full max-w-md w-full bg-white/95 backdrop-blur-sm border-r border-gray-200 transition-all duration-300",
          showPeople ? "translate-x-0" : "translate-x-full -right-4"
        )}
      >
        <PeopleListPage />
      </div>
      {/* Map */}
      <div className="pt-16 h-screen relative z-[1]">
        <MapViewer
          data={filteredData}
          onMarkerClick={setSelectedPerson}
          showClusters={showClusters}
          showHeatmap={showHeatmap}
        />
      </div>

      {/* Detail Panel */}
      {selectedPerson && (
        <DetailPanel
          person={selectedPerson}
          onClose={() => setSelectedPerson(null)}
        />
      )}

      {/* Suggested Actions */}
      {/* {selectedPerson && (
        <SuggestedActions
          person={selectedPerson}
          onClose={() => setSelectedPerson(null)}
        />
      )} */}
    </div>
  );
}
