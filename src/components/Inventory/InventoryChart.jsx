import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { inventoryService } from '../../services/inventoryService';

const InventoryChart = () => {
  const [inventoryData, setInventoryData] = useState([]);
  const [stockStatusData, setStockStatusData] = useState([]);

  const COLORS = ['#28a745', '#ffc107', '#dc3545'];

  useEffect(() => {
    loadInventoryData();
  }, []);

  const loadInventoryData = async () => {
    try {
      const response = await inventoryService.getAllInventory();
      const products = response.data;
      
      // Prepare bar chart data
      const chartData = products.slice(0, 10).map(product => ({
        name: product.name.substring(0, 10) + '...',
        stock: product.stockQuantity,
        value: product.stockQuantity * product.price
      }));
      setInventoryData(chartData);

      // Prepare stock status pie chart
      const inStock = products.filter(p => p.stockQuantity > 10).length;
      const lowStock = products.filter(p => p.stockQuantity <= 10 && p.stockQuantity > 0).length;
      const outOfStock = products.filter(p => p.stockQuantity === 0).length;

      setStockStatusData([
        { name: 'In Stock', value: inStock, color: '#28a745' },
        { name: 'Low Stock', value: lowStock, color: '#ffc107' },
        { name: 'Out of Stock', value: outOfStock, color: '#dc3545' }
      ]);
    } catch (error) {
      console.error('Error loading inventory data:', error);
    }
  };

  return (
    <div className="row">
      <div className="col-md-8">
        <div className="card">
          <div className="card-header">
            <h5>Inventory Levels</h5>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={inventoryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="stock" fill="#007bff" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card">
          <div className="card-header">
            <h5>Stock Status</h5>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={stockStatusData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {stockStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryChart;