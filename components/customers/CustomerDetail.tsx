import { useApp } from '@/lib/AppContext';
import { Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export function CustomerDetail() {
  const { id } = useLocalSearchParams();
  const { customers, sales } = useApp();

  const customer = customers.find(c => c.id === id);

  if (!customer) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.errorText}>Cliente no encontrado</Text>
          <TouchableOpacity onPress={() => router.replace('/clientes')} style={styles.backButton}>
            <Text style={styles.backButtonText}>Volver a Clientes</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const customerSales = sales.filter(s => customer.purchases.includes(s.id));

  const getLoyaltyColor = (level: string) => {
    switch (level) {
      case 'Gold': return { bg: '#FEF3C7', text: '#92400E' };
      case 'Silver': return { bg: '#F3F4F6', text: '#374151' };
      case 'Bronze': return { bg: '#FFEDD5', text: '#9A3412' };
      default: return { bg: '#F3F4F6', text: '#374151' };
    }
  };

  const loyaltyStyle = getLoyaltyColor(customer.loyaltyLevel);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBackButton}>
          <Feather name="arrow-left" size={24} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detalle del Cliente</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.profileHeader}>
            <View style={styles.avatarContainer}>
              <Feather name="user" size={40} color="#9CA3AF" />
            </View>
            <View style={styles.profileInfo}>
              <View style={styles.nameRow}>
                <Text style={styles.customerName}>{customer.name}</Text>
                <View style={[styles.badge, { backgroundColor: loyaltyStyle.bg }]}>
                  <Text style={[styles.badgeText, { color: loyaltyStyle.text }]}>
                    {customer.loyaltyLevel}
                  </Text>
                </View>
              </View>
              <View style={styles.contactDetails}>
                <Text style={styles.contactText}>Teléfono: {customer.phone}</Text>
                <Text style={styles.contactText}>Email: {customer.email}</Text>
              </View>
            </View>
          </View>

          <View style={styles.statsGrid}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Total en Compras</Text>
              <Text style={styles.statValue}>${customer.totalPurchases.toLocaleString()}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Número de Compras</Text>
              <Text style={styles.statValue}>{customer.purchases.length}</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Historial de Compras</Text>
          {customerSales.length === 0 ? (
            <Text style={styles.emptyText}>Sin compras registradas</Text>
          ) : (
            <View style={styles.salesList}>
              {customerSales.map((sale) => (
                <View key={sale.id} style={styles.saleItem}>
                  <View>
                    <Text style={styles.saleDate}>{new Date(sale.date).toLocaleDateString()}</Text>
                    <Text style={styles.saleItems}>
                      {sale.items.length} productos
                    </Text>
                  </View>
                  <Text style={styles.saleTotal}>${sale.total.toLocaleString()}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Nivel de Lealtad</Text>
          <View style={styles.loyaltyInfo}>
            <View style={styles.loyaltyHeader}>
              <Text style={styles.loyaltyLabel}>Nivel Actual</Text>
              <View style={[styles.badge, { backgroundColor: loyaltyStyle.bg }]}>
                <Text style={[styles.badgeText, { color: loyaltyStyle.text }]}>
                  {customer.loyaltyLevel}
                </Text>
              </View>
            </View>

            <View style={styles.progressBarBg}>
              <View
                style={[
                  styles.progressBarFill,
                  {
                    width: customer.loyaltyLevel === 'Gold' ? '100%' :
                      customer.loyaltyLevel === 'Silver' ? '66%' : '33%'
                  }
                ]}
              />
            </View>

            <Text style={styles.loyaltyMessage}>
              {customer.loyaltyLevel === 'Gold'
                ? '¡Cliente Gold! Máximo nivel alcanzado.'
                : customer.loyaltyLevel === 'Silver'
                  ? `Faltan $${(50000 - customer.totalPurchases).toLocaleString()} para nivel Gold`
                  : `Faltan $${(15000 - customer.totalPurchases).toLocaleString()} para nivel Silver`
              }
            </Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => router.push(`/clientes/editar/${customer.id}` as any)}
          style={styles.editButton}
        >
          <Feather name="edit-2" size={20} color="white" style={{ marginRight: 8 }} />
          <Text style={styles.editButtonText}>Editar Cliente</Text>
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
  errorText: {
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
    gap: 16,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  profileHeader: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  avatarContainer: {
    width: 64,
    height: 64,
    backgroundColor: '#F3F4F6',
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
    flexWrap: 'wrap',
  },
  customerName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '500',
  },
  contactDetails: {
    gap: 4,
  },
  contactText: {
    fontSize: 14,
    color: '#6B7280',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingTop: 16,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  emptyText: {
    textAlign: 'center',
    color: '#6B7280',
    paddingVertical: 16,
  },
  salesList: {
    gap: 12,
  },
  saleItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  saleDate: {
    fontSize: 16,
    color: '#111827',
  },
  saleItems: {
    fontSize: 14,
    color: '#6B7280',
  },
  saleTotal: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  loyaltyInfo: {
    gap: 12,
  },
  loyaltyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  loyaltyLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  progressBarBg: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#111827',
    borderRadius: 4,
  },
  loyaltyMessage: {
    fontSize: 14,
    color: '#6B7280',
  },
  editButton: {
    backgroundColor: '#2563EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 8,
  },
  editButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
});