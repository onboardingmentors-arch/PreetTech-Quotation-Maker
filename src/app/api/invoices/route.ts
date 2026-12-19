import { NextRequest, NextResponse } from 'next/server';
import { Readable } from 'stream';
import { getSheetsClient, getDriveClient } from '@/lib/google';

const SHEET_RANGE = 'A:M';

export async function GET() {
  try {
    const spreadsheetId = process.env.GOOGLE_SHEET_ID;
    if (!spreadsheetId) {
      return NextResponse.json({ error: 'GOOGLE_SHEET_ID is not configured' }, { status: 500 });
    }

    const sheets = getSheetsClient();
    const res = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: SHEET_RANGE,
    });

    const rows = res.data.values || [];
    if (rows.length <= 1) {
      return NextResponse.json({ records: [] });
    }

    const records = rows.slice(1).map((row) => ({
      number: row[0] || '',
      type: row[1] || 'Quotation',
      date: row[2] || '',
      clientName: row[3] || '',
      clientGst: row[4] || '',
      placeOfSupply: row[5] || '',
      subtotal: Number(row[6] || 0),
      discount: Number(row[7] || 0),
      tax: Number(row[8] || 0),
      grandTotal: Number(row[9] || 0),
      status: row[10] || 'Saved',
      pdfLink: row[11] || '',
      itemsJson: row[12] || '[]',
    }));

    return NextResponse.json({ records });
  } catch (error) {
    console.error('Error fetching from Google Sheets:', error);
    return NextResponse.json({ error: 'Failed to fetch records' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const spreadsheetId = process.env.GOOGLE_SHEET_ID;
    if (!spreadsheetId) {
      return NextResponse.json({ error: 'GOOGLE_SHEET_ID is not configured' }, { status: 500 });
    }

    const body = await req.json();
    const {
      type = 'Quotation',
      quoteData,
      clientData,
      items,
      totals,
      status = 'Saved',
      pdfBase64,
    } = body;

    let pdfLink = '';

    // Upload PDF to Google Drive if pdfBase64 and folder ID are provided
    const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID;
    if (pdfBase64 && folderId) {
      const drive = getDriveClient();
      const buffer = Buffer.from(pdfBase64, 'base64');
      const fileName = `${type}-${quoteData.number}.pdf`;

      const driveRes = await drive.files.create({
        requestBody: {
          name: fileName,
          parents: [folderId],
          mimeType: 'application/pdf',
        },
        media: {
          mimeType: 'application/pdf',
          body: Readable.from(buffer),
        },
        fields: 'id, webViewLink',
      });

      pdfLink = driveRes.data.webViewLink || '';
    }

    const sheets = getSheetsClient();
    const row = [
      quoteData?.number || '',
      type,
      quoteData?.date || '',
      clientData?.name || '',
      clientData?.gst || '',
      clientData?.placeOfSupply || '',
      totals?.subtotal ?? 0,
      totals?.totalDiscount ?? 0,
      totals?.totalTax ?? 0,
      totals?.grandTotal ?? 0,
      status,
      pdfLink,
      JSON.stringify(items || []),
    ];

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: SHEET_RANGE,
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [row],
      },
    });

    return NextResponse.json({ success: true, pdfLink });
  } catch (error) {
    console.error('Error saving to Google Sheets/Drive:', error);
    return NextResponse.json({ error: 'Failed to save record' }, { status: 500 });
  }
}
