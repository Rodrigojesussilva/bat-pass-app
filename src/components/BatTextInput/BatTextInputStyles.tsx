import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  inputer: {
    width: '100%',   
    backgroundColor: '#e5bf3c',
    color: '#000000',
    fontSize: 20,
    minHeight: 60,  // ← MUDEI: de height: 40 para minHeight: 60
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,    // ← MUDEI: de 20 para 10
    textAlign: 'center',    
    marginBottom: 10, // ← ADICIONEI margem
  }
});