import SidebarArticle from '../components/SidebarArticle';
import GalleryFrame from '../components/GalleryFrame';
import Advert from '../components/Advert';

import {
  nextChapter, homeStory, galleries,
  adsAfterNextChapter, adsAfterSlideshows, adsAfterHome,
} from '../data/spinoffsContent';

// Shows every advert in one of the lists from spinoffsContent.js
function AdList(props) {
  return props.ads.map((ad, index) => (
    <Advert key={index} src={ad.src} mediaType={ad.mediaType} label={ad.label} />
  ));
}

function SpinOffs() {
  return (
    <div className="container page-container">

      {/* Page heading */}
      <div className="row mb-4">
        <div className="col-12">
          <h2 className="page-heading">SpinOffs</h2>
          <p className="page-subheading">
            What we have all been upto in our subgroups and as a collective.
          </p>
        </div>
      </div>

      {/* ——— THREE COLUMNS: an article on each side, framed slideshows down the middle ———
          Each column is only as tall as its own content, and on a phone they stack in this order. */}
      <div className="row g-4">

        {/* ——— LEFT: the book club ——— */}
        <div className="col-12 col-lg-4 d-flex flex-column gap-3 align-self-start">
          <SidebarArticle article={nextChapter} />
          <AdList ads={adsAfterNextChapter} />
        </div>

        {/* ——— MIDDLE: three framed slideshows, like the big pictures on a gallery wall ——— */}
        <div className="col-12 col-lg-4 d-flex flex-column gap-3 align-self-start">
          {galleries.map(gallery => (
            <GalleryFrame key={gallery.title} title={gallery.title} slides={gallery.slides} />
          ))}
          <AdList ads={adsAfterSlideshows} />
        </div>

        {/* ——— RIGHT: Home, where is home? and the advert ——— */}
        <div className="col-12 col-lg-4 d-flex flex-column gap-3 align-self-start">
          <SidebarArticle article={homeStory} />
          <AdList ads={adsAfterHome} />
        </div>

      </div>
    </div>
  );
}

export default SpinOffs;
