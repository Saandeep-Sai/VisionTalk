import React, { useState } from 'react';
import axios from 'axios';

const App = () => {
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState('');
  const [chatInput, setChatInput] = useState('');
  const [chatResponse, setChatResponse] = useState('');
  const [musicURL, setMusicURL] = useState('');
  const [story, setStory] = useState('');
  const [navigation, setNavigation] = useState('');

  const handleImageUpload = async () => {
    const formData = new FormData();
    formData.append('image', image);
    formData.append('language', 'en');

    try {
      const res = await axios.post('/upload', formData);
      setDescription(res.data.description);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChat = async () => {
    try {
      const res = await axios.post('/chat', {
        message: chatInput,
        language: 'en',
      });
      setChatResponse(res.data.response);
    } catch (err) {
      console.error(err);
    }
  };

  const handleGenerateMusic = async () => {
    try {
      const res = await axios.post('/generate-music', {
        culture: 'indian_raga',
        language: 'en',
      });
      setMusicURL(res.data.audio_url);
    } catch (err) {
      console.error(err);
    }
  };

  const handleStory = async () => {
    try {
      const res = await axios.post('/storytelling', {
        choice: '',
        language: 'en',
      });
      setStory(res.data.story_prompt);
    } catch (err) {
      console.error(err);
    }
  };

  const handleNavigation = async () => {
    try {
      const res = await axios.post('/navigation', {
        language: 'en',
      });
      setNavigation(res.data.guidance);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>VisionTalk Interface</h1>

      {/* Image Upload */}
      <input type="file" onChange={e => setImage(e.target.files[0])} />
      <button onClick={handleImageUpload}>Upload Image</button>
      {description && <p><strong>Description:</strong> {description}</p>}

      {/* Chat */}
      <textarea
        rows="3"
        placeholder="Ask about the image..."
        value={chatInput}
        onChange={e => setChatInput(e.target.value)}
      />
      <br />
      <button onClick={handleChat}>Send Chat</button>
      {chatResponse && <p><strong>Chatbot:</strong> {chatResponse}</p>}

      {/* Music */}
      <button onClick={handleGenerateMusic}>Generate Music</button>
      {musicURL && (
        <audio controls src={musicURL} style={{ display: 'block', marginTop: '1rem' }}>
          Your browser does not support the audio element.
        </audio>
      )}

      {/* Storytelling */}
      <button onClick={handleStory}>Generate Story</button>
      {story && <p><strong>Story:</strong> {story}</p>}

      {/* Navigation */}
      <button onClick={handleNavigation}>Get Navigation Guidance</button>
      {navigation && <p><strong>Navigation:</strong> {navigation}</p>}
    </div>
  );
};

export default App;
