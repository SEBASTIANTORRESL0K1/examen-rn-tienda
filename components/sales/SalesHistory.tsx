import { useApp } from '@/lib/AppContext';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export function SalesHistory() {
  const { sales } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedSaleId, setExpandedSaleId] = useState<string | null>(null);

  const filteredSales = sales.filter(sale =>
    sale.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sale.date.includes(searchTerm)
  );

  const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
  const todaySales = sales.filter(sale => {
    const today = new Date().toLocaleDateString();
    return new Date(sale.date).toLocaleDateString() === today;
  }).reduce((sum, sale) => sum + sale.total, 0);

  const toggleExpand = (id: string) => {
    setExpandedSaleId(expandedSaleId === id ? null : id);
  };

  const renderSaleItem = ({ item }: { item: typeof sales[0] }) => (
    <View style={styles.saleCard}>
      <TouchableOpacity
        style={styles.saleHeader}
        onPress={() => toggleExpand(item.id)}
      >
        <View style={styles.saleHeaderLeft}>
          <Text style={styles.saleId}>#{item.id.slice(0, 8)}</Text>
          <Text style={styles.saleDate}>{new Date(item.date).toLocaleString()}</Text>
        </View>
        <View style={styles.saleHeaderRight}>
          <Text style={styles.saleTotal}>${item.total.toLocaleString()}</Text>
          <Feather
            name={expandedSaleId === item.id ? "chevron-up" : "chevron-down"}
            size={20}
            color="#6B7280"
          />
        </View>
      </TouchableOpacity>

      {expandedSaleId === item.id && (
        <View style={styles.saleDetails}>
          <View style={styles.divider} />
          <View style={styles.paymentInfo}>
            <View style={styles.paymentMethodBadge}>
              <Feather
                name={
                  item.paymentMethod === 'cash' ? 'dollar-sign' :
                    item.paymentMethod === 'card' ? 'credit-card' : 'smartphone'
                }
                size={14}
                color="#374151"
              />
              <Text style={styles.paymentMethodText}>
                {item.paymentMethod === 'cash' ? 'Efectivo' :
                  item.paymentMethod === 'card' ? 'Tarjeta' : 'Transferencia'}
              </Text>
            </View>
          </View>

          <View style={styles.itemsList}>
            {item.items.map((saleItem, index) => (
              <View key={index} style={styles.itemRow}>
                <Text style={styles.itemText}>
                  {saleItem.quantity}x {saleItem.product.name}
                </Text>
                <Text style={styles.itemPrice}>
                  ${(saleItem.product.price * saleItem.quantity).toLocaleString()}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.divider} />

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>${item.subtotal.toLocaleString()}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>IVA</Text>
            <Text style={styles.summaryValue}>${item.tax.toLocaleString()}</Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>${item.total.toLocaleString()}</Text>
          </View>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBackButton}>
          <Feather name="arrow-left" size={24} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Historial de Ventas</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Ventas Totales</Text>
          <Text style={styles.statValue}>${totalRevenue.toLocaleString()}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Ventas Hoy</Text>
          <Text style={styles.statValue}>${todaySales.toLocaleString()}</Text>
        </View>
      </View>

      <View style={styles.searchContainer}>
        <Feather name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar por ID o fecha..."
          value={searchTerm}
          onChangeText={setSearchTerm}
        />
      </View>

      <FlatList
        data={filteredSales}
        renderItem={renderSaleItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Feather name="shopping-bag" size={48} color="#9CA3AF" />
            <Text style={styles.emptyText}>No se encontraron ventas</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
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
  statsContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  statLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginBottom: 16,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
  },
  listContent: {
    padding: 16,
    paddingTop: 0,
    gap: 12,
  },
  saleCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
  },
  saleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  saleHeaderLeft: {
    gap: 4,
  },
  saleId: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  saleDate: {
    fontSize: 14,
    color: '#6B7280',
  },
  saleHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  saleTotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#059669',
  },
  saleDetails: {
    padding: 16,
    paddingTop: 0,
    backgroundColor: '#F9FAFB',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 12,
  },
  paymentInfo: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  paymentMethodBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E5E7EB',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  paymentMethodText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#374151',
  },
  itemsList: {
    gap: 8,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  itemText: {
    fontSize: 14,
    color: '#374151',
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#6B7280',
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
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6B7280',
  },
});
