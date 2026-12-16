import ClassifiedAd from '../components/ClassifiedAd';
import FeatureArticle from '../components/FeatureArticle';
import SidebarArticle from '../components/SidebarArticle';
import SupportCallout from '../components/SupportCallout';
import Slideshow from '../components/Slideshow';
import Advert from '../components/Advert';
import { formatText } from '../utils/formatText';

import { rotaryStory, supportCallout, reconnecting, ianUpdate, shoutOuts } from '../data/highlights';
import { visitSlides, adsAfterNathan, adsAfterReminder, adsAfterShoutOuts } from '../data/highlightsMedia';

// Shows every advert in one of the lists from highlightsMedia.js
function AdList(props) {
  return props.ads.map((ad, index) => (
    <Advert key={index} src={ad.src} mediaType={ad.mediaType} label={ad.label} />
  ));
}

function Highlights() {
  return (
    <div className="container page-container">

      {/* Page heading */}
      <div className="row mb-4">
        <div className="col-12">
          <h2 className="page-heading">2026 Highlights</h2>
          <p className="page-subheading">
            A visit with Ian, Anthony's Rotary story to inspire us, Nathan reminds where it all began, and special
            mention of those who went the extra mile this year.
          </p>
        </div>
      </div>

      {/* ——— TOP BANNER: Ian Update and the class visit slideshow, side by side ——— */}
      <div className="row g-4 mb-4">
        <div className="col-12 col-lg-7">
          <div className="panel panel-warm h-100">
            <h5 className="panel-title">{ianUpdate.title}</h5>
            {ianUpdate.paragraphs.map((text, index) => (
              <p key={index} className="panel-text">{formatText(text)}</p>
            ))}
          </div>
        </div>
        <div className="col-12 col-lg-5">
          <div className="panel panel-warm h-100">
            <Slideshow slides={visitSlides} />
          </div>
        </div>
      </div>

      <div className="row g-4">        

        {/* ——— LEFT: Shout Outs, classified ad, adverts ——— */}
        <div className="col-12 col-lg-3 order-3 order-lg-1 d-flex flex-column gap-3 align-self-start">
          <AdList ads={adsAfterNathan} />

          <div className="panel panel-warm">
            <h5 className="panel-title">✨ Shout Outs</h5>
            <p className="panel-text fst-italic">
              Special mentions of those who stepped up and gave of themselves this year.
            </p>
            {shoutOuts.map((item, index) => (
              <div key={index} className="shoutout-card">
                <div className="shoutout-name">⭐ {item.name}</div>
                <div className="shoutout-note">{item.note}</div>
              </div>
            ))}
          </div>          

          <ClassifiedAd 
            name="Janet"            
          />

          <AdList ads={adsAfterShoutOuts} />

          {/* The Marare ad now sits at the bottom of this column */}
          <AdList ads={adsAfterReminder} />          

        </div>

        {/* ——— MIDDLE: the Rotary story ——— */}
        <div className="col-12 col-lg-6 order-1 order-lg-2 d-flex flex-column gap-3 align-self-start">
          <FeatureArticle article={rotaryStory} shortPhotos />
        </div>

        {/* ——— RIGHT: Keep supporting our school, then Reconnecting Across Decades, advert ——— */}
        <div className="col-12 col-lg-3 order-2 order-lg-3 d-flex flex-column gap-3 align-self-start">
          <SupportCallout data={supportCallout} />
          <SidebarArticle article={reconnecting} />          
        </div>

      </div>
    </div>
  );
}

export default Highlights;