import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';

export default function LoginScreen({ navigation }) {
  // Estados para armazenar os dados (substitui as variáveis u, p, nu, nn, np do Python)
  const [isLoginMode, setIsLoginMode] = useState(true); // Alterna entre Login e Cadastro
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  // Função para lidar com o clique do botão
  const handleAuth = () => {
    if (isLoginMode) {
      // Lógica de Login
      if (email && password) {
        // AQUI entraria a chamada ao teu backend Python (verificar_login)
        // Por enquanto, vamos simular que deu certo:
        Alert.alert("Sucesso", `Bem-vindo de volta, ${email}!`);
        // Navegar para a próxima tela (ainda vamos criar a Dashboard)
        // navigation.replace('Dashboard'); 
      } else {
        Alert.alert("Erro", "Por favor, preencha usuário e senha.");
      }
    } else {
      // Lógica de Cadastro
      if (email && password && name) {
        // AQUI entraria a chamada ao criar_usuario
        Alert.alert("Conta Criada", `Olá ${name}, sua conta foi criada! Agora faça login.`);
        setIsLoginMode(true); // Volta para a tela de login
      } else {
        Alert.alert("Erro", "Preencha todos os campos para cadastrar.");
      }
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Cabeçalho */}
        <View style={styles.header}>
          <Text style={styles.emoji}>🩺</Text>
          <Text style={styles.title}>MedPlanner Elite</Text>
          <Text style={styles.subtitle}>Sua aprovação começa aqui.</Text>
        </View>

        {/* Formulário */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            {isLoginMode ? "🔐 Entrar" : "✨ Criar Conta"}
          </Text>

          {!isLoginMode && (
            <TextInput
              style={styles.input}
              placeholder="Nome Completo"
              value={name}
              onChangeText={setName}
            />
          )}

          <TextInput
            style={styles.input}
            placeholder="Usuário ou Email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="Senha"
            value={password}
            onChangeText={setPassword}
            secureTextEntry // Esconde a senha com bolinhas
          />

          <TouchableOpacity style={styles.buttonPrimary} onPress={handleAuth}>
            <Text style={styles.buttonText}>
              {isLoginMode ? "ACESSAR" : "CADASTRAR"}
            </Text>
          </TouchableOpacity>

          {/* Botão para alternar modo */}
          <TouchableOpacity 
            style={styles.buttonSecondary} 
            onPress={() => setIsLoginMode(!isLoginMode)}
          >
            <Text style={styles.buttonSecondaryText}>
              {isLoginMode ? "Não tem conta? Crie agora" : "Já tem conta? Fazer Login"}
            </Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// Estilos (CSS do React Native)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f9',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  emoji: {
    fontSize: 50,
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    marginTop: 5,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, // Sombra no Android
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
    color: '#34495e',
  },
  input: {
    height: 50,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#eef2f5',
    fontSize: 16,
  },
  buttonPrimary: {
    height: 50,
    backgroundColor: '#ff4b4b', // Cor característica do Streamlit
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonSecondary: {
    marginTop: 20,
    alignItems: 'center',
  },
  buttonSecondaryText: {
    color: '#ff4b4b',
    fontSize: 14,
    fontWeight: '600',
  }
});