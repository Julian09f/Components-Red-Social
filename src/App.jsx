import Navbar from './components/Navbar';
import Profile from './components/Profile';
import Accordion from './components/Accordion';
import Interests from './components/Interests';
import AlertBox from './components/AlertBox';
import PostForm from './components/PostForm';
import Post from './components/Post';
import UpcomingEvents from './components/UpcomingEvents';
import FriendRequest from './components/FriendRequest';
import Ads from './components/Ads';
import BugReport from './components/BugReport';
import Footer from './components/Footer';

export default function App() {
  const postsData = [
    {
      avatar: 'https://www.w3schools.com/w3images/avatar2.png',
      time: '1 min',
      name: 'John Doe',
      content: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      images: [
        { src: 'https://www.w3schools.com/w3images/lights.jpg', alt: 'Northern Lights' },
        { src: 'https://www.w3schools.com/w3images/nature.jpg', alt: 'Nature' }
      ]
    },
    {
      avatar: 'https://www.w3schools.com/w3images/avatar5.png',
      time: '16 min',
      name: 'Jane Doe',
      content: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      images: []
    },
    {
      avatar: 'https://www.w3schools.com/w3images/avatar6.png',
      time: '32 min',
      name: 'Angie Jane',
      content: 'Have you seen this?\n\nLorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      images: [
        { src: 'https://www.w3schools.com/w3images/nature.jpg', alt: 'Nature' }
      ]
    }
  ];

  return (
    <>
      <Navbar />

      {/* Page Container */}
      <div className="w3-container w3-content" style={{ maxWidth: '1400px', marginTop: '80px' }}>
        {/* The Grid */}
        <div className="w3-row">
          
          {/* Left Column */}
          <div className="w3-col m3">
            <Profile />
            <br />
            <Accordion />
            <br />
            <Interests />
            <br />
            <AlertBox />
          </div>

          {/* Middle Column */}
          <div className="w3-col m7">
            <PostForm />
            {postsData.map((post, index) => (
              <Post
                key={index}
                avatar={post.avatar}
                time={post.time}
                name={post.name}
                content={post.content}
                images={post.images}
              />
            ))}
          </div>

          {/* Right Column */}
          <div className="w3-col m2">
            <UpcomingEvents />
            <br />
            <FriendRequest />
            <br />
            <Ads />
            <br />
            <BugReport />
          </div>

        </div>
      </div>
      <br />

      <Footer />
    </>
  );


}
