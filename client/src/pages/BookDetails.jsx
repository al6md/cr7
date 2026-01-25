import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const BookDetails = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/books/${id}`);
        setBook(res.data);
      } catch (error) {
        console.error('Error fetching book:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  if (loading) return <div className="container" style={{padding: '40px'}}>جاري التحميل...</div>;
  if (!book) return <div className="container" style={{padding: '40px'}}>الكتاب غير موجود</div>;

  const { volumeInfo } = book;
  const image = volumeInfo.imageLinks?.thumbnail || volumeInfo.imageLinks?.smallThumbnail;

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div className="card" style={{ display: 'flex', gap: '30px', flexDirection: 'row', flexWrap: 'wrap' }}>
        <div style={{ flex: '0 0 250px', textAlign: 'center' }}>
            {image && <img src={image} alt={volumeInfo.title} style={{ width: '100%', borderRadius: '8px', boxShadow: 'var(--shadow)' }} />}
            <button className="btn btn-primary" style={{ marginTop: '20px', width: '100%' }}>أضف للمفضلة</button>
        </div>

        <div style={{ flex: '1' }}>
            <h1 style={{ marginBottom: '10px' }}>{volumeInfo.title}</h1>
            <h3 style={{ color: 'var(--text-light)', marginBottom: '20px' }}>
                تأليف: {volumeInfo.authors?.join(', ')}
            </h3>

            <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                <span style={{ background: '#e2e8f0', padding: '5px 15px', borderRadius: '15px', fontSize: '0.9rem' }}>
                    {volumeInfo.pageCount} صفحة
                </span>
                <span style={{ background: '#e2e8f0', padding: '5px 15px', borderRadius: '15px', fontSize: '0.9rem' }}>
                    {volumeInfo.publishedDate}
                </span>
                 <span style={{ background: '#e2e8f0', padding: '5px 15px', borderRadius: '15px', fontSize: '0.9rem' }}>
                    {volumeInfo.categories?.join(', ')}
                </span>
            </div>

            <div style={{ lineHeight: '1.8', fontSize: '1.1rem', marginBottom: '30px' }}>
                <div dangerouslySetInnerHTML={{ __html: volumeInfo.description }} />
            </div>

            {/* Simulated Reviews */}
            <div style={{ marginTop: '40px', borderTop: '1px solid #e2e8f0', paddingTop: '20px' }}>
                <h3>تقييمات القراء</h3>
                <div style={{ marginTop: '15px' }}>
                    <div style={{ marginBottom: '15px' }}>
                        <strong>أحمد علي</strong> <span style={{color: '#fbbf24'}}>★★★★★</span>
                        <p>كتاب رائع جداً وأنصح به بشدة.</p>
                    </div>
                     <div>
                        <strong>سارة محمد</strong> <span style={{color: '#fbbf24'}}>★★★★☆</span>
                        <p>معلومات قيمة لكن الترجمة تحتاج تحسين.</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
