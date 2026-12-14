import { Fragment } from 'react';
import { formatText } from '../utils/formatText';
import AuthorCard from './AuthorCard';
import PhotoBand from './PhotoBand';

// A full-width article: headline, optional byline and standfirst, an optional band of photos,
// text in newspaper columns, an optional pull quote across the middle, and an optional author card.
// Props: article (an object from one of the data files)
//        variant (optional): 'tribute' gives the quieter palette used on the Tributes page
function FeatureArticle(props) {
  const article = props.article;
  const quote = article.pullQuote;
  const panelClass = props.variant === 'tribute' ? 'panel panel-tribute' : 'panel panel-light';

  return (
    <div className={panelClass}>

      {/* Headline block */}
      <div className="feature-header">
        {article.kicker && <span className="article-kicker">{article.kicker}</span>}
        <h3 className="article-title">{article.title}</h3>
        {article.byline && <p className="article-byline">By {article.byline}</p>}
        {article.standfirst && (
          <p className="article-standfirst">{article.standfirst}</p>
        )}
      </div>

      {/* Photos, if the article has any */}
      {article.photos && (
        <div className={props.shortPhotos ? 'photos-short' : undefined}>          
          <PhotoBand photos={article.photos} />
        </div>
      )}

      {/* The text flows into columns; the pull quote spans all of them */}
      <div className="article-body">
        {article.paragraphs.map((text, index) => (
          <Fragment key={index}>
            <p>{formatText(text)}</p>

            {quote && index === article.pullQuoteAfter && (
              <blockquote className="pull-quote article-pullquote">
                <div>{quote.marks === false ? quote.text : `“${quote.text}”`}</div>
                {quote.who && <footer>— {quote.who}</footer>}
              </blockquote>
            )}
          </Fragment>
        ))}
      </div>

      {/* Author card only shows if the article has an author block */}
      {article.author && (
        <AuthorCard
          name={article.author.name}
          role={article.author.role}
          lines={article.author.lines}
          photo={article.author.photo}
        />
      )}

    </div>
  );
}

export default FeatureArticle;
