import React from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  Platform,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import Navbar from "../components/Navbar";
import { useUser } from "../context/UserContext";
import { gamesList } from "../data/gamesList";

export default function Profile({ navigation }) {
  const { name, photoUri, reviews, updateName, updatePhoto, deleteReview } = useUser();

  // Monta a lista de jogos que o usuário avaliou, cruzando os ids salvos
  // em "reviews" com os dados completos (título, imagem) do gamesList.
  const reviewedGames = Object.keys(reviews)
    .map((gameId) => {
      const game = gamesList.find((g) => g.id === gameId);
      if (!game) return null;
      return { ...game, ...reviews[gameId] };
    })
    .filter(Boolean);

  async function handlePickPhoto() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Permissão necessária",
        "Precisamos de acesso às suas fotos para definir o avatar."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
      base64: true,
    });

    if (!result.canceled) {
      const asset = result.assets[0];
      // Guardamos como base64 (data URI) para garantir que a foto
      // persista de verdade no AsyncStorage, sem depender de um
      // arquivo temporário no cache do celular.
      const dataUri = `data:image/jpeg;base64,${asset.base64}`;
      updatePhoto(dataUri);
    }
  }

  function handleDelete(gameId, title) {
    // Alert.alert com múltiplos botões (Cancelar/Excluir) não funciona
    // direito na versão web do Expo (Snack no navegador) — então usamos
    // window.confirm nesse caso, e o Alert normal no celular/Expo Go.
    if (Platform.OS === "web") {
      const confirmed = window.confirm(`Remover sua avaliação de "${title}"?`);
      if (confirmed) {
        deleteReview(gameId);
      }
      return;
    }

    Alert.alert(
      "Excluir avaliação",
      `Remover sua avaliação de "${title}"?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: () => deleteReview(gameId),
        },
      ]
    );
  }

  return (
    <View style={styles.container}>
      <Navbar navigation={navigation} />

      <FlatList
        contentContainerStyle={styles.containerContent}
        data={reviewedGames}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <>
            <View style={styles.profileHeader}>
              <TouchableOpacity onPress={handlePickPhoto}>
                {photoUri ? (
                  <Image source={{ uri: photoUri }} style={styles.avatar} />
                ) : (
                  <View style={styles.avatarPlaceholder}>
                    <Text style={styles.avatarPlaceholderText}>Escolher{"\n"}foto</Text>
                  </View>
                )}
              </TouchableOpacity>

              <TextInput
                style={styles.nameInput}
                placeholder="Seu nome"
                placeholderTextColor="#aaa"
                value={name}
                onChangeText={updateName}
              />
            </View>

            <Text style={styles.sectionTitle}>Jogos que você avaliou</Text>

            {reviewedGames.length === 0 && (
              <Text style={styles.emptyText}>
                Você ainda não avaliou nenhum jogo. Vá até a aba "Jogos" e avalie algum!
              </Text>
            )}
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.cardImage} />

            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardRating}>
                {"★".repeat(item.rating) + "☆".repeat(5 - item.rating)}
              </Text>
              {item.review ? <Text style={styles.cardReview}>{item.review}</Text> : null}

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDelete(item.id, item.title)}
              >
                <Text style={styles.deleteButtonText}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#150408" },
  containerContent: { paddingBottom: 30 },

  profileHeader: {
    alignItems: "center",
    paddingVertical: 24,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "#f5a623",
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "#f5a623",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#26090f",
  },
  avatarPlaceholderText: {
    color: "#f5a623",
    textAlign: "center",
    fontSize: 12,
    fontWeight: "600",
  },
  nameInput: {
    marginTop: 14,
    width: "70%",
    backgroundColor: "#26090f",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginHorizontal: 15,
    marginBottom: 10,
  },
  emptyText: {
    color: "#aaa",
    fontStyle: "italic",
    marginHorizontal: 15,
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#26090f",
    marginHorizontal: 15,
    marginBottom: 12,
    borderRadius: 12,
    overflow: "hidden",
  },
  cardImage: {
    width: 90,
    height: 110,
    resizeMode: "cover",
  },
  cardInfo: {
    flex: 1,
    padding: 10,
    justifyContent: "center",
  },
  cardTitle: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 4,
  },
  cardRating: {
    color: "#f5a623",
    fontSize: 15,
    marginBottom: 4,
  },
  cardReview: {
    color: "#ddd",
    fontSize: 12,
    marginBottom: 8,
  },
  deleteButton: {
    alignSelf: "flex-start",
    backgroundColor: "#8b1e2b",
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  deleteButtonText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
});