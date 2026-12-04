import { NextRequest, NextResponse } from "next/server";
import { getMongoDb, isMongoConfigured } from "@/lib/mongodb";
import { submissionSchema, type SubmissionPayload } from "@/lib/validation";

interface StoredSubmissionPreview {
  referenceId: string;
  receivedAt: string;
  type: SubmissionPayload["type"];
  applicantName: string;
  summary: string;
}

const demoSubmissions: StoredSubmissionPreview[] = [];

function createReferenceId(type: SubmissionPayload["type"]): string {
  const prefixMap: Record<SubmissionPayload["type"], string> = {
    circle: "IU-CIR",
    event: "IU-EVT",
    immersion: "IU-IMM",
    corporate: "IU-CORP",
  };
  const suffix = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `${prefixMap[type]}-${suffix}`;
}

function summarizeSubmission(payload: SubmissionPayload): string {
  switch (payload.type) {
    case "circle":
      return `${payload.circleTrack} (${payload.currentRole})`;
    case "event":
      return `${payload.eventTrack} (${payload.institutionOrTeam})`;
    case "immersion":
      return `${payload.institutionName} • ${payload.cohortSize} students × ${payload.durationDays} days`;
    case "corporate":
      return `${payload.companyName} • ${payload.partnershipMode}`;
  }
}

export async function GET() {
  const databaseConfigured = isMongoConfigured();
  const emailConfigured = Boolean(process.env.RESEND_API_KEY?.trim());

  if (databaseConfigured) {
    try {
      const db = await getMongoDb();
      if (db) {
        const collection = db.collection("submissions");
        const count = await collection.countDocuments();
        return NextResponse.json({
          status: "ok",
          mode: "mongodb",
          integrations: {
            databaseConfigured: true,
            emailConfigured,
          },
          storedCount: count,
        });
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to connect to MongoDB.";
      return NextResponse.json(
        {
          status: "error",
          mode: "mongodb-error",
          message: `MongoDB connection check failed: ${message}`,
          integrations: {
            databaseConfigured: true,
            emailConfigured,
          },
        },
        { status: 500 }
      );
    }
  }

  return NextResponse.json({
    status: "ok",
    mode: "demo",
    integrations: {
      databaseConfigured: false,
      emailConfigured,
    },
    demoSessionCount: demoSubmissions.length,
    recentDemoSubmissions: demoSubmissions.slice(-5).reverse(),
  });
}

export async function POST(request: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Request body must be valid JSON.",
      },
      { status: 400 }
    );
  }

  const parsed = submissionSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] ? String(issue.path[0]) : "form";
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 422 }
    );
  }

  const data = parsed.data;

  // Reject automated bot fills caught by the hidden honeypot field
  if (data.honeypot && data.honeypot.trim().length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: "Submission rejected by anti-spam verification.",
      },
      { status: 400 }
    );
  }

  const referenceId = createReferenceId(data.type);
  const receivedAt = new Date().toISOString();
  const summary = summarizeSubmission(data);
  const estimatedImmersionBudget =
    data.type === "immersion" ? data.cohortSize * data.durationDays * 3000 : null;

  const { honeypot: _ignored, ...cleanPayload } = data;
  void _ignored;

  if (isMongoConfigured()) {
    try {
      const db = await getMongoDb();
      if (!db) {
        throw new Error("MongoDB instance unavailable.");
      }

      await db.collection("submissions").insertOne({
        referenceId,
        receivedAt,
        summary,
        estimatedImmersionBudget,
        ...cleanPayload,
        createdAt: new Date(),
      });

      return NextResponse.json(
        {
          ok: true,
          mode: "live",
          referenceId,
          receivedAt,
          summary,
          estimatedImmersionBudget,
          deliveryStatus:
            "Your request has been saved. Our team will reach out via email or WhatsApp shortly.",
        },
        { status: 201 }
      );
    } catch (error) {
      const errMessage =
        error instanceof Error ? error.message : "Database write failed.";
      return NextResponse.json(
        {
          ok: false,
          message: `MongoDB could not save this submission (${errMessage}). Check MONGODB_URI and Atlas Network Access IP rules.`,
        },
        { status: 500 }
      );
    }
  }

  demoSubmissions.push({
    referenceId,
    receivedAt,
    type: data.type,
    applicantName: data.fullName,
    summary,
  });
  if (demoSubmissions.length > 50) {
    demoSubmissions.shift();
  }

  return NextResponse.json(
    {
      ok: true,
      mode: "demo",
      referenceId,
      receivedAt,
      summary,
      estimatedImmersionBudget,
      deliveryStatus:
        "Your request has been logged in the current session. Our team will follow up via email or WhatsApp.",
    },
    { status: 201 }
  );
}
