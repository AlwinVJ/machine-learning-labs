import type { Lab } from "@/data/labs";
import { LabCard } from "./LabCard";

export function LabGrid({ labs }: { labs: Lab[] }) {
  if (labs.length === 0) {
    return (
      <p role="status" className="py-16 text-center text-muted-foreground">
        No learning labs found
      </p>
    );
  }
  return (
    <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {labs.map((lab) => (
        <li key={lab.id}>
          <LabCard lab={lab} />
        </li>
      ))}
    </ul>
  );
}
