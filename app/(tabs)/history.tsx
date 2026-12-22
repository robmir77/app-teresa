import { useFocusEffect } from "expo-router";
import {
    collection,
    deleteDoc,
    doc,
    getDocs,
} from "firebase/firestore";
import { useCallback, useState } from "react";

import {
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { LineChart } from "react-native-chart-kit";
import { db } from "../../firebaseConfig";

const screenWidth = Dimensions.get("window").width;

export default function HistoryScreen() {
  const [workouts, setWorkouts] = useState<any[]>([]);

  const loadWorkouts = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "workouts"));

      const data: any[] = [];

      querySnapshot.forEach((doc) => {
        data.push({
          id: doc.id,
          ...doc.data(),
        });
      });

      setWorkouts(data);
    } catch (error) {
      console.log(error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadWorkouts();
    }, [])
  );
const percentages = workouts.map((w) =>
  Number(w.percentage || 0)
);

const averagePercentage =
  percentages.length > 0
    ? (
        percentages.reduce((a, b) => a + b, 0) /
        percentages.length
      ).toFixed(1)
    : 0;

const bestWorkout =
  percentages.length > 0
    ? Math.max(...percentages)
    : 0;

const worstWorkout =
  percentages.length > 0
    ? Math.min(...percentages)
    : 0;

const average1P =
  workouts.length > 0
    ? (
        workouts.reduce((sum, w) => {
          const total = w.made1 + w.missed1;

          return sum + (total === 0 ? 0 : (w.made1 / total) * 100);
        }, 0) / workouts.length
      ).toFixed(1)
    : 0;

const average2P =
  workouts.length > 0
    ? (
        workouts.reduce((sum, w) => {
          const total = w.made2 + w.missed2;

          return sum + (total === 0 ? 0 : (w.made2 / total) * 100);
        }, 0) / workouts.length
      ).toFixed(1)
    : 0;

const average3P =
  workouts.length > 0
    ? (
        workouts.reduce((sum, w) => {
          const total = w.made3 + w.missed3;

          return sum + (total === 0 ? 0 : (w.made3 / total) * 100);
        }, 0) / workouts.length
      ).toFixed(1)
    : 0;

const trend =
  percentages.length >= 2
    ? percentages[percentages.length - 1] >
      percentages[0]
      ? "📈 Miglioramento"
      : "📉 Peggioramento"
    : "➖ Non disponibile";


    const resetHistory = async () => {
  try {
    const querySnapshot = await getDocs(
      collection(db, "workouts")
    );

    const deletions = querySnapshot.docs.map((document) =>
      deleteDoc(doc(db, "workouts", document.id))
    );

    await Promise.all(deletions);

    setWorkouts([]);

    alert("Storico eliminato!");
  } catch (error) {
    console.log(error);
    alert("Errore eliminazione");
  }
};

const chartData = {
  labels: workouts.map((_, index) => `A${index + 1}`),

  datasets: [
    {
      data: workouts.map((w) =>
        w.made2 + w.missed2 === 0
          ? 0
          : (w.made2 / (w.made2 + w.missed2)) * 100
      ),
    },
  ],
};

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>STORICO ALLENAMENTI</Text>
      
<View style={styles.analyticsCard}>
  <Text style={styles.analyticsTitle}>ANALYTICS NBA STYLE</Text>

  <Text style={styles.analyticsText}>
    Media Totale: {averagePercentage}%
  </Text>

  <Text style={styles.analyticsText}>
    Miglior Allenamento: {bestWorkout}%
  </Text>

  <Text style={styles.analyticsText}>
    Peggior Allenamento: {worstWorkout}%
  </Text>

  <Text style={styles.analyticsText}>
    Media Tiri Liberi: {average1P}%
  </Text>

  <Text style={styles.analyticsText}>
    Media 2 Punti: {average2P}%
  </Text>

  <Text style={styles.analyticsText}>
    Media 3 Punti: {average3P}%
  </Text>

  <Text style={styles.analyticsText}>
    Trend: {trend}
  </Text>
</View>


<View style={styles.resetContainer}>
  <Text style={styles.resetButton} onPress={resetHistory}>
    RESET STORICO
  </Text>
</View>

      {workouts.length > 0 && (
        <LineChart
  data={chartData}
  width={screenWidth - 40}
  height={220}
  bezier
  yAxisSuffix="%"
         chartConfig={{
  backgroundColor: "#121212",
  backgroundGradientFrom: "#1e1e1e",
  backgroundGradientTo: "#1e1e1e",
  decimalPlaces: 0,
  color: () => "#ff8c00",
  labelColor: () => "#ffffff",
  
} }
          style={{
            borderRadius: 16,
            marginBottom: 20,
          }}
        />
      )}

      {workouts.map((workout) => (
        <View key={workout.id} style={styles.card}>
          <Text style={styles.text}>
            Percentuale: {workout.percentage}%
          </Text>

          <Text style={styles.text}>
            Canestri: {workout.totalMade}
          </Text>

          <Text style={styles.text}>
            Tiri Totali: {workout.totalShots}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({

    resetContainer: {
  alignItems: "center",
  marginBottom: 20,
},

resetButton: {
  backgroundColor: "#ff3b30",
  color: "white",
  paddingVertical: 12,
  paddingHorizontal: 25,
  borderRadius: 12,
  fontSize: 18,
  fontWeight: "bold",
},

    analyticsCard: {
  backgroundColor: "#1e1e1e",
  padding: 20,
  borderRadius: 20,
  marginBottom: 20,
},

analyticsTitle: {
  color: "#ff8c00",
  fontSize: 22,
  fontWeight: "bold",
  marginBottom: 15,
},

analyticsText: {
  color: "white",
  fontSize: 18,
  marginBottom: 8,
},
  container: {
    padding: 20,
    backgroundColor: "#121212",
    flexGrow: 1,
  },

  title: {
    color: "#ff8c00",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    marginTop: 40,
    textAlign: "center",
  },

  card: {
    backgroundColor: "#1e1e1e",
    padding: 20,
    borderRadius: 20,
    marginBottom: 15,
  },

  text: {
    color: "white",
    fontSize: 18,
    marginBottom: 5,
  },
});