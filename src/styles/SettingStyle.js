import { StyleSheet } from "react-native";

const styles = (theme) => StyleSheet.create({
    container: {
        width: '100%',
        height: '100%',
        backgroundColor: theme['background-basic-color-3']
    },
    containerHead: {
        width: '100%',
        height: '10%',
        display: 'flex',
        paddingTop: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: theme['text-hint-color']
    },
    containerBody: {
        width: '100%',
        height: '90%',
        backgroundColor: 'transparent'
    },
    card: {
        marginTop: 10, // Margem de 10px entre os cards
        borderRadius: 10,
        backgroundColor: theme['background-basic-color-1']
    },
    title: {
        color: theme['text-basic-color'],
        fontSize: 20
    }
})

export default styles;