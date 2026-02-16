'use client';

import ChallengesTable from '../../components/challenges/ChallengesTable';

import { Card } from "@/components/ui/Card";
import ChallengesTable from "@/components/challenges/ChallengesTable";

export default function ChallengesPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <Card>
        <ChallengesTable />
      </Card>
    </div>
  );
}
