import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AddExpenseScreen from "../screens/AddExpenseScreen";
import HomeScreen from "../screens/HomeScreen";
import { RootStackParamList } from "../types/navigation";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} options={{headerShown:false}} />
      <Stack.Screen 
        name="AddExpense" 
        component={AddExpenseScreen}  
        options={{
          title: "New Expense",
          headerStyle: { backgroundColor: "#F8FAFC" },
          headerShadowVisible: false,
          headerTintColor: "#0F172A",
          headerTitleStyle: { fontWeight: "700", fontSize: 16 }
        }} 
      />
    </Stack.Navigator>
  );
}
