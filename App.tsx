
import { StyleSheet, View, Text, Button } from 'react-native';
import { SafeAreaView } from 'react-native';
import { MyNewComponent } from './src/components/MyNewComponent';
import { MyOtherComponent } from './src/components/MyOtherComponent';

const App = () => {
  
  return (
    <SafeAreaView style={styles.container}>
      <MyOtherComponent></MyOtherComponent>
      <Text>Welcome to Muslim Torch</Text>
      <MyNewComponent></MyNewComponent>
    </SafeAreaView>

  ); 
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;

// ./ --> same level
// component--> own component, react-native component, 3rd party library component
// default root component is App.tsx
// render