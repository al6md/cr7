import React, { useState } from 'react';
import axios from 'axios';
import BookCard from '../components/BookCard';

const SmartRecommend = () => {
  const [formData, setFormData] = useState({
    interests: [],
    level: 'beginner'
  });
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const interestOptions = [
    { id: 'fiction', label: 'روايات وقصص' },
    { id: 'self-help', label: 'تطوير الذات' },
    { id: 'history', label: 'التاريخ' },
    { id: 'science', label: 'العلوم والتقنية' },
    { id: 'business', label: 'الأعمال والمال' },
    { id: 'philosophy', label: 'الفلسفة' }
  ];

  const handleInterestChange = (id) => {
    setFormData(prev => {
      const exists = prev.interests.includes(id);
      if (exists) {
        return { ...prev, interests: prev.interests.filter(i => i !== id) };
      } else {
        return { ...prev, interests: [...prev.interests, id] };
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setRecommendations([]);

    try {
      const res = await axios.post('http://localhost:5000/api/recommend', formData);
      setRecommendations(res.data);
      setStep(2);
    } catch (error) {
      console.error('Error getting recommendations:', error);
      alert('حدث خطأ أثناء جلب التوصيات');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>محرك التوصيات الذكي</h1>

        <div className="card">
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>1. ما هي المجالات التي تثير اهتمامك؟</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '10px' }}>
                {interestOptions.map(option => (
                  <div
                    key={option.id}
                    onClick={() => handleInterestChange(option.id)}
                    style={{
                      padding: '10px',
                      border: `2px solid ${formData.interests.includes(option.id) ? 'var(--accent)' : '#e2e8f0'}`,
                      borderRadius: '8px',
                      cursor: 'pointer',
                      textAlign: 'center',
                      backgroundColor: formData.interests.includes(option.id) ? '#fff7ed' : 'white',
                      transition: 'all 0.2s'
                    }}
                  >
                    {option.label}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '30px' }}>
              <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>2. كيف تقيم مستواك في القراءة في هذه المجالات؟</label>
              <select
                value={formData.level}
                onChange={(e) => setFormData({...formData, level: e.target.value})}
              >
                <option value="beginner">مبتدئ (أريد كتباً سهلة ومدخلية)</option>
                <option value="intermediate">متوسط (أريد تعمقاً معتدلاً)</option>
                <option value="expert">خبير (أبحث عن مراجع متخصصة)</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
              {loading ? 'جاري التحليل...' : 'احصل على التوصيات'}
            </button>
          </form>
        </div>

        {step === 2 && (
          <div style={{ marginTop: '50px' }}>
            <h2 style={{ marginBottom: '20px' }}>التوصيات المختارة لك:</h2>
            <div className="grid grid-3">
              {recommendations.map((book, idx) => (
                <BookCard key={idx} book={book} />
              ))}
            </div>
            {recommendations.length === 0 && <p style={{textAlign: 'center'}}>لم نجد نتائج تطابق بحثك تماماً، حاول تغيير الاهتمامات.</p>}
          </div>
        )}
      </div>
    </div>
  );
};

export default SmartRecommend;
