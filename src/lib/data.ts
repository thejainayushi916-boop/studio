import type { Item, Supplier, InventoryAlert } from '@/lib/types';

export const inventoryItems: Item[] = [
  { id: '1', name: 'Wireless Mouse', sku: 'WM-1001', quantity: 120, location: 'Aisle 3, Shelf B', status: 'In Stock' },
  { id: '2', name: 'Mechanical Keyboard', sku: 'MK-2023', quantity: 15, location: 'Aisle 1, Shelf A', status: 'Low Stock' },
  { id: '3', name: 'USB-C Hub', sku: 'UC-045', quantity: 80, location: 'Aisle 5, Shelf C', status: 'In Stock' },
  { id: '4', name: '4K Webcam', sku: 'WC-4K-01', quantity: 0, location: 'Aisle 2, Shelf D', status: 'Out of Stock' },
  { id: '5', name: 'Ergonomic Chair', sku: 'EC-B-02', quantity: 25, location: 'Warehouse Zone 2', status: 'In Stock' },
  { id: '6', name: 'Standing Desk', sku: 'SD-W-10', quantity: 8, location: 'Warehouse Zone 1', status: 'Low Stock' },
  { id: '7', name: 'Monitor Arm', sku: 'MA-D-03', quantity: 45, location: 'Aisle 4, Shelf E', status: 'In Stock' },
];

export const inventoryAlerts: InventoryAlert[] = [
  { id: '1', title: 'Low Stock: Mechanical Keyboard', description: 'Quantity has fallen to 15 units. Consider reordering.', type: 'warning', date: '2 days ago' },
  { id: '2', title: 'Out of Stock: 4K Webcam', description: 'Item is now out of stock. Immediate reorder required.', type: 'error', date: '1 day ago' },
  { id: '3', title: 'Low Stock: Standing Desk', description: 'Only 8 units remaining. Demand is high.', type: 'warning', date: '3 hours ago' },
  { id: '4', title: 'New shipment received', description: '50 units of USB-C Hub have been added to inventory.', type: 'info', date: '5 days ago' },
];

export const suppliers: Supplier[] = [
  { id: '1', name: 'TechGear Inc.', contactPerson: 'Alice Johnson', email: 'alice@techgear.com', phone: '123-456-7890', lastOrderDate: '2023-05-15', status: 'Active' },
  { id: '2', name: 'Office Solutions Ltd.', contactPerson: 'Bob Williams', email: 'bob@officesolutions.com', phone: '987-654-3210', lastOrderDate: '2023-04-20', status: 'Active' },
  { id: '3', name: 'Component Co.', contactPerson: 'Charlie Brown', email: 'charlie@componentco.com', phone: '555-123-4567', lastOrderDate: '2022-11-30', status: 'Inactive' },
  { id: '4', name: 'Global Imports', contactPerson: 'Diana Prince', email: 'diana@globalimports.net', phone: '555-987-6543', lastOrderDate: '2023-05-28', status: 'Active' },
];

export const salesData = [
    { month: 'January', sales: 4000 },
    { month: 'February', sales: 3000 },
    { month: 'March', sales: 5000 },
    { month: 'April', sales: 4500 },
    { month: 'May', sales: 6000 },
    { month: 'June', sales: 5500 },
];
