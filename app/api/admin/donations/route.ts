import { NextRequest, NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/adminAuth";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function GET(request: NextRequest) {
  const authorization =
    request.headers.get("authorization") || "";

  const token = authorization.startsWith("Bearer ")
    ? authorization.slice(7)
    : "";

  if (!(await verifyAdmin(token))) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 403 }
    );
  }

  const { data, error } = await supabaseAdmin
    .from("donations")
    .select(
      "id, donor_name, donor_mobile, amount, upi_transaction_id, payment_status, receipt_number, created_at, approved_at"
    )
    .order("created_at", { ascending: false })
    .limit(500);

  if (error) {
    console.error("Admin donations fetch failed:", error.code);

    return NextResponse.json(
      { error: "Unable to load donations." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    donations: data,
  });
}