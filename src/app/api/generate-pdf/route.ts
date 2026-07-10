import { NextRequest, NextResponse } from 'next/server';
import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'fs';

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const { items, clientData, quoteData, totals } = data;

    // We will build an HTML string and pass it to Puppeteer.
    // The image path needs to be converted to a base64 string so Puppeteer can load it locally without network issues.
    
    // Read the letterhead image from public directory
    let letterheadBase64 = '';
    try {
      const imagePath = path.join(process.cwd(), 'public', 'letterhead.png');
      if (fs.existsSync(imagePath)) {
        const imageBuffer = fs.readFileSync(imagePath);
        letterheadBase64 = `data:image/png;base64,${imageBuffer.toString('base64')}`;
      }
    } catch (e) {
      console.warn("Could not load letterhead.png", e);
    }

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
            width: 210mm; 
            height: 297mm; 
            background-color: white;
            position: relative;
            font-family: ui-sans-serif, system-ui, sans-serif;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .background {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-image: url('${letterheadBase64}');
            background-size: 100% 100%;
            background-position: center;
            background-repeat: no-repeat;
            z-index: 0;
          }
          .content {
            position: relative;
            z-index: 10;
            padding: 16px;
            padding-top: 250px;
            padding-bottom: 150px;
            padding-left: 60px;
            padding-right: 60px;
          }
        </style>
      </head>
      <body>
        ${letterheadBase64 ? '<div class="background"></div>' : ''}
        
        <div class="content text-gray-900">
          <!-- Header Data -->
          <div class="flex justify-between items-end mb-8">
            <div class="text-sm">
              <p class="font-bold text-gray-900 mb-1">Bill To</p>
              <p class="font-bold text-gray-900">${clientData.name || 'Client Name'}</p>
              ${clientData.company ? `<p class="text-gray-700">${clientData.company}</p>` : ''}
              <p class="text-gray-700">${clientData.email || 'client@example.com'}</p>
              ${clientData.phone ? `<p class="text-gray-700">${clientData.phone}</p>` : ''}
              ${clientData.address ? `<p class="text-gray-700">${clientData.address}</p>` : ''}
              ${clientData.gst ? `<p class="text-gray-700 mt-1"><strong>GSTIN:</strong> ${clientData.gst}</p>` : ''}
            </div>
            <div class="text-right">
              <h2 class="text-2xl font-bold uppercase tracking-widest text-[#183a6b]">Quotation</h2>
              <p class="text-sm font-semibold text-gray-900 mb-4"># ${quoteData.number}</p>
              <table class="text-sm text-left ml-auto">
                <tbody>
                  <tr><td class="py-0.5 pr-4 text-gray-600">Date</td><td class="font-medium">: ${quoteData.date}</td></tr>
                  ${quoteData.validUntil ? `<tr><td class="py-0.5 pr-4 text-gray-600">Valid Until</td><td class="font-medium">: ${quoteData.validUntil}</td></tr>` : ''}
                  <tr><td class="py-0.5 pr-4 text-gray-600">Sales Person</td><td class="font-medium">: ${quoteData.preparedBy}</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Table -->
          <table class="w-full text-[13px] mb-6 text-left border-collapse">
            <thead class="bg-[#e6f0ff] text-[#183a6b]">
              <tr>
                <th class="py-2 px-3 font-semibold w-10 text-center border-b-2 border-blue-200">#</th>
                <th class="py-2 px-3 font-semibold border-b-2 border-blue-200">SERVICE / ITEM</th>
                <th class="py-2 px-3 font-semibold border-b-2 border-blue-200">DESCRIPTION</th>
                <th class="py-2 px-3 font-semibold w-12 text-center border-b-2 border-blue-200">QTY</th>
                <th class="py-2 px-3 font-semibold w-24 text-right border-b-2 border-blue-200">RATE (₹)</th>
                <th class="py-2 px-3 font-semibold w-28 text-right border-b-2 border-blue-200">AMOUNT (₹)</th>
              </tr>
            </thead>
            <tbody class="text-gray-800">
              ${items.map((item: { service: string, description: string, quantity: number, rate: number, amount: number }, idx: number) => `
                <tr class="border-b border-gray-200">
                  <td class="py-3 px-3 text-center">${idx + 1}</td>
                  <td class="py-3 px-3 font-medium">${item.service || 'Service Name'}</td>
                  <td class="py-3 px-3 text-gray-600 whitespace-pre-wrap">${item.description || ''}</td>
                  <td class="py-3 px-3 text-center">${item.quantity}</td>
                  <td class="py-3 px-3 text-right">${Number(item.rate).toLocaleString('en-IN')}</td>
                  <td class="py-3 px-3 text-right font-medium">${Number(item.amount).toLocaleString('en-IN')}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <!-- Calculation area -->
          <div class="flex justify-between items-start mb-12">
            <div class="w-1/2 pt-4">
            </div>
            <div class="w-72">
              <div class="flex justify-between py-1.5 text-sm">
                <span class="font-semibold text-gray-800">Sub Total</span>
                <span class="font-medium text-gray-900">₹${Number(totals.subtotal).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>
              ${totals.totalDiscount > 0 ? `
              <div class="flex justify-between py-1.5 text-sm text-red-600">
                <span>Discount</span>
                <span class="font-medium">-₹${Number(totals.totalDiscount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>` : ''}
              <div class="flex justify-between py-1.5 text-sm border-t border-gray-300 font-bold mt-1 pt-2">
                <span class="text-gray-900">Taxable Amount</span>
                <span class="text-gray-900">₹${Number(totals.subtotal - totals.totalDiscount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>
              ${totals.totalTax > 0 ? `
              <div class="mt-3">
                <p class="text-xs font-bold text-gray-800 mb-1">Taxes</p>
                <div class="flex justify-between py-1 text-xs text-gray-600">
                  <span>GST</span>
                  <span>₹${Number(totals.totalTax).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>` : ''}
              <div class="flex justify-between py-3 border-t-2 border-b-2 border-gray-800 text-base font-bold mt-3">
                <span class="text-gray-900">Grand Total</span>
                <span class="text-gray-900">₹${Number(totals.grandTotal).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>
            </div>
          </div>

          <!-- Footer Notes & Signature -->
          <div class="flex justify-between items-end mt-16 text-xs">
            <div class="w-1/2">
              <p class="font-bold text-gray-900 mb-2">Terms & Conditions</p>
              <ol class="list-decimal pl-4 space-y-1 text-gray-700">
                <li>Payment Terms: ${quoteData.paymentTerms}</li>
                <li>This quotation is valid until ${quoteData.validUntil || '30 days'}.</li>
                <li>Final scope subject to detailed requirement analysis.</li>
              </ol>
            </div>
            <div class="text-center w-48 relative">
              <div class="mb-12 text-gray-900 font-bold">Authorized Signatory</div>
              <!-- Space for actual signature -->
              <div class="h-16 w-full"></div>
              <div class="border-t border-gray-400 pt-2 font-bold text-gray-900">${quoteData.preparedBy}</div>
              <div class="text-gray-600 mt-0.5">Preet Tech (OPC) Private Limited</div>
            </div>
          </div>
        </div>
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
