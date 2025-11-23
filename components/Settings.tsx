import { useApp } from '@/lib/AppContext';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';

export function Settings() {
  const { config } = useApp();

  const [formData, setFormData] = useState({
    storeName: config.storeName,
    address: config.address,
    phone: config.phone,
    tax: config.tax.toString(),
  });

  const [notifications, setNotifications] = useState(false);

  const handleSubmit = () => {
    if (!formData.storeName || !formData.address || !formData.phone || !formData.tax) {
      Alert.alert('Error', 'Por favor complete todos los campos');
      return;
    }

    Alert.alert('Éxito', 'Configuración guardada exitosamente');
  };

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.replace('/menu')} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.title}>Configuración</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Store Information */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Datos de la Tienda</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nombre de la tienda</Text>
            <TextInput
              style={styles.input}
              value={formData.storeName}
              onChangeText={(text) => handleChange('storeName', text)}
              placeholder="Nombre de la tienda"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Dirección</Text>
            <TextInput
              style={styles.input}
              value={formData.address}
              onChangeText={(text) => handleChange('address', text)}
              placeholder="Dirección"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Teléfono</Text>
            <TextInput
              style={styles.input}
              value={formData.phone}
              onChangeText={(text) => handleChange('phone', text)}
              placeholder="Teléfono"
              keyboardType="phone-pad"
            />
          </View>
        </View>

        {/* Tax Configuration */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Impuestos</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>IVA (%)</Text>
            <TextInput
              style={styles.input}
              value={formData.tax}
              onChangeText={(text) => handleChange('tax', text)}
              placeholder="16"
              keyboardType="decimal-pad"
            />
            <Text style={styles.helpText}>
              Porcentaje de impuesto aplicado a las ventas
            </Text>
          </View>
        </View>

        {/* Notifications */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Notificaciones</Text>

          <View style={styles.switchRow}>
            <View style={styles.switchLabel}>
              <Text style={styles.label}>Activar notificaciones</Text>
              <Text style={styles.helpText}>
                Recibe alertas de stock bajo y actualizaciones importantes
              </Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#D1D5DB', true: '#93C5FD' }}
              thumbColor={notifications ? '#2563EB' : '#F3F4F6'}
            />
          </View>
        </View>

        {/* Actions */}
        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => router.replace('/menu')}
          >
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleSubmit}
          >
            <Feather name="save" size={20} color="white" style={{ marginRight: 8 }} />
            <Text style={styles.submitButtonText}>Guardar Cambios</Text>
          </TouchableOpacity>
        </View>

        {/* System Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Información del Sistema</Text>
          <View style={styles.infoContent}>
            <Text style={styles.infoText}>Versión: 1.0.0</Text>
            <Text style={styles.infoText}>Última actualización: 23 Nov 2025</Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    gap: 16,
  },
  backButton: {
    padding: 4,
  },
  title: {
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
    gap: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  inputGroup: {
    gap: 8,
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
    padding: 12,
    fontSize: 16,
    color: '#111827',
  },
  helpText: {
    fontSize: 14,
    color: '#6B7280',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  switchLabel: {
    flex: 1,
    marginRight: 16,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
  },
  submitButton: {
    flex: 1,
    backgroundColor: '#2563EB',
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: 'white',
  },
  infoCard: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderRadius: 8,
    padding: 16,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E3A8A',
    marginBottom: 8,
  },
  infoContent: {
    gap: 4,
  },
  infoText: {
    fontSize: 14,
    color: '#1E40AF',
  },
});