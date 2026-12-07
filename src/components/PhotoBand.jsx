import { useState } from 'react';

// One photo that falls back to a grey placeholder if the file is missing
function BandPhoto(props) {
  const [failed, setFailed] = useState(false);

  if (!props.photo.src || failed) {
    return (
      <div
        className="img-placeholder photo-band-img"
        style={{ aspectRatio: `${props.photo.width} / ${props.photo.height}` }}
      >
        [ photo ]
      </div>
    );
  }
  return (
    <img
      src={props.photo.src}
      alt={props.photo.alt}
      width={props.photo.width}
      height={props.photo.height}
      className="photo-band-img"
      onError={() => setFailed(true)}
    />
  );
}

// A row of photos that all come out the same height, with nothing cropped.
// Each photo gets a share of the row proportional to its shape (width ÷ height),
// which is what makes the heights match. A single portrait photo is centred and takes
// part of the width, not all of it. Photos stack on phones.
// Props: photos (array of { src, alt, caption, width, height })
function PhotoBand(props) {
  return (
    <div className="photo-band" style={{ justifyContent: 'center' }}>
      {props.photos.map((photo, index) => (
        <figure
          key={index}
          className="photo-band-item"
          style={{ flex: `${photo.width / photo.height} 1 0%` }}
        >
          <BandPhoto photo={photo} />
          {photo.caption && (
            <figcaption className="photo-band-caption">{photo.caption}</figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

export default PhotoBand;
