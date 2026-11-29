import { NextRequest, NextResponse } from "next/server";
import { exportSlotProductsCsv } from "@/services/projectBuilderService";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slotId: string }> }
) {
  const { slotId } = await context.params;
  const csv = exportSlotProductsCsv(slotId);
  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="slot-${slotId}-products.csv"`,
    },
  });
}
