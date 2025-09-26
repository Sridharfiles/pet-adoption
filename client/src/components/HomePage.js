import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { petImages } from '../images';
import LiveChat from './LiveChat';
import './HomePage.css';

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [breed, setBreed] = useState('');
  const [age, setAge] = useState('');
  const [showChat, setShowChat] = useState(false);

  const featuredPets = [
    {
      id: 1,
      name: 'Buddy',
      type: 'Dog',
      breed: 'Golden Retriever',
      age: '2 years',
      location: 'New York',
      image: petImages.dogs.goldenRetriever.main,
      description: 'Friendly and energetic Golden Retriever looking for an active family.',
      badge: 'Friendly'
    },
    {
      id: 2,
      name: 'Whiskers',
      type: 'Cat',
      breed: 'Persian',
      age: '1 year',
      location: 'Los Angeles',
      image: petImages.cats.persian.main,
      description: 'Calm and affectionate Persian cat perfect for a quiet home.',
      badge: 'Calm'
    },
    {
      id: 3,
      name: 'Hopper',
      type: 'Rabbit',
      breed: 'Holland Lop',
      age: '6 months',
      location: 'Chicago',
      image: petImages.rabbits.hollandLop.main,
      description: 'Adorable Holland Lop bunny ready to hop into your heart.',
      badge: 'Playful'
    }
  ];

  const quickLinks = [
    {
      icon: '🐕',
      title: 'Adopt a Pet',
      description: 'Browse our available pets and find your perfect companion.',
      link: '/pets',
      buttonText: 'Browse Pets'
    },
    {
      icon: '💝',
      title: 'Donate',
      description: 'Support our mission to help pets find loving homes.',
      link: '/donate',
      buttonText: 'Donate Now'
    },
    {
      icon: '📝',
      title: 'Register a Pet',
      description: 'Have a pet to surrender? Register them with us.',
      link: '/register-pet',
      buttonText: 'Register Pet'
    },
    {
      icon: '💬',
      title: 'Contact Us',
      description: 'Get in touch with our team for support and questions.',
      link: '/contact',
      buttonText: 'Contact'
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    // TODO: Implement search functionality
    console.log('Search:', { searchQuery, location, breed, age });
  };

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero" aria-label="Welcome hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-badge">🐾 Welcome to PetAdopt</div>
          <h1>Find Your New Best Friend</h1>
          <p>Give a loving home to pets in need. Browse thousands of adoptable pets and find your perfect companion.</p>
          <div className="hero-buttons">
            <Link to="/pets" className="btn btn-primary">Browse Pets</Link>
            <Link to="/contact" className="btn btn-secondary">Learn More</Link>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="search-section">
        <div className="search-container">
          <div className="search-header">
            <h2>Find Your Perfect Pet</h2>
            <p>Search by location, breed, age, and more to find your ideal companion.</p>
          </div>
          
          <form onSubmit={handleSearch} className="search-box">
            <div className="search-input-wrapper">
              <input
                type="text"
                placeholder="Search pets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <span className="search-icon">🔍</span>
            </div>
            
            <div className="search-input-wrapper">
              <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="search-input"
              />
              <span className="search-icon">📍</span>
            </div>
            
            <select
              value={breed}
              onChange={(e) => setBreed(e.target.value)}
              className="search-input"
            >
              <option value="">All Breeds</option>
              <option value="dog">Dogs</option>
              <option value="cat">Cats</option>
              <option value="rabbit">Rabbits</option>
              <option value="bird">Birds</option>
            </select>
            
            <select
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="search-input"
            >
              <option value="">All Ages</option>
              <option value="puppy">Puppy/Kitten</option>
              <option value="adult">Adult</option>
              <option value="senior">Senior</option>
            </select>
            
            <button type="submit" className="btn btn-search">Search</button>
          </form>
        </div>
      </section>

      {/* Featured Pets */}
      <section className="featured-section">
        <div className="section-header">
          <h2 className="section-title">Featured Pets</h2>
          <p className="section-subtitle">Meet some of our adorable pets waiting for their forever homes</p>
        </div>
        
        <div className="pets-grid">
          {featuredPets.map(pet => (
            <div key={pet.id} className="pet-card">
              <div className="pet-image-container">
                <img src={pet.image} alt={pet.name} className="pet-image" />
                <div className="pet-badge">{pet.badge}</div>
              </div>
              <div className="pet-info">
                <h3 className="pet-name">{pet.name}</h3>
                <div className="pet-meta">
                  <span className="pet-type">{pet.type}</span>
                  <span className="pet-separator">•</span>
                  <span className="pet-breed">{pet.breed}</span>
                </div>
                <div className="pet-details">
                  <span>📅 {pet.age}</span>
                  <span>📍 {pet.location}</span>
                </div>
                <p className="pet-description">{pet.description}</p>
                <Link to={`/pet/${pet.id}`} className="btn btn-outline">View More</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Links */}
      <section className="quick-links">
        <div className="section-header">
          <h2 className="section-title">Quick Actions</h2>
          <p className="section-subtitle">Everything you need to get started</p>
        </div>
        
        <div className="links-grid">
          {quickLinks.map((link, index) => (
            <div key={index} className="link-card">
              <div className="link-icon">{link.icon}</div>
              <h3>{link.title}</h3>
              <p>{link.description}</p>
              <Link to={link.link} className="btn btn-outline">{link.buttonText}</Link>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-number">1,200+</div>
            <div className="stat-label">Pets Adopted</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">500+</div>
            <div className="stat-label">Happy Families</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">50+</div>
            <div className="stat-label">Partner Shelters</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Support Available</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>🐾 PetAdopt</h3>
            <p>Connecting loving homes with pets in need since 2024</p>
          </div>
          <div className="footer-links">
            <Link to="/about">About Us</Link>
            <Link to="/pets">Browse Pets</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/donate">Donate</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 PetAdopt. All rights reserved.</p>
        </div>
      </footer>

      {/* Live Chat Widget */}
      <div className="chat-widget">
        <button 
          className={`chat-toggle ${showChat ? 'active' : ''}`}
          onClick={() => setShowChat(!showChat)}
          aria-label="Toggle live chat"
        >
          💬
        </button>
        {showChat && <LiveChat onClose={() => setShowChat(false)} />}
      </div>
    </div>
  );
};

export default HomePage;