import { useApp } from '@/lib/AppContext';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export function Reports() {
  const { products, customers } = useApp();

  // Calculate sales stats
  const totalSales = customers.reduce((sum, c) => sum + c.totalPurchases, 0);
  const totalPurchases = customers.reduce((sum, c) => sum + c.purchases.length, 0);
  const avgPurchase = totalPurchases > 0 ? totalSales / totalPurchases : 0;

  // Calculate inventory stats
  const totalInventoryValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
  const lowStockProducts = products.filter(p => p.stock <= 5).length;

  // Top customers
  const topCustomers = [...customers]
    .sort((a, b) => b.totalPurchases - a.totalPurchases)
    .slice(0, 5);

  const handleExport = (format: 'pdf' | 'excel') => {
    Alert.alert('Exportar', `Exportando reporte en formato ${format.toUpperCase()}...`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => router.replace('/menu')} style={styles.backButton}>
            <Feather name="arrow-left" size={24} color="#374151" />
          </TouchableOpacity>
          <Text style={styles.title}>Reportes</Text>
        </View>
        <View style={styles.exportButtons}>
          <TouchableOpacity onPress={() => handleExport('pdf')} style={styles.exportButton}>
            <Feather name="download" size={16} color="#374151" />
            <Text style={styles.exportButtonText}>PDF</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleExport('excel')} style={styles.exportButton}>
            <Feather name="download" size={16} color="#374151" />
            <Text style={styles.exportButtonText}>Excel</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Stats Cards */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <View style={[styles.iconContainer, { backgroundColor: '#D1FAE5' }]}>
              <Feather name="trending-up" size={24} color="#059669" />
            </View>
            <Text style={styles.statLabel}>Ventas Totales</Text>
            <Text style={styles.statValue}>${totalSales.toLocaleString()}</Text>
            <Text style={styles.statSubtext}>{totalPurchases} transacciones</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.iconContainer, { backgroundColor: '#DBEAFE' }]}>
              <Feather name="package" size={24} color="#2563EB" />
            </View>
            <Text style={styles.statLabel}>Valor de Inventario</Text>
            <Text style={styles.statValue}>${totalInventoryValue.toLocaleString()}</Text>
            <Text style={styles.statSubtext}>{products.length} productos</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.iconContainer, { backgroundColor: '#E9D5FF' }]}>
              <Feather name="users" size={24} color="#9333EA" />
            </View>
            <Text style={styles.statLabel}>Ticket Promedio</Text>
            <Text style={styles.statValue}>${avgPurchase.toLocaleString()}</Text>
            <Text style={styles.statSubtext}>{customers.length} clientes</Text>
          </View>
        </View>

        {/* Reports Grid */}
        <View style={styles.reportsGrid}>
          {/* Sales Report */}
          <View style={styles.reportCard}>
            <View style={styles.reportHeader}>
              <Text style={styles.reportTitle}>Reporte de Ventas</Text>
              <Feather name="file-text" size={20} color="#9CA3AF" />
            </View>
            <View style={styles.reportContent}>
              <View style={styles.reportRow}>
                <Text style={styles.reportLabel}>Ventas del mes</Text>
                <Text style={styles.reportValue}>${(totalSales * 0.3).toLocaleString()}</Text>
              </View>
              <View style={styles.reportRow}>
                <Text style={styles.reportLabel}>Ventas del trimestre</Text>
                <Text style={styles.reportValue}>${(totalSales * 0.7).toLocaleString()}</Text>
              </View>
              <View style={[styles.reportRow, { borderBottomWidth: 0 }]}>
                <Text style={styles.reportLabel}>Total anual</Text>
                <Text style={styles.reportValue}>${totalSales.toLocaleString()}</Text>
              </View>
            </View>
          </View>

          {/* Inventory Report */}
          <View style={styles.reportCard}>
            <View style={styles.reportHeader}>
              <Text style={styles.reportTitle}>Reporte de Inventario</Text>
              <Feather name="package" size={20} color="#9CA3AF" />
            </View>
            <View style={styles.reportContent}>
              <View style={styles.reportRow}>
                <Text style={styles.reportLabel}>Total de productos</Text>
                <Text style={styles.reportValue}>{products.length}</Text>
              </View>
              <View style={styles.reportRow}>
                <Text style={styles.reportLabel}>Productos con stock bajo</Text>
                <Text style={styles.reportValue}>{lowStockProducts}</Text>
              </View>
              <View style={[styles.reportRow, { borderBottomWidth: 0 }]}>
                <Text style={styles.reportLabel}>Valor total</Text>
                <Text style={styles.reportValue}>${totalInventoryValue.toLocaleString()}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Top Customers */}
        <View style={styles.topCustomersCard}>
          <View style={styles.reportHeader}>
            <Text style={styles.reportTitle}>Clientes Frecuentes</Text>
            <Feather name="users" size={20} color="#9CA3AF" />
          </View>
          <View style={styles.customersList}>
            {topCustomers.map((customer, index) => (
              <View key={customer.id} style={styles.customerRow}>
                <View style={styles.customerInfo}>
                  <View style={styles.rankBadge}>
                    <Text style={styles.rankText}>{index + 1}</Text>
                  </View>
                  <View>
                    <Text style={styles.customerName}>{customer.name}</Text>
                    <Text style={styles.customerPurchases}>{customer.purchases.length} compras</Text>
                  </View>
                </View>
                <Text style={styles.customerTotal}>${customer.totalPurchases.toLocaleString()}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Low Stock Alert */}
        {lowStockProducts > 0 && (
          <View style={styles.alertCard}>
            <Text style={styles.alertTitle}>Alerta de Inventario</Text>
            <Text style={styles.alertText}>
              {lowStockProducts} producto{lowStockProducts > 1 ? 's' : ''} con stock bajo.
              Considera realizar pedidos a tus proveedores.
            </Text>
          </View>
        )}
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
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  exportButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  exportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: 'white',
  },
  exportButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  content: {
    padding: 16,
    gap: 16,
  },
  statsGrid: {
    gap: 12,
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  statLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  statSubtext: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 8,
  },
  reportsGrid: {
    gap: 16,
  },
  reportCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  reportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  reportTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  reportContent: {
    gap: 0,
  },
  reportRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  reportLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  reportValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  topCustomersCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  customersList: {
    gap: 0,
  },
  customerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  customerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rankBadge: {
    width: 32,
    height: 32,
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  customerName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  customerPurchases: {
    fontSize: 14,
    color: '#6B7280',
  },
  customerTotal: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  alertCard: {
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FCD34D',
    borderRadius: 8,
    padding: 16,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#78350F',
    marginBottom: 8,
  },
  alertText: {
    fontSize: 14,
    color: '#92400E',
    lineHeight: 20,
  },
});