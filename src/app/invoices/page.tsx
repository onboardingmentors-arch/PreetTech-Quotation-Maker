import { redirect } from 'next/navigation';

export default function InvoicesPage() {
  // Temporarily redirect to the Create Invoice screen until the All Invoices list is built
  redirect('/invoices/new');
}
