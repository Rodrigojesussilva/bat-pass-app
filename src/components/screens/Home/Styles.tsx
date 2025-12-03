import { StyleSheet } from "react-native";

const Styles = StyleSheet.create({
  Appcontainer: {
    flex: 1,
    backgroundColor: '#333333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    flexDirection: 'column',
    alignSelf: 'center',
    borderColor: '#ffffff',
    borderWidth: 1,
    paddingTop: 20,
    paddingBottom: 10,
    marginBottom: 60,
    justifyContent: 'center',
    backgroundColor: '#4d4d4d'
  },
  inputContainer: {     
    width: '80%',
    flexDirection: 'column',
    alignSelf: 'center',
    padding: 10,      
  }
});
export default Styles;