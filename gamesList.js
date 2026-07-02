import React from "react";
import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import Navbar from "../components/Navbar";
import BannerCarousel from "../components/Bannercarousel";
import { gamesList } from "../data/gamesList";

const { width } = Dimensions.get("window");
const CARD_GAP = 12;
const CARD_WIDTH = (width - CARD_GAP * 3) / 2; // 2 colunas com espaçamento igual

// Slides que aparecem passando sozinhos no topo da Home.
const bannerSlides = [
  {
    title: "GTA VI",
    text: "Preparados para o melhor jogo da década?",
    image: "https://cdng.europosters.eu/pod_public/1300/271437.jpg",
  },
  {
    title: "Devil May Cry 6",
    text: "Devil may cry 6 existe mesmo?",
    image:
      "https://i.ytimg.com/vi/gvgnF7velHg/maxresdefault.jpg",
  },
  {
    title: "Red Dead Redemption 2",
    text: "Um homem e seus arrependimentos.",
    image:
      "https://i.ytimg.com/vi/UbRHOt4EAoY/maxresdefault.jpg",
  },
  {
    title: "Tomb Raider: Legacy of Atlantis",
    text: "Ela retorna novamente",
    image:
      "https://image.api.playstation.com/vulcan/ap/rnd/202605/1817/771217e22a1d0697bc99d28ece0715e4cedb40a2b3561f78.png",
  },
];

// Só os 4 primeiros do catálogo, pra seção "mais bem avaliados" da Home.
const featuredGames = gamesList.slice(0, 4);

export default function Home({ navigation }) {
  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.containerContent}
      ListHeaderComponent={
        <>
          <Navbar navigation={navigation} />

          <BannerCarousel
            slides={bannerSlides}
            onPressCta={() => navigation.navigate("Games")}
          />

          <Text style={styles.sectionTitle}>Jogos mais bem avaliados</Text>
        </>
      }
      data={featuredGames}
      keyExtractor={(item) => item.id}
      numColumns={2}
      columnWrapperStyle={styles.row}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate("Games")}
        >
          <Image source={{ uri: item.image }} style={styles.cardImage} />
          <Text style={styles.cardTitle} numberOfLines={1}>
            {item.title}
          </Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#150408",
  },
  containerContent: {
    paddingBottom: 30,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "800",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    color: "#fff",
    marginHorizontal: CARD_GAP,
    marginTop: 22,
    marginBottom: 14,
  },
  row: {
    paddingHorizontal: CARD_GAP,
    justifyContent: "space-between",
  },
  card: {
    width: CARD_WIDTH,
    marginBottom: CARD_GAP,
  },
  cardImage: {
    width: "100%",
    height: CARD_WIDTH * 1.35,
    borderRadius: 8,
    resizeMode: "cover",
    backgroundColor: "#26090f",
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#fff",
    marginTop: 6,
  },
});