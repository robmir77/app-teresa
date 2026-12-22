import { addDoc, collection } from "firebase/firestore";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { db } from "../../firebaseConfig";
/../firebaseConfig";
export default function HomeScreen() {
  const [made1, setMade1] = useState(0);
const [missed1, setMissed1] = useState(0);
  const [made2, setMade2] = useState(0);
  const [missed2, setMissed2] = useState(0);
  const [made3, setMade3] = useState(0);
  const [missed3, setMissed3] = useState(0);
const saveWorkout = async () => {
  try {const user = await ensureAnonymousAuth();
    await addDoc(collection(db, "workouts"), {
      uid: user.uid,
      made1,
      missed1,
      made2,
      missed2,
      made3,
      missed3,
      totalShots,
      totalMade,
      percentage: percentage.toFixed(1),
      createdAt: new Date(),
    });

    alert("Allenamento salvato!");
  } catch (error) {
    console.log(error);
    alert("Errore salvataggio");
  }
};

  const totalShots =
  made1 + missed1 +
  made2 + missed2 +
  made3 + missed3;
  const totalMade = made1 + made2 + made3;

  const percentage = totalShots === 0 ? 0 : (totalMade / totalShots) * 100;
  const triplePercentage =
    made3 + missed3 === 0 ? 0 : (made3 / (made3 + missed3)) * 100;

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>ALLENAMENTO</Text>

      <View style={styles.statsBox}>
        <Text style={styles.statsText}>Tiri Totali: {totalShots}</Text>

<Text style={styles.statsText}>
  Canestri: {totalMade}
</Text>

<Text style={styles.statsText}>
  Errori: {totalShots - totalMade}
</Text>

<Text style={styles.statsText}>
  Percentuale: {percentage.toFixed(1)}%
</Text>

<Text style={styles.statsText}>
  Triple: {made3}/{made3 + missed3} ({triplePercentage.toFixed(1)}%)
</Text>
        <Text>Canestri: {totalMade}</Text>
        <Text>Errori: {totalShots - totalMade}</Text>
        <Text>Percentuale: {percentage.toFixed(1)}%</Text>
        <Text>Triple: {made3}/{made3 + missed3} ({triplePercentage.toFixed(1)}%)</Text>
      </View>

<Pressable style={styles.button} onPress={() => setMade1(made1 + 1)}>
  <Text style={styles.buttonText}>+1 TIRO LIBERO</Text>
</Pressable>

<Pressable style={styles.buttonRed} onPress={() => setMissed1(missed1 + 1)}>
  <Text style={styles.buttonText}>-1 ERRORE</Text>
</Pressable>

      <Pressable style={styles.button} onPress={() => setMade2(made2 + 1)}>
        <Text style={styles.buttonText}>+2 CANESTRO</Text>
      </Pressable>

      <Pressable style={styles.buttonRed} onPress={() => setMissed2(missed2 + 1)}>
        <Text style={styles.buttonText}>-2 ERRORE</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={() => setMade3(made3 + 1)}>
        <Text style={styles.buttonText}>+3 CANESTRO</Text>
      </Pressable>

      <Pressable style={styles.buttonRed} onPress={() => setMissed3(missed3 + 1)}>
        <Text style={styles.buttonText}>-3 ERRORE</Text>
      </Pressable>

<Pressable style={styles.button} onPress={saveWorkout}>
  <Text style={styles.buttonText}>SALVA ALLENAMENTO</Text>
</Pressable>

      <Pressable
        style={styles.reset}
        onPress={() => {
          setMade1(0);
setMissed1(0);
          setMade2(0);
          setMissed2(0);
          setMade3(0);
          setMissed3(0);
        }}
      >
        <Text style={styles.buttonText}>RESET</Text>
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#121212",
    padding: 20,
    gap: 15,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#ff8c00",
    textAlign: "center",
    marginTop: 40,
    marginBottom: 20,
  },

  statsBox: {
    backgroundColor: "#1e1e1e",
    padding: 20,
    borderRadius: 20,
    marginBottom: 10,
  },

  statsText: {
    color: "white",
    fontSize: 20,
    marginBottom: 8,
    fontWeight: "600",
  },

  button: {
    backgroundColor: "#16a34a",
    paddingVertical: 20,
    borderRadius: 18,
    alignItems: "center",
  },

  buttonRed: {
    backgroundColor: "#dc2626",
    paddingVertical: 20,
    borderRadius: 18,
    alignItems: "center",
  },

  reset: {
    backgroundColor: "#444",
    paddingVertical: 20,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },
});