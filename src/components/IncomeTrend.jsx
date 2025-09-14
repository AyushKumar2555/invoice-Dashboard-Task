import React, { useState, useEffect } from 'react';

const IncomeTrend = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [animatedData, setAnimatedData] = useState([]);
  
  // Sample data for the last 6 months
  const data = [
    { month: 'Jan', income: 5200, growth: 5.2 },
    { month: 'Feb', income: 4800, growth: -7.7 },
    { month: 'Mar', income: 6100, growth: 27.1 },
    { month: 'Apr', income: 7300, growth: 19.7 },
    { month: 'May', income: 6800, growth: -6.8 },
    { month: 'Jun', income: 7900, growth: 16.2 },
  ];

  // Animate data on component mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedData(data);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  // Calculate maximum values for scaling
  const maxIncome = Math.max(...data.map(item => item.income));
  const maxGrowth = Math.max(...data.map(item => Math.abs(item.growth)));

  return (
    <div className="bg-white rounded-2xl shadow-xl w-140 p-6 max-w-3xl hover:shadow-2xl mx-auto font-sans border border-gray-100">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="bg-gradient-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent text-xl font-bold">
            Income Trend
          </h2>
          <p className="text-gray-600 text-sm mt-1">
            Your monthly income and growth for the last 6 months.
          </p>
        </div>
        <div className="flex space-x-2">
          <button className="px-3 py-1.5 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors">
            Monthly
          </button>
          <button className="px-3 py-1.5 text-xs bg-gradient-to-r from-fuchsia-500 to-purple-500 text-white rounded-lg transition-all hover:from-fuchsia-600 hover:to-purple-600">
            Quarterly
          </button>
        </div>
      </div>
      
      <div className="flex mb-1">
        <div className="w-16 flex-shrink-0">
          <div className="text-xs text-gray-500 text-right mr-2">Income</div>
        </div>
        <div className="flex-1"></div>
        <div className="w-16 flex-shrink-0">
          <div className="text-xs text-gray-500 text-left ml-2">Growth</div>
        </div>
      </div>
      
      <div className="flex items-end">
        {/* Y-axis labels for income */}
        <div className="flex flex-col justify-between h-48 text-right text-xs text-gray-500 mr-2 w-16 flex-shrink-0">
          <span>$8k</span>
          <span>$6k</span>
          <span>$4k</span>
          <span>$2k</span>
          <span>$0k</span>
        </div>
        
        {/* Chart area */}
        <div className="flex-1 relative">
          {/* Horizontal grid lines for income */}
          <div className="absolute inset-0 flex flex-col justify-between h-48 -z-10">
            {[0, 1, 2, 3, 4].map(i => (
              <div key={i} className="border-t border-gray-100"></div>
            ))}
          </div>
          
          {/* Income bars */}
          <div className="flex items-end justify-between h-48 mb-10">
            {animatedData.map((item, index) => (
              <div 
                key={index} 
                className="flex flex-col items-center w-1/6"
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                <div className="relative group">
                  <div
                    className={`w-10 bg-gradient-to-t from-fuchsia-600 to-purple-500 rounded-t transition-all duration-300 ${activeIndex === index ? 'from-fuchsia-700 to-purple-600 shadow-lg' : ''}`}
                    style={{ height: `${(item.income / maxIncome) * 180}px` }}
                  ></div>
                  {/* Tooltip */}
                  <div className={`absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white text-xs py-1 px-2 rounded-md opacity-0 transition-opacity duration-300 ${activeIndex === index ? 'opacity-100' : 'opacity-0'}`}>
                    ${item.income.toLocaleString()}
                  </div>
                </div>
                <span className={`text-xs mt-1 transition-all ${activeIndex === index ? 'text-fuchsia-700 font-medium' : 'text-gray-600'}`}>{item.month}</span>
              </div>
            ))}
          </div>
          
          {/* Horizontal grid lines for growth */}
          <div className="absolute inset-0 top-48 flex flex-col justify-between h-32 -z-10">
            {[0, 1, 2, 3, 4].map(i => (
              <div key={i} className="border-t border-gray-100"></div>
            ))}
          </div>
          
          {/* Growth lines */}
          <div className="flex justify-between h-32 items-end">
            {animatedData.map((item, index) => (
              <div 
                key={index} 
                className="flex flex-col items-center w-1/6"
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                <div className="relative group">
                  <div
                    className={`w-10 h-0.5 ${item.growth >= 0 ? 'bg-green-500' : 'bg-red-500'} relative transition-all ${activeIndex === index ? 'opacity-100' : 'opacity-90'}`}
                  >
                    <div
                      className={`absolute w-0.5 h-8 ${item.growth >= 0 ? 'bg-green-500' : 'bg-red-500'} left-1/2 -translate-x-1/2 ${item.growth >= 0 ? '-top-8' : 'top-0'} transition-all duration-500`}
                      style={{ height: `${(Math.abs(item.growth) / maxGrowth) * 32}px` }}
                    ></div>
                    <div className={`absolute text-xs font-medium ${item.growth >= 0 ? 'text-green-600 -top-9' : 'text-red-600 top-1'} left-1/2 -translate-x-1/2 whitespace-nowrap transition-all ${activeIndex === index ? 'font-bold scale-110' : ''}`}>
                      {item.growth > 0 ? '+' : ''}{item.growth}%
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Y-axis labels for growth */}
        <div className="flex flex-col justify-between h-32 text-left text-xs text-gray-500 ml-2 w-16 flex-shrink-0">
          <span>100%</span>
          <span>50%</span>
          <span>0%</span>
          <span>-50%</span>
          <span>-100%</span>
        </div>
      </div>
      
      <div className="flex justify-center space-x-8 mt-6 pt-4 border-t border-gray-100">
        <div className="flex items-center">
          <div className="w-4 h-4 bg-gradient-to-r from-fuchsia-500 to-purple-500 rounded mr-2"></div>
          <span className="text-sm text-gray-600">Income</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-0.5 bg-green-500 mr-2"></div>
          <span className="text-sm text-gray-600">MoM Growth</span>
        </div>
      </div>
    </div>
  );
};

export default IncomeTrend;