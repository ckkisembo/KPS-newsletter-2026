import { formatText } from '../utils/formatText';

// A highlighted reminder panel, used here to turn a story into a call to support our school.
// Props: data (the object exported as supportCallout from highlights.js)
function SupportCallout(props) {
  const data = props.data;

  return (
    <div className="panel panel-feature">
      {data.kicker && <span className="article-kicker">{data.kicker}</span>}
      <h4 className="panel-title">{data.title}</h4>

      {data.paragraphs.map((text, index) => (
        <p key={index} className="panel-text">{formatText(text)}</p>
      ))}

      {/* Optional line on how to help (contact person, account details, etc.) */}
      {data.howToHelp && (
        <p className="panel-text fw-semibold mt-3 pt-3 border-top mb-0">
          {formatText(data.howToHelp)}
        </p>
      )}
    </div>
  );
}

export default SupportCallout;
