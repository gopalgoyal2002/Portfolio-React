import React, { Component } from 'react';
import CommentForm from './CommentForm';
import Comment from './Comment';
import './CommentSection.css';

class CommentSection extends Component {
  constructor(props) {
    super(props);
    this.state = {
      comments: props.comments || [],
      showCommentForm: false,
      replyingTo: null
    };
  }

  componentDidUpdate(prevProps) {
    if (prevProps.comments !== this.props.comments) {
      this.setState({ comments: this.props.comments || [] });
    }
  }

  handleAddComment = (commentText, authorName) => {
    const newComment = {
      id: Date.now(),
      text: commentText,
      author: authorName,
      date: new Date().toISOString().split('T')[0],
      replies: []
    };

    const updatedComments = [...this.state.comments, newComment];
    this.setState({ 
      comments: updatedComments,
      showCommentForm: false
    });

    // Update parent component for persistence
    if (this.props.onCommentsUpdate) {
      this.props.onCommentsUpdate(this.props.articleId, updatedComments);
    }
  };

  handleReply = (commentId, replyText, authorName) => {
    const newReply = {
      id: Date.now(),
      text: replyText,
      author: authorName,
      date: new Date().toISOString().split('T')[0]
    };

    const updatedComments = this.state.comments.map(comment => {
      if (comment.id === commentId) {
        return {
          ...comment,
          replies: [...comment.replies, newReply]
        };
      }
      return comment;
    });

    this.setState({
      comments: updatedComments,
      replyingTo: null
    });

    // Update parent component for persistence
    if (this.props.onCommentsUpdate) {
      this.props.onCommentsUpdate(this.props.articleId, updatedComments);
    }
  };

  toggleCommentForm = () => {
    this.setState(prevState => ({
      showCommentForm: !prevState.showCommentForm
    }));
  };

  setReplyingTo = (commentId) => {
    this.setState({ replyingTo: commentId });
  };

  render() {
    const { comments, showCommentForm, replyingTo } = this.state;

    return (
      <div className="comment-section">
        <div className="comment-section-header">
          <h3>Comments ({comments.length})</h3>
          <button 
            className="add-comment-btn"
            onClick={this.toggleCommentForm}
          >
            {showCommentForm ? 'Cancel' : 'Add Comment'}
          </button>
        </div>

        {showCommentForm && (
          <CommentForm
            onSubmit={this.handleAddComment}
            placeholder="Write your comment..."
            submitText="Post Comment"
          />
        )}

        <div className="comments-list">
          {comments.length === 0 ? (
            <p className="no-comments">No comments yet. Be the first to comment!</p>
          ) : (
            comments.map(comment => (
              <Comment
                key={comment.id}
                comment={comment}
                onReply={this.handleReply}
                replyingTo={replyingTo}
                setReplyingTo={this.setReplyingTo}
              />
            ))
          )}
        </div>
      </div>
    );
  }
}

export default CommentSection; 