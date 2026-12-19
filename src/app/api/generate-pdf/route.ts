import { NextRequest, NextResponse } from 'next/server';
import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'fs';
import { Readable } from 'stream';
import { getSheetsClient, getDriveClient } from '@/lib/google';

function numberToWords(amount: number): string {
  const num = Math.round(amount);
  if (num === 0) return 'Zero';
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const twoDigits = (n: number) => n < 20 ? ones[n] : `${tens[Math.floor(n / 10)]}${n % 10 ? ' ' + ones[n % 10] : ''}`;
  const threeDigits = (n: number) => n >= 100 ? `${ones[Math.floor(n / 100)]} Hundred${n % 100 ? ' ' + twoDigits(n % 100) : ''}` : twoDigits(n);
  const parts: string[] = [];
  const crore = Math.floor(num / 10000000);
  const lakh = Math.floor((num % 10000000) / 100000);
  const thousand = Math.floor((num % 100000) / 1000);
  const rest = num % 1000;
  if (crore) parts.push(`${twoDigits(crore)} Crore`);
  if (lakh) parts.push(`${twoDigits(lakh)} Lakh`);
  if (thousand) parts.push(`${twoDigits(thousand)} Thousand`);
  if (rest) parts.push(threeDigits(rest));
  return parts.join(' ');
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const { items, supplierData, clientData, quoteData, totals } = data;

    // Read logo image from public directory
    let logoBase64 = '';
    try {
      const logoPath = path.join(process.cwd(), 'public', 'logo.png');
      if (fs.existsSync(logoPath)) {
        const logoBuffer = fs.readFileSync(logoPath);
        logoBase64 = `data:image/png;base64,${logoBuffer.toString('base64')}`;
      }
    } catch (e) {
      console.warn("Could not load logo.png", e);
    }

    // Read signature image from public directory
    let signatureBase64 = '';
    try {
      const sigPath = path.join(process.cwd(), 'public', 'signature.png');
      if (fs.existsSync(sigPath)) {
        const sigBuffer = fs.readFileSync(sigPath);
        signatureBase64 = `data:image/png;base64,${sigBuffer.toString('base64')}`;
      }
    } catch (e) {
      console.warn("Could not load signature.png", e);
    }

    // We will build an HTML string and pass it to Puppeteer.
    // Pagination Logic Approximation
    const ITEMS_PER_FIRST_PAGE = 8;
    const ITEMS_PER_NEXT_PAGE = 22;
    const ITEMS_PER_LAST_PAGE = 14; 

    const pages: { items: typeof items, isFirst: boolean, isLast: boolean }[] = [];
    const remainingItems = [...items];
    
    if (remainingItems.length <= ITEMS_PER_FIRST_PAGE) {
      pages.push({ items: remainingItems, isFirst: true, isLast: true });
    } else {
      pages.push({ items: remainingItems.splice(0, ITEMS_PER_FIRST_PAGE), isFirst: true, isLast: false });
      while (remainingItems.length > 0) {
        if (remainingItems.length <= ITEMS_PER_LAST_PAGE) {
          pages.push({ items: remainingItems.splice(0, ITEMS_PER_LAST_PAGE), isFirst: false, isLast: true });
        } else if (remainingItems.length <= ITEMS_PER_NEXT_PAGE) {
          pages.push({ items: remainingItems.splice(0, ITEMS_PER_NEXT_PAGE), isFirst: false, isLast: false });
          pages.push({ items: [], isFirst: false, isLast: true }); // Empty page for footer
        } else {
          pages.push({ items: remainingItems.splice(0, ITEMS_PER_NEXT_PAGE), isFirst: false, isLast: false });
        }
      }
    }

    const pagesHtml = pages.map((page) => {
      const rowsHtml = page.items.map((item: { id: string; quantity: number; rate: number; discount: number; service: string; itemId: string; hsnCode: string; amount: number }) => {
        const globalIdx = items.findIndex((i: { id: string }) => i.id === item.id);
        const taxable = item.quantity * item.rate - item.discount;
        return `
          <tr class="border-b border-gray-200">
            <td class="p-2 border-r border-gray-600 text-center align-top">${globalIdx + 1}</td>
            <td class="p-2 border-r border-gray-600 align-top">
              <p class="uppercase font-medium">${item.service || 'SERVICE NAME'}</p>
              <p class="font-bold mt-1.5 text-[10px]">Item ID:<span class="font-normal">${item.itemId || 'SKU00011'}</span></p>
            </td>
            <td class="p-2 border-r border-gray-600 text-center align-top">${item.hsnCode || '9983'}</td>
            <td class="p-2 border-r border-gray-600 text-right align-top">${Number(item.quantity).toFixed(2)} Nos</td>
            <td class="p-2 border-r border-gray-600 text-right align-top">₹${Number(item.rate).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            <td class="p-2 border-r border-gray-600 text-right align-top">₹${taxable.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            <td class="p-2 text-right align-top">₹${Number(item.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
          </tr>
        `;
      }).join('');

      return `
        <div class="page">
          <div class="content">
            <div class="border border-slate-300 text-[11px] text-slate-900 flex flex-col flex-1 bg-white">
              ${page.isFirst ? `
                <!-- Top Accent Bar -->
                <div class="h-1.5 bg-[#008EF0] w-full"></div>
                <!-- Header Row -->
                <div class="flex justify-between items-center p-5 border-b border-slate-300 bg-slate-50/60">
                  <div class="flex items-center">
                    ${logoBase64 ? `<img src="${logoBase64}" alt="Preet Tech" class="h-12 w-auto object-contain" />` : '<span class="text-base font-bold text-[#183a6b]">PREET TECH</span>'}
                  </div>
                  <div class="text-right">
                    <p class="text-[10px] font-semibold uppercase tracking-widest text-blue-600 mb-0.5">Sales Quotation</p>
                    <p class="text-xl font-bold text-slate-900 tracking-tight">${quoteData.number}</p>
                    <p class="text-[10px] text-slate-500 mt-0.5">Date: ${quoteData.date}</p>
                  </div>
                </div>

                <!-- Addresses Row -->
                <div class="grid grid-cols-3 border-b border-gray-600">
                  <div class="p-3 border-r border-gray-600">
                    <p class="font-bold mb-1">Billing From</p>
                    <p class="font-bold">${supplierData?.name || 'Preet Tech'}</p>
                    <p class="whitespace-pre-wrap">${supplierData?.address || ''}</p>
                    <p class="mt-2 font-bold">GSTIN: <span class="font-normal">${supplierData?.gstin || ''}</span></p>
                  </div>
                  <div class="p-3 border-r border-gray-600">
                    <p class="font-bold mb-1">Billing To</p>
                    <p class="font-bold">${clientData.name || 'Hotel Amardeep'}</p>
                    <p class="whitespace-pre-wrap">${clientData.address}</p>
                    ${clientData.gst ? `<p class="mt-2 font-bold">GSTIN: <span class="font-normal">${clientData.gst}</span></p>` : ''}
                    ${clientData.placeOfSupply ? `<p class="mt-1 font-bold">Place of Supply: <span class="font-normal">${clientData.placeOfSupply}</span></p>` : ''}
                  </div>
                  <div class="p-3">
                    <p class="font-bold mb-1">Billing Address</p>
                    <p class="font-bold">${clientData.name || 'Hotel Amardeep'}</p>
                    <p class="whitespace-pre-wrap">${clientData.deliveryLocation || clientData.address}</p>
                  </div>
                </div>

                <!-- SQ Details -->
                <div class="border-b border-gray-600">
                  <div class="text-center font-bold py-1.5 border-b border-gray-600 bg-gray-50/50">SQ Details</div>
                  <div class="flex p-3">
                     <div class="w-1/2">
                       <div class="grid grid-cols-2 gap-y-1 pr-4">
                         <span class="font-bold">SQ Number</span> <span>${quoteData.number}</span>
                         <span class="font-bold">Delivery/Dispatch<br/>Date</span> <span>${quoteData.deliveryDate || '-'}</span>
                         <span class="font-bold mt-2">No of Items</span> <span class="mt-2">${items.length}</span>
                       </div>
                     </div>
                     <div class="w-1/2">
                       <div class="grid grid-cols-2 gap-y-1 pl-4">
                         <span class="font-bold">SQ Date</span> <span>${quoteData.date}</span>
                         <span class="font-bold">Amendment</span> <span>0</span>
                         <span class="font-bold mt-5">Total Amount</span> <span class="mt-5">₹${Number(totals.grandTotal).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                       </div>
                     </div>
                  </div>
                </div>
              ` : ''}

              <!-- Table -->
              <div class="border-b border-slate-300">
                <table class="w-full text-left border-collapse">
                  <thead>
                    <tr class="border-b border-slate-300 bg-[#183a6b] text-white text-[10px] uppercase tracking-wider">
                      <th class="p-2 border-r border-slate-400/30 font-semibold text-center w-8">#</th>
                      <th class="p-2 border-r border-slate-400/30 font-semibold text-left">Description</th>
                      <th class="p-2 border-r border-slate-400/30 font-semibold text-center w-24">HSN/SAC</th>
                      <th class="p-2 border-r border-slate-400/30 font-semibold text-right w-20">Qty</th>
                      <th class="p-2 border-r border-slate-400/30 font-semibold text-right w-24">Rate</th>
                      <th class="p-2 border-r border-slate-400/30 font-semibold text-right w-28">Taxable Amt</th>
                      <th class="p-2 font-semibold text-right w-28">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${rowsHtml}
                  </tbody>
                </table>
              </div>

              ${page.isLast ? `
                <!-- Totals & Tax -->
                <div class="border-b border-gray-600 flex page-break-inside-avoid">
                  <div class="w-1/2 p-3 border-r border-gray-600">
                    <div class="flex gap-4 items-start">
                      <span class="font-bold whitespace-nowrap text-xs">SQ Amount</span>
                      <span class="text-xs">Rupees ${numberToWords(Number(totals.grandTotal))} Only</span>
                    </div>
                  </div>
                  <div class="w-1/2 p-3 flex flex-col items-end">
                     <div class="flex justify-between w-62.5 mb-3">
                       <span class="font-bold">Total :</span>
                       <span class="font-bold">₹${Number(totals.subtotal).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                     </div>
                     <table class="w-62.5 border-collapse border border-gray-600 text-center mb-3">
                       <thead>
                         <tr class="border-b border-gray-600 bg-gray-50/50">
                           <th class="p-1.5 border-r border-gray-600 font-bold">CGST</th>
                           <th class="p-1.5 border-r border-gray-600 font-bold">SGST</th>
                           <th class="p-1.5 border-r border-gray-600 font-bold">IGST</th>
                           <th class="p-1.5 font-bold">Cess</th>
                         </tr>
                       </thead>
                       <tbody>
                         <tr>
                           <td class="p-1.5 border-r border-gray-600">₹${(totals.totalTax/2).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                           <td class="p-1.5 border-r border-gray-600">₹${(totals.totalTax/2).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                           <td class="p-1.5 border-r border-gray-600">₹0.00</td>
                           <td class="p-1.5">₹0.00</td>
                         </tr>
                       </tbody>
                     </table>
                     
                     <div class="w-62.5 space-y-1.5">
                       <div class="flex justify-between">
                         <span class="font-bold">Total Tax :</span>
                         <span>₹${Number(totals.totalTax).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                       </div>
                       <div class="flex justify-between">
                         <span class="font-bold">Total (after tax) :</span>
                         <span class="font-bold">₹${Number(totals.grandTotal).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                       </div>
                       <div class="flex justify-between text-xs mt-1 pt-1">
                         <span class="font-bold">Grand Total :</span>
                         <span class="font-bold">₹${Number(totals.grandTotal).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                       </div>
                     </div>
                  </div>
                </div>

                <!-- Terms & Conditions -->
                <div class="border-b border-gray-600 p-3 page-break-inside-avoid">
                  <p class="font-bold mb-2">Terms And Conditions:</p>
                  <p>This is a computer generated document</p>
                </div>

                <!-- Bank Details & Signature -->
                <div class="p-3 flex justify-between bg-white page-break-inside-avoid">
                  <div class="w-[70%]">
                    <p class="font-bold mb-2">Bank Details:</p>
                    <div class="grid grid-cols-3 gap-2">
                      <div>
                        <p>Bank Name: Union Bank of<br/>India</p>
                        <p class="mt-1">Branch: Haldwani</p>
                        <p>SWIFT Code: -</p>
                      </div>
                      <div>
                        <p>A/C Name: Preet Tech</p>
                        <p class="mt-5">IFSC: UBIN0816884</p>
                      </div>
                      <div>
                        <p>A/C Number:<br/>168811010000050</p>
                        <p class="mt-1">MICR: NA</p>
                      </div>
                    </div>
                  </div>
                  <div class="w-[30%] flex flex-col items-center justify-between pt-1">
                     <p class="text-[10px] w-full text-center pr-4">For Preet Tech</p>
                     <div class="h-14 flex items-center justify-center w-full">
                       ${signatureBase64 ? `<img src="${signatureBase64}" alt="Authorised Signatory" class="h-16 w-auto object-contain mx-auto my-1" />` : ''}
                     </div>
                     <p class="text-[10px] w-full text-center pr-4">Authorised Signatory</p>
                  </div>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      `;
    }).join('');

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>Quotation ${quoteData.number}</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <style>
          @page { size: A4; margin: 0; }
          body { 
            margin: 0; 
            padding: 0; 
            background-color: white;
            font-family: ui-sans-serif, system-ui, sans-serif;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .page {
            width: 210mm;
            height: 297mm;
            position: relative;
            page-break-after: always;
            box-sizing: border-box;
            overflow: hidden;
          }
          .page:last-child {
            page-break-after: auto;
          }
          .content {
            position: relative;
            z-index: 10;
            padding: 40px;
            height: 100%;
            display: flex;
            flex-direction: column;
            box-sizing: border-box;
          }
        </style>
      </head>
      <body>
        ${pagesHtml}
      </body>
      </html>
    `;

    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
    
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 1600, deviceScaleFactor: 3 });
    // @ts-expect-error Puppeteer's setContent takes string but has some internal typings that may require specific overloaded options
    await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
    
    // Convert to PDF
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true, // This is crucial for the letterhead to appear
      margin: { top: 0, right: 0, bottom: 0, left: 0 }
    });

    await browser.close();

    // Save PDF to Google Drive and record to Google Sheets
    try {
      const spreadsheetId = process.env.GOOGLE_SHEET_ID;
      const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID;
      const docType = quoteData?.number?.startsWith('PT-INV') ? 'Invoice' : 'Quotation';
      let pdfLink = '';

      if (folderId) {
        try {
          const drive = getDriveClient();
          const driveRes = await drive.files.create({
            requestBody: {
              name: `${docType}-${quoteData.number}.pdf`,
              parents: [folderId],
              mimeType: 'application/pdf',
            },
            media: {
              mimeType: 'application/pdf',
              body: Readable.from(Buffer.from(pdfBuffer)),
            },
            fields: 'id, webViewLink',
          });
          pdfLink = driveRes.data.webViewLink || '';
        } catch (driveErr) {
          console.error('Google Drive upload error:', driveErr);
        }
      }

      if (spreadsheetId) {
        const sheets = getSheetsClient();
        await sheets.spreadsheets.values.append({
          spreadsheetId,
          range: 'A:M',
          valueInputOption: 'USER_ENTERED',
          requestBody: {
            values: [[
              quoteData?.number || '',
              docType,
              quoteData?.date || '',
              clientData?.name || '',
              clientData?.gst || '',
              clientData?.placeOfSupply || '',
              totals?.subtotal ?? 0,
              totals?.totalDiscount ?? 0,
              totals?.totalTax ?? 0,
              totals?.grandTotal ?? 0,
              'Generated',
              pdfLink,
              JSON.stringify(items || []),
            ]],
          },
        });
      }
    } catch (syncError) {
      console.error('Google Sheets/Drive sync error:', syncError);
    }

    return new NextResponse(Buffer.from(pdfBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="Quotation-${quoteData.number}.pdf"`
      }
    });

  } catch (error) {
    console.error('PDF Generation Error:', error);
    return NextResponse.json({ error: 'Failed to generate PDF' }, { status: 500 });
  }
}
