import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Heading = () => (
    <View style={styles.header}>
        <Text style={styles.headerText}>
        Calculadora
        Juan Jose
        </Text>
    </View>
);

const styles = StyleSheet.create({
    header: {
        marginTop: 80,
        marginBottom: 12,
    },
    headerText: {
        textAlign: 'center',
        fontSize: 72,
        color: 'rgba(255, 255, 255, 1)', // mismo estilo “todos”
        fontWeight: '100',
        textTransform: 'capitalize',
    },
});

export default Heading;