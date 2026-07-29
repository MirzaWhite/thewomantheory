import 'react-native-gesture-handler';
import { Provider } from 'react-redux';
import { StatusBar } from 'expo-status-bar';
import { Navigation } from './src/navigation/Navigation';
import { store } from './src/store';

export default function App() {
  return <Provider store={store}><StatusBar style="dark" /><Navigation /></Provider>;
}
