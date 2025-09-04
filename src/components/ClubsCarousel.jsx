import React from 'react';
import '../styles/ClubsCarousel.css';

function ClubsCarousel() {
  const clubs = [
    {
      name: "FC Barcelona",
      image: "/iCyberpathX/images/FootballScout.jpg", // Using existing image as placeholder
      country: "Spain"
    },
    {
      name: "Real Madrid",
      image: "/iCyberpathX/images/FootballScout1.jpeg", // Using existing image as placeholder
      country: "Spain"
    },
    {
      name: "Manchester United",
      image: "/iCyberpathX/images/Ronaldo.jpg", // Using existing image as placeholder
      country: "England"
    },
    {
      name: "Bayern Munich",
      image: "/iCyberpathX/images/Soccerboy.jpg", // Using existing image as placeholder
      country: "Germany"
    },
    {
      name: "Paris Saint-Germain",
      image: "/iCyberpathX/images/Fifa Agent.jpg", // Using existing image as placeholder
      country: "France"
    },
    {
      name: "AC Milan",
      image: "/iCyberpathX/images/FootballScout.jpg", // Using existing image as placeholder
      country: "Italy"
    },
    {
      name: "Liverpool FC",
      image: "/iCyberpathX/images/FootballScout1.jpeg", // Using existing image as placeholder
      country: "England"
    },
    {
      name: "Ajax Amsterdam",
      image: "/iCyberpathX/images/Ronaldo.jpg", // Using existing image as placeholder
      country: "Netherlands"
    }
  ];

  return (
    <section className="clubs-carousel-section">
      <div className="clubs-carousel-container">
        <h2 className="section-title">Clubs Our Players Play For</h2>
        
        <div className="clubs-carousel">
          <div className="clubs-track">
            {/* Duplicate the clubs array to create a seamless loop */}
            {[...clubs, ...clubs].map((club, index) => (
              <div key={index} className="club-item">
                <div className="club-logo-container">
                  <img src={club.image} alt={`${club.name} logo`} className="club-logo" />
                </div>
                <h3 className="club-name">{club.name}</h3>
                <p className="club-country">{club.country}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ClubsCarousel;
