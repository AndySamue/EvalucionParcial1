import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ejercicio2 } from './src/screens/Ejercicio2';
// import { Ejercicio1 } from './src/screens/Ejercicio1';

const App = () => {
  return (
    <SafeAreaView style={{ flex: 1}}>
      {/* <Ejercicio1 /> */}
      <Ejercicio2/>
    </SafeAreaView>
  )
}

export default App;
