
import { StyleSheet, Text, View, Image } from 'react-native';

interface ProfileCardProps {
  nombre: string;
  cargo: string;
  imagen: { uri: string };
}

export default function ProfileCard(props: ProfileCardProps) {

const { nombre, cargo, imagen } = props;

  return (
    <View style={styles.card}>
      <Image
        style={styles.profileImage}
        source={imagen}
      />

      <Text style={styles.title}>{nombre}</Text>
      <Text style={styles.subtitle}>{cargo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    width: '100%',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },

  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 12,
  },

  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#111',
  },

  subtitle: {
    fontSize: 17,
    color: '#666',
    marginTop: 5,
  },
});
