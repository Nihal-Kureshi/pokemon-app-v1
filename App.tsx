import { Provider } from "react-redux";
import { store } from "./src/store/store";
import AppNavigator from "./src/navigation/AppNavigator";
import { FilterProvider } from "./src/context/FilterContext";

export default function App() {
  return (
    <Provider store={store}>
      <FilterProvider>
        <AppNavigator />
      </FilterProvider>
    </Provider>
  );
}
