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
        paddingTop: '10px',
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
    cardBody: {
        flexDirection: 'row',
        backgroundColor: theme['background-basic-color-1'],
        borderRadius: 10, 
        marginBottom: '20px',
        marginTop: '20px',
    },
    title: {
        color: theme['text-basic-color'],
        fontSize: 20
    }
})

export default styles;