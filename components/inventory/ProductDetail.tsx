import { useApp } from '@/lib/AppContext';
import { Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export function ProductDetail() {
  const { id } = useLocalSearchParams();
  const { products, deleteProduct } = useApp();

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.errorText}>Producto no encontrado</Text>
          <TouchableOpacity onPress={() => router.replace('/inventario' as any)} style={styles.backButton}>
            <Text style={styles.backButtonText}>Volver al Inventario</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const handleDelete = () => {
    Alert.alert(
      "¿Eliminar producto?",
      `Esta acción no se puede deshacer. El producto "${product.name}" será eliminado permanentemente.`,
      [
        {
          text: "Cancelar",
          style: "cancel"
        },
        {
          text: "Eliminar",
          onPress: () => {
            deleteProduct(product.id);
            router.replace('/inventario' as any);
          },
          style: "destructive"
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBackButton}>
          <Feather name="arrow-left" size={24} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detalle del Producto</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.productHeader}>
            <View style={styles.imagePlaceholder}>
              <Feather name="package" size={48} color="#9CA3AF" />
            </View>
            <View style={styles.productMainInfo}>
              <View style={styles.nameRow}>
                <Text style={styles.productName}>{product.name}</Text>
                {product.stock <= 5 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>Stock Bajo</Text>
                  </View>
                )}
              </View>
              <Text style={styles.productDescription}>{product.description}</Text>

              <View style={styles.detailsList}>
                <Text style={styles.detailText}>
                  <Text style={styles.detailLabel}>Categoría: </Text>
                  {product.category}
                </Text>
                <Text style={styles.detailText}>
                  <Text style={styles.detailLabel}>Precio: </Text>
                  ${product.price.toLocaleString()}
                </Text>
                <Text style={styles.detailText}>
                  <Text style={styles.detailLabel}>Stock disponible: </Text>
                  {product.stock} unidades
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.historySection}>
            <Text style={styles.sectionTitle}>Historial</Text>
            <View style={styles.historyItem}>
              <View>
                <Text style={styles.historyTitle}>Última actualización</Text>
                <Text style={styles.historyDate}>23 Nov 2025</Text>
              </View>
              <Text style={styles.historyType}>Stock ajustado</Text>
            </View>
            <View style={styles.historyItem}>
              <View>
                <Text style={styles.historyTitle}>Creación del producto</Text>
                <Text style={styles.historyDate}>15 Nov 2025</Text>
              </View>
              <Text style={styles.historyType}>Producto agregado</Text>
            </View>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              onPress={() => router.push(`/inventario/editar/${product.id}` as any)}
              style={styles.editButton}
            >
              <Feather name="edit-2" size={20} color="white" style={{ marginRight: 8 }} />
              <Text style={styles.editButtonText}>Editar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleDelete}
              style={styles.deleteButton}
            >
              <Feather name="trash-2" size={20} color="white" style={{ marginRight: 8 }} />
              <Text style={styles.deleteButtonText}>Eliminar</Text>
            </TouchableOpacity>
          </View>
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
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  productHeader: {
    marginBottom: 24,
  },
  imagePlaceholder: {
    width: 100,
    height: 100,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  productMainInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
    flexWrap: 'wrap',
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  badge: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  badgeText: {
    color: '#DC2626',
    fontSize: 12,
    fontWeight: '500',
  },
  productDescription: {
    fontSize: 16,
    color: '#4B5563',
    marginBottom: 16,
    lineHeight: 24,
  },
  detailsList: {
    gap: 8,
  },
  detailText: {
    fontSize: 16,
    color: '#4B5563',
  },
  detailLabel: {
    fontWeight: '600',
    color: '#374151',
  },
  historySection: {
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB,',
    paddingTop: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  historyDate: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  historyType: {
    fontSize: 14,
    color: '#6B7280',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingTop: 24,
  },
  editButton: {
    flex: 1,
    backgroundColor: '#2563EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
  },
  editButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  deleteButton: {
    flex: 1,
    backgroundColor: '#DC2626',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
  },
  deleteButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
});