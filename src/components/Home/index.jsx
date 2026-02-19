import Navbar from "../Navbar";
import "./index.css";

const Home = () => {
  return (
    <div>
      <Navbar />
      <div className="home-container">
        <h1>Welcome to Resume ATS Analyzer</h1>
        <p>Your dashboard will appear here.</p>
      </div>
    </div>
  );
};

export default Home;
