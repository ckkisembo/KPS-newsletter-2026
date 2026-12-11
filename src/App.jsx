import React, { useState } from "react";
import pages from "./data/pages";

import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

import Editorial from "./Pages/Editorial";
import Highlights from "./Pages/Highlights";
import SpinOffs from "./Pages/SpinOffs";
import LifeStyle from "./Pages/LifeStyle";
import Tributes from "./Pages/Tributes";
import Awards from "./Pages/Awards";
import GlobalFootprints from './Pages/GlobalFootprints';

function App() {

    const [currentPage, setCurrentPage] = useState("Editorial");

    function renderPage() {
        if (currentPage === "Editorial") return <Editorial onNavigate={setCurrentPage}/>;
        if (currentPage === "Highlights") return <Highlights />;
        if (currentPage === "SpinOffs") return <SpinOffs />;
        if (currentPage === "LifeStyle") return <LifeStyle />;
        if (currentPage === "Tributes") return <Tributes />;
        if (currentPage === "Awards") return <Awards />;
        if (currentPage === 'GlobalFootprints') return <GlobalFootprints currentPage={ currentPage }/>;
    }

    return (
        <>
            <NavBar
                pages={pages}
                currentPage={currentPage}
                onNavigate={setCurrentPage}
            />

            <main>
                {renderPage()}
            </main>
            
            <Footer 
                pages={pages}
                currentPage={currentPage}
                onNavigate={setCurrentPage}
            />            
        </>
    )
}

export default App;