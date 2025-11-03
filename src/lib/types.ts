export type ItemStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

export type Item = {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  location: string;
  status: ItemStatus;
};

export type SupplierStatus = 'Active' | 'Inactive';

export type Supplier = {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  lastOrderDate: string;
  status: SupplierStatus;
};

export type InventoryAlert = {
  id: string;
  title: string;
  description: string;
  type: 'warning' | 'error' | 'info';
  date: string;
};
