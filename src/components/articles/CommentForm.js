import React, { Component } from 'react';
import './CommentForm.css';

class CommentForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      authorName: '',
      commentText: '',
      authorError: '',
      commentError: ''
    };
  }

  handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    let hasError = false;
    if (!this.state.authorName.trim()) {
      this.setState({ authorError: 'Please enter your name' });
      hasError = true;
    } else {
      this.setState({ authorError: '' });
    }
    
    if (!this.state.commentText.trim()) {
      this.setState({ commentError: 'Please enter a comment' });
      hasError = true;
    } else {
      this.setState({ commentError: '' });
    }

    if (hasError) return;

    // Submit comment
    this.props.onSubmit(this.state.commentText, this.state.authorName);
    
    // Reset form
    this.setState({
      authorName: '',
      commentText: ''
    });
  };

  handleAuthorChange = (e) => {
    this.setState({ 
      authorName: e.target.value,
      authorError: ''
    });
  };

  handleCommentChange = (e) => {
    this.setState({ 
      commentText: e.target.value,
      commentError: ''
    });
  };

  render() {
    const { placeholder, submitText } = this.props;
    const { authorName, commentText, authorError, commentError } = this.state;

    return (
      <form className="comment-form" onSubmit={this.handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            placeholder="Your Name"
            value={authorName}
            onChange={this.handleAuthorChange}
            className={`form-input ${authorError ? 'error' : ''}`}
          />
          {authorError && <span className="error-message">{authorError}</span>}
        </div>
        
        <div className="form-group">
          <textarea
            placeholder={placeholder}
            value={commentText}
            onChange={this.handleCommentChange}
            className={`form-textarea ${commentError ? 'error' : ''}`}
            rows="4"
          />
          {commentError && <span className="error-message">{commentError}</span>}
        </div>
        
        <button type="submit" className="submit-btn">
          {submitText}
        </button>
      </form>
    );
  }
}

export default CommentForm; 