import React,{useState,useEffect} from 'react';
import '../styles.css';
import MovieCard from './MovieCard';
export default function MoviesGrids(){

    const [movies,setMovies]=useState([]);
    const [searchmovie,setserachmovie]=useState("")
    const [genre,setgenre]=useState("All Genre")
    const [rating,setrating]=useState("All")


    useEffect(()=>{
            fetch("movies.json")
            .then(response => response.json())
            .then(data=>setMovies(data))

    },[]);

    const serchmovies = (e)=>{
        setserachmovie(e.target.value)
    }
    const serchgenre = (e)=>{
        setgenre(e.target.value)
    }

    const serchrating = (e)=>{
        setrating(e.target.value)
    }

    function matchgenre(movie,genre){
        return genre === "All Genre" || movie.genre.toLowerCase() === genre.toLowerCase()

    }

    function matchgener_movie(movie,searchmovie){
        return movie.title.toLowerCase().includes(searchmovie.toLowerCase())
    }

    function Match_rating(movie,rating){
        
        switch (rating) {
            case "All":
                return true
            case "Good":
                return movie.rating > 8 
            case "Ok":
                return movie.rating>5 && movie.rating<8
            case "Bad":
                return movie.rating <5       
            default:
                break;
        }
    }

    const filtermovie = movies.filter(movie =>
        // movie.title.toLowerCase().includes(searchmovie.toLowerCase())
        matchgenre(movie,genre) && Match_rating(movie,rating)  && matchgener_movie(movie,searchmovie)
    )

    return (

        <div>
            <div>
                <input type="text" placeholder='Type Moviesss' className='search-input' value={searchmovie} onChange={serchmovies}/>   

                <div className='filter-bar'>

                    <div className='filter-slot'>
                        <label>Genre</label>
                        <select className='filter-dropdown' value={genre} onChange={serchgenre}>
                            <option>All Genre</option>
                            <option>Action</option>
                            <option>Drama</option>
                            <option>Fantasy</option>
                            <option>Horror</option>
                        </select>
                    </div>

                    <div className='filter-slot' value={rating} onChange={serchrating}>
                        <label>rateing</label>
                        <select className='filter-dropdown'>
                            <option>All</option>
                            <option>Good</option>
                            <option>Ok</option>
                            <option>Bad</option>
                            
                        </select>
                    </div>
                </div>

                
            </div>    
            <div className='movies-grid'>
                {
                    filtermovie.map(movie => (
                        <MovieCard movie={movie} key={movie.id}></MovieCard>
                    ))
                }
            </div>

        </div>

    )
}