import React, { useEffect, useState } from 'react';
import axios from 'axios';
import BookCard from '../components/BookCard';
import { Link } from 'react-router-dom';

const Home = () => {
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch some "featured" books - e.g. search for "bestsellers" or a specific topic
    const fetchBooks = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/books/search?q=subject:fiction');
        setFeaturedBooks(res.data.slice(0, 4)); // Show first 4
      } catch (error) {
        console.error('Error fetching books:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  return (
    <div>
      <section className="hero">
        <div className="container">
          <h1>اكتشف كتابك المفضل التالي</h1>
          <p>منصة "لُب" تساعدك في العثور على الكتب التي تناسب ذوقك ومزاجك باستخدام تقنيات ذكية.</p>
          <Link to="/recommend" className="btn btn-primary" style={{ fontSize: '1.2rem' }}>
            جرب التوصية الذكية الآن
          </Link>
        </div>
      </section>

      <div className="container">
        <h2 style={{ marginBottom: '20px', borderRight: '4px solid var(--accent)', paddingRight: '10px' }}>
          كتب مختارة
        </h2>

        {loading ? (
          <p>جاري التحميل...</p>
        ) : (
          <div className="grid grid-3">
            {featuredBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}

        <div style={{ marginTop: '60px', marginBottom: '60px', textAlign: 'center' }}>
            <h2>تصفح حسب التصنيف</h2>
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginTop: '20px', flexWrap: 'wrap' }}>
                {['روايات', 'تطوير ذات', 'تاريخ', 'علوم', 'فلسفة'].map(cat => (
                    <span key={cat} style={{
                        background: 'white',
                        padding: '10px 20px',
                        borderRadius: '20px',
                        boxShadow: 'var(--shadow)',
                        cursor: 'pointer'
                    }}>
                        {cat}
                    </span>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
