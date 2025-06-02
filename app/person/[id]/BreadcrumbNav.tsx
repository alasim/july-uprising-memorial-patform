import { Person } from "@/app/page";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function BreadcrumbNav({ person }: { person: Person }) {
  const router = useRouter();
  return (
    <div className="max-w-5xl mx-auto px-4 pt-6 flex items-center gap-2 text-sm text-gray-500">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => router.push("/")}
        className="mr-2"
      >
        <ArrowLeft className="w-5 h-5" />
      </Button>
      <Link href="/" className="hover:underline">
        Home
      </Link>
      <span className="mx-1">/</span>
      <Link href="/" className="hover:underline">
        Memorial
      </Link>
      <span className="mx-1">/</span>
      <span className="text-gray-700 font-semibold">{person.name}</span>
    </div>
  );
}
