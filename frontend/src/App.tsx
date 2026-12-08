import React from 'react';
import './App.css';
import MusicApp from './component/MusicApp';
import Header from './component/Header';
import MainContent from './component/MainContent';
import Sidebar from './component/SideBar';
import Footer from './component/Footer';
// HashRouter: GitHub Pages can't rewrite deep links like /Music_web/genres to index.html.
import { HashRouter as Router } from 'react-router-dom';
import Player from './component/PlayerTest';


function App() {
  return (
    <div>
      <Router>
      
      <Header />
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <MainContent />
            {/* <Player /> */}
          </div>
        </div>
      </div>
      {/* <Footer /> */}
      </Router>
    </div>
  );
}

export default App;
