// src/styles/LoginStyles.js
import { StyleSheet } from 'react-native';

const styles = (theme) => StyleSheet.create({
  container: {
    width: "100%",
    flex: 1,
    justifyContent: "center",
    backgroundColor: theme['background-basic-color-3'],
    paddingTop: 30
  },
  innerContainer: {
    paddingHorizontal: 20,
  },
  divGoogle: {
    marginTop: 20,
    marginBottom: 20,
    alignItems: "center"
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
  googleText: {
    color: theme['text-basic-color'],
    marginRight: 10,
  },
  registerText: {
    color: theme['text-basic-color'],
    textAlign: 'center',
    marginTop: 20,
  },
});

export default styles;
