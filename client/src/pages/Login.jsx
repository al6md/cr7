import React, { useState } from 'react';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="container" style={{ padding: '60px 20px', display: 'flex', justifyContent: 'center' }}>
      <div className="card" style={{ maxWidth: '400px', width: '100%' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>
            {isLogin ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}
        </h2>

        <form>
            {!isLogin && (
                <input type="text" placeholder="الاسم الكامل" />
            )}
            <input type="email" placeholder="البريد الإلكتروني" />
            <input type="password" placeholder="كلمة المرور" />

            <button className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
                {isLogin ? 'دخول' : 'تسجيل'}
            </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.9rem' }}>
            {isLogin ? 'ليس لديك حساب؟' : 'لديك حساب بالفعل؟'}
            {' '}
            <span
                style={{ color: 'var(--accent)', cursor: 'pointer', fontWeight: 'bold' }}
                onClick={() => setIsLogin(!isLogin)}
            >
                {isLogin ? 'سجل الآن' : 'سجل دخولك'}
            </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
