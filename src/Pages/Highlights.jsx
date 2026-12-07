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
    <Advert key={index} src={ad.src} mediaType={ad.mediaType} />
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
            A Rotary story to inspire us, a reminder of where it all began, and special
            mention of those who went out of their way to make it all happen.
          </p>
        </div>
      </div>

      {/* ——— THREE COLUMNS ———
          On phones the order is: the Rotary story, then the right column (so the reminder
          follows the stories), then the left column.
          Each column is only as tall as its own content, so spare room beside a long story
          is plain page background rather than an empty box. */}
      <div className="row g-4">

        {/* ——— LEFT: Ian Update, class visit slideshow, Shout Outs, advert ——— */}
        <div className="col-12 col-lg-3 order-3 order-lg-1 d-flex flex-column gap-3 align-self-start">

          <div className="panel panel-warm">
            <h5 className="panel-title">{ianUpdate.title}</h5>
            {ianUpdate.paragraphs.map((text, index) => (
              <p key={index} className="panel-text">{formatText(text)}</p>
            ))}
          </div>

          <div className="panel panel-warm">
            <h5 className="panel-title">Class Visit to Ian’s Home</h5>
            <Slideshow slides={visitSlides} />
          </div>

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

          <AdList ads={adsAfterShoutOuts} />

        </div>

        {/* ——— MIDDLE: the Rotary story ——— */}
        <div className="col-12 col-lg-6 order-1 order-lg-2 d-flex flex-column gap-3 align-self-start">
          <FeatureArticle article={rotaryStory} />
        </div>

        {/* ——— RIGHT: Nathan's article, advert, the school reminder, advert ——— */}
        <div className="col-12 col-lg-3 order-2 order-lg-3 d-flex flex-column gap-3 align-self-start">
          <SidebarArticle article={reconnecting} />
          <AdList ads={adsAfterNathan} />
          <SupportCallout data={supportCallout} />
          <AdList ads={adsAfterReminder} />
        </div>

      </div>
    </div>
  );
}

export default Highlights;
