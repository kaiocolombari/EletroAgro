import React, { useState, useEffect } from 'react';
import {
  View,
  Image,
  Text,
  ActivityIndicator,
  PermissionsAndroid,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import Geolocation from '@react-native-community/geolocation';
import axios from 'axios';
import RNFS from 'react-native-fs';
import { Button, Modal, Portal, Surface } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import commonStyles from '../styles/commonStyles'; 
import { useTheme } from '@ui-kitten/components';

const IdentifyScreen = () => {
  const [imageUri, setImageUri] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const theme = useTheme();
  const styles = createStyles(theme);

  useEffect(() => {
    const requestLocationPermission = async () => {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Permissão de Localização',
            message: 'O aplicativo precisa acessar sua localização para identificar melhor os insetos',
            buttonNeutral: 'Perguntar depois',
            buttonNegative: 'Cancelar',
            buttonPositive: 'OK',
          }
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          getCurrentLocation();
        } else {
          setError('Permissão de localização negada.');
        }
      } else {
        getCurrentLocation();
      }
    };
    requestLocationPermission();
  }, []);

  const getCurrentLocation = () => {
    Geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        setError('Erro ao obter localização: ' + error.message);
      },
      { enableHighAccuracy: false, timeout: 50000, maximumAge: 1000 }
    );
  };

  const handleImageSelection = async () => {
    const options = { mediaType: 'photo' };
    const response = await launchImageLibrary(options);

    if (response.assets && response.assets.length > 0) {
      setImageUri(response.assets[0].uri);
      setResult(null);
      setError(null);
    } else {
      setError('Nenhuma imagem selecionada ou houve um erro.');
    }
  };

  const identifyInsect = async () => {
    if (!imageUri) {
      setError('Selecione uma imagem.');
      return;
    }

    setLoading(true);

    try {
      const base64Image = await RNFS.readFile(imageUri, 'base64');

      const url = `https://insect.kindwise.com/api/v1/identification?details=common_names,description,taxonomy,rank,red_list,danger,danger_description,role&language=pt`;

      const response = await axios.post(
        url,
        {
          images: [base64Image],
        },
        {
          headers: {
            'Api-Key': 'MioqQvySs7x0C4JcXbMiabl7ScUKkLG9QYAx8zKYTAl94uFhLv',
          },
        }
      );

      setResult(response.data);
      setModalVisible(true);
    } catch (error) {
      setError(
        'Erro ao identificar inseto: ' + (error.response ? error.response.data : error.message)
      );
    } finally {
      setLoading(false);
    }
  };

  const renderModalContent = () => {
    const suggestion = result?.result?.classification?.suggestions?.[0];

    if (!suggestion) {
      return <Text style={styles.modalText}>Dados não disponíveis.</Text>;
    }

    const details = suggestion.details;

    const formatField = (field) => {
      if (typeof field === 'object' && field !== null) {
        return field.value || JSON.stringify(field);
      }
      return field || 'Não disponível';
    };

    return (
      <ScrollView contentContainerStyle={styles.modalContent}>
        <Text style={styles.modalTitle}>Detalhes do Inseto</Text>
        <Text style={styles.modalText}>
          Nome Científico: {suggestion.name || 'Não disponível'}
        </Text>
        <Text style={styles.modalSubText}>
          Probabilidade: {(suggestion.probability * 100).toFixed(2)}%
        </Text>
        <Text style={styles.modalText}>
          Nome Popular: {details?.common_names?.join(', ') || 'Não disponível'}
        </Text>
        <Text style={styles.modalText}>
          Descrição: {formatField(details?.description)}
        </Text>
        <Text style={styles.modalText}>
          Perigos: {details?.danger?.join(', ') || 'Não disponível'}
        </Text>
        <Text style={styles.modalText}>
          Detalhe dos Perigos: {formatField(details?.danger_description)}
        </Text>
        <Text style={styles.modalText}>
          Estado de Conservação: {formatField(details?.red_list)}
        </Text>
        <Text style={styles.modalText}>
          Papel Ecológico: {details?.role || 'Não disponível'}
        </Text>
        <Text style={styles.modalText}>
          Taxonomia: {details?.taxonomy?.genus || 'Não disponível'}
        </Text>
        {result?.input?.images?.[0] && (
          <Image source={{ uri: result.input.images[0] }} style={styles.modalImage} resizeMode="contain" />
        )}
      </ScrollView>
    );
  };

  return (
    <View style={[commonStyles.containerBody, { backgroundColor: theme['background-basic-color-2'] }]}>
      <Surface style={styles.surface}>
        <Button mode="contained" onPress={handleImageSelection} style={styles.button}>
          Selecionar Imagem
        </Button>
        {imageUri && <Image source={{ uri: imageUri }} style={styles.image} />}
        <Button
          mode="contained"
          onPress={identifyInsect}
          disabled={!imageUri}
          style={styles.button}
        >
          Identificar Inseto
        </Button>
        {loading && <ActivityIndicator size="large" color={theme['text-basic-color']} />}
        {error && <Text style={styles.error}>{error}</Text>}
      </Surface>
      <Portal>
        <Modal
          visible={modalVisible}
          onDismiss={() => setModalVisible(false)}
          contentContainerStyle={styles.modalContainer}
        >
          <TouchableOpacity
            onPress={() => setModalVisible(false)}
            style={styles.closeButton}
          >
            <Icon name="close" size={24} color={theme['text-basic-color']} left={-12} top={8} />
          </TouchableOpacity>
          {renderModalContent()}
        </Modal>
      </Portal>
    </View>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
    surface: {
      padding: 16,
      elevation: 4,
      borderRadius: 8,
      backgroundColor: theme['background-basic-color-3'],
    },
    button: {
      marginVertical: 8,
    },
    image: {
      width: '100%',
      height: 200,
      borderRadius: 8,
      marginVertical: 16,
    },
    modalContainer: {
      backgroundColor: theme['background-basic-color-1'],
      padding: 16,
      borderRadius: 16,
      alignSelf: 'center',
      width: '90%',
      maxHeight: '70%',
    },
    closeButton: {
      position: 'absolute',
      top: 10,
      right: 10,
      zIndex: 10,
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: theme['text-basic-color'],
      marginBottom: 8,
      textAlign: 'center',
    },
    modalText: {
      fontSize: 16,
      color: theme['text-basic-color'],
      marginBottom: 4,
    },
    modalImage: {
      width: '100%',
      height: 200,
      borderRadius: 8,
      marginVertical: 16,
    },
  });

export default IdentifyScreen;
