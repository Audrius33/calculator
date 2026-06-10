import "./styles/reset.scss";
import "./styles/app.scss";
import Calculator from "./components/Calculator.jsx";

function App() {
  return <div className="app">{<Calculator />}</div>;
}

export default App;
