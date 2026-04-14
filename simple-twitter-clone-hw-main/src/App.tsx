// App.js
import React from 'react';
import Tweet from './Tweet';
import { tweetsData } from './data';

/* Do not write your tweet component here, write it in the tweet.tsx file */

function App() {
  return (
    <div className="app">
      <h1>Twitter Clone</h1>
      <div className="feed">
        {/* We map over the array and return a Tweet component for each item */}
        {tweetsData.map((tweetItem) => {
          return (
            <Tweet 
              key={tweetItem.id} 
              tweet={tweetItem} 
            />
          );
        })}
      </div>
    </div>
  );
}

export default App;