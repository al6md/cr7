import React from 'react';
import { Link } from 'react-router-dom';

const BookCard = ({ book }) => {
  const { id, volumeInfo, recommendationReason } = book;
  const title = volumeInfo.title || 'بدون عنوان';
  const authors = volumeInfo.authors ? volumeInfo.authors.join(', ') : 'مجهول';
  const thumbnail = volumeInfo.imageLinks?.thumbnail || 'https://via.placeholder.com/128x192?text=No+Image';

  return (
    <div className="card">
      <div style={{ textAlign: 'center', marginBottom: '15px' }}>
        <img
            src={thumbnail}
            alt={title}
            style={{ height: '180px', objectFit: 'cover', borderRadius: '4px' }}
        />
      </div>
      <h3 style={{ fontSize: '1.1rem', marginBottom: '5px' }}>{title}</h3>
      <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', marginBottom: '10px' }}>{authors}</p>

      {recommendationReason && (
        <div style={{ background: '#fff7ed', padding: '10px', borderRadius: '6px', fontSize: '0.85rem', color: '#c2410c', marginBottom: '10px' }}>
            💡 {recommendationReason}
        </div>
      )}

      <Link to={`/book/${id}`} className="btn btn-primary" style={{ width: '100%', textAlign: 'center', fontSize: '0.9rem' }}>
        التفاصيل
      </Link>
    </div>
  );
};

export default BookCard;
