// Display.js
import { View, Text, StyleSheet } from 'react-native';
import { tema } from './tema';

export default function Display({ history, value }) {
    return (
        <View style={styles.container} accessible accessibilityLabel="Display">
        <Text style={styles.history} numberOfLines={1}>{history}</Text>
        <Text style={styles.value} numberOfLines={1}>{value}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { paddingHorizontal: 16, paddingVertical: 10 },
    history: { color: tema.colors.muted, fontSize: 14, minHeight: 18, textAlign: 'right' },
    value: { color: tema.colors.fg, fontSize: 44, fontWeight: '800', textAlign: 'right', marginTop: 6 },
});
