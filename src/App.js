import Navbar from './components/navbar.jsx';
import Carousel from './components/carousel.jsx';

function App() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      border: '2px solid #555555',
      boxSizing: 'border-box'
    }}>
      <Navbar/>
      <Carousel/>
    </div>
  );
}

export default App;
