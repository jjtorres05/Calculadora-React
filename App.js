import { StatusBar } from 'expo-status-bar';
import { Component } from 'react';
import { ScrollView,SafeAreaView,StyleSheet, Text, View } from 'react-native';
import {tema} from './tema';
import {reducer, initial} from './operacoes';
import Calculadora from './Calculadora';
import Heading from './Heading';

class App extends Component{
  constructor(props){
    super(props);
    this.state= {...initial};
    this.acao = this.acao.bind(this);
  }
  acao(accion){
    this.setState( estadoPrev => reducer(estadoPrev,accion));
  }

render() {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar style="light" />
        <View style={styles.container}>
          {<Heading /> }
          <ScrollView
            keyboardShouldPersistTaps="always"
            style={styles.content}
            contentContainerStyle={{ alignItems: 'center' }}
          >
            <Calculadora estado={this.state} acao={this.acao} />
          </ScrollView>
        </View>
      </SafeAreaView>
    );
  }
}


const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: tema.colors.bg },
  container: { flex: 1, backgroundColor: tema.colors.bg, padding: 16 },
  content: { flex: 1 },
});

export default App;