import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      donor_name,
      donor_mobile,
      donor_email,
      amount,
      upi_transaction_id,
    } = body;

    const name =
      typeof donor_name === "string"
        ? donor_name.trim()
        : "";

    const mobile =
      typeof donor_mobile === "string"
        ? donor_mobile.trim()
        : "";
    
    const email =
        typeof donor_email === "string"
            ? donor_email.trim().toLowerCase()
            : "";

        if (
        email &&
        (
            email.length > 254 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        )
        ) {
        return NextResponse.json(
            { error: "Please provide a valid email address." },
            { status: 400 }
        );
        }
    const transactionId =
      typeof upi_transaction_id === "string"
        ? upi_transaction_id.trim()
        : "";

    const donationAmount = Number(amount);

    if (
      name.length < 2 ||
      name.length > 100 ||
      mobile.length > 20 ||
      !Number.isFinite(donationAmount) ||
      donationAmount < 1 ||
      donationAmount > 100000 ||
      !/^[A-Za-z0-9]{6,50}$/.test(transactionId)
    ) {
      return NextResponse.json(
        { error: "Please provide valid donation details." },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("donations")
      .insert({
        donor_name: name,
        donor_mobile: mobile || null,
        donor_email: email || null,
        amount: donationAmount,
        upi_transaction_id: transactionId,
        payment_status: "pending",
      })
      .select("id, tracking_id")
      .single();

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "This transaction reference has already been submitted." },
          { status: 409 }
        );
      }

      console.error("Donation insertion failed:", {
            code: error.code,
            message: error.message,
            details: error.details,
            hint: error.hint,
            });

      return NextResponse.json(
        { error: "Unable to submit donation." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        donation_id: data.id,
        tracking_id: data.tracking_id,
        status: "pending",
        message: "Donation submitted for verification.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request." },
      { status: 400 }
    );
  }
}