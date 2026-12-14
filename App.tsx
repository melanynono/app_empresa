
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleSheet, View, StatusBar } from 'react-native';
import EmployeeList from './src/components/EmployeeList';
import CompanyHeader from './src/components/CompanyHeader';

export default function App() {
  return (
    <SafeAreaProvider>
      <View style={styles.appContainer}>

        <StatusBar barStyle="light-content" />

        <SafeAreaView style={styles.safeArea}>
          <View style={styles.container}>
            <CompanyHeader />
            <EmployeeList />
          </View>
        </SafeAreaView>

      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#1565C0',
  },

  safeArea: {
    flex: 1,
    backgroundColor: '#94D9EE',
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  
});
