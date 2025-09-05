import { StyleSheet } from "react-native";

const styles = (theme) => StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        backgroundColor: theme['background-basic-color-3'],
        padding: 20,
        paddingBottom: 60,
    },
    campoInfo: {
        marginBottom: '20px',
        marginTop: '20px',
        justifyContent: 'space-between',
        width: "100%",
    },
    text: {
        color: theme['text-basic-color']
    }
})

export default styles;