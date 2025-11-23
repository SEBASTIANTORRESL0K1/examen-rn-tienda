import { useApp } from "@/lib/AppContext";
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export function MainMenu() {
  const { logout, config } = useApp();

  const handleLogout = () => {
    logout();
  };

  const menuItems = [
    {
      icon: "package",
      label: "Inventario",
      path: "/inventario",
      color: "#EFF6FF", // bg-blue-50
      iconColor: "#2563EB", // text-blue-600
    },
    {
      icon: "shopping-cart",
      label: "Ventas",
      path: "/ventas",
      color: "#F0FDF4", // bg-green-50
      iconColor: "#16A34A", // text-green-600
    },
    {
      icon: "clock", // History -> clock
      label: "Historial",
      path: "/ventas/historial",
      color: "#FAF5FF", // bg-purple-50
      iconColor: "#9333EA", // text-purple-600
    },
    {
      icon: "users",
      label: "Clientes",
      path: "/clientes",
      color: "#EEF2FF", // bg-indigo-50
      iconColor: "#4F46E5", // text-indigo-600
    },
    {
      icon: "truck",
      label: "Proveedores",
      path: "/proveedores",
      color: "#FFF7ED", // bg-orange-50
      iconColor: "#EA580C", // text-orange-600
    },
    {
      icon: "bar-chart-2", // BarChart3 -> bar-chart-2
      label: "Reportes",
      path: "/reportes",
      color: "#FDF2F8", // bg-pink-50
      iconColor: "#DB2777", // text-pink-600
    },
    {
      icon: "settings",
      label: "Configuración",
      path: "/configuracion",
      color: "#F9FAFB", // bg-gray-50
      iconColor: "#4B5563", // text-gray-600
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.storeName}>{config.storeName}</Text>
          <Text style={styles.subtitle}>Panel de Administración</Text>
        </View>

        <View style={styles.grid}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.path}
              onPress={() => router.push(item.path as any)}
              style={styles.card}
            >
              <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
                <Feather name={item.icon as any} size={24} color={item.iconColor} />
              </View>
              <Text style={styles.cardLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Feather name="log-out" size={16} color="#374151" style={{ marginRight: 8 }} />
          <Text style={styles.logoutText}>Cerrar Sesión</Text>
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
  content: {
    padding: 24,
  },
  header: {
    marginBottom: 32,
  },
  storeName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  subtitle: {
    fontSize: 16,
    color: '#4B5563',
    marginTop: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  card: {
    width: '47%', // Slightly less than 50% to account for gap
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  cardLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    backgroundColor: 'white',
  },
  logoutText: {
    color: '#374151',
    fontSize: 14,
    fontWeight: '500',
  },
});