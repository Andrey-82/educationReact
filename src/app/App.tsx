import { Provider } from "react-redux";
import { store } from "./store/store.ts";
import { Outlet } from "react-router";
import "./App.css";

function App() {
  return (
    <Provider store={store}>
      <Outlet />
    </Provider>
  );
}

export default App;
