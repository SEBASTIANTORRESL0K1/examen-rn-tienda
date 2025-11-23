import { useApp } from '@/lib/AppContext';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export function CustomerList() {
  const { customers } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone.includes(searchTerm) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getLoyaltyColor = (level: string) => {
    switch (level) {
      case 'Gold': return { bg: '#FEF3C7', text: '#92400E' };
      case 'Silver': return { bg: '#F3F4F6', text: '#374151' };
      case 'Bronze': return { bg: '#FFEDD5', text: '#9A3412' };
      default: return { bg: '#F3F4F6', text: '#374151' };
    }
  };

  const renderCustomerItem = ({ item }: { item: typeof customers[0] }) => {
    const loyaltyStyle = getLoyaltyColor(item.loyaltyLevel);
    return (
      <TouchableOpacity
        onPress={() => router.push(`/clientes/${item.id}` as any)}
        style={styles.customerCard}
      >
        <View style={styles.cardHeader}>
          <View style={styles.nameContainer}>
            <Text style={styles.customerName}>{item.name}</Text>
            <View style={[styles.badge, { backgroundColor: loyaltyStyle.bg }]}>
              <Text style={[styles.badgeText, { color: loyaltyStyle.text }]}>
                {item.loyaltyLevel}
              </Text>
            </View>
          </View>
          <View style={styles.statsContainer}>
            <Text style={styles.totalPurchases}>${item.totalPurchases.toLocaleString()}</Text>
            <Text style={styles.purchaseCount}>{item.purchases.length} compras</Text>
          </View>
        </View>

        <View style={styles.contactInfo}>
          <View style={styles.infoRow}>
            <Feather name="phone" size={14} color="#6B7280" />
            <Text style={styles.infoText}>{item.phone}</Text>
          </View>
          <View style={styles.infoRow}>
            <Feather name="mail" size={14} color="#6B7280" />
            <Text style={styles.infoText}>{item.email}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => router.replace('/menu')} style={styles.backButton}>
            <Feather name="arrow-left" size={24} color="#374151" />
          </TouchableOpacity>
          <View>
            <Text style={styles.title}>Clientes</Text>
            <Text style={styles.subtitle}>{customers.length} clientes registrados</Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => router.push('/clientes/agregar' as any)}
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
            placeholder="Buscar clientes..."
            value={searchTerm}
            onChangeText={setSearchTerm}
          />
        </View>

        <FlatList
          data={filteredCustomers}
          renderItem={renderCustomerItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Feather name="users" size={48} color="#9CA3AF" />
              <Text style={styles.emptyText}>No se encontraron clientes</Text>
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
  customerCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  nameContainer: {
    flex: 1,
    gap: 8,
  },
  customerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '500',
  },
  statsContainer: {
    alignItems: 'flex-end',
  },
  totalPurchases: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  purchaseCount: {
    fontSize: 12,
    color: '#6B7280',
  },
  contactInfo: {
    gap: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#6B7280',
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