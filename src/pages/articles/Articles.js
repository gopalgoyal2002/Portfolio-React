import React, { Component } from 'react';
import { articles } from '../../data';
import ArticleCard from '../../components/articles/ArticleCard';
import CommentSection from '../../components/articles/CommentSection';
import Header from '../../components/header/Header';
import Footer from '../../components/footer/footer';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import './Articles.css';

// Helper function to create URL-friendly slugs
const createSlug = (title) => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single
    .trim();
};

// Wrapper component to handle hooks in class component
const ArticlesWrapper = () => {
  const params = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  
  return <Articles params={params} navigate={navigate} location={location} />;
};

class Articles extends Component {
  constructor(props) {
    super(props);
    this.state = {
      articles: articles.articles,
      selectedArticle: null,
      showArticleView: false
    };
  }

  componentDidMount() {
    // Check if we're on an individual article URL
    if (this.props.params?.articleSlug) {
      const articleSlug = this.props.params.articleSlug;
      const article = this.state.articles.find(a => createSlug(a.title) === articleSlug);
      if (article) {
        this.setState({
          selectedArticle: article,
          showArticleView: true
        });
      }
    }
  }

  componentDidUpdate(prevProps) {
    // Handle URL changes
    if (prevProps.params?.articleSlug !== this.props.params?.articleSlug) {
      if (this.props.params?.articleSlug) {
        const articleSlug = this.props.params.articleSlug;
        const article = this.state.articles.find(a => createSlug(a.title) === articleSlug);
        if (article) {
          this.setState({
            selectedArticle: article,
            showArticleView: true
          });
        }
      } else {
        this.setState({
          selectedArticle: null,
          showArticleView: false
        });
      }
    }
  }

  handleArticleClick = (article) => {
    if (article.externalLink) {
      // Open external link in new tab
      window.open(article.externalLink, '_blank');
    } else {
      // Navigate to internal article using title-based URL
      const articleSlug = createSlug(article.title);
      this.props.navigate(`/articles/${articleSlug}`);
      this.setState({
        selectedArticle: article,
        showArticleView: true
      });
    }
  };

  handleBackToList = () => {
    this.props.navigate('/articles');
    this.setState({
      selectedArticle: null,
      showArticleView: false
    });
  };

  // Update article comments in the main data source for persistence
  updateArticleComments = (articleId, newComments) => {
    const updatedArticles = this.state.articles.map(article => {
      if (article.id === articleId) {
        return { ...article, comments: newComments };
      }
      return article;
    });
    
    this.setState({ articles: updatedArticles });
    
    // Update the global data source for persistence
    const globalArticles = articles.articles.map(article => {
      if (article.id === articleId) {
        return { ...article, comments: newComments };
      }
      return article;
    });
    articles.articles = globalArticles;
  };

  render() {
    const { articles, selectedArticle, showArticleView } = this.state;

    if (showArticleView && selectedArticle) {
      const articleSlug = createSlug(selectedArticle.title);
      
      return (
        <>
          <Helmet>
            <title>{selectedArticle.title} - Gopal Goyal | Technology Insights & Tutorials</title>
            <meta name="description" content={selectedArticle.excerpt} />
            <meta name="keywords" content={selectedArticle.tags.join(', ')} />
            <meta name="robots" content="index, follow" />
            <meta property="og:title" content={selectedArticle.title} />
            <meta property="og:description" content={selectedArticle.excerpt} />
            <meta property="og:type" content="article" />
            <meta property="og:url" content={`https://gopalgoyal.com/articles/${articleSlug}`} />
            <meta property="og:image" content={selectedArticle.image} />
            <link rel="canonical" href={`https://gopalgoyal.com/articles/${articleSlug}`} />
          </Helmet>
          <Header />
          <div className="articles-container">
            <div className="article-view">
              <button className="back-button" onClick={this.handleBackToList}>
                ← Back to Articles
              </button>
              <div className="article-full">
                <img 
                  src={selectedArticle.image} 
                  alt={selectedArticle.title} 
                  className="article-image-full"
                />
                <div className="article-content">
                  <h1 className="article-title-full">{selectedArticle.title}</h1>
                  <div className="article-meta">
                    <span className="article-author">By {selectedArticle.author}</span>
                    <span className="article-date">{selectedArticle.date}</span>
                    <span className="article-read-time">{selectedArticle.readTime}</span>
                  </div>
                  <div className="article-tags">
                    {selectedArticle.tags.map((tag, index) => (
                      <span key={index} className="article-tag">{tag}</span>
                    ))}
                  </div>
                  <div className="article-text">
                    {selectedArticle.content}
                  </div>
                  {selectedArticle.externalLink && (
                    <div className="external-link-section">
                      <a 
                        href={selectedArticle.externalLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="external-link-btn"
                      >
                        Read Full Article on Medium →
                      </a>
                    </div>
                  )}
                  <CommentSection 
                    comments={selectedArticle.comments} 
                    articleId={selectedArticle.id}
                    onCommentsUpdate={this.updateArticleComments}
                  />
                </div>
              </div>
            </div>
          </div>
          <Footer />
        </>
      );
    }

    return (
      <>
        <Helmet>
          <title>Articles - Gopal Goyal | Technology Insights & Tutorials</title>
          <meta name="description" content="Explore insightful articles on AI/ML, web development, cloud computing, and technology trends. Expert insights from Gopal Goyal." />
          <meta name="keywords" content="technology articles, AI/ML tutorials, web development guides, cloud computing insights, Gopal Goyal articles" />
          <meta name="robots" content="index, follow" />
          <meta property="og:title" content="Articles - Gopal Goyal | Technology Insights & Tutorials" />
          <meta property="og:description" content="Explore insightful articles on AI/ML, web development, cloud computing, and technology trends." />
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://gopalgoyal.com/articles" />
          <link rel="canonical" href="https://gopalgoyal.com/articles" />
        </Helmet>
        <Header />
        <div className="articles-container">
          <div className="articles-header">
            <h1>Articles</h1>
            <p>Insights, tutorials, and thoughts on technology, development, and innovation</p>
          </div>
          <div className="articles-grid">
            {articles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                onClick={() => this.handleArticleClick(article)}
              />
            ))}
          </div>
        </div>
        <Footer />
      </>
    );
  }
}

export default ArticlesWrapper; 