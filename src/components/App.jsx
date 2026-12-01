import './App.css'
import { produkt } from '../dane.js'
import Header from './Header.jsx';

function App() {
    return (
        <div className="container py-4 text-center">
            <Header/>
            
            <h1>{produkt.id}</h1>
            <p>{produkt.tytul}</p>
            <p>{produkt.przedmiot}</p>
            <p>{produkt.klasa}</p>
            <p>{produkt.cena}</p>
            <p>{produkt.stan}</p>
            <p>{produkt.sprzedane ? "Sprzedane" : "Dostępne"}</p>
        </div>

    )

}
export default App;
