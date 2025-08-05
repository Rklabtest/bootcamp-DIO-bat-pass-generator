import React, { useState } from 'react';
import { Text, Pressable } from 'react-native';
import { styles } from './BatButtonStyles';
import { BatTextInput } from '../BatTextInput/BatTextInput';
import * as Clipboard from 'expo-clipboard';
import generatePass from '../../services/passwordService';

export function BatButton() {

  const [pass, setPass] = useState('')

  function handleGenerateButton() {
    let generateToken = generatePass()
    setPass(generateToken)
  }

  function handleCopyButton() {
    if(!pass) {
      alert('YOU MUST GENERATE A PASSWORD BEFORE COPY')
      return
    }
    Clipboard.setStringAsync(pass)
    alert('COPIED!')
    setPass('')
  }

  return (
    <>
    <BatTextInput pass={pass} />
    <Pressable
      onPress={handleGenerateButton}
      style={styles.button}
    >
      <Text style={styles.text}>
        GENERATE
      </Text>
    </Pressable>

    <Pressable
      onPress={handleCopyButton}
      style={styles.button}
    >
      <Text style={styles.text}>
        COPY
      </Text>
    </Pressable>

    </>
  );
}