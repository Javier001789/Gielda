import KartaOgloszenia from './KartaOgloszenia.jsx';

 function ListaOgloszen(props) {
return(
    <div className='row'>
{props.ogloszenia.map((ogloszenie) => (
    <div className="col-12 col-md-6 col-lg-4" key={ogloszenie.id}> 
   <KartaOgloszenia ogloszenie={ogloszenie}/> 
    </div>
))}
    </div>
)

 }


 export default ListaOgloszen