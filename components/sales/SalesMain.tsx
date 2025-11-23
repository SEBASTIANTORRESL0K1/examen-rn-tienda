import { useApp } from '@/lib/AppContext';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export function SalesMain() {
  const { products, cart, addToCart, removeFromCart, config } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [discount, setDiscount] = useState(0);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddToCart = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      if (product.stock > 0) {
        const itemInCart = cart.find(i => i.product.id === productId);
        const currentQuantity = itemInCart ? itemInCart.quantity : 0;

        if (currentQuantity < product.stock) {
          addToCart(product, 1);
        }
      }
    }
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    const item = cart.find(i => i.product.id === productId);
    if (item) {
      const product = products.find(p => p.id === productId);
      if (!product) return;

      const newQuantity = item.quantity + delta;

      if (newQuantity <= 0) {
        removeFromCart(productId);
      } else if (newQuantity <= product.stock) {
        addToCart(product, delta);
      }
    }
  };

  const getAvailableStock = (productId: string) => {
    const product = products.find(p => p.id === productId);
    const itemInCart = cart.find(i => i.product.id === productId);
    if (!product) return 0;
    return product.stock - (itemInCart ? itemInCart.quantity : 0);
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const discountAmount = subtotal * (discount / 100);
  const subtotalAfterDiscount = subtotal - discountAmount;
  const tax = subtotalAfterDiscount * (config.tax / 100);
  const total = subtotalAfterDiscount + tax;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => router.replace('/menu')} style={styles.backButton}>
            <Feather name="arrow-left" size={24} color="#374151" />
          </TouchableOpacity>
          <Text style={styles.title}>Ventas</Text>
        </View>
        <TouchableOpacity onPress={() => router.push('/ventas/historial')} style={styles.historyButton}>
          <Feather name="clock" size={20} color="#374151" style={{ marginRight: 8 }} />
          <Text style={styles.historyButtonText}>Ver Historial</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Search and Products */}
        <View style={styles.section}>
          <View style={styles.searchContainer}>
            <Feather name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar producto..."
              value={searchTerm}
              onChangeText={setSearchTerm}
            />
          </View>

          <View style={styles.productsList}>
            <Text style={styles.sectionHeader}>Productos disponibles ({filteredProducts.length})</Text>
            {filteredProducts.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyStateText}>No se encontraron productos</Text>
              </View>
            ) : (
              filteredProducts.map((product) => {
                const itemInCart = cart.find(i => i.product.id === product.id);
                const availableStock = getAvailableStock(product.id);
                const isOutOfStock = availableStock === 0;

                return (
                  <View key={product.id} style={styles.productItem}>
                    <View style={styles.productInfo}>
                      <View style={styles.productNameRow}>
                        <Text style={styles.productName}>{product.name}</Text>
                        {itemInCart && (
                          <View style={styles.inCartBadge}>
                            <Text style={styles.inCartText}>{itemInCart.quantity} en carrito</Text>
                          </View>
                        )}
                      </View>
                      <View style={styles.productDetails}>
                        <Text style={styles.productPrice}>${product.price.toLocaleString()}</Text>
                        <Text style={[
                          styles.stockText,
                          availableStock === 0 ? styles.textRed : availableStock <= 5 ? styles.textOrange : styles.textGreen
                        ]}>
                          Disponible: {availableStock}
                        </Text>
                      </View>
                    </View>
                    <TouchableOpacity
                      style={[styles.addButton, isOutOfStock && styles.disabledButton]}
                      onPress={() => handleAddToCart(product.id)}
                      disabled={isOutOfStock}
                    >
                      <Feather name="plus" size={20} color={isOutOfStock ? "#9CA3AF" : "white"} />
                    </TouchableOpacity>
                  </View>
                );
              })
            )}
          </View>
        </View>

        {/* Cart Section */}
        <View style={styles.section}>
          <View style={styles.cartHeader}>
            <Text style={styles.sectionTitle}>Carrito</Text>
            {cart.length > 0 && (
              <View style={styles.cartBadge}>
                <Feather name="shopping-cart" size={12} color="white" style={{ marginRight: 4 }} />
                <Text style={styles.cartBadgeText}>
                  {cart.length} {cart.length === 1 ? 'producto' : 'productos'}
                </Text>
              </View>
            )}
          </View>

          {cart.length === 0 ? (
            <View style={styles.emptyCart}>
              <Feather name="shopping-cart" size={48} color="#D1D5DB" style={{ marginBottom: 12 }} />
              <Text style={styles.emptyCartText}>Carrito vacío</Text>
              <Text style={styles.emptyCartSubtext}>Agrega productos para comenzar la venta</Text>
            </View>
          ) : (
            <View style={styles.cartItems}>
              {cart.map((item) => (
                <View key={item.product.id} style={styles.cartItem}>
                  <View style={styles.cartItemHeader}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.cartItemName}>{item.product.name}</Text>
                      <Text style={styles.cartItemPrice}>${item.product.price.toLocaleString()} c/u</Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => removeFromCart(item.product.id)}
                      style={styles.removeButton}
                    >
                      <Feather name="trash-2" size={20} color="#DC2626" />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.cartItemControls}>
                    <View style={styles.quantityControls}>
                      <TouchableOpacity
                        onPress={() => handleUpdateQuantity(item.product.id, -1)}
                        style={styles.quantityButton}
                      >
                        <Feather name="minus" size={16} color="#374151" />
                      </TouchableOpacity>
                      <Text style={styles.quantityText}>{item.quantity}</Text>
                      <TouchableOpacity
                        onPress={() => handleUpdateQuantity(item.product.id, 1)}
                        style={styles.quantityButton}
                        disabled={item.quantity >= item.product.stock}
                      >
                        <Feather name="plus" size={16} color={item.quantity >= item.product.stock ? "#D1D5DB" : "#374151"} />
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.itemTotal}>${(item.product.price * item.quantity).toLocaleString()}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}

          {cart.length > 0 && (
            <View style={styles.summary}>
              <View style={styles.discountContainer}>
                <Text style={styles.label}>Descuento (%)</Text>
                <TextInput
                  style={styles.discountInput}
                  keyboardType="numeric"
                  value={discount.toString()}
                  onChangeText={(text) => setDiscount(Number(text) || 0)}
                />
              </View>

              <View style={styles.summaryRows}>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Subtotal</Text>
                  <Text style={styles.summaryValue}>${subtotal.toLocaleString()}</Text>
                </View>
                {discount > 0 && (
                  <View style={styles.summaryRow}>
                    <Text style={[styles.summaryLabel, styles.textGreen]}>Descuento ({discount}%)</Text>
                    <Text style={[styles.summaryValue, styles.textGreen]}>-${discountAmount.toLocaleString()}</Text>
                  </View>
                )}
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>IVA ({config.tax}%)</Text>
                  <Text style={styles.summaryValue}>${tax.toLocaleString()}</Text>
                </View>
                <View style={[styles.summaryRow, styles.totalRow]}>
                  <Text style={styles.totalLabel}>Total</Text>
                  <Text style={styles.totalValue}>${total.toLocaleString()}</Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.checkoutButton}
                onPress={() => router.push('/ventas/finalizar' as any)}
              >
                <Text style={styles.checkoutButtonText}>Finalizar Venta</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  historyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
  },
  historyButtonText: {
    color: '#374151',
    fontWeight: '500',
  },
  content: {
    padding: 16,
    gap: 24,
  },
  section: {
    gap: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  productsList: {
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
  },
  sectionHeader: {
    padding: 12,
    backgroundColor: '#F9FAFB',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    color: '#374151',
    fontWeight: '500',
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
  },
  emptyStateText: {
    color: '#6B7280',
  },
  productItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  productInfo: {
    flex: 1,
    marginRight: 12,
  },
  productNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  productName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  inCartBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  inCartText: {
    fontSize: 10,
    color: '#1D4ED8',
  },
  productDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  stockText: {
    fontSize: 12,
  },
  textGreen: { color: '#059669' },
  textOrange: { color: '#D97706' },
  textRed: { color: '#DC2626' },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledButton: {
    backgroundColor: '#E5E7EB',
  },
  cartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  cartBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2563EB',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  cartBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
  },
  emptyCart: {
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 32,
    alignItems: 'center',
  },
  emptyCartText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 4,
  },
  emptyCartSubtext: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  cartItems: {
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cartItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  cartItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  cartItemName: {
    fontSize: 16,
    color: '#111827',
  },
  cartItemPrice: {
    fontSize: 14,
    color: '#6B7280',
  },
  removeButton: {
    padding: 4,
  },
  cartItemControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    fontSize: 16,
    fontWeight: '500',
    minWidth: 24,
    textAlign: 'center',
  },
  itemTotal: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  summary: {
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 16,
    gap: 16,
  },
  discountContainer: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  discountInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
  },
  summaryRows: {
    gap: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#4B5563',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  totalRow: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  checkoutButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
