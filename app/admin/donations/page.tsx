"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type DonationStatus = "pending" | "approved" | "rejected";

type Donation = {
  id: string;
  donor_name: string;
  donor_mobile: string | null;
  amount: number;
  upi_transaction_id: string;
  payment_status: DonationStatus;
  receipt_number: string | null;
  created_at: string;
  approved_at: string | null;
};

type Filter = "all" | DonationStatus;

export default function AdminDonationsPage() {
  const router = useRouter();

  const [donations, setDonations] = useState<Donation[]>([]);
  const [filter, setFilter] = useState<Filter>("pending");
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Get the authenticated Supabase access token.
  const getToken = async () => {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    if (error) {
      throw new Error("Unable to retrieve admin session.");
    }

    return session?.access_token;
  };

  // Load donations from the protected API.
  const loadDonations = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      const token = session?.access_token;

      if (!token) {
        router.replace("/admin/login");
        return;
      }

      const response = await fetch("/api/admin/donations", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });

      if (response.status === 401 || response.status === 403) {
        await supabase.auth.signOut();
        router.replace("/admin/login");
        return;
      }

      if (!response.ok) {
        throw new Error("Unable to load donation records.");
      }

      const data = await response.json();

      setDonations(
        Array.isArray(data.donations) ? data.donations : []
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading donations."
      );
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    void loadDonations();
  }, [loadDonations]);

  // Approve or reject a donation.
  const updateDonation = async (
    id: string,
    status: "approved" | "rejected"
  ) => {
    const donation = donations.find((item) => item.id === id);

    if (!donation || donation.payment_status !== "pending") {
      setError("This donation is no longer pending.");
      return;
    }

    const action = status === "approved" ? "approve" : "reject";

    const confirmationMessage =
      status === "approved"
        ? `Have you verified the payment of ${formatAmount(
            Number(donation.amount)
          )} from ${donation.donor_name} in your SBI account?\n\nUPI Reference: ${
            donation.upi_transaction_id
          }\n\nApprove this donation?`
        : `Are you sure you want to reject the donation from ${donation.donor_name}?`;

    if (!window.confirm(confirmationMessage)) {
      return;
    }

    setProcessingId(id);
    setError("");
    setMessage("");

    try {
      const token = await getToken();

      if (!token) {
        router.replace("/admin/login");
        return;
      }

      const response = await fetch(
        `/api/admin/donations/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to update donation."
        );
      }

      setMessage(
        status === "approved"
          ? "Donation approved successfully."
          : "Donation rejected successfully."
      );

      await loadDonations();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update donation."
      );
    } finally {
      setProcessingId(null);
    }
  };

  // Logout
  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  };

  // Format currency.
  const formatAmount = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(value);
  };

  // Format date.
  const formatDate = (value: string) => {
    return new Date(value).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  // Filter donations.
  const filteredDonations = donations.filter((donation) => {
    const matchesStatus =
      filter === "all" || donation.payment_status === filter;

    const query = search.toLowerCase().trim();

    const matchesSearch =
      donation.donor_name.toLowerCase().includes(query) ||
      donation.upi_transaction_id.toLowerCase().includes(query) ||
      donation.id.toLowerCase().includes(query) ||
      (donation.donor_mobile || "")
        .toLowerCase()
        .includes(query);

    return matchesStatus && matchesSearch;
  });

  // Dashboard statistics.
  const pendingCount = donations.filter(
    (donation) => donation.payment_status === "pending"
  ).length;

  const approvedCount = donations.filter(
    (donation) => donation.payment_status === "approved"
  ).length;

  const rejectedCount = donations.filter(
    (donation) => donation.payment_status === "rejected"
  ).length;

  const totalApproved = donations
    .filter((donation) => donation.payment_status === "approved")
    .reduce(
      (total, donation) => total + Number(donation.amount),
      0
    );

  const filters: Filter[] = [
    "all",
    "pending",
    "approved",
    "rejected",
  ];

  const getStatusStyle = (status: DonationStatus) => {
    switch (status) {
      case "approved":
        return "bg-green-500/10 text-green-400 border-green-500/20";

      case "rejected":
        return "bg-red-500/10 text-red-400 border-red-500/20";

      default:
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
    }
  };

  return (
    <main className="min-h-screen bg-[#0B1020] px-4 py-28 text-white md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}

        <div className="flex flex-wrap items-center justify-between gap-6">

          <div>
            <p className="text-sm tracking-[0.3em] text-amber-400">
              MUSHIKA UNION
            </p>

            <h1
              className="mt-4 text-3xl font-bold text-amber-100 md:text-4xl"
              style={{
                fontFamily: "var(--font-cinzel)",
              }}
            >
              Donation Dashboard
            </h1>

            <p className="mt-3 text-sm text-gray-400">
              Manage and verify community contributions
            </p>
          </div>

          <div className="flex gap-3">

            <button
              type="button"
              onClick={() => void loadDonations()}
              disabled={loading}
              className="rounded-xl border border-amber-400/30 px-5 py-3 text-sm font-medium text-amber-300 transition hover:bg-amber-400/10 disabled:opacity-50"
            >
              Refresh
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="rounded-xl border border-red-400/30 px-5 py-3 text-sm font-medium text-red-300 transition hover:bg-red-400/10"
            >
              Logout
            </button>

          </div>
        </div>

        {/* SUMMARY CARDS */}

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border border-yellow-400/20 bg-white/5 p-6">
            <p className="text-sm text-gray-400">
              Pending Donations
            </p>

            <p className="mt-4 text-3xl font-bold text-yellow-400">
              {pendingCount}
            </p>
          </div>

          <div className="rounded-2xl border border-green-400/20 bg-white/5 p-6">
            <p className="text-sm text-gray-400">
              Approved Donations
            </p>

            <p className="mt-4 text-3xl font-bold text-green-400">
              {approvedCount}
            </p>
          </div>

          <div className="rounded-2xl border border-red-400/20 bg-white/5 p-6">
            <p className="text-sm text-gray-400">
              Rejected Donations
            </p>

            <p className="mt-4 text-3xl font-bold text-red-400">
              {rejectedCount}
            </p>
          </div>

          <div className="rounded-2xl border border-amber-400/20 bg-white/5 p-6">
            <p className="text-sm text-gray-400">
              Total Approved Amount
            </p>

            <p className="mt-4 text-3xl font-bold text-amber-300">
              {formatAmount(totalApproved)}
            </p>
          </div>

        </div>

        {/* FILTER SECTION */}

        <div className="mt-10 rounded-2xl border border-amber-400/20 bg-white/5 p-5 md:p-6">

          <div className="flex flex-wrap items-center justify-between gap-5">

            <div className="flex flex-wrap gap-2">

              {filters.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setFilter(value)}
                  className={`rounded-xl px-5 py-3 text-sm font-medium capitalize transition ${
                    filter === value
                      ? "bg-amber-400 text-black"
                      : "bg-white/10 text-gray-300 hover:bg-white/20"
                  }`}
                >
                  {value}
                </button>
              ))}

            </div>

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search donor or transaction..."
              aria-label="Search donations"
              className="w-full rounded-xl border border-white/10 bg-[#151D32] px-5 py-3 text-sm text-white outline-none focus:border-amber-400 md:w-80"
            />

          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">

            <p className="text-sm text-gray-400">
              Showing {filteredDonations.length} donation
              {filteredDonations.length !== 1 ? "s" : ""}
            </p>

            <p className="text-xs text-gray-500">
              Verify payments before approval
            </p>

          </div>

        </div>

        {/* SUCCESS MESSAGE */}

        {message && (
          <div
            role="status"
            className="mt-6 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-400"
          >
            {message}
          </div>
        )}

        {/* ERROR MESSAGE */}

        {error && (
          <div
            role="alert"
            className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400"
          >
            {error}
          </div>
        )}

        {/* DONATIONS TABLE */}

        <div className="mt-6 overflow-hidden rounded-2xl border border-amber-400/20 bg-white/5">

          {loading ? (

            <div className="p-12 text-center text-gray-400">
              Loading donation records...
            </div>

          ) : filteredDonations.length === 0 ? (

            <div className="p-12 text-center">

              <p className="text-lg text-amber-300">
                No Donations Found
              </p>

              <p className="mt-3 text-sm text-gray-400">
                There are no donations matching your filters.
              </p>

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[1050px] text-left text-sm">

                {/* TABLE HEADER */}

                <thead className="bg-amber-400/10 text-amber-300">

                  <tr>
                    <th className="p-5 font-semibold">
                      Donor Details
                    </th>

                    <th className="p-5 font-semibold">
                      Amount
                    </th>

                    <th className="p-5 font-semibold">
                      UPI Reference
                    </th>

                    <th className="p-5 font-semibold">
                      Submitted Date
                    </th>

                    <th className="p-5 font-semibold">
                      Status
                    </th>

                    <th className="p-5 font-semibold">
                      Actions
                    </th>
                  </tr>

                </thead>

                {/* TABLE BODY */}

                <tbody>

                  {filteredDonations.map((donation) => (

                    <tr
                      key={donation.id}
                      className="border-t border-white/10 transition hover:bg-white/5"
                    >

                      {/* DONOR */}

                      <td className="p-5">

                        <p className="font-semibold text-white">
                          {donation.donor_name}
                        </p>

                        {donation.donor_mobile && (
                          <p className="mt-2 text-xs text-gray-400">
                            {donation.donor_mobile}
                          </p>
                        )}

                      </td>

                      {/* AMOUNT */}

                      <td className="p-5">

                        <p className="font-semibold text-amber-300">
                          {formatAmount(Number(donation.amount))}
                        </p>

                      </td>

                      {/* TRANSACTION ID */}

                      <td className="p-5">

                        <p className="break-all text-gray-300">
                          {donation.upi_transaction_id}
                        </p>

                      </td>

                      {/* DATE */}

                      <td className="p-5 text-gray-400">
                        {formatDate(donation.created_at)}
                      </td>

                      {/* STATUS */}

                      <td className="p-5">

                        <span
                          className={`inline-block rounded-full border px-4 py-2 text-xs font-semibold uppercase ${getStatusStyle(
                            donation.payment_status
                          )}`}
                        >
                          {donation.payment_status}
                        </span>

                      </td>

                      {/* ACTIONS */}

                      <td className="p-5">

                        {donation.payment_status === "pending" ? (

                          <div className="flex gap-2">

                            <button
                              type="button"
                              disabled={processingId !== null}
                              onClick={() =>
                                updateDonation(
                                  donation.id,
                                  "approved"
                                )
                              }
                              className="rounded-lg bg-green-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {processingId === donation.id
                                ? "Processing..."
                                : "Approve"}
                            </button>

                            <button
                              type="button"
                              disabled={processingId !== null}
                              onClick={() =>
                                updateDonation(
                                  donation.id,
                                  "rejected"
                                )
                              }
                              className="rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              Reject
                            </button>

                          </div>

                        ) : (

                          <span className="text-xs text-gray-500">
                            Reviewed
                          </span>

                        )}

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

        {/* FOOTER */}

        <div className="mt-8 rounded-xl border border-amber-400/10 bg-amber-400/5 p-5">

          <p className="text-center text-xs leading-relaxed text-gray-400">
            Always verify the transaction reference,
            recipient account, and actual amount received
            in your SBI account before approving a donation.
            Approval confirms that the payment has been
            manually verified.
          </p>

        </div>

      </div>
    </main>
  );
}