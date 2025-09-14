import { useState } from "react";

function InvoiceCard({ invoice }) {
  const [isHovered, setIsHovered] = useState(false);

  const getStatusStyles = (status) => {
    switch (status) {
      case "Paid":
        return "bg-green-100 text-green-800 border border-green-200";
      case "Unpaid":
        return "bg-blue-100 text-blue-800 border border-blue-200";
      case "Disputed":
        return "bg-red-100 text-red-800 border border-red-200";
      case "Partially Paid":
        return "bg-yellow-100 text-yellow-800 border border-yellow-200";
      case "Overdue":
        return "bg-red-200 text-red-900 border border-red-300";
      case "Draft":
        return "bg-gray-200 text-gray-700 border border-gray-300";
      default:
        return "bg-gray-200 text-gray-800 border border-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Paid":
        return "✅";
      case "Unpaid":
        return "⏰";
      case "Disputed":
        return "⚠️";
      case "Partially Paid":
        return "➖";
      case "Overdue":
        return "🔴";
      case "Draft":
        return "📄";
      default:
        return "📋";
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Calculate days until due or days overdue
  const getDueStatus = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return `${Math.abs(diffDays)} days overdue`;
    } else if (diffDays === 0) {
      return "Due today";
    } else if (diffDays === 1) {
      return "Due tomorrow";
    } else {
      return `Due in ${diffDays} days`;
    }
  };

  return (
    <div 
      className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center transition-all duration-200 hover:shadow-md"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex-1">
        <div className="flex items-center mb-2">
          <span className="text-lg font-semibold text-gray-900 mr-2">
            {invoice.invoiceNumber}
          </span>
          <span className="text-sm text-gray-500">•</span>
          <span className="text-sm text-gray-500 ml-2">
            Issued: {formatDate(invoice.issueDate)}
          </span>
        </div>
        
        <h2 className="font-medium text-gray-800 mb-1">{invoice.client}</h2>
        
        <div className="flex items-center text-sm text-gray-600">
          <span>{formatCurrency(invoice.amount)}</span>
          <span className="mx-2">•</span>
          <span>Due: {formatDate(invoice.dueDate)}</span>
          <span className="mx-2">•</span>
          <span className={invoice.status === "Overdue" ? "text-red-600 font-medium" : "text-gray-600"}>
            {getDueStatus(invoice.due)}
          </span>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <div className="flex flex-col items-end">
          <span
            className={`px-3 py-1.5 rounded-full text-xs font-medium flex items-center ${getStatusStyles(
              invoice.status
            )}`}
          >
            <span className="mr-1.5">{getStatusIcon(invoice.status)}</span>
            {invoice.status}
          </span>
        </div>

        <div className="h-8 border-l border-gray-200"></div>
        
        <div className="flex space-x-2">
          {(invoice.status === "Draft" || invoice.status === "Unpaid") && (
            <button 
              className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors duration-150"
              title="Edit invoice"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
          )}

          {invoice.status === "Overdue" && (
            <button 
              className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition-colors duration-150"
              title="Send reminder"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
          )}
          
          <button 
            className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors duration-150"
            title="View details"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
            </svg>
          </button>

          <button 
            className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors duration-150"
            title="Download invoice"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default InvoiceCard;