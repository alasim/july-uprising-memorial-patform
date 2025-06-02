"use client";

import type { Person } from "@/app/page";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Check,
  Heart,
  HelpCircle,
  MessageSquare,
  Share2,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";

interface SuggestedActionsProps {
  person: Person;
  onClose: () => void;
}

export function SuggestedActions({ person, onClose }: SuggestedActionsProps) {
  const [supported, setSupported] = useState(false);
  const [shared, setShared] = useState(false);

  const handleSupport = () => {
    setSupported(true);
    // Mock support action
    console.log("Supporting:", person.name);
    setTimeout(() => setSupported(false), 2000);
  };

  const handleShare = () => {
    setShared(true);
    // Mock share action
    if (navigator.share) {
      navigator.share({
        title: `${person.name} - July Uprising`,
        text: `Learn about ${person.name}'s story from the July Uprising in Bangladesh`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
    setTimeout(() => setShared(false), 2000);
  };

  const actions = [
    {
      icon: supported ? Check : Heart,
      label: supported ? "Supported" : "Support",
      description: "Show your support",
      color: supported ? "bg-green-500" : "bg-red-500",
      onClick: handleSupport,
      count: person.supportCount,
    },
    {
      icon: MessageSquare,
      label: "Submit Info",
      description: "Share witness story",
      color: "bg-blue-500",
      onClick: () => console.log("Submit info for:", person.name),
    },
    {
      icon: shared ? Check : Share2,
      label: shared ? "Shared" : "Share",
      description: "Share their story",
      color: shared ? "bg-green-500" : "bg-purple-500",
      onClick: handleShare,
    },
    {
      icon: HelpCircle,
      label: "Ask Question",
      description: "Get clarification",
      color: "bg-orange-500",
      onClick: () => console.log("Ask question about:", person.name),
      count: person.questions.length,
    },
    {
      icon: Users,
      label: "Visit Family",
      description: "Connect with family",
      color: "bg-green-600",
      onClick: () => console.log("Visit family of:", person.name),
      disabled: person.type !== "martyr",
    },
  ];

  return (
    <div className="">
      <Card className="bg-white/95 backdrop-blur-sm shadow-lg border-0">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-sm">Quick Actions</h3>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex gap-2 flex-wrap">
            {actions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={action.onClick}
                disabled={action.disabled}
                className="flex items-center gap-2 h-auto p-2 flex-col min-w-[80px] relative"
              >
                <div
                  className={`w-8 h-8 rounded-full ${action.color} flex items-center justify-center text-white`}
                >
                  <action.icon className="w-4 h-4" />
                </div>
                <div className="text-center">
                  <div className="text-xs font-medium">{action.label}</div>
                  <div className="text-xs text-gray-500">
                    {action.description}
                  </div>
                </div>
                {action.count && (
                  <Badge
                    variant="secondary"
                    className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs"
                  >
                    {action.count > 999 ? "999+" : action.count}
                  </Badge>
                )}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
