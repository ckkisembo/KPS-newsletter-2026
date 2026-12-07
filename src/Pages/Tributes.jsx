import FeatureArticle from '../components/FeatureArticle';
import TributeEssay from '../components/TributeEssay';
import InMemoriam from '../components/InMemoriam';

import { amaalTribute, obTribute, sportsDay } from '../data/tributes';
import { memorialEntries } from '../data/newsData';

function Tributes() {
  return (
    <div className="container page-container">

      {/* Page heading */}
      <div className="row mb-4">
        <div className="col-12">
          <h2 className="page-heading">Tributes</h2>
          <p className="page-subheading">
            In loving memory: remembering those who have gone before us.
          </p>
        </div>
      </div>

      {/* ——— CENTRE STAGE: the tribute to Dr. Amaal ——— */}
      <div className="row mb-4">
        <div className="col-12">
          <FeatureArticle article={amaalTribute} variant="tribute" />
        </div>
      </div>

      {/* ——— Remembering our fathers ——— */}
      <h4 className="section-heading">Remembering Our Fathers</h4>
      <div className="row g-3 mb-4">
        <div className="col-12 col-lg-8">
          <TributeEssay essay={obTribute} />
        </div>
        <div className="col-12 col-lg-4 stack-col">
          <TributeEssay essay={sportsDay} />
          <InMemoriam entries={memorialEntries} />
        </div>
      </div>

    </div>
  );
}

export default Tributes;
