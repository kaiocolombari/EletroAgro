import { StyleSheet } from "react-native";

const styles = (theme) => StyleSheet.create({
    container: {
        flex: 0.7,
        backgroundColor: theme['background-basic-color-3'],
    },
    containerCima: {
        flex: 0.3,
        backgroundColor: "transparent",
        marginTop: 40,
        justifyContent: "space-around",
        marginLeft: 10,
        marginRight: 10
    },
    cardInfo: {
        flexDirection: 'row',
        justifyContent: "space-between"
    },
    boxExcludePlantioCenter: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 22,

    },
    boxExcludePlantio: {
        backgroundColor: theme['background-basic-color-4'],
        padding: 40,
        borderRadius: 20,
        shadowOffset: { width: -2, height: 4 },
        shadowColor: 'blue',
        shadowOpacity: 0.2,
        shadowRadius: 3,
    }
})

export default styles;