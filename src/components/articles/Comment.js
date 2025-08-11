import React, { Component } from 'react';
import CommentForm from './CommentForm';
import './Comment.css';

class Comment extends Component {
  constructor(props) {
    super(props);
    this.state = {
      showReplyForm: false
    };
  }

  handleReply = (replyText, authorName) => {
    this.props.onReply(this.props.comment.id, replyText, authorName);
    this.setState({ showReplyForm: false });
  };

  toggleReplyForm = () => {
    this.setState(prevState => ({
      showReplyForm: !prevState.showReplyForm
    }));
  };

  formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  render() {
    const { comment, replyingTo, setReplyingTo } = this.props;
    const { showReplyForm } = this.state;

    return (
      <div className="comment">
        <div className="comment-header">
          <div className="comment-author">{comment.author}</div>
          <div className="comment-date">{this.formatDate(comment.date)}</div>
        </div>
        
        <div className="comment-text">{comment.text}</div>
        
        <div className="comment-actions">
          <button 
            className="reply-btn"
            onClick={this.toggleReplyForm}
          >
            Reply
          </button>
        </div>

        {showReplyForm && (
          <div className="reply-form-container">
            <CommentForm
              onSubmit={this.handleReply}
              placeholder="Write your reply..."
              submitText="Post Reply"
            />
          </div>
        )}

        {comment.replies && comment.replies.length > 0 && (
          <div className="replies">
            {comment.replies.map(reply => (
              <div key={reply.id} className="reply">
                <div className="reply-header">
                  <div className="reply-author">{reply.author}</div>
                  <div className="reply-date">{this.formatDate(reply.date)}</div>
                </div>
                <div className="reply-text">{reply.text}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }
}

export default Comment; 