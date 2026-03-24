import { useState } from 'react';

export default function Accordion() {
  const [openDemo, setOpenDemo] = useState(null);

  const toggleAccordion = (id) => {
    if (openDemo === id) {
      setOpenDemo(null);
    } else {
      setOpenDemo(id);
    }
  };

  return (
    <div className="w3-card w3-round">
      <div className="w3-white">
        <button onClick={() => toggleAccordion('Demo1')} className={`w3-button w3-block w3-theme-l1 w3-left-align ${openDemo === 'Demo1' ? 'w3-theme-d1' : ''}`}>
          <i className="fa fa-circle-o-notch fa-fw w3-margin-right"></i> My Groups
        </button>
        <div id="Demo1" className={`w3-container ${openDemo === 'Demo1' ? 'w3-show' : 'w3-hide'}`}>
          <p>Some text..</p>
        </div>

        <button onClick={() => toggleAccordion('Demo2')} className={`w3-button w3-block w3-theme-l1 w3-left-align ${openDemo === 'Demo2' ? 'w3-theme-d1' : ''}`}>
          <i className="fa fa-calendar-check-o fa-fw w3-margin-right"></i> My Events
        </button>
        <div id="Demo2" className={`w3-container ${openDemo === 'Demo2' ? 'w3-show' : 'w3-hide'}`}>
          <p>Some other text..</p>
        </div>

        <button onClick={() => toggleAccordion('Demo3')} className={`w3-button w3-block w3-theme-l1 w3-left-align ${openDemo === 'Demo3' ? 'w3-theme-d1' : ''}`}>
          <i className="fa fa-users fa-fw w3-margin-right"></i> My Photos
        </button>
        <div id="Demo3" className={`w3-container ${openDemo === 'Demo3' ? 'w3-show' : 'w3-hide'}`}>
          <div className="w3-row-padding">
            <br />
            <div className="w3-half">
              <img src="https://www.w3schools.com/w3images/lights.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="Lights" />
            </div>
            <div className="w3-half">
              <img src="https://www.w3schools.com/w3images/nature.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="Nature" />
            </div>
            <div className="w3-half">
              <img src="https://www.w3schools.com/w3images/mountains.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="Mountains" />
            </div>
            <div className="w3-half">
              <img src="https://www.w3schools.com/w3images/forest.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="Forest" />
            </div>
            <div className="w3-half">
              <img src="https://www.w3schools.com/w3images/nature.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="Nature" />
            </div>
            <div className="w3-half">
              <img src="https://www.w3schools.com/w3images/snow.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="Snow" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );


}
