import { useState } from 'react';
import { formatText } from '../utils/formatText';

// One photo that falls back to a grey placeholder if the file is missing
function EssayPhoto(props) {
  const [failed, setFailed] = useState(false);

  if (!props.photo.src || failed) {
    return (
      <div
        className="img-placeholder essay-photo-img"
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
      className="essay-photo-img"
      onError={() => setFailed(true)}
    />
  );
}

// A single-column tribute with an optional photo that the text wraps around.
// Props: essay (an object from tributes.js)
function TributeEssay(props) {
  const essay = props.essay;

  return (
    <div className="panel panel-tribute">

      <div className="essay-header">
        {essay.kicker && <span className="article-kicker">{essay.kicker}</span>}
        <h3 className="essay-title">{essay.title}</h3>
        {essay.byline ? (
          <p className="article-byline">By {essay.byline}</p>
        ) : (
          <p className="editor-note">[ author’s name ]</p>
        )}
      </div>

      <div className="essay-body">
        {essay.photo && (
          <figure className="essay-photo">
            <EssayPhoto photo={essay.photo} />
            {essay.photo.caption && (
              <figcaption className="photo-band-caption">{essay.photo.caption}</figcaption>
            )}
          </figure>
        )}

        {essay.paragraphs.map((text, index) => (
          <p key={index}>{formatText(text)}</p>
        ))}

        {/* Closing lines, centred */}
        {essay.closing && (
          <div className="essay-closing">
            {essay.closing.map((text, index) => (
              <p key={index}>{formatText(text)}</p>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

export default TributeEssay;
