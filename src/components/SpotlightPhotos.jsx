import { useState, Fragment } from 'react';

// One photo that falls back to a grey placeholder if the file is missing
function SpotlightPhoto(props) {
  const [failed, setFailed] = useState(false);

  if (!props.src || failed) {
    return <div className="img-placeholder spotlight-photo">[ photo ]</div>;
  }
  return (
    <img
      src={props.src}
      alt={props.alt || 'Spotlight photo'}
      className="spotlight-photo"
      onError={() => setFailed(true)}
    />
  );
}

// The golf photos, shown at their natural shape, with the pull quote.
// The CSS decides where each piece sits: stacked on wide and narrow screens,
// and on mid-size screens the quote fills the space under the second photo.
// Props: data (the object exported from spotlight.js)
function SpotlightPhotos(props) {
  const data = props.data;

  return (
    <div className="photo-column">
      {/* photo-sticky keeps the photos in view while you read the long columns beside them */}
      <div className="photo-sticky">
        {data.photos.map((photo, index) => (
          <Fragment key={index}>

            <div className={index === 0 ? 'photo-first' : index === 1 ? 'photo-second' : ''}>
              <SpotlightPhoto src={photo.src} alt={photo.alt} />
              {photo.caption && (
                <p className="editor-note text-center mt-1">{photo.caption}</p>
              )}
            </div>

            {/* The pull quote comes right after the first photo in the stacked layout */}
            {index === 0 && data.pullQuote && (
              <blockquote className="pull-quote photo-quote">
                <p className="mb-1">“{data.pullQuote.text}”</p>
                <footer>{data.pullQuote.who}</footer>
              </blockquote>
            )}

          </Fragment>
        ))}
      </div>
    </div>
  );
}

export default SpotlightPhotos;