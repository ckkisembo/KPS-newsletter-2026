// A compact award: title, short description, and the recipients as little name tags
// sitting side by side. Featured awards get a bolder gold top edge.
// Props: award (an object from awards.js) and featured (true or false)
function AwardTile(props) {
  const award = props.award;

  return (
    <div className={`award-tile ${props.featured ? 'award-tile-featured' : ''}`}>
      <h6 className="award-tile-title">{award.title}</h6>
      <p className="award-tile-description">{award.description}</p>

      <div className="award-tile-winners">
        {award.recipients.map((name, index) => (
          <span key={index} className="award-chip">
            {index === 0 && '⭐ '}{name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default AwardTile;
