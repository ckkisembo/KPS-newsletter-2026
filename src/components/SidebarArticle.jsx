import { formatText } from '../utils/formatText';
import AuthorCard from './AuthorCard';

// A compact article for a narrow column: title, subtitle, byline, text, author card.
// Props: article (an object from highlights.js)
function SidebarArticle(props) {
  const article = props.article;

  return (
    <div className="panel panel-warm">
      <h5 className="panel-title">{article.title}</h5>

      {article.subtitle && (
        <p className="panel-text fst-italic mb-1">{article.subtitle}</p>
      )}
      {article.byline && (
        <p className="panel-text small mb-3">By {article.byline}</p>
      )}

      {article.paragraphs.map((text, index) => (
        <p key={index} className="panel-text">{formatText(text)}</p>
      ))}

      {article.author && (
        <AuthorCard
          name={article.author.name}
          role={article.author.role}
          photo={article.author.photo}
        />
      )}
    </div>
  );
}

export default SidebarArticle;
