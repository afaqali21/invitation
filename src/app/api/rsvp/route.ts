import { NextRequest, NextResponse } from "next/server";
import { saveRsvp } from "@/lib/rsvp-storage";
import { sendRsvpEmail } from "@/lib/rsvp-email";

export const dynamic = "force-dynamic";

/**
 * POST /api/rsvp
 * Receives guest RSVP submission, persists it locally when writable,
 * and sends an email notification to syedafaqali80@gmail.com.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const { guestName, attending, guestCount, message } = body;

    let isUpdate = false;
    let savedGuestName = String(guestName || "").trim();
    let savedAttending: "accept" | "decline" =
      attending === "decline" ? "decline" : "accept";
    let savedGuestCount =
      savedAttending === "accept" ? Number(guestCount) || 1 : 0;
    let savedTimestamp = new Date().toISOString();

    try {
      const result = await saveRsvp({
        guestName,
        attending,
        guestCount,
        message,
      });
      isUpdate = result.isUpdate;
      savedGuestName = result.record.guestName;
      savedAttending = result.record.attending;
      savedGuestCount = result.record.guestCount;
      savedTimestamp = result.record.updatedAt;
    } catch (storageErr: unknown) {
      const err = storageErr as Error;
      // Validation errors should still return 400; read-only filesystem errors on serverless hosts fall through to email
      if (err.message !== "Unable to access RSVP storage.") {
        throw storageErr;
      }
      console.warn(
        "[RSVP] Local disk storage unavailable; continuing with email notification."
      );
    }

    await sendRsvpEmail({
      guestName: savedGuestName,
      attending: savedAttending,
      guestCount: savedGuestCount,
      message: typeof message === "string" ? message.trim() : undefined,
      isUpdate,
      timestamp: savedTimestamp,
    });

    return NextResponse.json(
      {
        success: true,
        message: isUpdate
          ? "Your RSVP has been gracefully updated!"
          : "Your RSVP has been successfully received!",
        isUpdate,
        guestName: savedGuestName,
        attending: savedAttending,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    const err = error as Error;
    const message =
      err.message || "An unexpected error occurred while saving your RSVP.";
    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 400 }
    );
  }
}

/**
 * GET /api/rsvp
 * Guest list privacy protection: Private guest information is NEVER exposed publicly.
 */
export async function GET() {
  return NextResponse.json(
    {
      error: "Access denied. Guest RSVP information is strictly private.",
    },
    { status: 403 }
  );
}
