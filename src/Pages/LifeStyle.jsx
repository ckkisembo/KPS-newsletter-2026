import React from 'react';
import Advert from '../components/Advert.jsx';
import FeatureArticle from '../components/FeatureArticle.jsx';
import ArticleTabs from '../components/ArticleTabs';
import Spotlight from '../components/Spotlight';
import SpotlightPhotos from '../components/SpotlightPhotos';

import navigatingLife from '../data/navigatingLife.js';
import spotlight from '../data/spotlight';
import { articles, author } from '../data/articles';

function LifeStyle() {
  return (
    <div className="container page-container">

      {/* Page heading */}
      <div className="row mb-4">
        <div className="col-12">
          <h2 className="page-heading">LifeStyle</h2>
          <p className="page-subheading">
            
          </p>
        </div>
      </div>

      {/* ——— TOP SECTION: three outer columns ——— */}
      <div className="row g-3 mb-4">
        <div className="col-12">
          <FeatureArticle article={navigatingLife} />
        </div>
      </div>        

      {/* ——— BOTTOM SECTION ——— */}
      <div className="row g-3">        
        <div className="col-12 col-lg-3">
          <SpotlightPhotos data={spotlight} />
        </div>
        <div className="col-12 col-lg-3">
          <Spotlight data={spotlight} />          
        </div>        
        <div className="col-12 col-lg-6">
          <ArticleTabs articles={articles} author={author} />
        </div>
      </div>
    </div>
  );
}

export default LifeStyle;