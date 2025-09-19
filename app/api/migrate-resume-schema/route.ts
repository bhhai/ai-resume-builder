import { NextRequest, NextResponse } from "next/server";
import { migrateResumeSchema } from "@/lib/actions/resume.actions";

export async function POST(request: NextRequest) {
  try {
    const result = await migrateResumeSchema();

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: `Successfully migrated ${result.modifiedCount} resumes`,
        modifiedCount: result.modifiedCount,
      });
    } else {
      return NextResponse.json(
        {
          success: false,
          error: result.error,
        },
        { status: 500 }
      );
    }
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}
