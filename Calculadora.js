import { View, StyleSheet } from 'react-native';
import Display from './Display';
import { tema } from './tema';
import { formato } from './operacoes';
import Boton from './Boton';

export default function Calculadora({estado, acao}){
    const {atual, anterior, operador}= estado;
    // historial mostra o que ta acontecendo
    const historial = anterior && operador ?  `${formato(anterior)} ${operador}` : ' ';
    // pasa para a acao o tipo que foi digitado e qual opcao desse tipo
    // (op,+)-> (type: op, payload: +)
    const on = (type, payload) => () => acao({type, payload});
    //variante accent sirve para poder darle el mismo color
    //al los botones de +-*/ de narajan al igual que al del =
    return(
        <View style = {styles.card}>
            <Display history={historial} value={formato(atual)}/>
            <View style={styles.grid}>
                <Boton label="AC" type="op" onPress={on('limpar')} />
                <Boton label="+/-" type="op" onPress={on('signo')} />
                <Boton label="%" type="op" onPress={on('porciento')} />
                <Boton label="÷" type="op" variante='accent' onPress={on('op','/')} />

                <Boton label="7" onPress={on('digito','7')} />
                <Boton label="8" onPress={on('digito','8')} />
                <Boton label="9" onPress={on('digito','9')} />
                <Boton label="×" type="op" variante='accent' onPress={on('op','*')} />

                <Boton label="4" onPress={on('digito','4')} />
                <Boton label="5" onPress={on('digito','5')} />
                <Boton label="6" onPress={on('digito','6')} />
                <Boton label="−" type="op" variante='accent' onPress={on('op','-')} />

                <Boton label="1" onPress={on('digito','1')} />
                <Boton label="2" onPress={on('digito','2')} />
                <Boton label="3" onPress={on('digito','3')} />
                <Boton label="+" type="op" variante='accent' onPress={on('op','+')} />

                <Boton label="0" onPress={on('digito','0')} />
                <Boton label="." onPress={on('digito','.')} />
                <Boton label="⌫" type="op" onPress={on('atras')} />
                <Boton label="=" type="eq" onPress={on('igual')} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: tema.colors.bg,
        borderRadius: tema.radius,
        padding: 12,
        width: '92%',
        alignSelf: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowOffset: { width: 0, height: 10 },
        shadowRadius: 20,
        elevation: 12,
    },
    grid: {
        marginTop: 4,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
});