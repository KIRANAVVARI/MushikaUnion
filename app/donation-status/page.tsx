"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { generateDonationReceipt } from "@/lib/generateDonationReceipt";

type Donation = {
  id: string;
  tracking_id: string;
  donor_name: string;
  donor_mobile: string | null;
  donor_email: string | null;
  amount: number;
  upi_transaction_id: string | null;
  payment_status: "pending" | "approved" | "rejected";
  receipt_number: string | null;
  created_at: string;
  approved_at: string | null;
};

type SearchType = "tracking" | "mobile" | "email";

function DonationStatusContent() {
  const searchParams = useSearchParams();

  const [searchType, setSearchType] =
    useState<SearchType>("tracking");

  const [searchValue, setSearchValue] = useState("");
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const id = searchParams.get("id");

    if (id) {
      setSearchType("tracking");
      setSearchValue(id);
    }
  }, [searchParams]);

  const searchDonations = async () => {
    setError("");
    setSearched(false);
    setDonations([]);

    const value = searchValue.trim();

    if (!value) {
      setError("Please enter your tracking details.");
      return;
    }

    setLoading(true);

    try {
      const params = new URLSearchParams({
        type: searchType,
        value,
      });

      const response = await fetch(
        `/api/donation-status?${params.toString()}`,
        { cache: "no-store" }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to find donations."
        );
      }

      setDonations(data.donations || []);
      setSearched(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };
  const downloadReceipt = async (donation: Donation) => {
  setError("");

  try {
    const params = new URLSearchParams({
      tracking_id: donation.tracking_id,
    });

    const response = await fetch(
      `/api/donations/receipt/${donation.id}?${params.toString()}`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      const data = await response.json();

      throw new Error(
        data.error || "Unable to download receipt."
      );
    }

    const blob = await response.blob();

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = `Mushika-Union-${
      donation.receipt_number || "Receipt"
    }.pdf`;

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Receipt download failed."
    );
  }
};
  const formatAmount = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

  return (
    <main className="min-h-screen bg-[#0B1020] px-5 py-28 text-white md:py-32">
      <div className="mx-auto max-w-4xl">

        {/* HEADER */}

        <div className="text-center">
          <p className="text-sm tracking-[0.4em] text-amber-400">
            MUSHIKA UNION
          </p>

          <h1
            className="mt-5 text-4xl font-bold text-amber-100 md:text-5xl"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            Track Your Donation
          </h1>

          <p className="mt-5 text-gray-400">
            Check your donation status and receipt availability.
          </p>
        </div>

        {/* SEARCH FORM */}

        <div className="mt-12 rounded-3xl border border-amber-400/20 bg-white/5 p-6 md:p-10">

          <h2 className="text-xl font-semibold text-amber-300">
            Find Your Donation
          </h2>

          <div className="mt-6 grid grid-cols-3 gap-2">

            {(
              ["tracking", "mobile", "email"] as SearchType[]
            ).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => {
                  setSearchType(type);
                  setSearchValue("");
                  setDonations([]);
                  setSearched(false);
                  setError("");
                }}
                className={`rounded-xl border px-2 py-3 text-xs font-semibold capitalize transition sm:text-sm ${
                  searchType === type
                    ? "border-amber-400 bg-amber-400 text-black"
                    : "border-white/20 bg-[#151D32] text-gray-300 hover:border-amber-400"
                }`}
              >
                {type === "tracking"
                  ? "Tracking ID"
                  : type === "mobile"
                  ? "Mobile"
                  : "Email"}
              </button>
            ))}

          </div>

          <div className="mt-7">
            <label
              htmlFor="search-value"
              className="text-sm text-amber-400"
            >
              {searchType === "tracking"
                ? "Donation Tracking ID"
                : searchType === "mobile"
                ? "Mobile Number"
                : "Email Address"}
            </label>

            <input
              id="search-value"
              type={
                searchType === "email"
                  ? "email"
                  : searchType === "mobile"
                  ? "tel"
                  : "text"
              }
              value={searchValue}
              onChange={(e) =>
                setSearchValue(e.target.value)
              }
              placeholder={
                searchType === "tracking"
                  ? "Enter MU-XXXXXXXXXXXX"
                  : searchType === "mobile"
                  ? "Enter registered mobile number"
                  : "Enter registered email address"
              }
              className="mt-3 w-full rounded-xl border border-white/10 bg-[#151D32] p-4 text-white outline-none focus:border-amber-400"
            />
          </div>

          <button
            type="button"
            onClick={searchDonations}
            disabled={loading}
            className="mt-7 w-full rounded-xl bg-gradient-to-r from-amber-400 to-yellow-600 p-4 font-bold text-black transition hover:opacity-90 disabled:opacity-50"
          >
            {loading
              ? "Searching..."
              : "Track Donation"}
          </button>

          {error && (
            <p
              role="alert"
              className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400"
            >
              {error}
            </p>
          )}

        </div>

        {/* RESULTS */}

        {searched && (
          <div className="mt-10">

            {donations.length === 0 ? (

              <div className="rounded-2xl border border-amber-400/20 bg-white/5 p-10 text-center">
                <p className="text-xl text-amber-300">
                  No Donations Found
                </p>

                <p className="mt-3 text-gray-400">
                  Please check your details and try again.
                </p>
              </div>

            ) : (

              <div className="space-y-6">

                <h2 className="text-xl font-semibold text-amber-300">
                  Your Donations ({donations.length})
                </h2>

                {donations.map((donation) => (

                  <div
                    key={donation.tracking_id}
                    className="rounded-3xl border border-amber-400/20 bg-white/5 p-6 md:p-8"
                  >

                    <div className="flex flex-wrap items-center justify-between gap-4">

                      <div>
                        <p className="text-xs text-gray-400">
                          Tracking ID
                        </p>

                        <p className="mt-2 break-all font-semibold text-amber-300">
                          {donation.tracking_id}
                        </p>
                      </div>

                      <span
                        className={`rounded-full px-4 py-2 text-xs font-semibold uppercase ${
                          donation.payment_status === "approved"
                            ? "bg-green-500/10 text-green-400"
                            : donation.payment_status === "rejected"
                            ? "bg-red-500/10 text-red-400"
                            : "bg-yellow-500/10 text-yellow-400"
                        }`}
                      >
                        {donation.payment_status}
                      </span>

                    </div>

                    <div className="mt-7 grid gap-5 border-t border-white/10 pt-6 sm:grid-cols-2">

                      <Detail
                        label="Donor Name"
                        value={donation.donor_name}
                      />

                      <Detail
                        label="Amount"
                        value={formatAmount(Number(donation.amount))}
                      />

                      <Detail
                        label="Mobile"
                        value={donation.donor_mobile || "Not provided"}
                      />

                      <Detail
                        label="Email"
                        value={donation.donor_email || "Not provided"}
                      />

                      <Detail
                        label="UPI Transaction Reference"
                        value={
                          donation.upi_transaction_id ||
                          "Not submitted"
                        }
                      />

                      <Detail
                        label="Donation Date"
                        value={formatDate(donation.created_at)}
                      />

                      <Detail
                        label="Receipt Number"
                        value={
                          donation.receipt_number ||
                          "Not available"
                        }
                      />

                      <Detail
                        label="Approval Date"
                        value={
                          donation.approved_at
                            ? formatDate(donation.approved_at)
                            : "Not approved yet"
                        }
                      />

                    </div>
                    {/* DOWNLOAD RECEIPT */}

                    {donation.payment_status === "approved" &&
                      donation.receipt_number && (
                        <div className="mt-8 border-t border-white/10 pt-6">
                          <div className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-6 text-center">
                            <h3
                              className="text-xl font-semibold text-amber-300"
                              style={{
                                fontFamily: "var(--font-cinzel)",
                              }}
                            >
                              With Lord Ganesha&apos;s Blessings
                            </h3>

                            <p className="mt-3 text-sm leading-relaxed text-gray-300">
                              Thank you for being part of the Mushika Union
                              family. Your devotional gratitude letter
                              is ready to download.
                            </p>

                            <button
                              type="button"
                              onClick={() => downloadReceipt(donation)}
                              className="mt-6 w-full rounded-xl bg-gradient-to-r from-amber-400 to-yellow-600 px-6 py-4 font-bold text-black transition hover:opacity-80 sm:w-auto"
                            >
                              Download Gratitude Letter ↓
                            </button>
                          </div>
                        </div>
                    )}

                  </div>

                ))}

              </div>

            )}

          </div>
        )}

      </div>
    </main>
  );
}

function Detail({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-xs text-gray-400">
        {label}
      </p>

      <p className="mt-2 break-all text-sm font-medium text-white">
        {value}
      </p>
    </div>
  );
}
export default function DonationStatusPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#0B1020] text-amber-300">
          Loading donation tracking...
        </main>
      }
    >
      <DonationStatusContent />
    </Suspense>
  );
}