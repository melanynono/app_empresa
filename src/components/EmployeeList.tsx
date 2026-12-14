
import { StyleSheet, Text, View, TextInput, FlatList } from 'react-native';
import ProfileCard from './ProfileCard';

const EMPLEADOS = [
  {
    id: '1',
    nombre: 'Monica Perez',
    cargo: 'Diseñadora',
    fotoUrl: 'https://randomuser.me/api/portraits/women/1.jpg'
  },
  {
    id: '2',
    nombre: 'Carlos Lopez',
    cargo: 'Marketing',
    fotoUrl: 'https://randomuser.me/api/portraits/men/2.jpg'
  },
  {
    id: '3',
    nombre: 'Ana Torres',
    cargo: 'Gerente',
    fotoUrl: 'https://randomuser.me/api/portraits/women/3.jpg'
  }
];

export default function EmployeeList() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        Directorio de Empleados
      </Text>

      <TextInput
        style={styles.search}
        placeholder="Buscar empleado"
        placeholderTextColor="#999"
      />

      <FlatList
        data={EMPLEADOS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProfileCard
            nombre={item.nombre}
            cargo={item.cargo}
            imagen={{ uri: item.fotoUrl }}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 16,
    paddingTop: 15,
  },

  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 15,
  },

  search: {
    backgroundColor: '#fff',
    height: 48,
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 20,
  },

  list: {
    paddingBottom: 20,
  },
});
