'use client';

import { Card } from "@/components/ui/Card";
import UserHeader from "../../../components/user/UserHeader";
import MetricsPanel from "../../../components/user/MetricsPanel";
import ChallengeOutcome from "../../../components/user/ChallengeOutcome";
import BadgesPanel from "../../../components/user/BadgesPanel";
import NotificationsPanel from "../../../components/user/NotificationsPanel";
import PointsOverTime from "../../../components/user/PointsOverTime";
import { useSearchParams } from "next/navigation";

export default function UserDetailPage({ params }: { params: { userId: string } }) {
  const searchParams = useSearchParams();
  const asOfDate = searchParams.get("as_of_date") || new Date().toISOString().slice(0, 10);
  const userId = params.userId;

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <Card>
        <UserHeader userId={userId} asOfDate={asOfDate} />
      </Card>
      <Card>
        <MetricsPanel userId={userId} asOfDate={asOfDate} />
      </Card>
      <Card>
        <ChallengeOutcome userId={userId} asOfDate={asOfDate} />
      </Card>
      <Card>
        <BadgesPanel userId={userId} asOfDate={asOfDate} />
      </Card>
      <Card>
        <NotificationsPanel userId={userId} asOfDate={asOfDate} />
      </Card>
      <Card>
        <PointsOverTime userId={userId} asOfDate={asOfDate} />
      </Card>
    </div>
  );
}
