// frontend/app/lender/dashboard/page.jsx
"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/authcontext";
import {
  fetchLenderProfile,
  fetchLenderApplications,
  fetchLenderBorrowers,
  fetchLenderPayments,
  fetchLenderPipeline,
  fetchLenderIntelligence,
} from "@/lib/api/lender";

export default function LenderDashboardPage() {
  const { user } = useAuth();

  const [profile, setProfile] = useState(null);
  const [applications, setApplications] = useState([]);
  const [borrowers, setBorrowers] = useState([]);
  const [payments, setPayments] = useState([]);
  const [pipeline, setPipeline] = useState(null);
  const [intel, setIntel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const token = localStorage.getItem("token");

        const [
          profileData,
          appsData,
          borrowersData,
          paymentsData,
          pipelineData,
          intelData,
        ] = await Promise.all([
          fetchLenderProfile(token),
          fetchLenderApplications(token),
          fetchLenderBorrowers(token),
          fetchLenderPayments(token),
          fetchLenderPipeline(token),
          fetchLenderIntelligence(token),
        ]);

        setProfile(profileData);
        setApplications(appsData);
        setBorrowers(borrowersData);
        setPayments(paymentsData);
        setPipeline(pipelineData);
        setIntel(intelData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  if (loading) {
    return <div className="text-gray-600">Loading lender dashboard…</div>;
  }

  const totalApproved = applications.filter(
    (a) => a.status === "Approved"
  ).length;
  const totalUnderReview = applications.filter(
    (a) => a.status === "Under Review"
  ).length;
  const totalRejected = applications.filter(
    (a) => a.status === "Rejected"
  ).length;

  const totalExposure = applications
    .filter((a) => a.status === "Approved")
    .reduce((sum, a) => sum + (a.amount || 0), 0);

  const totalRepaid = payments.reduce(
    (sum, p) => sum + (p.amount || 0),
    0
  );

  return (
    <div className="space-y-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Lender Dashboard</h1>
        <p className="text-gray-600">
          Welcome back, {profile?.name || user?.email}
        </p>
      </header>

      {/* Top metrics */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Stat
          title="Total Applications"
          value={applications.length}
          subtitle="All time"
        />
        <Stat
          title="Approved"
          value={totalApproved}
          subtitle="Current book"
        />
        <Stat
          title="Total Exposure (€)"
          value={totalExposure.toLocaleString()}
          subtitle="Approved volume"
        />
        <Stat
          title="Total Repaid (€)"
          value={totalRepaid.toLocaleString()}
          subtitle="Payments received"
        />
      </section>

      {/* Pipeline + risk */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Pipeline Overview">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <Metric
              label="New"
              value={pipeline?.new || 0}
            />
            <Metric
              label="Under Review"
              value={pipeline?.underReview || 0}
            />
            <Metric
              label="Approved"
              value={pipeline?.approved || 0}
            />
            <Metric
              label="Rejected"
              value={pipeline?.rejected || 0}
            />
          </div>
        </Card>

        <Card title="Risk & Performance">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <Metric
              label="Avg Risk Score"
              value={intel?.averageRiskScore ?? "-"}
            />
            <Metric
              label="High-Risk Deals"
              value={intel?.highRiskCount ?? 0}
            />
            <Metric
              label="Default Rate"
              value={
                intel?.defaultRate != null
                  ? `${intel.defaultRate}%`
                  : "-"
              }
            />
            <Metric
              label="Approval Rate"
              value={
                intel?.approvalRate != null
                  ? `${intel.approvalRate}%`
                  : "-"
              }
            />
          </div>
        </Card>

        <Card title="Borrower Base">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <Metric
              label="Active Borrowers"
              value={borrowers.length}
            />
            <Metric
              label="New This Month"
              value={intel?.newBorrowersThisMonth ?? 0}
            />
            <Metric
              label="Avg Ticket Size"
              value={
                intel?.averageTicketSize != null
                  ? `€${intel.averageTicketSize.toLocaleString()}`
                  : "-"
              }
            />
            <Metric
              label="Top Sector"
              value={intel?.topSector || "-"}
            />
          </div>
        </Card>
      </section>

      {/* Recent applications */}
      <section className="bg-white p-6 rounded-xl shadow-sm border space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Recent Applications</h2>
          <a
            href="/lender/applications"
            className="text-sm text-blue-600 hover:underline"
          >
            View all
          </a>
        </div>

        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="py-2 text-left">ID</th>
              <th className="py-2 text-left">Company</th>
              <th className="py-2 text-left">Amount</th>
              <th className="py-2 text-left">Status</th>
              <th className="py-2 text-left">Updated</th>
            </tr>
          </thead>
          <tbody>
            {applications.slice(0, 5).map((app) => (
              <tr key={app.id} className="border-b">
                <td className="py-3">{app.id}</td>
                <td>{app.company}</td>
                <td>€{(app.amount || 0).toLocaleString()}</td>
                <td>{app.status}</td>
                <td>{app.updated}</td>
              </tr>
            ))}

            {applications.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="py-6 text-center text-gray-500"
                >
                  No applications yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      {/* Recent payments */}
      <section className="bg-white p-6 rounded-xl shadow-sm border space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Recent Payments</h2>
          <a
            href="/lender/payments"
            className="text-sm text-blue-600 hover:underline"
          >
            View all
          </a>
        </div>

        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="py-2 text-left">ID</th>
              <th className="py-2 text-left">Borrower</th>
              <th className="py-2 text-left">Amount</th>
              <th className="py-2 text-left">Date</th>
              <th className="py-2 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.slice(0, 5).map((p) => (
              <tr key={p.id} className="border-b">
                <td className="py-3">{p.id}</td>
                <td>{p.borrowerName}</td>
                <td>€{(p.amount || 0).toLocaleString()}</td>
                <td>{p.date}</td>
                <td>{p.status}</td>
              </tr>
            ))}

            {payments.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="py-6 text-center text-gray-500"
                >
                  No payments recorded.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}

function Stat({ title, value, subtitle }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-3xl font-bold mt-2">{value}</p>
      {subtitle && (
        <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
      )}
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border space-y-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      {children}
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-sm font-medium mt-1">{value}</p>
    </div>
  );
}
