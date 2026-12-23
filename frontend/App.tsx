
import { NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./src/navigation/index";
import { ExpenseProvider } from "./src/store/ExpenseContext";

export default function App() {
  return (
    <ExpenseProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </ExpenseProvider>
  );
}