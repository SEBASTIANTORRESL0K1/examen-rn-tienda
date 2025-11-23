import { router } from 'expo-router';
import React, { createContext, useContext, useState } from 'react';

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    category: string;
    lowStock?: boolean;
}

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface Sale {
    id: string;
    items: CartItem[];
    subtotal: number;
    discount: number;
    tax: number;
    total: number;
    paymentMethod: 'cash' | 'card' | 'transfer';
    date: string;
    customer?: string;
}

export interface Customer {
    id: string;
    name: string;
    email: string;
    phone: string;
    loyaltyLevel: 'Gold' | 'Silver' | 'Bronze';
    totalPurchases: number;
    purchases: string[];
    notes?: string;
}

export interface Supplier {
    id: string;
    name: string;
    company: string;
    phone: string;
    email: string;
    address: string;
    orders: string[];
}

interface AppContextType {
    isAuthenticated: boolean;
    login: (email: string, pass: string) => void;
    logout: () => void;
    config: {
        storeName: string;
        tax: number;
        address: string;
        phone: string;
    };
    products: Product[];
    addProduct: (product: Omit<Product, 'id'>) => void;
    updateProduct: (id: string, product: Partial<Product>) => void;
    deleteProduct: (id: string) => void;
    cart: CartItem[];
    addToCart: (product: Product, quantity: number) => void;
    removeFromCart: (productId: string) => void;
    clearCart: () => void;
    sales: Sale[];
    completeSale: (saleData: Omit<Sale, 'id' | 'date'>) => void;
    customers: Customer[];
    addCustomer: (customer: Omit<Customer, 'id' | 'totalPurchases' | 'purchases'>) => void;
    updateCustomer: (id: string, customer: Partial<Customer>) => void;
    deleteCustomer: (id: string) => void;
    suppliers: Supplier[];
    addSupplier: (supplier: Omit<Supplier, 'id' | 'orders'>) => void;
    updateSupplier: (id: string, supplier: Partial<Supplier>) => void;
    deleteSupplier: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const MOCK_PRODUCTS: Product[] = [
    { id: '1', name: 'Laptop HP', description: 'Laptop de alto rendimiento', price: 15000, stock: 10, category: 'Electrónica' },
    { id: '2', name: 'Mouse Logitech', description: 'Mouse inalámbrico', price: 500, stock: 3, category: 'Accesorios', lowStock: true },
    { id: '3', name: 'Teclado Mecánico', description: 'Teclado RGB', price: 1200, stock: 15, category: 'Accesorios' },
];

const MOCK_CUSTOMERS: Customer[] = [
    { id: '1', name: 'Juan Pérez', email: 'juan@example.com', phone: '312-111-2222', loyaltyLevel: 'Gold', totalPurchases: 15000, purchases: ['s1'], notes: 'Cliente frecuente' },
    { id: '2', name: 'María López', email: 'maria@example.com', phone: '312-333-4444', loyaltyLevel: 'Silver', totalPurchases: 5000, purchases: ['s2'] },
];

const MOCK_SUPPLIERS: Supplier[] = [
    { id: '1', name: 'Carlos Ruiz', company: 'Tech Distributors', phone: '312-555-6666', email: 'carlos@techdist.com', address: 'Av. Tecnológico 123', orders: [] },
    { id: '2', name: 'Ana García', company: 'Office Supplies Co.', phone: '312-777-8888', email: 'ana@officesupplies.com', address: 'Calle Madero 456', orders: [] },
];

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [config] = useState({
        storeName: 'Punto de Venta',
        tax: 16,
        address: 'Av. Universidad 333, Colima',
        phone: '312-123-4567'
    });
    const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [sales, setSales] = useState<Sale[]>([]);
    const [customers, setCustomers] = useState<Customer[]>(MOCK_CUSTOMERS);
    const [suppliers, setSuppliers] = useState<Supplier[]>(MOCK_SUPPLIERS);

    const login = (email: string, pass: string) => {
        console.log('Logging in with', email);
        setIsAuthenticated(true);
        router.replace('/menu');
    };

    const logout = () => {
        setIsAuthenticated(false);
        router.replace('/');
    };

    const addProduct = (product: Omit<Product, 'id'>) => {
        const newProduct = { ...product, id: Math.random().toString(36).substr(2, 9) };
        setProducts([...products, newProduct]);
    };

    const updateProduct = (id: string, updatedProduct: Partial<Product>) => {
        setProducts(products.map(p => p.id === id ? { ...p, ...updatedProduct } : p));
    };

    const deleteProduct = (id: string) => {
        setProducts(products.filter(p => p.id !== id));
    };

    const addToCart = (product: Product, quantity: number) => {
        setCart(prev => {
            const existing = prev.find(item => item.product.id === product.id);
            if (existing) {
                return prev.map(item =>
                    item.product.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            return [...prev, { product, quantity }];
        });
    };

    const removeFromCart = (productId: string) => {
        setCart(prev => prev.filter(item => item.product.id !== productId));
    };

    const clearCart = () => {
        setCart([]);
    };

    const completeSale = (saleData: Omit<Sale, 'id' | 'date'>) => {
        const newSale: Sale = {
            ...saleData,
            id: Math.random().toString(36).substr(2, 9).toUpperCase(),
            date: new Date().toISOString(),
        };
        setSales([newSale, ...sales]);
    };

    const addCustomer = (customer: Omit<Customer, 'id' | 'totalPurchases' | 'purchases'>) => {
        const newCustomer: Customer = {
            ...customer,
            id: Math.random().toString(36).substr(2, 9),
            totalPurchases: 0,
            purchases: []
        };
        setCustomers([...customers, newCustomer]);
    };

    const updateCustomer = (id: string, updatedCustomer: Partial<Customer>) => {
        setCustomers(customers.map(c => c.id === id ? { ...c, ...updatedCustomer } : c));
    };

    const deleteCustomer = (id: string) => {
        setCustomers(customers.filter(c => c.id !== id));
    };

    const addSupplier = (supplier: Omit<Supplier, 'id' | 'orders'>) => {
        const newSupplier: Supplier = {
            ...supplier,
            id: Math.random().toString(36).substr(2, 9),
            orders: []
        };
        setSuppliers([...suppliers, newSupplier]);
    };

    const updateSupplier = (id: string, updatedSupplier: Partial<Supplier>) => {
        setSuppliers(suppliers.map(s => s.id === id ? { ...s, ...updatedSupplier } : s));
    };

    const deleteSupplier = (id: string) => {
        setSuppliers(suppliers.filter(s => s.id !== id));
    };

    return (
        <AppContext.Provider value={{
            isAuthenticated,
            login,
            logout,
            config,
            products,
            addProduct,
            updateProduct,
            deleteProduct,
            cart,
            addToCart,
            removeFromCart,
            clearCart,
            sales,
            completeSale,
            customers,
            addCustomer,
            updateCustomer,
            deleteCustomer,
            suppliers,
            addSupplier,
            updateSupplier,
            deleteSupplier
        }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
}
