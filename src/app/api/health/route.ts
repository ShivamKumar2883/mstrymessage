import mongoose from "mongoose";
import dbConnect from "@/lib/dbConnect";

export async function GET() {
  try {
    await dbConnect();

    return Response.json({
      success: true,
      message: "Database connected",
      readyState: mongoose.connection.readyState, // 1 = connected
      dbName: mongoose.connection.name,
      host: mongoose.connection.host,
    });
  } catch (error) {
    return Response.json(
      {
        success: false,
        message: "Database connection failed",
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
