import { NextResponse } from "next/server";
import ExcelJS from "exceljs";
import Papa from "papaparse";

const requiredColumns = ["ticker", "buy_date", "quantity", "buy_price", "currency"];

function validateColumns(columns: string[]) {
  return requiredColumns.every((column) => columns.includes(column));
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "file is required" }, { status: 400 });
  }

  if (file.name.endsWith(".csv")) {
    const text = await file.text();
    const result = Papa.parse<Record<string, string>>(text, { header: true, skipEmptyLines: true });
    const columns = result.meta.fields ?? [];
    if (!validateColumns(columns)) {
      return NextResponse.json({ error: "invalid template columns" }, { status: 400 });
    }
    return NextResponse.json({ imported: result.data.length, rows: result.data });
  }

  if (file.name.endsWith(".xlsx")) {
    const workbook = new ExcelJS.Workbook();
    const arrayBuffer = await file.arrayBuffer();
    await workbook.xlsx.load(arrayBuffer as ArrayBuffer);
    const worksheet = workbook.worksheets[0];
    if (!worksheet) {
      return NextResponse.json({ error: "worksheet missing" }, { status: 400 });
    }

    const header = worksheet.getRow(1).values;
    const columns = (Array.isArray(header) ? header.slice(1) : []).map((value) => String(value ?? "").trim());

    if (!validateColumns(columns)) {
      return NextResponse.json({ error: "invalid template columns" }, { status: 400 });
    }

    const rows = worksheet.getRows(2, worksheet.rowCount - 1) ?? [];
    return NextResponse.json({ imported: rows.length });
  }

  return NextResponse.json({ error: "unsupported file format" }, { status: 400 });
}
