import { useState } from 'react';
import {
  Alert,
  Button,
  FlatList,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Step 7: hardcoded array of five favorite foods
const FOODS = ['Adobo', 'Sinigang', 'Lechon', 'Halo-halo', 'Pancit'];

export default function App() {
  // Step 1: name text input, controlled with useState
  const [name, setName] = useState('');
  // Step 2: age text input (numeric keyboard)
  const [age, setAge] = useState('');
  // Step 3: counter state
  const [count, setCount] = useState(0);
  // Step 5: dark mode toggle state
  const [darkMode, setDarkMode] = useState(false);

  // Step 6: show a native alert dialog with title, message, and OK button
  const showAlert = () => {
    Alert.alert('Hello!', 'You pressed the alert button.', [
      { text: 'OK' },
    ]);
  };

  // Step 7: render one food row for the FlatList
  const renderFood = ({ item, index }) => (
    <View style={[styles.foodRow, darkMode && styles.foodRowDark]}>
      <Text style={[styles.foodText, darkMode && styles.foodTextDark]}>
        {index + 1}. {item}
      </Text>
    </View>
  );

  // Hint from the lab: FlatList is scrollable, so all other components go
  // inside ListHeaderComponent instead of a ScrollView. The whole screen
  // then scrolls as one list and no "virtualized lists inside ScrollView"
  // warning appears.
  const header = (
    <View>
      <Text style={[styles.title, darkMode && styles.textDark]}>Input Lab</Text>

      {/* Step 1: TextInput for name + greeting below it */}
      <Text style={[styles.label, darkMode && styles.textDark]}>Your Name</Text>
      <TextInput
        style={[styles.input, darkMode && styles.inputDark]}
        value={name}
        onChangeText={setName}
        placeholder="Enter your name"
        placeholderTextColor="#9e9e9e"
      />
      <Text style={[styles.greeting, darkMode && styles.textDark]}>
        Hello, {name}!
      </Text>

      {/* Step 2: TextInput for age with placeholder + numeric keyboard */}
      <Text style={[styles.label, darkMode && styles.textDark]}>
        Age (numeric keyboard)
      </Text>
      <TextInput
        style={[styles.input, darkMode && styles.inputDark]}
        value={age}
        onChangeText={setAge}
        placeholder="e.g. 19"
        keyboardType="numeric"
        placeholderTextColor="#9e9e9e"
      />

      {/* Step 3: Counter using the built-in Button */}
      <Text style={[styles.label, darkMode && styles.textDark]}>Counter</Text>
      <View style={styles.counterRow}>
        <Button title="-" color="#333333" onPress={() => setCount(count - 1)} />
        <Text style={[styles.count, darkMode && styles.textDark]}>{count}</Text>
        <Button title="+" color="#333333" onPress={() => setCount(count + 1)} />
      </View>

      {/* Step 4: Pressable custom button — background changes while pressed.
          Tapping it resets the counter to 0. */}
      <Pressable
        style={({ pressed }) => [
          styles.pressableButton,
          { backgroundColor: pressed ? '#555555' : '#333333' },
        ]}
        onPress={() => setCount(0)}
      >
        <Text style={styles.pressableText}>Reset counter (Pressable)</Text>
      </Pressable>

      {/* Step 5: Switch toggles Dark Mode (changes background + text color) */}
      <View style={styles.switchRow}>
        <Text style={[styles.label, darkMode && styles.textDark]}>Dark Mode</Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>

      {/* Step 6: Button that calls Alert.alert() */}
      <Pressable style={styles.pressableButton} onPress={showAlert}>
        <Text style={styles.pressableText}>SHOW ALERT</Text>
      </Pressable>

      <Text style={[styles.sectionTitle, darkMode && styles.textDark]}>
        Favorite Foods
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, darkMode && styles.containerDark]}>
      <FlatList
        data={FOODS}
        renderItem={renderFood}
        keyExtractor={(item) => item}
        ListHeaderComponent={header}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  containerDark: {
    backgroundColor: '#000000',
  },
  listContent: {
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    marginTop: 8,
    marginBottom: 4,
  },
  textDark: {
    color: '#ffffff',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 6,
    padding: 10,
    fontSize: 16,
    marginBottom: 8,
    color: '#000000',
  },
  inputDark: {
    borderColor: '#555555',
    backgroundColor: '#1a1a1a',
    color: '#ffffff',
  },
  greeting: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  count: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  pressableButton: {
    backgroundColor: '#333333',
    borderRadius: 6,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  pressableText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 8,
  },
  foodRow: {
    backgroundColor: '#f2f2f2',
    borderRadius: 6,
    padding: 12,
    marginBottom: 8,
  },
  foodRowDark: {
    backgroundColor: '#1f1f1f',
  },
  foodText: {
    fontSize: 16,
  },
  foodTextDark: {
    color: '#ffffff',
  },
});
