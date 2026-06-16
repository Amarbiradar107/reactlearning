
import '../styles.css';

export default function MovieCard({movie}) {

    const errorHandeling = (e)=>{
            e.target.src = 'images/default.jpg'
    }

    function getrating(rateing){
        if (rateing >= 8) return "rating-good"
        
        if (rateing >=5 && rateing <8){
            return "rating-ok"
        }
        return "rating-bad"
    }

    return (<div>
        <div key={movie.id} className='movie-card'>
            <img src={`images/${movie.image}`} alt={movie.title} onError={errorHandeling} />
            <div className='movie-card-info'>
                <h3 className='movie-card-title'> {movie.title}</h3>
                <p className='movie-card-genere'>{movie.genre}</p>
                <p className={`movie-card-rating ${getrating(movie.rating)}`}>
                {movie.rating}</p>
            </div>
        </div>
    </div>)
}