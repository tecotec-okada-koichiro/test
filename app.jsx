import React, { useState, useEffect } from 'react';

const Navbar = () => (
  <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 shadow-sm">
    <div className="container mx-auto px-6 py-4 flex justify-between items-center">
      <div className="text-2xl font-black tracking-tighter text-blue-600">テコテック</div>
      <div className="hidden md:flex space-x-8 font-medium">
        <a href="#services" className="hover:text-blue-600 transition">Services</a>
        <a href="#weather-advice" className="hover:text-blue-600 transition">Info</a>
        <a href="#contact" className="hover:text-blue-600 transition">Contact</a>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 to-indigo-50">
    <div className="container mx-auto text-center">
      <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
        未来を、<span className="text-blue-600">コード</span>で描く。
      </h1>
      <p className="text-gray-600 text-xl mb-10 max-w-2xl mx-auto">
        私たちは最先端のテクノロジーを駆使し, ビジネスのデジタルトランスフォーメーションを加速させるプロフェッショナル集団です。
      </p>

      <a
        href="https://www.youtube.com/@ryuji825"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-blue-600 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200"
      >
        ソリューションを見る
      </a>
    </div>
  </section>
);

function App() {
  const [advice, setAdvice] = useState('');
  const [weather, setWeather] = useState(null);
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetch('https://api.adviceslip.com/advice')
      .then(res => res.json())
      .then(data => setAdvice(data.slip.advice));

    fetch("https://api.open-meteo.com/v1/forecast?latitude=33.59&longitude=130.40&current_weather=true")
      .then(res => res.json())
      .then(data => setWeather(data.current_weather));
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    setTimeout(() => {
      setStatus('success');
      const formData = new FormData(e.target);
      const name = formData.get('name');
      const msg = formData.get('message');
    }, 1000);
  };

  return (
    <div className="antialiased text-gray-800 scroll-smooth bg-white">
      <Navbar />
      <Hero />

      <section id="services" className="py-20 container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-16">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            { title: 'Web Development', desc: 'Reactを用いた高速でセキュアな開発', icon: '💻' },
            { title: 'AI Integration', desc: '最新のLLMを活用した業務効率化', icon: '🤖' },
            { title: 'UI/UX Design', desc: '直感的で洗練されたユーザー体験', icon: '🎨' },
          ].map((s, i) => (
            <div key={i} className="p-8 border border-gray-100 rounded-2xl bg-white hover:border-blue-200 hover:shadow-xl transition">
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-xl font-bold mb-2">{s.title}</h3>
              <p className="text-gray-500">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="weather-advice" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border-t-4 border-yellow-400">
              <h3 className="text-gray-400 font-bold mb-4 uppercase tracking-widest text-xs">Current Weather (Fukuoka)</h3>
              {weather ? (
                <div className="flex items-center gap-6">
                  <div className="text-5xl">☀️</div>
                  <div>
                    <p className="text-4xl font-black">{weather.temperature}°C</p>
                    <p className="text-gray-500 text-sm italic">Wind Speed: {weather.windspeed} km/h</p>
                  </div>
                </div>
              ) : <p>Loading weather...</p>}
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border-t-4 border-blue-600">
              <h3 className="text-gray-400 font-bold mb-4 uppercase tracking-widest text-xs">Today's Advice</h3>
              <p className="text-lg italic text-gray-700">"{advice || 'Loading advice...'}"</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 container mx-auto px-6 max-w-4xl">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-gray-100">
          <div className="bg-blue-600 p-10 text-white md:w-1/3">
            <h2 className="text-3xl font-bold mb-6">Contact</h2>
            <p className="opacity-80">プロジェクトのご相談など、お気軽にお問い合わせください。</p>
            <div className="mt-10 pt-10 border-t border-white/20">
              <p className="text-sm font-bold opacity-70 mb-2">Direct Mail</p>
              <a href="mailto:okada.koichiro@tecotec.co.jp" className="text-sm hover:underline break-all">
                okada.koichiro@tecotec.co.jp
              </a>
            </div>
          </div>
          <form onSubmit={handleFormSubmit} className="p-10 md:w-2/3 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold mb-2">お名前</label>
                <input name="name" type="text" required className="w-full bg-gray-50 border-none p-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">メールアドレス</label>
                <input name="email" type="email" required className="w-full bg-gray-50 border-none p-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">メッセージ</label>
              <textarea name="message" rows="4" className="w-full bg-gray-50 border-none p-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition"></textarea>
            </div>
            <button
              disabled={status === 'sending'}
              className={`w-full py-4 rounded-lg font-bold text-white transition ${status === 'sending' ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'}`}
            >
              {status === 'sending' ? '送信中...' : 'この内容で送信する'}
            </button>
            {status === 'success' && (
              <div className="text-center p-4 bg-green-50 rounded-lg animate-pulse">
                <p className="text-green-600 font-bold">送信が完了しました！</p>
                <p className="text-xs text-green-500 mt-1">okada.koichiro@tecotec.co.jp よりご連絡します。</p>
              </div>
            )}
          </form>
        </div>
      </section>

      <footer className="py-10 text-center text-gray-400 text-sm border-t mt-20">
        &copy; 2026 テコテック Inc. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
