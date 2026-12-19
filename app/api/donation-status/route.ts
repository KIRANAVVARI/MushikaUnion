import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const type = searchParams.get("type");
    const value = searchParams.get("value")?.trim();

    if (!value) {
      return NextResponse.json(
        { error: "Please enter your tracking details." },
        { status: 400 }
      );
    }

    if (type !== "tracking" && type !== "mobile" && type !== "email") {
      return NextResponse.json(
        { error: "Invalid search type." },
        { status: 400 }
      );
    }

    if (
      (type === "tracking" &&
        !/^MU-[A-F0-9]{12}$/i.test(value)) ||
      (type === "mobile" &&
        !/^[0-9]{10}$/.test(value))
    ) {
      return NextResponse.json(
        { error: "Please enter a valid tracking ID or mobile number." },
        { status: 400 }
      );
    }

    let query = supabaseAdmin
      .from("donations")
      .select(
        "tracking_id, donor_name, donor_mobile, donor_email, amount, upi_transaction_id, payment_status, receipt_number, created_at, approved_at"
      );

    if (type === "tracking") {
      query = query.eq("tracking_id", value.toUpperCase());
      } else if (type === "mobile") {
  query = query.eq("donor_mobile", value);
    } else {
      query = query.eq("donor_email", value.toLowerCase());
    }

    const { data, error } = await query
      .order("created_at", { ascending: false })
      .limit(100);

    if (error) {
      console.error("Donation lookup failed:", error.code);

      return NextResponse.json(
        { error: "Unable to retrieve donations." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      donations: data || [],
    });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}