// src/styles/CadastroStyles.js
import { StyleSheet } from 'react-native';

const styles = (theme) => StyleSheet.create({
  container: {
    width: "100%",
    flex: 1,
    paddingLeft: 20,
    paddingRight: 20,
    justifyContent: "center",
    backgroundColor: theme['background-basic-color-3'],
    paddingTop: 30
  },
  divGoogle: {
    marginTop: 20,
    alignItems: "center"
  },
  linkText: {
    color: theme['text-basic-color'],
  },
  title: {
    marginBottom: 40,
    fontSize: 22,
    color: theme['text-basic-color'],
  },
  input: {
    marginBottom: 20,
    backgroundColor: 'transparent'
  },
  button: {
    marginTop: 40,
  },
  divTexto: {
    marginTop: 20,
    alignItems: 'center',
  },
});

export default styles;
