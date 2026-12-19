"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

const UPI_ID = "6303281475@ybl";
const ACCOUNT_NAME = "Avvari Kiran Mahesh";

const DONATION_AMOUNTS = [116, 516, 1116, 2516];

export default function DonatePage() {
  const [amount, setAmount] = useState("516");
  const [name, setName] = useState("");
  const [mobile, setMobile] =useState("");
  const [email, setEmail] = useState("");
  const [transactionId, setTransactionId] = useState("");

  const [qrCode, setQrCode] = useState("");
  const [qrLoading, setQrLoading] = useState(true);

  const [paymentStarted, setPaymentStarted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [success, setSuccess] = useState(false);
  const [trackingId, setTrackingId] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const donationAmount = Number(amount);

  const validAmount =
    amount.trim() !== "" &&
    Number.isFinite(donationAmount) &&
    donationAmount >= 1 &&
    donationAmount <= 100000 &&
    Number.isInteger(Math.round(donationAmount * 100)) &&
    Math.abs(
      donationAmount * 100 -
        Math.round(donationAmount * 100)
    ) < 0.000001;

  const upiUrl = validAmount
    ? `upi://pay?pa=${encodeURIComponent(UPI_ID)}` +
      `&pn=${encodeURIComponent(ACCOUNT_NAME)}` +
      `&am=${donationAmount.toFixed(2)}` +
      `&cu=INR` +
      `&tn=${encodeURIComponent("Mushika Union Donation")}`
    : "";

  // Generate a dynamic QR code based on the donation amount.
  useEffect(() => {
    let cancelled = false;

    if (!upiUrl) {
      return;
    }

    QRCode.toDataURL(upiUrl, {
      width: 320,
      margin: 2,
      errorCorrectionLevel: "M",
    })
      .then((url) => {
        if (!cancelled) {
          setQrCode(url);
          setQrLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setQrCode("");
          setQrLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [upiUrl]);

  const validateDetails = () => {
    if (
      name.trim().length < 2 ||
      name.trim().length > 100
    ) {
      setError("Please enter a valid name.");
      return false;
    }

    if (!validAmount) {
      setError(
        "Please enter an amount between ₹1 and ₹1,00,000."
      );
      return false;
    }

    if (mobile.trim().length > 20) {
      setError("Please enter a valid mobile number.");
      return false;
    }
    if (email.trim()) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (
        email.trim().length > 254 ||
        !emailPattern.test(email.trim())
      ) {
        setError("Please enter a valid email address.");
        return false;
      }
    }
    setError("");
    return true;
  };

  const handlePayment = () => {
    if (!validateDetails()) return;

    setPaymentStarted(true);

    // Mobile devices attempt to open an installed UPI app.
    if (/Android|iPhone|iPad/i.test(navigator.userAgent)) {
      window.location.href = upiUrl;
    }
  };

  const submitDonation = async () => {
    if (!validateDetails()) return;

    if (!paymentStarted) {
      setError("Please initiate the payment first.");
      return;
    }

    const reference = transactionId.trim();

    if (!/^[A-Za-z0-9]{6,50}$/.test(reference)) {
      setError(
        "Please enter a valid UPI transaction reference."
      );
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/donations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          donor_name: name.trim(),
          donor_mobile: mobile.trim(),
          donor_email: email.trim() || null,
          amount: donationAmount,
          upi_transaction_id: reference,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to submit donation."
        );
      }

      setTrackingId(data.tracking_id);
      setSuccess(true);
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

  const copyUPI = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setError("Unable to copy UPI ID.");
    }
  };

  return (
    <main className="min-h-screen bg-[#0B1020] px-5 py-28 text-white md:py-32">
      <div className="mx-auto max-w-6xl">

        {/* HEADER */}

        <div className="text-center">
          <p className="text-sm tracking-[0.4em] text-amber-400">
            DONATIONS
          </p>

          <h1
            className="mt-5 text-4xl font-bold text-amber-100 md:text-5xl"
            style={{
              fontFamily: "var(--font-cinzel)",
            }}
          >
            Support Mushika Union
          </h1>

          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-gray-400">
            Your generous contributions help us celebrate
            Ganesh Utsav, organize Annadanam, cultural
            activities, decorations, lighting, and
            community celebrations.
          </p>
        </div>

        {/* SUCCESS */}

        {success ? (
          <div className="mx-auto mt-16 max-w-xl rounded-3xl border border-green-500/30 bg-white/5 p-8 text-center md:p-12">

            <div className="text-5xl">✅</div>

            <h2 className="mt-6 text-2xl font-bold text-green-400">
              Donation Submitted!
            </h2>

            <p className="mt-4 leading-relaxed text-gray-300">
              Thank you for supporting Mushika Union.
              Your payment details have been submitted
              for verification.
            </p>

            <div className="mt-8 rounded-2xl bg-[#151D32] p-6">
              <p className="text-sm text-gray-400">
                Your Donation Tracking ID
              </p>

              <p className="mt-3 break-all text-sm font-semibold text-amber-300">
                {trackingId}
              </p>

              <button
                type="button"
                onClick={() =>
                  navigator.clipboard.writeText(trackingId)
                }
                className="mt-4 rounded-lg border border-amber-400/40 px-5 py-2 text-sm text-amber-300"
              >
                Copy Tracking ID
              </button>
            </div>

            <a
            href={`/donation-status?id=${encodeURIComponent(trackingId)}`}
            className="mt-4 block rounded-xl bg-gradient-to-r from-amber-400 to-yellow-600 px-6 py-3 text-center font-bold text-black transition hover:opacity-90"
          >
            Track My Donation →
          </a>

            <div className="mt-8 rounded-xl border border-amber-400/20 bg-amber-400/10 p-5">
              <p className="font-medium text-amber-300">
                Payment Verification Pending
              </p>

              <p className="mt-3 text-sm leading-relaxed text-gray-300">
                Your donation receipt will be available
                after payment verification and admin approval.
              </p>
            </div>

            <p className="mt-6 text-xs text-gray-500">
              Submitting payment details does not confirm
              that payment was received.
            </p>
          </div>
        ) : (

          <div className="mt-16 grid gap-8 lg:grid-cols-2">

            {/* LEFT: DONATION FORM */}

            <div className="rounded-[30px] border border-amber-400/20 bg-white/5 p-6 backdrop-blur-md md:p-10">

              <h2
                className="text-2xl font-semibold text-amber-300"
                style={{
                  fontFamily: "var(--font-cinzel)",
                }}
              >
                Make a Contribution
              </h2>

              <p className="mt-3 text-sm text-gray-400">
                Every contribution makes our celebration
                more special.
              </p>

              {/* DONOR NAME */}

              <div className="mt-8">
                <label
                  htmlFor="donor-name"
                  className="text-sm font-medium text-amber-400"
                >
                  Your Name *
                </label>

                <input
                  id="donor-name"
                  type="text"
                  value={name}
                  maxLength={100}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  placeholder="Enter your full name"
                  className="mt-3 w-full rounded-xl border border-white/10 bg-[#151D32] p-4 text-white outline-none transition focus:border-amber-400"
                />
              </div>

              {/* MOBILE NUMBER */}

              <div className="mt-6">
                <label
                  htmlFor="donor-mobile"
                  className="text-sm font-medium text-amber-400"
                >
                  Mobile Number (Optional)
                </label>

                <input
                  id="donor-mobile"
                  type="tel"
                  value={mobile}
                  maxLength={20}
                  onChange={(e) =>
                    setMobile(e.target.value)
                  }
                  placeholder="Enter mobile number"
                  className="mt-3 w-full rounded-xl border border-white/10 bg-[#151D32] p-4 text-white outline-none transition focus:border-amber-400"
                />
              </div>
              
              {/* EMAIL ADDRESS */}

              <div className="mt-6">
                <label
                  htmlFor="donor-email"
                  className="text-sm font-medium text-amber-400"
                >
                  Email Address (Optional)
                </label>

                <input
                  id="donor-email"
                  type="email"
                  value={email}
                  maxLength={254}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="mt-3 w-full rounded-xl border border-white/10 bg-[#151D32] p-4 text-white outline-none transition focus:border-amber-400"
                />

                <p className="mt-2 text-xs text-gray-500">
                  We'll use your email to send donation updates and
                  receipt information once notifications are enabled.
                </p>
              </div>

              {/* DONATION AMOUNT */}

              <div className="mt-8">
                <p className="text-sm font-medium text-amber-400">
                  Choose Donation Amount *
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">

                  {DONATION_AMOUNTS.map((value) => (
                    <button
                      key={value}
                      type="button"
                      disabled={paymentStarted}
                      onClick={() =>
                        setAmount(String(value))
                      }
                      className={`rounded-xl border px-3 py-4 font-semibold transition ${
                        amount === String(value)
                          ? "border-amber-400 bg-amber-400 text-black"
                          : "border-white/20 bg-[#151D32] text-white hover:border-amber-400"
                      } disabled:cursor-not-allowed disabled:opacity-60`}
                    >
                      ₹{value.toLocaleString("en-IN")}
                    </button>
                  ))}

                </div>
              </div>

              {/* CUSTOM AMOUNT */}

              <div className="mt-6">
                <label
                  htmlFor="donation-amount"
                  className="text-sm font-medium text-amber-400"
                >
                  Or Enter Custom Amount (₹)
                </label>

                <input
                  id="donation-amount"
                  type="number"
                  min="1"
                  max="100000"
                  step="0.01"
                  value={amount}
                  disabled={paymentStarted}
                  onChange={(e) =>
                    setAmount(e.target.value)
                  }
                  placeholder="Enter amount"
                  className="mt-3 w-full rounded-xl border border-white/10 bg-[#151D32] p-4 text-white outline-none transition focus:border-amber-400 disabled:opacity-60"
                />
              </div>

              {/* PAYMENT BUTTON */}

              {!paymentStarted && (
                <button
                  type="button"
                  onClick={handlePayment}
                  className="mt-8 w-full rounded-xl bg-gradient-to-r from-amber-400 to-yellow-600 px-6 py-4 text-lg font-bold text-black transition hover:opacity-90"
                >
                  Pay ₹
                  {validAmount
                    ? donationAmount.toLocaleString("en-IN")
                    : "0"}{" "}
                  via UPI
                </button>
              )}

              {/* PAYMENT STARTED */}

              {paymentStarted && (
                <div className="mt-8">

                  <div className="rounded-xl border border-amber-400/20 bg-amber-400/10 p-5">

                    <h3 className="font-semibold text-amber-300">
                      Complete Your Payment
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-gray-300">
                      Scan the QR code using your UPI app
                      or complete the payment through
                      Google Pay, PhonePe, or Paytm.
                    </p>

                    <p className="mt-3 text-sm text-gray-300">
                      After payment, enter your transaction
                      reference number below.
                    </p>
                  </div>

                  {/* MOBILE UPI BUTTON */}

                  <a
                    href={upiUrl}
                    className="mt-5 block rounded-xl border border-amber-400/40 px-5 py-3 text-center font-medium text-amber-300 transition hover:bg-amber-400/10"
                  >
                    Open UPI App
                  </a>

                  {/* TRANSACTION ID */}

                  <div className="mt-7">
                    <label
                      htmlFor="transaction-id"
                      className="text-sm font-medium text-amber-400"
                    >
                      UPI Transaction Reference *
                    </label>

                    <input
                      id="transaction-id"
                      type="text"
                      value={transactionId}
                      maxLength={50}
                      onChange={(e) =>
                        setTransactionId(e.target.value)
                      }
                      placeholder="Enter UPI transaction reference"
                      className="mt-3 w-full rounded-xl border border-white/10 bg-[#151D32] p-4 text-white outline-none transition focus:border-amber-400"
                    />
                  </div>

                  {/* SUBMIT */}

                  <button
                    type="button"
                    disabled={loading}
                    onClick={submitDonation}
                    className="mt-6 w-full rounded-xl bg-gradient-to-r from-amber-400 to-yellow-600 px-6 py-4 font-bold text-black transition hover:opacity-90 disabled:opacity-50"
                  >
                    {loading
                      ? "Submitting Donation..."
                      : "Submit for Verification"}
                  </button>

                  {/* CHANGE AMOUNT */}

                  <button
                    type="button"
                    onClick={() => {
                      setPaymentStarted(false);
                      setTransactionId("");
                      setError("");
                    }}
                    className="mt-5 w-full text-sm text-gray-400 transition hover:text-amber-300"
                  >
                    Change Amount / Start Again
                  </button>

                </div>
              )}

              {/* ERROR */}

              {error && (
                <p
                  role="alert"
                  className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400"
                >
                  {error}
                </p>
              )}

            </div>

            {/* RIGHT: DYNAMIC QR */}

            <div className="rounded-[30px] border border-amber-400/20 bg-white/5 p-6 text-center backdrop-blur-md md:p-10">

              <h2
                className="text-2xl font-semibold text-amber-300"
                style={{
                  fontFamily: "var(--font-cinzel)",
                }}
              >
                Scan & Donate
              </h2>

              <p className="mt-4 text-sm text-gray-400">
                Scan with Google Pay, PhonePe,
                Paytm, or any supported UPI app.
              </p>

              {/* QR CODE */}

              <div className="mt-8 flex justify-center">

                <div className="rounded-3xl bg-white p-5 shadow-xl">

                  {qrCode && validAmount ? (
                    <img
                      src={qrCode}
                      alt={`UPI QR for ₹${donationAmount}`}
                      width={280}
                      height={280}
                      className="h-auto max-w-full"
                    />
                  ) : (
                    <div className="flex h-[280px] w-[280px] max-w-full items-center justify-center text-gray-500">
                      {qrLoading
                        ? "Generating QR Code..."
                        : "Enter a valid amount"}
                    </div>
                  )}

                </div>

              </div>

              {/* PAYMENT AMOUNT */}

              <div className="mt-8">

                <p className="text-sm text-gray-400">
                  Donation Amount
                </p>

                <p className="mt-3 text-4xl font-bold text-amber-300">
                  ₹
                  {validAmount
                    ? donationAmount.toLocaleString("en-IN")
                    : "0"}
                </p>

              </div>

              {/* UPI ID */}

              <div className="mt-8 border-t border-white/10 pt-7">

                <p className="text-sm text-amber-400">
                  UPI ID
                </p>

                <p className="mt-3 break-all text-lg font-semibold text-white">
                  {UPI_ID}
                </p>

                <button
                  type="button"
                  onClick={copyUPI}
                  className="mt-4 rounded-xl border border-amber-400/40 px-6 py-2 text-sm font-medium text-amber-300 transition hover:bg-amber-400/10"
                >
                  {copied ? "Copied!" : "Copy UPI ID"}
                </button>

              </div>

              {/* ACCOUNT NAME */}

              <div className="mt-8">

                <p className="text-sm text-gray-400">
                  Account Holder
                </p>

                <p className="mt-3 font-medium text-amber-200">
                  {ACCOUNT_NAME}
                </p>

              </div>

              {/* NOTICE */}

              <div className="mt-8 rounded-xl border border-amber-400/10 bg-amber-400/5 p-5">

                <p className="text-xs leading-relaxed text-gray-400">
                  Please verify the recipient name and
                  donation amount before making payment.
                  Donation receipts will be issued only
                  after payment verification and approval.
                </p>

              </div>

            </div>

          </div>
        )}

      </div>
    </main>
  );
}