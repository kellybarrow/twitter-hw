import { useState } from 'react';

function Tweet({ tweet }) {
  // 1. Setup the two state variables required by your assignment
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(tweet.likes);

  // 2. The event handler for the click
  const handleLikeClick = () => {
    if (isLiked) {
      setLikeCount(likeCount - 1);
      setIsLiked(false);
    } else {
      setLikeCount(likeCount + 1);
      setIsLiked(true);
    }
  };

  return (
    <div className="tweet" style={{ 
      borderBottom: '1px solid #eff3f4', 
      padding: '15px', 
      textAlign: 'left',
      maxWidth: '600px',
      margin: '0 auto' 
    }}>
      <div style={{ marginBottom: '5px' }}>
        <span style={{ fontWeight: 'bold' }}>@{tweet.username}</span>
        <span style={{ color: '#536471', marginLeft: '10px' }}>{tweet.timestamp}</span>
      </div>
      
      <p style={{ fontSize: '15px', marginBottom: '10px' }}>{tweet.content}</p>

      <div className="tweet-actions">
        <button 
          onClick={handleLikeClick} 
          style={{ 
            background: 'none', 
            border: 'none', 
            cursor: 'pointer', 
            fontSize: '16px',
            color: isLiked ? '#f91880' : '#536471',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          {/* 3. Conditional rendering for the heart icon */}
          <span>{isLiked ? '❤️' : '🤍'}</span>
          <span>{likeCount}</span>
        </button>
      </div>
    </div>
  );
}

export default Tweet;