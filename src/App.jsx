import { data } from "./data";
import { Bars } from "./components/Bars";
import './App.css';

function App() {
    return (
        <div className="barchart">
            <h1>Escape artists</h1>
            <p>Number of laboratory-acquired infections, 1970-2021</p>
            <Bars data={data} />
            <p>Sources: Laboratory-Acquired Infection Database; American Biological Safety Association</p>
            <p>The Economist</p>
        </div>
    );
}

export default App