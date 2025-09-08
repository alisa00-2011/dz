import './App.css';
import Button from './components/Button/Button';

function App() {
 
	return (
		<>
			<h1>Поиск</h1>
			<p className='text'>Введите название фильма, сериала или мультфильма для поиска и<br></br> добавления в избранное.</p>
			<Button>
				Искать
			</Button>
		</>
	);
};

export default App;
