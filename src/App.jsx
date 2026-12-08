import './App.css'
import { produkt } from './dane.js'
import Header from './components/Header.jsx';
import ListaOgloszen from './components/ListaOgloszen.jsx';

function App() {
    return (
        <div className="container py-4 text-center">
            <Header/>

            <ListaOgloszen ogloszenia={produkt}/>
            
            
        
        </div>
        
    );

}
export default App;
