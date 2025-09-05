// src/styles/createStyles.js

import { StyleSheet } from 'react-native';

export default (theme) => StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme['text-basic-color'],
  },
  card: {
    marginTop: 20,
    borderRadius: 10,
    padding: 15,
    backgroundColor: theme['background-basic-color-2'],
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme['text-basic-color'],
  },
  cardText: {
    color: theme['text-basic-color'],
  },
  progressBar: {
    height: 10,
    marginTop: 10,
  },
  progressText: {
    color: theme['text-basic-color'],
    fontSize: 14,
  },
  dueDate: {
    color: theme['text-basic-color'],
    fontSize: 14,
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    color: theme['text-basic-color'],
  },
  buttonContainer: {
    marginTop: 20,
  },
});
