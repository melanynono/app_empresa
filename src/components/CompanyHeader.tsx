import {StyleSheet, Text, View, Image} from 'react-native';

export default function CompanyHeader() {
  return (
    <View style = {styles.container}>
      <Image style={styles.logo}
        source={require('./assets/images/logo.png')}
      />
      <Text style={styles.slogan}>Transformando ideas en Tecnología</Text>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    paddingVertical: 25,
    paddingHorizontal: 20,
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    resizeMode: 'cover',
  },
  slogan: {
    marginTop: 18,
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center',
    letterSpacing: 0.4,
  },
});
