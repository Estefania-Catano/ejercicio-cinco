import ComponenteUno from "./components/ComponenteUno";
import ComponenteDos from "./components/ComponenteDos";
import ComponenteTres from "./components/ComponenteTres";
import "./App.css";

function App() {
  return (
    <div className="layout">
      <ComponenteUno />

      <div className="right">
        <ComponenteDos />

        <div className="cards">
          <ComponenteTres />
          <ComponenteTres />
          <ComponenteTres />
        </div>
      </div>
    </div>
  );
}

export default App;