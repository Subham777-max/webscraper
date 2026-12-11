import Navbar from "../global/components/Navbar.jsx";
import HomePage from "../features/scraper/pages/HomePage.jsx";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 text-neutral-950">
      <Navbar />
      <main className="flex-1">
        <HomePage />
      </main>
    </div>
  );
}

export default App;
