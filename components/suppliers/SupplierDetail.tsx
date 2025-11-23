import { useApp } from '@/lib/AppContext';
import { Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export function SupplierDetail() {
  const { id } = useLocalSearchParams();
  const { suppliers } = useApp();

  const supplier = suppliers.find(s => s.id === id);

  if (!supplier) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.errorText}>Proveedor no encontrado</Text>
          <TouchableOpacity onPress={() => router.replace('/proveedores' as any)} style={styles.backButton}>
            <Text style={styles.backButtonText}>Volver a Proveedores</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBackButton}>
          <Feather name="arrow-left" size={24} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detalle del Proveedor</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.profileHeader}>
            <View style={styles.avatarContainer}>
              <Feather name="truck" size={40} color="#9CA3AF" />
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.supplierName}>{supplier.name}</Text>
              <Text style={styles.companyName}>{supplier.company}</Text>
              <View style={styles.contactDetails}>
                <Text style={styles.contactText}>Teléfono: {supplier.phone}</Text>
                <Text style={styles.contactText}>Email: {supplier.email}</Text>
                <Text style={styles.contactText}>Dirección: {supplier.address}</Text>
              </View>
            </View>
          </View>

          <View style={styles.statsGrid}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Total de Pedidos</Text>
              <Text style={styles.statValue}>{supplier.orders.length}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Pedidos Entregados</Text>
              <Text style={styles.statValue}>0</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Historial de Pedidos</Text>
          {supplier.orders.length === 0 ? (
            <Text style={styles.emptyText}>Sin pedidos registrados</Text>
          ) : (
            <View style={styles.salesList}>
              {/* Placeholder for orders since we don't have full order data in AppContext yet */}
              <Text style={styles.contactText}>Detalles de pedidos no disponibles.</Text>
            </View>
          )}
        </View>

        <TouchableOpacity
          onPress={() => router.push(`/proveedores/editar/${supplier.id}` as any)}
          style={styles.editButton}
        >
          <Feather name="edit-2" size={20} color="white" style={{ marginRight: 8 }} />
          <Text style={styles.editButtonText}>Editar Proveedor</Text>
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
  supplierName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  companyName: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 8,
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