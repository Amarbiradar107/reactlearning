import logo from './logo.svg';
import './App.css';
import './styles.css'
import Header from './components/Header';
import Footer from './components/Fotter';
import MoviesGrids from './components/MoviesGrids';
function App() {
  return (
    <div className="App">
      <div className='container'>
        <Header />
      </div>
        <MoviesGrids></MoviesGrids>
      <div>
        <Footer></Footer>
      </div>
    </div>
  );
}

export default App;
