import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/Blog.css';

function Blog() {
  return (
    <div className="blog-page">
      <Header />
      <main className="blog-container">
        <div className="coming-soon-message">
          <h1>Blog</h1>
          <p>Our blog content is coming soon!</p>
          <p>Check back later for articles, news, and insights.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Blog;