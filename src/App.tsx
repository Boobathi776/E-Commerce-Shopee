import { Provider } from "react-redux";
import "./App.css";
import { store } from "./store/store";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes/LayoutRoutes";

function App() {
  return (
    <>
        <Provider store={store}>
          <RouterProvider router={router}/>
        </Provider>
    </>
  );
}

export default App;
