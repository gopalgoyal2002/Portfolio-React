import React from 'react';
import './ArticleCard.css';

const ArticleCard = ({ article, onClick }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="article-card" onClick={onClick}>
      <div className="article-image-container">
        <img 
          src={article.image} 
          alt={article.title} 
          className="article-image"
        />
        <div className="article-overlay">
          <span className="read-more">
            {article.externalLink ? 'Read on Medium' : 'Read More'}
          </span>
        </div>
        {article.externalLink && (
          <div className="external-link-badge">
            <span>Medium</span>
          </div>
        )}
      </div>
      <div className="article-content">
        <div className="article-tags">
          {article.tags.slice(0, 2).map((tag, index) => (
            <span key={index} className="article-tag">{tag}</span>
          ))}
        </div>
        <h3 className="article-title">{article.title}</h3>
        <p className="article-excerpt">{article.excerpt}</p>
        <div className="article-meta">
          <span className="article-author">{article.author}</span>
          <span className="article-date">{formatDate(article.date)}</span>
          <span className="article-read-time">{article.readTime}</span>
        </div>
        <div className="article-comments">
          <span className="comments-count">
            {article.comments.length} comment{article.comments.length !== 1 ? 's' : ''}
          </span>
        </div>
        {article.externalLink && (
          <div className="external-link-info">
            <span className="external-link-text">Published on Medium</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArticleCard; 