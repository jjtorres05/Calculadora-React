// Key.js — versión simple
import React from 'react';
import { TouchableHighlight, View, Text, StyleSheet } from 'react-native';
import { tema } from './tema';

export default function Boton({ label, onPress, type = 'num', variante = 'predeterminado', style }) {
    return (
        <View style={[styles.container, style]}>
        <TouchableHighlight
            onPress={onPress}
            underlayColor="#00000022"
            style={[
            styles.button,
            type === 'op' && styles.buttonOp,
            type === 'eq' && styles.buttonEq,
            variante === 'accent' && styles.buttonEq,
        ]}
        >
            <Text style={[styles.text, type === 'eq' && styles.textEq]}>
            {label}
            </Text>
        </TouchableHighlight>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { 
        flexBasis: '22%', 
        maxWidth: '22%', 
        marginBottom: tema.gap 

    },
    button: {
        backgroundColor: tema.colors.boton,
        borderRadius: 14,
        height: 56,
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    buttonOp: { backgroundColor: tema.colors.botonOp },
    buttonEq: { backgroundColor: tema.colors.accent },
    text: {
        color: tema.colors.fg,
        fontSize: 20,
        fontWeight: '700',
    },
    textEq: { color: 'white' },
});
