"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Filter, Search, X } from "lucide-react";
import { useState } from "react";

interface FilterPanelProps {
  filters: {
    type: "all" | "martyr" | "injured";
    division: string;
    district: string;
    gender: string;
    ageGroup: string;
    search: string;
  };
  onFiltersChange: (filters: any) => void;
  totalCount: number;
}

export function FilterPanel({
  filters,
  onFiltersChange,
  totalCount,
}: FilterPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  console.log("🚀 ~ isOpen:", isOpen);

  const divisions = [
    "Dhaka",
    "Chittagong",
    "Sylhet",
    "Rajshahi",
    "Khulna",
    "Barisal",
    "Rangpur",
    "Mymensingh",
  ];
  const districts = [
    "Dhaka",
    "Chittagong",
    "Sylhet",
    "Comilla",
    "Khulna",
    "Barisal",
  ];

  const updateFilter = (key: string, value: string) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onFiltersChange({
      type: "all",
      division: "all",
      district: "all",
      gender: "all",
      ageGroup: "all",
      search: "",
    });
  };

  const activeFiltersCount = Object.values(filters).filter(
    (value) => value !== "all" && value !== ""
  ).length;

  return (
    <>
      {/* Mobile Filter Toggle */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white/90 backdrop-blur-sm"
      >
        <Filter className="w-4 h-4 mr-2" />
        Filters
        {activeFiltersCount > 0 && (
          <Badge
            variant="destructive"
            className="ml-2 h-5 w-5 p-0 text-xs flex items-center justify-center"
          >
            <span>{activeFiltersCount}</span>
          </Badge>
        )}
      </Button>

      {/* Filter Panel */}
      {isOpen && (
        <Card
          className={`absolute top-20 z-[100] right-4  w-80 max-h-[calc(100vh-2rem)] overflow-y-auto transform transition-transform duration-300 ${
            false ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          } hidden md:block`}
        >
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Filters</CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="outline">{totalCount} results</Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="md:hidden"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Search */}
            <div className="space-y-2">
              <Label htmlFor="search">Search by name</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  id="search"
                  placeholder="Enter name..."
                  value={filters.search}
                  onChange={(e) => updateFilter("search", e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Type Filter */}
            <div className="space-y-2">
              <Label>Category</Label>
              <div className="flex gap-2">
                <Button
                  variant={filters.type === "all" ? "default" : "outline"}
                  size="sm"
                  onClick={() => updateFilter("type", "all")}
                  className="flex-1"
                >
                  All
                </Button>
                <Button
                  variant={filters.type === "martyr" ? "default" : "outline"}
                  size="sm"
                  onClick={() => updateFilter("type", "martyr")}
                  className="flex-1 bg-red-50 border-red-200 text-red-700 hover:bg-red-100"
                >
                  Martyrs
                </Button>
                <Button
                  variant={filters.type === "injured" ? "default" : "outline"}
                  size="sm"
                  onClick={() => updateFilter("type", "injured")}
                  className="flex-1 bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100"
                >
                  Injured
                </Button>
              </div>
            </div>

            {/* Division Filter */}
            <div className="space-y-2">
              <Label>Division</Label>
              <Select
                value={filters.division}
                onValueChange={(value) => updateFilter("division", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select division" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Divisions</SelectItem>
                  {divisions.map((division) => (
                    <SelectItem key={division} value={division}>
                      {division}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* District Filter */}
            <div className="space-y-2">
              <Label>District</Label>
              <Select
                value={filters.district}
                onValueChange={(value) => updateFilter("district", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select district" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Districts</SelectItem>
                  {districts.map((district) => (
                    <SelectItem key={district} value={district}>
                      {district}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Gender Filter */}
            <div className="space-y-2">
              <Label>Gender</Label>
              <Select
                value={filters.gender}
                onValueChange={(value) => updateFilter("gender", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Age Group Filter */}
            <div className="space-y-2">
              <Label>Age Group</Label>
              <Select
                value={filters.ageGroup}
                onValueChange={(value) => updateFilter("ageGroup", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select age group" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Ages</SelectItem>
                  <SelectItem value="18-25">18-25</SelectItem>
                  <SelectItem value="26-35">26-35</SelectItem>
                  <SelectItem value="36-45">36-45</SelectItem>
                  <SelectItem value="46+">46+</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Clear Filters */}
            {activeFiltersCount > 0 && (
              <Button
                variant="outline"
                onClick={clearFilters}
                className="w-full"
              >
                Clear All Filters
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[999] md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Filter Panel */}
      <Card
        className={`fixed top-0 left-0  w-80 h-full overflow-y-auto transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:hidden`}
      >
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Filters</CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline">{totalCount} results</Badge>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Same content as desktop version */}
          <div className="space-y-2">
            <Label htmlFor="search-mobile">Search by name</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                id="search-mobile"
                placeholder="Enter name..."
                value={filters.search}
                onChange={(e) => updateFilter("search", e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Category</Label>
            <div className="flex gap-2">
              <Button
                variant={filters.type === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => updateFilter("type", "all")}
                className="flex-1"
              >
                All
              </Button>
              <Button
                variant={filters.type === "martyr" ? "default" : "outline"}
                size="sm"
                onClick={() => updateFilter("type", "martyr")}
                className="flex-1 bg-red-50 border-red-200 text-red-700 hover:bg-red-100"
              >
                Martyrs
              </Button>
              <Button
                variant={filters.type === "injured" ? "default" : "outline"}
                size="sm"
                onClick={() => updateFilter("type", "injured")}
                className="flex-1 bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100"
              >
                Injured
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Division</Label>
            <Select
              value={filters.division}
              onValueChange={(value) => updateFilter("division", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select division" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Divisions</SelectItem>
                {divisions.map((division) => (
                  <SelectItem key={division} value={division}>
                    {division}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {activeFiltersCount > 0 && (
            <Button variant="outline" onClick={clearFilters} className="w-full">
              Clear All Filters
            </Button>
          )}
        </CardContent>
      </Card>
    </>
  );
}
