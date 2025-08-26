import { User, Product, Order, DashboardStats, RevenueData, CategoryData } from '../types';

// Mock data for demonstration
const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@zedexel.com',
    name: 'Admin User',
    role: 'admin',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    createdAt: '2024-01-01T00:00:00Z',
    isActive: true,
  },
  {
    id: '2',
    email: 'seller@zedexel.com',
    name: 'Sarah Wilson',
    role: 'seller',
    avatar: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    createdAt: '2024-01-02T00:00:00Z',
    isActive: true,
  },
  {
    id: '3',
    email: 'customer@zedexel.com',
    name: 'John Doe',
    role: 'customer',
    avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    createdAt: '2024-01-03T00:00:00Z',
    isActive: true,
  },
];

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
    price: 299.99,
    category: 'Electronics',
    images: ['https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400'],
    stock: 25,
    sellerId: '2',
    sellerName: 'Sarah Wilson',
    rating: 4.5,
    reviewCount: 128,
    tags: ['wireless', 'headphones', 'noise-canceling'],
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z',
    status: 'active',
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    description: 'Advanced fitness tracking watch with GPS, heart rate monitoring, and 7-day battery.',
    price: 249.99,
    category: 'Wearables',
    images: ['https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400'],
    stock: 18,
    sellerId: '2',
    sellerName: 'Sarah Wilson',
    rating: 4.2,
    reviewCount: 89,
    tags: ['smartwatch', 'fitness', 'gps'],
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-18T00:00:00Z',
    status: 'active',
  },
  {
    id: '3',
    name: 'Ergonomic Office Chair',
    description: 'Premium office chair with lumbar support, adjustable height, and breathable mesh.',
    price: 449.99,
    category: 'Furniture',
    images: ['https://images.pexels.com/photos/2762247/pexels-photo-2762247.jpeg?auto=compress&cs=tinysrgb&w=400'],
    stock: 12,
    sellerId: '2',
    sellerName: 'Sarah Wilson',
    rating: 4.7,
    reviewCount: 156,
    tags: ['office', 'chair', 'ergonomic'],
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-22T00:00:00Z',
    status: 'active',
  },
  {
    id: '4',
    name: 'Wireless Bluetooth Speaker',
    description: '360-degree sound wireless speaker with waterproof design and 12-hour battery.',
    price: 89.99,
    category: 'Electronics',
    images: ['https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=400'],
    stock: 0,
    sellerId: '2',
    sellerName: 'Sarah Wilson',
    rating: 4.1,
    reviewCount: 67,
    tags: ['bluetooth', 'speaker', 'waterproof'],
    createdAt: '2024-01-08T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z',
    status: 'out_of_stock',
  },
];

const mockOrders: Order[] = [
  {
    id: '1',
    customerId: '3',
    customerName: 'John Doe',
    items: [
      {
        id: '1',
        productId: '1',
        productName: 'Premium Wireless Headphones',
        quantity: 1,
        price: 299.99,
        image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=100',
      },
    ],
    total: 299.99,
    status: 'delivered',
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z',
    shippingAddress: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA',
    },
    paymentMethod: 'Credit Card',
    trackingNumber: 'ZX123456789',
  },
  {
    id: '2',
    customerId: '3',
    customerName: 'John Doe',
    items: [
      {
        id: '2',
        productId: '2',
        productName: 'Smart Fitness Watch',
        quantity: 1,
        price: 249.99,
        image: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=100',
      },
      {
        id: '3',
        productId: '4',
        productName: 'Wireless Bluetooth Speaker',
        quantity: 2,
        price: 89.99,
        image: 'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=100',
      },
    ],
    total: 429.97,
    status: 'processing',
    createdAt: '2024-01-22T00:00:00Z',
    updatedAt: '2024-01-23T00:00:00Z',
    shippingAddress: {
      street: '456 Oak Ave',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90210',
      country: 'USA',
    },
    paymentMethod: 'PayPal',
  },
];

// Simulate API delays
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

class APIService {
  // Current user state
  private currentUser: User | null = null;

  // Authentication
  async login(email: string, password: string): Promise<User> {
    await delay(800);
    
    const user = mockUsers.find(u => u.email === email);
    if (!user || password !== 'password') {
      throw new Error('Invalid credentials');
    }
    
    this.currentUser = user;
    localStorage.setItem('zedexel_user', JSON.stringify(user));
    return user;
  }

  async register(name: string, email: string, password: string, role: 'seller' | 'customer' = 'customer'): Promise<User> {
    await delay(800);
    
    if (mockUsers.find(u => u.email === email)) {
      throw new Error('Email already exists');
    }
    
    const newUser: User = {
      id: (mockUsers.length + 1).toString(),
      email,
      name,
      role,
      createdAt: new Date().toISOString(),
      isActive: true,
    };
    
    mockUsers.push(newUser);
    this.currentUser = newUser;
    localStorage.setItem('zedexel_user', JSON.stringify(newUser));
    return newUser;
  }

