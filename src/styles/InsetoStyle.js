import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#25634c",
        justifyContent: 'center',
        alignItems: 'center',
    },
    containerCima: {
        flex: 0.3,
        backgroundColor: 'transparent',
        marginTop: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 20,
    },
    cardInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 10,
    },
    button: {
        backgroundColor: '#3498db',
        borderRadius: 10,
        paddingVertical: 12,
        paddingHorizontal: 30,
        marginVertical: 10,
        elevation: 5,
    },
    buttonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#fff',
        textAlign: 'center',
    },
    image: {
        width: 200,
        height: 200,
        marginVertical: 20,
        borderRadius: 15,
        borderWidth: 2,
        borderColor: '#ccc', // borda suave
    },
    error: {
        color: 'red',
        marginVertical: 10,
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContainer: {
        width: '85%',
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 20,
        elevation: 15,
        shadowOffset: { width: -2, height: 4 },
        shadowColor: 'blue',
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },
    closeButton: {
        position: 'absolute',
        top: 0,
        right: 5,
        borderRadius: 10,
        padding: 5,
        zIndex: 1,  // Garantir que o botão esteja acima do conteúdo do modal
    },
    closeButtonText: {
        color: 'black',
        fontWeight: 'bold',
        fontSize: 18,
    },

    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)', // Fundo semitransparente
    },
    modalContainer: {
        width: '90%',
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 20,
        maxHeight: '80%',
    },

    modalContent: {
        paddingBottom: 20,
    },

    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
    },

    modalText: {
        fontSize: 16,
        marginBottom: 10,
    },

    modalImage: {
        width: '100%',
        height: 200,
        marginTop: 15,
    },
    modalContent: {
        paddingBottom: 20,
    },
    inputContainer: {
        backgroundColor: '#f1f1f1', // cor do fundo do input
        padding: 20,
        borderRadius: 20,
        shadowOffset: { width: 2, height: 4 },
        shadowColor: 'gray',
        shadowOpacity: 0.3,
        shadowRadius: 5,
        marginTop: 20,
        width: '90%',
    },
    inputLabel: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    inputText: {
        fontSize: 16,
        backgroundColor: '#fff',
        padding: 10,
        borderRadius: 10,
        borderColor: '#ccc',
        borderWidth: 1,
        marginBottom: 15,
    },
    containerBottom: {
        flex: 0.4,
        backgroundColor: '#f5f5f5',
        marginBottom: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 20,
    },
    boxExcludePlantio: {
        backgroundColor: '#e6e6e6',
        padding: 40,
        borderRadius: 20,
        shadowOffset: { width: -2, height: 4 },
        shadowColor: 'blue',
        shadowOpacity: 0.2,
        shadowRadius: 3,
        width: '90%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    boxExcludePlantioCenter: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 22,
    },
});

export default styles;
