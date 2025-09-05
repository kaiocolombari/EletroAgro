import { Platform, PermissionsAndroid, Alert } from 'react-native';
import Geolocation from 'react-native-geolocation-service';

// Função para pedir permissão de localização no Android
const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
        try {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                {
                    title: 'Permissão de Localização',
                    message: 'O aplicativo precisa de acesso à sua localização.',
                    buttonNeutral: 'Perguntar depois',
                    buttonNegative: 'Cancelar',
                    buttonPositive: 'OK',
                }
            );
            return granted === PermissionsAndroid.RESULTS.GRANTED;
        } catch (err) {
            Alert.alert("Erro", "Erro ao solicitar permissão de localização.");
            return false;
        }
    } else {
        return true; // No iOS, assumimos que a permissão já foi dada
    }
};

const fetchCoord = async (setLocation) => {
    try {
        const hasPermission = await requestLocationPermission();
        if (!hasPermission) {
            Alert.alert("Permissão negada", "Você precisa conceder permissão de localização para usar este recurso.");
            return;
        }

        // Chama Geolocation para obter a posição do usuário
        Geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                if (latitude && longitude) {
                    setLocation({
                        latitude,
                        longitude,
                    });
                } else {
                    Alert.alert("Erro de Localização", "Não foi possível obter coordenadas válidas.");
                }
            },
            (error) => {
                console.error("Erro ao obter localização:", error);
                Alert.alert("Erro", "Não foi possível obter a localização.");
            },
            {
                enableHighAccuracy: true,
                timeout: 15000, 
                maximumAge: 10000,
                distanceFilter: 10,
            }
        );
    } catch (e) {
        console.error("Erro inesperado no fetchCoord:", e);
        Alert.alert("Erro", "Ocorreu um erro ao tentar acessar sua localização.");
    }
};


export default fetchCoord;
