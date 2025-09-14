import Header from "./components/Header"
import NewCard from "./components/NewCard"
import TopBar from "./components/TopBar"
import Period from "./components/Period"
import Earning from "./components/Earning"
import IncomeTrend from "./components/IncomeTrend"
import InvoiceCard from "./components/InvoiceCard"
import { useState } from "react"
import Footer from "./components/Footer"
function App() {
  // Expanded sample invoice data
  const [invoices, setInvoices] = useState([
    { id: 1, client: "John Doe", amount: 1200, due: "2023-06-15", status: "Paid", invoiceNumber: "INV-001", issueDate: "2023-06-01" },
    { id: 2, client: "Jane Smith", amount: 850, due: "2023-06-20", status: "Unpaid", invoiceNumber: "INV-002", issueDate: "2023-06-05" },
    { id: 3, client: "Acme Corp", amount: 2450, due: "2023-06-10", status: "Overdue", invoiceNumber: "INV-003", issueDate: "2023-05-28" },
    { id: 4, client: "XYZ Company", amount: 1750, due: "2023-06-25", status: "Partially Paid", invoiceNumber: "INV-004", issueDate: "2023-06-10" },
    { id: 5, client: "Tech Solutions Inc.", amount: 3200, due: "2023-07-05", status: "Unpaid", invoiceNumber: "INV-005", issueDate: "2023-06-15" },
    { id: 6, client: "Marketing Pros", amount: 1500, due: "2023-06-18", status: "Overdue", invoiceNumber: "INV-006", issueDate: "2023-05-30" },
    { id: 7, client: "Design Studio", amount: 980, due: "2023-07-01", status: "Draft", invoiceNumber: "INV-007", issueDate: "2023-06-20" },
    { id: 8, client: "Global Services", amount: 4200, due: "2023-06-28", status: "Paid", invoiceNumber: "INV-008", issueDate: "2023-06-05" },
    { id: 9, client: "Retail Partners", amount: 1850, due: "2023-06-22", status: "Disputed", invoiceNumber: "INV-009", issueDate: "2023-06-08" },
    { id: 10, client: "Software Solutions", amount: 2750, due: "2023-07-03", status: "Unpaid", invoiceNumber: "INV-010", issueDate: "2023-06-18" }
  ]);

  return (
    <>
      <div className='bg-blue-50 w-150 m-auto h-840 p-4' >
        <TopBar/>
        <Header />
        <NewCard />
        <Period />
        <Earning />
        <IncomeTrend />
        
        {/* Recent Invoices Section - Added at the bottom without changing layout */}
        <div className="mt-6 p-4">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Invoices</h2>
          <div className="space-y-4">
            {invoices.map(invoice => (
              <InvoiceCard key={invoice.id} invoice={invoice} />
            ))}
          </div>
        </div>
        <Footer/>
      </div>
    </>
  )
}

export default App