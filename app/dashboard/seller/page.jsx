"use client";

import { useMemo } from "react";
import AnalyticsEngine from "@/app/lib/andy/analyticsEngine";

export default function SellerDashboard() {
  const metrics = {
    views: 247,
    saves: 36,
    enquiries: 14,
    viewingRequests: 5,
    completedViewings: 2,
    offers: 1,

    descriptionComplete: true,
    imageCount: 12,
    featuresComplete: true,
    locationComplete: true,
    marketingProfileComplete: true
  };

  const dashboard = useMemo(() => {
    return AnalyticsEngine.buildDashboard(metrics);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <div className="mx-auto max-w-7xl">

        <h1 className="text-4xl font-bold mb-2">
          Seller Performance Dashboard
        </h1>

        <p className="text-zinc-400 mb-8">
          Powered by Andy Analytics
        </p>

        <div className="grid gap-6 md:grid-cols-3 mb-8">

          <DashboardCard
            title="Seller Performance"
            value={dashboard.performance.totalScore}
            colour="text-green-400"
          />

          <DashboardCard
            title="Views"
            value={dashboard.funnel.views}
            colour="text-blue-400"
          />

          <DashboardCard
            title="Offers"
            value={dashboard.funnel.offers}
            colour="text-orange-400"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-5 mb-8">

          <ScoreCard
            title="Listing"
            score={dashboard.performance.listingQuality}
          />

          <ScoreCard
            title="Visibility"
            score={dashboard.performance.visibility}
          />

          <ScoreCard
            title="Interest"
            score={dashboard.performance.interest}
          />

          <ScoreCard
            title="Conversion"
            score={dashboard.performance.conversion}
          />

          <ScoreCard
            title="Commercial"
            score={dashboard.performance.commercial}
          />
        </div>

        <div className="bg-zinc-900 rounded-xl p-6 mb-8">

          <h2 className="text-2xl font-semibold mb-6">
            Buyer Funnel
          </h2>

          <div className="grid gap-4 md:grid-cols-6">

            <FunnelCard
              title="Views"
              value={dashboard.funnel.views}
            />

            <FunnelCard
              title="Saves"
              value={dashboard.funnel.saves}
            />

            <FunnelCard
              title="Enquiries"
              value={dashboard.funnel.enquiries}
            />

            <FunnelCard
              title="Requests"
              value={dashboard.funnel.viewingRequests}
            />

            <FunnelCard
              title="Viewings"
              value={dashboard.funnel.completedViewings}
            />

            <FunnelCard
              title="Offers"
              value={dashboard.funnel.offers}
            />
          </div>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6 mb-8">

          <h2 className="text-2xl font-semibold mb-4">
            Andy Recommendation
          </h2>

          <div className="text-xl font-semibold mb-3 text-cyan-400">
            {dashboard.recommendation.title}
          </div>

          <p className="text-zinc-300">
            {dashboard.recommendation.message}
          </p>
        </div>

        <div className="bg-zinc-900 rounded-xl p-6">

          <h2 className="text-2xl font-semibold mb-4">
            Marketing Health
          </h2>

          <div className="space-y-4">

            <HealthRow
              label="Property Views"
              value={dashboard.funnel.views}
            />

            <HealthRow
              label="Saves"
              value={dashboard.funnel.saves}
            />

            <HealthRow
              label="Enquiries"
              value={dashboard.funnel.enquiries}
            />

            <HealthRow
              label="Viewings"
              value={dashboard.funnel.completedViewings}
            />

            <HealthRow
              label="Offers"
              value={dashboard.funnel.offers}
            />
          </div>
        </div>

      </div>
    </div>
  );
}

function DashboardCard({
  title,
  value,
  colour
}) {
  return (
    <div className="bg-zinc-900 rounded-xl p-6">
      <div className="text-zinc-400 text-sm mb-2">
        {title}
      </div>

      <div className={`text-5xl font-bold ${colour}`}>
        {Math.round(value)}
      </div>
    </div>
  );
}

function ScoreCard({
  title,
  score
}) {
  return (
    <div className="bg-zinc-900 rounded-xl p-4 text-center">

      <div className="text-zinc-400 text-sm">
        {title}
      </div>

      <div className="text-3xl font-bold mt-2">
        {Math.round(score)}
      </div>

    </div>
  );
}

function FunnelCard({
  title,
  value
}) {
  return (
    <div className="bg-zinc-800 rounded-xl p-4 text-center">
      <div className="text-zinc-400 text-sm">
        {title}
      </div>

      <div className="text-2xl font-bold mt-2">
        {value}
      </div>
    </div>
  );
}

function HealthRow({
  label,
  value
}) {
  return (
    <div className="flex items-center justify-between border-b border-zinc-800 pb-3">

      <span className="text-zinc-300">
        {label}
      </span>

      <span className="font-semibold">
        {value}
      </span>

    </div>
  );
}
``
