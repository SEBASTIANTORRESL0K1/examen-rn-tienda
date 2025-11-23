import { useApp } from '@/lib/AppContext';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export function SupplierList() {
  const { suppliers } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSuppliers = suppliers.filter(supplier =>
    supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    supplier.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    supplier.phone.includes(searchTerm)
  );

  const renderSupplierItem = ({ item }: { item: typeof suppliers[0] }) => (
    <TouchableOpacity
      onPress={() => router.push(`/proveedores/${item.id}` as any)}
      style={styles.supplierCard}
    >
      <View style={styles.cardHeader}>
        <View style={styles.infoContainer}>
          <Text style={styles.supplierName}>{item.name}</Text>
          <Text style={styles.companyName}>{item.company}</Text>
          <View style={styles.contactRow}>
            <View style={styles.contactItem}>
              <Feather name="phone" size={14} color="#6B7280" />
              <Text style={styles.contactText}>{item.phone}</Text>
            </View>
            <View style={styles.contactItem}>
              <Feather name="mail" size={14} color="#6B7280" />
              <Text style={styles.contactText}>{item.email}</Text>
            </View>
          </View>
        </View>
        <View style={styles.statsContainer}>
          <Text style={styles.orderCount}>{item.orders.length} pedidos</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => router.replace('/menu')} style={styles.backButton}>
            <Feather name="arrow-left" size={24} color="#374151" />
          </TouchableOpacity>
          <View>
            <Text style={styles.title}>Proveedores</Text>
            <Text style={styles.subtitle}>{suppliers.length} proveedores registrados</Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => router.push('/proveedores/agregar' as any)}
          style={styles.addButton}
        >
          <Feather name="plus" size={20} color="white" />
          <Text style={styles.addButtonText}>Agregar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.searchContainer}>
          <Feather name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar proveedores..."
            value={searchTerm}
            onChangeText={setSearchTerm}
          />
        </View>

        <FlatList
          data={filteredSuppliers}
          renderItem={renderSupplierItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Feather name="truck" size={48} color="#9CA3AF" />
              <Text style={styles.emptyText}>No se encontraron proveedores</Text>
            </View>
          }
        />
      </View>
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
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  addButton: {
    backgroundColor: '#2563EB',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 8,
  },
  addButtonText: {
    color: 'white',
    fontWeight: '500',
  },
  content: {
    flex: 1,
    padding: 16,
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
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  listContent: {
    gap: 12,
    paddingBottom: 20,
  },
  supplierCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoContainer: {
    flex: 1,
    gap: 4,
  },
  supplierName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  companyName: {
    fontSize: 14,
    color: '#6B7280',
  },
  contactRow: {
    flexDirection: 'row',
    gap: 16,
    flexWrap: 'wrap',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  contactText: {
    fontSize: 12,
    color: '#6B7280',
  },
  statsContainer: {
    alignItems: 'flex-end',
  },
  orderCount: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    marginTop: 16,
    color: '#6B7280',
    fontSize: 16,
  },
});