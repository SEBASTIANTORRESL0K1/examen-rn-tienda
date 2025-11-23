import { useApp } from '@/lib/AppContext';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

type PaymentMethod = 'cash' | 'card' | 'transfer';

export function SalesCheckout() {
  const { cart, clearCart, config, updateProduct, products, completeSale } = useApp();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash');
  const [cashReceived, setCashReceived] = useState('');
  const [showTicket, setShowTicket] = useState(false);
  const [discount] = useState(0); // For now, discount is 0, can be added later

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const tax = subtotal * (config.tax / 100);
  const total = subtotal + tax;
  const change = paymentMethod === 'cash' ? Math.max(0, parseFloat(cashReceived || '0') - total) : 0;

  const handleFinalizeSale = () => {
    // Update stock
    cart.forEach(item => {
      const product = products.find(p => p.id === item.product.id);
      if (product) {
        updateProduct(product.id, {
          stock: product.stock - item.quantity,
          lowStock: (product.stock - item.quantity) <= 5
        });
      }
    });

    // Save sale to history
    completeSale({
      items: [...cart],
      subtotal,
      discount,
      tax,
      total,
      paymentMethod,
    });

    setShowTicket(true);
  };

  const handleComplete = () => {
    clearCart();
    router.replace('/ventas');
  };

  if (cart.length === 0 && !showTicket) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.emptyText}>No hay productos en el carrito</Text>
          <TouchableOpacity onPress={() => router.replace('/ventas')} style={styles.backButton}>
            <Text style={styles.backButtonText}>Volver a Ventas</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (showTicket) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.ticketContent}>
          <View style={styles.ticketCard}>
            <View style={styles.successIcon}>
              <Feather name="check" size={32} color="#059669" />
            </View>
            <Text style={styles.ticketTitle}>Venta Completada</Text>
            <Text style={styles.ticketSubtitle}>Ticket generado exitosamente</Text>

            <View style={styles.ticket}>
              <View style={styles.ticketHeader}>
                <Text style={styles.storeName}>{config.storeName}</Text>
                <Text style={styles.storeInfo}>{config.address}</Text>
                <Text style={styles.storeInfo}>{config.phone}</Text>
              </View>

              <View style={styles.ticketDivider} />
              <Text style={styles.ticketInfo}>Fecha: {new Date().toLocaleDateString()}</Text>
              <Text style={styles.ticketInfo}>Hora: {new Date().toLocaleTimeString()}</Text>
              <View style={styles.ticketDivider} />

              <View style={styles.ticketItems}>
                {cart.map((item) => (
                  <View key={item.product.id} style={styles.ticketItemRow}>
                    <Text style={styles.ticketItemText}>
                      {item.quantity}x {item.product.name}
                    </Text>
                    <Text style={styles.ticketItemText}>
                      ${(item.product.price * item.quantity).toLocaleString()}
                    </Text>
                  </View>
                ))}
              </View>

              <View style={styles.ticketDivider} />

              <View style={styles.ticketSummary}>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Subtotal</Text>
                  <Text style={styles.summaryValue}>${subtotal.toLocaleString()}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>IVA ({config.tax}%)</Text>
                  <Text style={styles.summaryValue}>${tax.toLocaleString()}</Text>
                </View>
                <View style={[styles.summaryRow, styles.totalRow]}>
                  <Text style={styles.totalLabel}>Total</Text>
                  <Text style={styles.totalValue}>${total.toLocaleString()}</Text>
                </View>
              </View>

              {paymentMethod === 'cash' && (
                <View style={styles.cashDetails}>
                  <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Efectivo recibido</Text>
                    <Text style={styles.summaryValue}>${parseFloat(cashReceived).toLocaleString()}</Text>
                  </View>
                  <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Cambio</Text>
                    <Text style={styles.summaryValue}>${change.toLocaleString()}</Text>
                  </View>
                </View>
              )}

              <View style={styles.ticketFooter}>
                <Text style={styles.footerText}>¡Gracias por su compra!</Text>
              </View>
            </View>

            <TouchableOpacity onPress={handleComplete} style={styles.completeButton}>
              <Text style={styles.completeButtonText}>Volver a Ventas</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBackButton}>
          <Feather name="arrow-left" size={24} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Finalizar Venta</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Método de Pago</Text>
          <View style={styles.paymentMethods}>
            <TouchableOpacity
              onPress={() => setPaymentMethod('cash')}
              style={[styles.paymentMethodCard, paymentMethod === 'cash' && styles.selectedMethod]}
            >
              <Feather name="dollar-sign" size={24} color={paymentMethod === 'cash' ? "#2563EB" : "#374151"} style={{ marginBottom: 8 }} />
              <Text style={[styles.methodText, paymentMethod === 'cash' && styles.selectedMethodText]}>Efectivo</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setPaymentMethod('card')}
              style={[styles.paymentMethodCard, paymentMethod === 'card' && styles.selectedMethod]}
            >
              <Feather name="credit-card" size={24} color={paymentMethod === 'card' ? "#2563EB" : "#374151"} style={{ marginBottom: 8 }} />
              <Text style={[styles.methodText, paymentMethod === 'card' && styles.selectedMethodText]}>Tarjeta</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setPaymentMethod('transfer')}
              style={[styles.paymentMethodCard, paymentMethod === 'transfer' && styles.selectedMethod]}
            >
              <Feather name="smartphone" size={24} color={paymentMethod === 'transfer' ? "#2563EB" : "#374151"} style={{ marginBottom: 8 }} />
              <Text style={[styles.methodText, paymentMethod === 'transfer' && styles.selectedMethodText]}>Transferencia</Text>
            </TouchableOpacity>
          </View>
        </View>

        {paymentMethod === 'cash' && (
          <View style={styles.section}>
            <Text style={styles.label}>Efectivo recibido</Text>
            <TextInput
              style={styles.input}
              value={cashReceived}
              onChangeText={setCashReceived}
              placeholder="0.00"
              keyboardType="numeric"
            />
            {cashReceived && parseFloat(cashReceived) >= total && (
              <View style={styles.changeContainer}>
                <Text style={styles.changeText}>
                  Cambio: ${change.toLocaleString()}
                </Text>
              </View>
            )}
          </View>
        )}

        <View style={styles.summaryCard}>
          <Text style={styles.cardTitle}>Resumen</Text>
          <View style={styles.summaryItems}>
            {cart.map((item) => (
              <View key={item.product.id} style={styles.summaryItemRow}>
                <Text style={styles.summaryItemText}>
                  {item.quantity}x {item.product.name}
                </Text>
                <Text style={styles.summaryItemValue}>
                  ${(item.product.price * item.quantity).toLocaleString()}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.summaryTotals}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>${subtotal.toLocaleString()}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>IVA ({config.tax}%)</Text>
              <Text style={styles.summaryValue}>${tax.toLocaleString()}</Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>${total.toLocaleString()}</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          onPress={handleFinalizeSale}
          style={[styles.finalizeButton, (paymentMethod === 'cash' && parseFloat(cashReceived || '0') < total) && styles.disabledButton]}
          disabled={paymentMethod === 'cash' && parseFloat(cashReceived || '0') < total}
        >
          <Text style={styles.finalizeButtonText}>Generar Ticket</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    color: '#4B5563',
    marginBottom: 16,
  },
  backButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  backButtonText: {
    color: 'white',
    fontWeight: '500',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    gap: 16,
  },
  headerBackButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  content: {
    padding: 16,
    gap: 24,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  paymentMethods: {
    flexDirection: 'row',
    gap: 12,
  },
  paymentMethodCard: {
    flex: 1,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedMethod: {
    borderColor: '#2563EB',
    backgroundColor: '#EFF6FF',
  },
  methodText: {
    color: '#374151',
    fontWeight: '500',
  },
  selectedMethodText: {
    color: '#2563EB',
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: 'white',
  },
  changeContainer: {
    backgroundColor: '#ECFDF5',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1FAE5',
  },
  changeText: {
    color: '#065F46',
    fontWeight: '600',
  },
  summaryCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  summaryItems: {
    gap: 8,
    marginBottom: 16,
  },
  summaryItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryItemText: {
    color: '#4B5563',
  },
  summaryItemValue: {
    color: '#111827',
    fontWeight: '500',
  },
  summaryTotals: {
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingTop: 16,
    gap: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    color: '#4B5563',
  },
  summaryValue: {
    color: '#111827',
    fontWeight: '500',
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
  finalizeButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 32,
  },
  disabledButton: {
    backgroundColor: '#9CA3AF',
  },
  finalizeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  ticketContent: {
    padding: 20,
  },
  ticketCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  successIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#D1FAE5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  ticketTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  ticketSubtitle: {
    color: '#6B7280',
    marginBottom: 24,
  },
  ticket: {
    width: '100%',
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 8,
    marginBottom: 24,
  },
  ticketHeader: {
    alignItems: 'center',
    marginBottom: 16,
  },
  storeName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  storeInfo: {
    color: '#6B7280',
    fontSize: 14,
  },
  ticketDivider: {
    height: 1,
    backgroundColor: '#D1D5DB',
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    marginVertical: 12,
  },
  ticketInfo: {
    color: '#6B7280',
    fontSize: 14,
  },
  ticketItems: {
    gap: 8,
  },
  ticketItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ticketItemText: {
    color: '#111827',
    fontSize: 14,
  },
  ticketSummary: {
    gap: 8,
  },
  cashDetails: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#D1D5DB',
    borderStyle: 'dashed',
    gap: 8,
  },
  ticketFooter: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#D1D5DB',
    borderStyle: 'dashed',
    alignItems: 'center',
  },
  footerText: {
    color: '#6B7280',
    fontSize: 14,
  },
  completeButton: {
    width: '100%',
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  completeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});