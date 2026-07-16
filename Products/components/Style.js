import { StyleSheet } from 'react-native';
export default StyleSheet.create({
  row: {
    flexDirection: 'row',
    padding: 8,
  },
  colLeft: {
    flex: 35,
  },
  colRight: {
    flex: 65,
  },
  image: {
    width: '100%',
    height: 120,
  },
  title: {
    fontSize: 30,
    color: '#757375',
    fontWeight: 800,
  },
  productTitle: {
    fontSize: 16,
    color: '#757375',
    fontWeight: 800,
  },
  productDiscount: {
    color: 'green',
  },
  buttonRow: {
    justifyContent: 'space-evenly',
  },
  input: {
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  labelField: {
    fontSize: 15,
    fontWeight: '600',
    color: '#555',
    marginTop: 12,
    marginBottom: 4,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonRow: {
    justifyContent: 'flex-end',
  },
});
