import React from 'react'

const PaymentCard = ({ status, amount }) => {
  const getStatusStyles = () => {
    switch (status) {
      case "Awaited":
        return {
          bg: "bg-yellow-50",
          text: "text-yellow-700",
          border: "border-yellow-200",
          icon: "⏰"
        }
      case "Overdue":
        return {
          bg: "bg-red-50",
          text: "text-red-700",
          border: "border-red-200",
          icon: "⚠️"
        }
      default:
        return {
          bg: "bg-gray-50",
          text: "text-gray-700",
          border: "border-gray-200",
          icon: "📊"
        }
    }
  }

  const styles = getStatusStyles()

  return (
    <div className={`p-4 rounded-xl border ${styles.border} ${styles.bg} hover:shadow-md transition-shadow duration-200`}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className={`text-sm font-medium ${styles.text}`}>
            Payment {status}
          </h3>
          <p className={`text-2xl font-bold ${styles.text} mt-1`}>
            {amount}
          </p>
        </div>
        <span className="text-2xl">{styles.icon}</span>
      </div>
    </div>
  )
}

export default PaymentCard