// Função para buscar informações sobre a localização usando latitude e longitude
const fetchLocation = async (latitude, longitude) => {
    if (!latitude || !longitude) {
      Alert.alert("Erro", "Latitude e longitude inválidas.");
      return;
    }
  
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`);
  
      if (!response.ok) {
        throw new Error('Erro ao buscar a localização');
      }
  
      const data = await response.json();
      return data; // Retorna os dados da localização
    } catch (error) {
      console.error('Erro ao buscar localização:', error);
      Alert.alert("Erro", "Não foi possível buscar a localização.");
    }
  };
  
  export default fetchLocation;
  