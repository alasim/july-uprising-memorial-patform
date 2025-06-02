import { Person } from "@/app/page";
import Image from "next/image";
import Link from "next/link";

function getRelatedDescription(base: Person, rel: Person) {
  const reasons = [];
  if (base.gender === rel.gender)
    reasons.push(rel.gender.charAt(0).toUpperCase() + rel.gender.slice(1));
  if (Math.abs(base.age - rel.age) <= 2) reasons.push(`${rel.age} years`);
  if (base.district === rel.district) reasons.push(rel.district);
  else if (base.division === rel.division) reasons.push(rel.division);
  if (base.profession === rel.profession) reasons.push(rel.profession);
  return reasons.join(", ");
}

export function MoreYouKnowSection({
  person,
  mockData,
}: {
  person: Person;
  mockData: Person[];
}) {
  // Score by number of matching attributes
  const related = mockData
    .filter((p) => p.id !== person.id)
    .map((rel) => {
      let score = 0;
      if (person.gender === rel.gender) score++;
      if (Math.abs(person.age - rel.age) <= 2) score++;
      if (person.district === rel.district) score++;
      else if (person.division === rel.division) score += 0.5;
      if (person.profession === rel.profession) score++;
      return { rel, score };
    })
    .filter(({ score }) => score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  return (
    <section className="mt-10">
      <h2 className="text-lg font-bold mb-4 text-blue-900">More You Know</h2>
      {/* Related People */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2 text-blue-800">
          Related by gender, age, location, or profession
        </h3>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {related.map(({ rel }) => (
            <Link
              key={rel.id}
              href={`/person/${rel.id}`}
              className="min-w-[180px] bg-blue-50 rounded-lg p-3 flex flex-col items-center hover:bg-blue-100 transition"
            >
              <div className="w-12 h-12 rounded-full overflow-hidden border mb-2">
                <Image
                  src={rel.photo || "/placeholder.svg"}
                  alt={rel.name}
                  width={48}
                  height={48}
                  className="object-cover"
                />
              </div>
              <span className="font-semibold text-blue-900 text-sm text-center">
                {rel.name}
              </span>
              <span className="text-xs text-blue-700">
                {rel.type === "martyr" ? "Martyr" : "Injured"}
              </span>
              <span className="text-xs text-gray-500 mt-1 text-center">
                {getRelatedDescription(person, rel)}
              </span>
            </Link>
          ))}
          {related.length === 0 && (
            <span className="text-xs text-gray-500">
              No related people found.
            </span>
          )}
        </div>
      </div>
      {/* Historical Context */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2 text-blue-800">
          About the July Uprising
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed">
          The July Uprising was a pivotal moment in our nation's history, marked
          by the courage and sacrifice of ordinary citizens. This memorial
          honors those who gave their lives or were injured in the struggle for
          justice and freedom. Learn more from the resources below.
        </p>
      </div>
      {/* External Links */}
      <div>
        <h3 className="font-semibold mb-2 text-blue-800">Learn More</h3>
        <ul className="list-disc pl-5 text-sm text-blue-700">
          <li>
            <a
              href="https://en.wikipedia.org/wiki/July_Uprising"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-blue-900"
            >
              Wikipedia: July Uprising
            </a>
          </li>
          <li>
            <a
              href="https://www.bbc.com/news/world-asia"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-blue-900"
            >
              BBC News: South Asia
            </a>
          </li>
          <li>
            <a
              href="https://www.aljazeera.com/where/bangladesh/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-blue-900"
            >
              Al Jazeera: Bangladesh
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
