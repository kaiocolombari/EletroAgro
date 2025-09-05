// src/styles/commonStyles.js
import { StyleSheet } from 'react-native';

const commonStyles = StyleSheet.create({
  containerBody: {
    flex: 1,
    height: "100%",
    backgroundColor: "#25634c"
  },
  inputStyle: {
    backgroundColor: "transparent",
    marginBottom: 10,
    padding: 0
  },
  error: {
    color: 'red',
    fontSize: 15
  },
  divTexto: {
    width: "80%",
    marginTop: 40,
    justifyContent: "flex-start"
  }
});

export default commonStyles;
