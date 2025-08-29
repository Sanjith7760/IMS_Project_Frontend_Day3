import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { reportService } from '../../services/reportService';

const SalesReports = () => {
  const [dailySales, setDailySales] = useState([]);
  const [monthlySales, setMonthlySales] = useState([]);
  const [dateRange, setDateRange] = useState({
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    loadDailySales();
  }, []);

  const loadDailySales = async () => {
    try {
      const response = await reportService.getDailySalesReport();
      const salesData = response.data.map(sale => ({
        date: new Date(sale.saleDate).toLocaleDateString(),
        amount: sale.totalAmount,
        items: sale.items?.length || 0
      }));
      setDailySales(salesData);
    } catch (error) {
      console.error('Error loading daily sales:', error);
    }
  };

  const loadSalesReport = async () => {
    try {
      const response = await reportService.getSalesReport(
        dateRange.startDate, 
        dateRange.endDate
      );
      const salesData = response.data.map(sale => ({
        date: new Date(sale.saleDate).toLocaleDateString(),
        amount: sale.totalAmount,
        customer: sale.customerName
      }));
      setMonthlySales(salesData);
    } catch (error) {
      console.error('Error loading sales report:', error);
    }
  };

  return (
    <div className="container-fluid">
      <div className="row mb-4">
        <div className="col-12">
          <div className="card">
            <div className="card-header bg-success text-white">
              <h4><i className="fas fa-chart-line me-2"></i>Sales Reports</h4>
            </div>
            <div className="card-body">
              <div className="row mb-3">
                <div className="col-md-4">
                  <label className="form-label">Start Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={dateRange.startDate}
                    onChange={(e) => setDateRange({...dateRange, startDate: e.target.value})}
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label">End Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={dateRange.endDate}
                    onChange={(e) => setDateRange({...dateRange, endDate: e.target.value})}
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label">&nbsp;</label>
                  <button className="form-control btn btn-primary" onClick={loadSalesReport}>
                    Generate Report
                  </button>
                </div>
              </div>
              
              <div className="row">
                <div className="col-12">
                  <h5>Daily Sales Trend</h5>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={dailySales}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`$${value.toFixed(2)}`, 'Sales Amount']} />
                      <Line type="monotone" dataKey="amount" stroke="#28a745" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {monthlySales.length > 0 && (
                <div className="row mt-4">
                  <div className="col-12">
                    <h5>Period Sales Report</h5>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={monthlySales}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`$${value.toFixed(2)}`, 'Sales Amount']} />
                        <Bar dataKey="amount" fill="#007bff" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesReports;