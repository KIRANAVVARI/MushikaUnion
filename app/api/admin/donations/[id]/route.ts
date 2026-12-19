import { NextRequest, NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/adminAuth";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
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

  const { id } = await context.params;

  if (
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
  ) {
    return NextResponse.json(
      { error: "Invalid donation ID." },
      { status: 400 }
    );
  }

  let body: { status?: string };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request." },
      { status: 400 }
    );
  }

  if (
    body.status !== "approved" &&
    body.status !== "rejected"
  ) {
    return NextResponse.json(
      { error: "Invalid status." },
      { status: 400 }
    );
  }

  const updates =
    body.status === "approved"
      ? {
          payment_status: "approved",
          approved_at: new Date().toISOString(),
        }
      : {
          payment_status: "rejected",
          approved_at: null,
        };

  const { data, error } = await supabaseAdmin
    .from("donations")
    .update(updates)
    .eq("id", id)
    .eq("payment_status", "pending")
    .select("id, payment_status")
    .maybeSingle();

  if (error) {
    console.error("Donation update failed:", error.code);

    return NextResponse.json(
      { error: "Unable to update donation." },
      { status: 500 }
    );
  }

  if (!data) {
    return NextResponse.json(
      {
        error:
          "Donation not found or already reviewed.",
      },
      { status: 409 }
    );
  }

  return NextResponse.json({
    success: true,
    donation: data,
  });
}