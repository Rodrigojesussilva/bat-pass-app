import React, { useState } from 'react';
import { Text, Pressable, Clipboard, Alert } from 'react-native';
import { BatTextInput } from '../BatTextInput/BatTextInput';
import { styles } from './BatButtonStyles';
import generatePass from '../../service/passwordService';

export function BatButton() {
    const [pass, setPass] = useState('');
    const [key, setKey] = useState(0);

    function handleGenerateButton() {
        let generateToken = generatePass();
        setPass(generateToken);
        setKey(prev => prev + 1);
    }

    function handleCopyToClipboard() {
        if (!pass) {
            Alert.alert('Aviso', 'Gere uma senha primeiro!');
            return;
        }

        // Copia para a área de transferência
        Clipboard.setString(pass);
        
        // Mostra um alerta de sucesso
        Alert.alert(
            'Sucesso!',
            `Senha "${pass}" copiada para a área de transferência.`,
            [{ text: 'OK' }]
        );
        
        console.log('Senha copiada:', pass);
    }

    console.log('Estado atual do BatButton:', pass);

    return (
        <>
            <BatTextInput key={key} pass={pass} />

            <Pressable
                style={styles.button}
                onPress={handleGenerateButton}
            >
                <Text style={styles.text}>⚡GENERATE⚡</Text>
            </Pressable>

            <Pressable
                style={styles.button}
                onPress={handleCopyToClipboard}
            >
                <Text style={styles.text}>⚡COPY PASS⚡</Text>
            </Pressable>
        </>
    );
}