  async logout(): Promise<void> {
    await delay(300);
    this.currentUser = null;
    localStorage.removeItem('zedexel_user');
  }

  getCurrentUser(): User | null {
    if (this.currentUser) return this.currentUser;
    
    const stored = localStorage.getItem('zedexel_user');
    if (stored) {
      this.currentUser = JSON.parse(stored);
      return this.currentUser;
    }
    
    return null;
  }

  // Dashboard Stats
  async getDashboardStats(): Promise<DashboardStats> {
    await delay(600);
    
    return {
      totalRevenue: 45678.99,
      totalOrders: 1234,
      totalProducts: mockProducts.length,
      totalCustomers: mockUsers.filter(u => u.role === 'customer').length,
      revenueChange: 12.5,
      ordersChange: 8.2,
      productsChange: 15.7,
      customersChange: 5.3,
    };
  }

  async getRevenueData(): Promise<RevenueData[]> {
    await delay(400);
    
    return [
      { month: 'Jan', revenue: 35000, orders: 850 },
      { month: 'Feb', revenue: 42000, orders: 920 },
      { month: 'Mar', revenue: 38000, orders: 890 },
      { month: 'Apr', revenue: 51000, orders: 1100 },
      { month: 'May', revenue: 49000, orders: 1050 },
      { month: 'Jun', revenue: 45679, orders: 1234 },
    ];
  }

  async getCategoryData(): Promise<CategoryData[]> {
    await delay(300);
    
    return [
      { name: 'Electronics', value: 45, color: '#3B82F6' },
      { name: 'Furniture', value: 25, color: '#10B981' },
      { name: 'Wearables', value: 20, color: '#F59E0B' },
      { name: 'Other', value: 10, color: '#EF4444' },
    ];
  }

  // Products
  async getProducts(filters?: { category?: string; search?: string; status?: string }): Promise<Product[]> {
    await delay(400);
    
    let products = [...mockProducts];
    
    if (filters?.category) {
      products = products.filter(p => p.category.toLowerCase().includes(filters.category!.toLowerCase()));
    }
    
    if (filters?.search) {
      const search = filters.search.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(search) || 
        p.description.toLowerCase().includes(search) ||
        p.tags.some(tag => tag.toLowerCase().includes(search))
      );
    }
    
    if (filters?.status) {
      products = products.filter(p => p.status === filters.status);
    }
    
    return products;
  }

  async getProduct(id: string): Promise<Product | null> {
    await delay(300);
    return mockProducts.find(p => p.id === id) || null;
  }

  async createProduct(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> {
    await delay(600);
    
    const newProduct: Product = {
      ...product,
      id: (mockProducts.length + 1).toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    mockProducts.push(newProduct);
    return newProduct;
  }

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product> {
    await delay(500);
    
    const index = mockProducts.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Product not found');
    
    mockProducts[index] = {
      ...mockProducts[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    return mockProducts[index];
  }

  async deleteProduct(id: string): Promise<void> {
    await delay(400);
    
    const index = mockProducts.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Product not found');
    
    mockProducts.splice(index, 1);
  }

  // Orders
  async getOrders(filters?: { status?: string; customerId?: string }): Promise<Order[]> {
    await delay(400);
    
    let orders = [...mockOrders];
    
    if (filters?.status) {
      orders = orders.filter(o => o.status === filters.status);
    }
    
    if (filters?.customerId) {
      orders = orders.filter(o => o.customerId === filters.customerId);
    }
    
    return orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async getOrder(id: string): Promise<Order | null> {
    await delay(300);
    return mockOrders.find(o => o.id === id) || null;
  }

  async updateOrderStatus(id: string, status: Order['status']): Promise<Order> {
    await delay(400);
    
    const index = mockOrders.findIndex(o => o.id === id);
    if (index === -1) throw new Error('Order not found');
    
    mockOrders[index] = {
      ...mockOrders[index],
      status,
      updatedAt: new Date().toISOString(),
    };
    
    return mockOrders[index];
  }

  // Users
  async getUsers(filters?: { role?: string; search?: string }): Promise<User[]> {
    await delay(400);
    
    let users = [...mockUsers];
    
    if (filters?.role) {
      users = users.filter(u => u.role === filters.role);
    }
    
    if (filters?.search) {
      const search = filters.search.toLowerCase();
      users = users.filter(u => 
        u.name.toLowerCase().includes(search) || 
        u.email.toLowerCase().includes(search)
      );
    }
    
    return users;
  }

  async updateUserStatus(id: string, isActive: boolean): Promise<User> {
    await delay(400);
    
    const index = mockUsers.findIndex(u => u.id === id);
    if (index === -1) throw new Error('User not found');
    
    mockUsers[index] = {
      ...mockUsers[index],
      isActive,
    };
    
    return mockUsers[index];
  }
}

export const apiService = new APIService();