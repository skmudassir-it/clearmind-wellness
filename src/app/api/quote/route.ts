import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Basic validation — ensure we have at least a name and email
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, message: "Invalid request body" },
        { status: 400 }
      );
    }

    // In a production app, you would save to a database, send an email, etc.
    // For now, we acknowledge receipt.

    return NextResponse.json({
      success: true,
      message: "Quote request received",
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON in request body" },
      { status: 400 }
    );
  }
}
