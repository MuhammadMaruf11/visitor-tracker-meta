import { NextResponse } from "next/server";
import crypto from "crypto";

// Helper function to hash data using SHA-256 (Required by Facebook CAPI)
const hashData = (string: string) => {
  return crypto
    .createHash("sha256")
    .update(string.trim().toLowerCase())
    .digest("hex");
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone } = body;

    const PIXEL_ID = process.env.NEXT_PUBLIC_FB_PIXEL_ID;
    const ACCESS_TOKEN = process.env.FB_ACCESS_TOKEN;

    // Build the Payload that you wanted
    const payload = {
      data: [
        {
          action_source: "website",
          custom_data: {
            event_source: "crm",
            lead_event_source: "Next.js Landing Page",
            content_name: name,
          },
          event_name: "Lead",
          event_time: Math.floor(Date.now() / 1000),
          user_data: {
            em: [hashData(email)],
            ph: [hashData(phone)],
          },
        },
      ],
    };

    // If Access Token & Pixel ID exists, send to Facebook CAPI
    if (PIXEL_ID && ACCESS_TOKEN) {
      await fetch(
        `https://graph.facebook.com/v19.0/${PIXEL_ID}/events?access_token=${ACCESS_TOKEN}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Lead sent successfully",
    });
  } catch (error) {
    console.error("CAPI Error:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
