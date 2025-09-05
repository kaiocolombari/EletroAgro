import { StyleSheet } from "react-native";

const styles = (theme) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme['background-basic-color-3'] || '#FFFFFF', // Cor de fallback
        justifyContent: "space-around",
        padding: 20,
        paddingBottom: 60,
    },
    input: {
        marginBottom: 15,
        backgroundColor: 'transparent',
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: theme['text-basic-color'] || '#000000', // Cor de fallback
    },
});

export default styles;
