import AwardTile from '../components/AwardTile';
import Advert from '../components/Advert';

import { featuredAwards, slideshowAwards } from '../data/awards';
import { awardsIntro } from '../data/awardsPage';
import { sideAds, wallAds } from '../data/awardsAds';

// Every award on one page: the featured ones first, then all the others
const allAwards = [...featuredAwards, ...slideshowAwards];

// The wall is the awards with the adverts slipped in after the awards chosen in awardsAds.js
const wallItems = [];
allAwards.forEach((award, index) => {
  wallItems.push({ kind: 'award', key: `award-${award.id}`, award, featured: index < featuredAwards.length });
  wallAds.forEach((ad, adIndex) => {
    if (ad.after === index + 1) wallItems.push({ kind: 'ad', key: `ad-${adIndex}`, ad });
  });
});
// an advert numbered beyond the last award simply goes at the end
wallAds.forEach((ad, adIndex) => {
  if (ad.after > allAwards.length) wallItems.push({ kind: 'ad', key: `ad-${adIndex}`, ad });
});

function Awards() {
  return (
    <div className="container page-container">

      {/* ——— Introduction (left) and an advert (right) ——— */}
      <div className="row g-3 mb-4">

        <div className="col-12 col-lg-9">
          <div className="panel panel-feature d-flex flex-column">
            <h2 className="page-heading" style={{ borderBottom: 'none' }}>
              {awardsIntro.title}
            </h2>
            <p className="panel-text fst-italic">{awardsIntro.tagline}</p>
            {awardsIntro.paragraphs.map((text, index) => (
              <p key={index} className="panel-text">{text}</p>
            ))}

            {/* The number of awards, worked out from awards.js, so it is always right */}
            <div className="awards-count mt-auto">
              <span className="awards-count-number">{allAwards.length}</span>
              <span className="awards-count-label">awards to celebrate</span>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 col-lg-3 mx-auto mx-lg-0 d-flex flex-column gap-3 align-self-start">
          {sideAds.map((ad, index) => (
            <Advert key={index} src={ad.src} mediaType={ad.mediaType} label={ad.label} />
          ))}
        </div>

      </div>

      {/* ——— All the awards, with adverts slipped in: they flow down the columns, newspaper style ——— */}
      <h4 className="section-heading">The Awards</h4>
      <div className="awards-wall">
        {wallItems.map(item =>
          item.kind === 'ad' ? (
            <div key={item.key} className="awards-wall-ad">
              <Advert src={item.ad.src} mediaType={item.ad.mediaType} label={item.ad.label} />
            </div>
          ) : (
            <AwardTile key={item.key} award={item.award} featured={item.featured} />
          )
        )}
      </div>

    </div>
  );
}

export default Awards;
