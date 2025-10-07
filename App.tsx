import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { Image } from 'expo-image';
import { FontAwesome } from '@expo/vector-icons';
import { useFonts } from 'expo-font';

const COLOR_PRINCIPAL = "#1350A1"; // Color azul del título principal y el botón
const FONDO_REDES = "#5DADE2"; // Color azul de los iconos
const GRIS = "#7D7D7D"; // Texto
const GRIS_CLARO = "#D9D9D9"; // Color gris del borde de los cuadros de texto
const FONDO_CUADRO_TEXTO="#f9f9f9" // Color gris del fondo de los cuadros de texto
const TEXTO_SECUNDARIO = "#4A4A4A"; // Color de los últimos mensajes

export default function App() {
  useFonts({
    "AlanSans": require("./assets/AlanSans-VariableFont_wght.ttf")
  })
  return (
    <>
    <View style={styles.container}>
      <Image
        source={require('./assets/Blueberry-icon.png')}
        style={styles.logo}
        contentFit="contain"
      />
      
      <Text style={styles.title}>Sign Up Now</Text>
      <Text style={styles.subtitle}>Please fill the details and create account</Text>

      <TextInput
        placeholder='Name'
        style={styles.input}
      />
      <TextInput
        placeholder='Email'
        style={styles.input}
      />
      <TextInput
        placeholder='Password'
        style={[styles.input, {marginBottom: 12}]}
        secureTextEntry
      />
      <Text style={styles.forgotPassword}>
        Forgot Password
      </Text>

      <Pressable style={styles.submitButton}>
        <Text style={styles.buttonText}>Log In</Text>
      </Pressable>

      <Text style={[styles.text, {marginBottom: 24}]}>Don't have an account? Sign Up</Text>

      <Text style={[styles.text, {marginBottom: 16}]}>Or connect with</Text>
      <View style={styles.secondaryContainer}>
        <Pressable style={styles.socialButton}>
          <FontAwesome name="facebook" size={24} color="white" />
        </Pressable>
        <Pressable style={styles.socialButton}>
          <FontAwesome name="twitter" size={24} color="white" />
        </Pressable>
        <Pressable style={styles.socialButton}>
          <FontAwesome name="instagram" size={24} color="white" />
        </Pressable>
      </View>
    </View>
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 160,
  },
  text: {
    fontFamily: 'AlanSans',
    fontSize: 12,
    color: TEXTO_SECUNDARIO,
  },
  logo: {
    width: 128,
    height: 128,
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLOR_PRINCIPAL,
    fontFamily: 'AlanSans',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: GRIS,
    fontFamily: 'AlanSans',
    marginBottom: 40,
  },
  input: {
    width: 300,
    borderWidth: 1.5,
    borderColor: GRIS_CLARO,
    backgroundColor: FONDO_CUADRO_TEXTO,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 10,
    marginBottom: 16,
  },
  forgotPassword: {
    fontSize: 14,
    color: TEXTO_SECUNDARIO,
    width: 300,
    textAlign: 'right',
    fontFamily: 'AlanSans',
    marginBottom: 32,
  },
  submitButton: {
    width: 300,
    backgroundColor: COLOR_PRINCIPAL,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 24,
  },
  buttonText: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
    fontFamily: 'AlanSans',
  },
  socialButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: FONDO_REDES,
    alignItems: 'center',
    justifyContent: 'center',
  },
})