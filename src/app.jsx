
import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Plane, MapPin, CalendarDays, Users, Search, ArrowRight,
  Sparkles, ShieldCheck, Languages, Wallet, Compass, Hotel,
  Heart, Menu, X, CheckCircle2, Bot, MessageCircle, Leaf,
  Bookmark, Route, Mountain, Waves, Landmark, Send
} from 'lucide-react';
import './style.css';

const API_URL = https://jugadu-junction.onrender.com
const destinations = [
  { name: 'Manali', state: 'Himachal Pradesh', tag: 'Mountains', days: '4–5 days', price: '₹8,500', icon: Mountain, tone: 'mountain' },
  { name: 'Goa', state: 'Goa', tag: 'Beaches', days: '3–4 days', price: '₹7,000', icon: Waves, tone: 'beach' },
  { name: 'Jaipur', state: 'Rajasthan', tag: 'Culture', days: '2–3 days', price: '₹5,500', icon: Landmark, tone: 'heritage' },
  { name: 'Coorg', state: 'Karnataka', tag: 'Nature', days: '2–3 days', price: '₹4,500', icon: Leaf, tone: 'forest' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [days, setDays] = useState('3');
  const [travellers, setTravellers] = useState('2');
  const [budget, setBudget] = useState('15000');
  const [interest, setInterest] = useState('Nature & adventure');

  const [trip, setTrip] = useState(null);
  const [saved, setSaved] = useState(false);
  const [tripLoading, setTripLoading] = useState(false);
  const [tripError, setTripError] = useState('');

  const [chat, setChat] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: 'Hi! I’m MUSAFIR AI. Ask me anything about destinations, budgets or your next journey!'
    }
  ]);

  const [language, setLanguage] = useState('English');

  const makeTrip = async () => {
    if (tripLoading) return;

    if (!destination.trim()) {
      alert('Please enter your destination.');
      return;
    }

    setTripLoading(true);
    setTripError('');
    setTrip(null);

    try {
      const response = await fetch(`${API_URL}/api/plan-trip`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          destination: destination.trim(),
          days: Number(days),
          travellers: Number(travellers),
          budget: Number(budget),
          interests: interest
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.details || data.error || 'Trip planning failed.');
      }

      setTrip({
        place: destination,
        date: date || 'Flexible dates',
        travellers,
        budget,
        interest,
        result: data
      });

      setSaved(false);

      setTimeout(() => {
        document.getElementById('itinerary')?.scrollIntoView({
          behavior: 'smooth'
        });
      }, 100);

    } catch (error) {
      setTripError(error.message);
    } finally {
      setTripLoading(false);
    }
  };

  const sendChat = async () => {
    if (!chat.trim() || chatLoading) return;

    const question = chat.trim();

    setMessages(previous => [
      ...previous,
      { from: 'user', text: question }
    ]);

    setChat('');
    setChatLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: question
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.details?.error?.message || data.error || 'Chat failed.');
      }

      setMessages(previous => [
        ...previous,
        {
          from: 'bot',
          text: data.reply || 'No response generated.'
        }
      ]);

    } catch (error) {
      setMessages(previous => [
        ...previous,
        {
          from: 'bot',
          text: `Sorry, something went wrong: ${error.message}`
        }
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app">

      <header className="nav">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark"><Plane size={21} /></span>
          <span>MUSAFIR<small>HAR SAFAR, SMART SAFAR</small></span>
        </a>

        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#explore" onClick={closeMenu}>Explore</a>
          <a href="#how" onClick={closeMenu}>How it works</a>
          <a href="#agents" onClick={closeMenu}>AI Agents</a>
          <a href="#safety" onClick={closeMenu}>Safety</a>
        </nav>

        <div className="nav-actions">
          <select value={language} onChange={e => setLanguage(e.target.value)}>
            <option>English</option>
            <option>हिन्दी</option>
            <option>ಕನ್ನಡ</option>
          </select>
          <a className="nav-cta" href="#planner">
            Plan a trip <ArrowRight size={16} />
          </a>
        </div>
      </header>

      <main>

        <section className="hero" id="home">
          <div className="hero-bg"></div>

          <div className="hero-content">
            <div className="eyebrow">
              <Sparkles size={15} /> YOUR AI-POWERED TRAVEL COMPANION
            </div>

            <h1>
              Every journey has<br />
              <em>a story.</em> Make yours<br />
              unforgettable.
            </h1>

            <p>
              Personalised trips, thoughtful budgets and local discoveries —
              brought together in one smart travel companion.
            </p>

            <div className="hero-buttons">
              <a className="btn primary" href="#planner">
                Plan my journey <ArrowRight size={17} />
              </a>
              <a className="btn ghost" href="#explore">
                <Compass size={17} /> Explore destinations
              </a>
            </div>

            <div className="hero-proof">
              <span><CheckCircle2 /> Personalised plans</span>
              <span><ShieldCheck /> Safety-first travel</span>
              <span><Languages /> Multilingual-ready</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="photo-card main-photo">
              <div className="photo-label">
                <span>DISCOVER INDIA</span>
                <strong>The mountains are calling.</strong>
              </div>
            </div>

            <div className="floating-card trip-float">
              <span className="float-icon"><MapPin /></span>
              <div><b>Your next escape</b><small>Made around you</small></div>
              <ArrowRight size={18} />
            </div>

            <div className="floating-card rating-float">
              <div className="avatar-stack"><i>✦</i><i>旅</i><i>✺</i></div>
              <div><b>Travel your way</b><small>Not one-size-fits-all</small></div>
            </div>

            <div className="sun-shape"></div>
          </div>

          <div className="hero-bottom">
            <span>01 / 04</span><span className="line"></span>
            <span>TRAVEL BEYOND THE ORDINARY</span>
          </div>
        </section>

        <section className="planner-section section" id="planner">
          <div className="section-heading">
            <div>
              <div className="eyebrow dark">
                <Sparkles size={15} /> YOUR JOURNEY STARTS HERE
              </div>
              <h2>Where to next?</h2>
              <p>Tell us about your dream trip. MUSAFIR will shape a plan around you.</p>
            </div>

            <div className="heading-note">
              <Bot />
              <span>AI-assisted trip planning<br /><b>Human-approved decisions</b></span>
            </div>
          </div>

          <div className="planner-card">
            <div className="form-grid">

              <label className="field wide">
                <span><MapPin /> Destination</span>
                <input
                  value={destination}
                  onChange={e => setDestination(e.target.value)}
                  placeholder="e.g. Manali, Goa, Jaipur..."
                />
              </label>

              <label className="field">
                <span><CalendarDays /> Travel date</span>
                <input
                  type="date"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                />
              </label>

              <label className="field">
                <span><CalendarDays /> Trip duration</span>
                <select value={days} onChange={e => setDays(e.target.value)}>
                  <option value="1">1 day</option>
                  <option value="2">2 days</option>
                  <option value="3">3 days</option>
                  <option value="4">4 days</option>
                  <option value="5">5 days</option>
                  <option value="7">7 days</option>
                </select>
              </label>

              <label className="field">
                <span><Users /> Travellers</span>
                <select value={travellers} onChange={e => setTravellers(e.target.value)}>
                  <option value="1">1 traveller</option>
                  <option value="2">2 travellers</option>
                  <option value="3">3 travellers</option>
                  <option value="4">4 travellers</option>
                  <option value="5">5 travellers</option>
                </select>
              </label>

              <label className="field">
                <span><Wallet /> Total budget (₹)</span>
                <input
                  type="number"
                  min="1000"
                  value={budget}
                  onChange={e => setBudget(e.target.value)}
                />
              </label>

              <label className="field">
                <span><Compass /> What do you enjoy?</span>
                <select value={interest} onChange={e => setInterest(e.target.value)}>
                  <option>Nature & adventure</option>
                  <option>Food & culture</option>
                  <option>Relaxation</option>
                  <option>History & heritage</option>
                  <option>Family-friendly experiences</option>
                </select>
              </label>

            </div>

            <div className="planner-bottom">
              <span><ShieldCheck size={16} /> No booking or payment happens without your approval.</span>

              <button
                className="btn primary"
                onClick={makeTrip}
                disabled={tripLoading}
              >
                {tripLoading ? 'AI agents are planning...' : 'Build my itinerary'}
                <Sparkles size={17} />
              </button>
            </div>

            {tripError && (
              <p className="demo-note" role="alert">
                Trip planning error: {tripError}
              </p>
            )}
          </div>
        </section>

        {trip && (
          <section className="itinerary section" id="itinerary">
            <div className="itinerary-top">
              <div>
                <div className="eyebrow dark">YOUR AI-GENERATED TRIP</div>
                <h2>{trip.place}, your way.</h2>
                <p>
                  {trip.date} · {trip.days || days} days · {trip.travellers} traveller(s)
                  · ₹{Number(trip.budget || 0).toLocaleString('en-IN')} budget
                  · {trip.interest}
                </p>
              </div>

              <button className="save-btn" onClick={() => setSaved(!saved)}>
                <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} />
                {saved ? 'Saved to My Trips' : 'Save trip'}
              </button>
            </div>

            <div className="agent-status">
              <span className="pulse"></span>
              <b>AI planning workflow completed</b>
              <span>Research · Budget · Local Discovery · Travel Planner</span>
            </div>

            <div className="planner-card">
              <h3>AI Travel Plan</h3>
              <pre style={{
                whiteSpace: 'pre-wrap',
                overflowWrap: 'anywhere',
                fontFamily: 'inherit',
                lineHeight: 1.7
              }}>
                {typeof trip.result === 'string'
                  ? trip.result
                  : JSON.stringify(trip.result, null, 2)}
              </pre>
            </div>

            <p className="demo-note">
              AI-generated suggestions are estimates. Verify travel details,
              prices and local conditions before making bookings.
            </p>
          </section>
        )}

        <section className="section explore-section" id="explore">
          <div className="section-heading">
            <div>
              <div className="eyebrow dark">FIND YOUR KIND OF INDIA</div>
              <h2>Places that stay with you.</h2>
              <p>From misty hills to sunlit shores, start with a little inspiration.</p>
            </div>
            <a className="text-link" href="#planner">
              Plan a custom trip <ArrowRight size={16} />
            </a>
          </div>

          <div className="destination-grid">
            {destinations.map(d => {
              const Icon = d.icon;

              return (
                <article className="destination-card" key={d.name}>
                  <div className={`destination-image ${d.tone}`}>
                    <span className="destination-tag">{d.tag}</span>
                    <Icon size={43} />
                    <button
                      aria-label={`Plan trip to ${d.name}`}
                      onClick={() => {
                        setDestination(d.name);
                        document.getElementById('planner')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      <ArrowRight />
                    </button>
                  </div>

                  <div className="destination-info">
                    <div><h3>{d.name}</h3><p>{d.state}</p></div>
                    <div className="destination-meta">
                      <span>{d.days}</span><b>from {d.price}</b>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="how-section section" id="how">
          <div className="section-heading centered">
            <div className="eyebrow"><Sparkles size={15} /> SIMPLE BY DESIGN</div>
            <h2>Less planning stress.<br /><em>More living the journey.</em></h2>
            <p>One connected experience, from your first idea to your way back home.</p>
          </div>

          <div className="steps">
            <div className="step">
              <span>01</span><MapPin />
              <h3>Tell us what you love</h3>
              <p>Share your destination, dates, budget and travel style.</p>
            </div>
            <div className="step">
              <span>02</span><Bot />
              <h3>AI agents work together</h3>
              <p>Specialist agents plan, compare and organise relevant options.</p>
            </div>
            <div className="step">
              <span>03</span><CheckCircle2 />
              <h3>Review & approve</h3>
              <p>Explore your itinerary and approve important actions yourself.</p>
            </div>
          </div>
        </section>

        <section className="agents-section section" id="agents">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><Bot size={15} /> BEYOND A BASIC CHATBOT</div>
              <h2>A team of agents.<br /><em>One better journey.</em></h2>
              <p>MUSAFIR is designed around specialised agents that collaborate to create a useful travel plan.</p>
            </div>
          </div>

          <div className="agent-grid">
            <article>
              <div className="agent-icon blue"><Compass /></div>
              <h3>Travel Planner Agent</h3>
              <p>Turns your preferences into a structured, day-wise itinerary.</p>
              <small>PLAN · SEQUENCE · PERSONALISE</small>
            </article>
            <article>
              <div className="agent-icon orange"><Wallet /></div>
              <h3>Budget Agent</h3>
              <p>Estimates trip costs and helps balance experiences with your budget.</p>
              <small>ESTIMATE · COMPARE · OPTIMISE</small>
            </article>
            <article>
              <div className="agent-icon green"><Search /></div>
              <h3>Research Agent</h3>
              <p>Helps organise destination information for trip planning.</p>
              <small>RESEARCH · SUMMARISE · ORGANISE</small>
            </article>
            <article>
              <div className="agent-icon pink"><Heart /></div>
              <h3>Local Discovery Agent</h3>
              <p>Suggests local food, culture and community experiences.</p>
              <small>DISCOVER · CONNECT · SUPPORT</small>
            </article>
          </div>

          <div className="workflow-strip">
            <span><Sparkles /> Shared trip context & memory</span>
            <ArrowRight />
            <span><Route /> Coordinated multi-step workflow</span>
            <ArrowRight />
            <span><ShieldCheck /> Human approval checkpoint</span>
          </div>
        </section>

        <section className="assistant-section section">
          <div className="assistant-copy">
            <div className="eyebrow dark">
              <MessageCircle size={15} /> YOUR TRAVEL COMPANION
            </div>
            <h2>Big question?<br /><em>Just ask.</em></h2>
            <p>Ask MUSAFIR about destinations, trip styles and travel preparation.</p>
            <div className="language-pills">
              <span>English</span><span>हिन्दी</span><span>ಕನ್ನಡ</span><span>More languages</span>
            </div>
          </div>

          <div className="chat-card">
            <div className="chat-head">
              <div className="bot-avatar"><Bot /></div>
              <div>
                <b>MUSAFIR Assistant</b>
                <small><span className="online-dot"></span> AI assistant</small>
              </div>
              <span className="chat-language">
                <Languages size={15} /> {language}
              </span>
            </div>

            <div className="chat-messages">
              {messages.map((m, i) => (
                <div key={i} className={`message ${m.from}`}>
                  {m.from === 'bot' && <Bot size={15} />}
                  <p>{m.text}</p>
                </div>
              ))}

              {chatLoading && (
                <div className="message bot">
                  <Bot size={15} /><p>MUSAFIR is thinking...</p>
                </div>
              )}
            </div>

            <form
              className="chat-input"
              onSubmit={e => {
                e.preventDefault();
                sendChat();
              }}
            >
              <input
                value={chat}
                onChange={e => setChat(e.target.value)}
                placeholder="Ask about your next journey..."
                disabled={chatLoading}
              />
              <button aria-label="Send message" disabled={chatLoading}>
                <Send size={17} />
              </button>
            </form>

            <div className="demo-note">
              AI responses are generated through the MUSAFIR backend.
            </div>
          </div>
        </section>

        <section className="safety-section section" id="safety">
          <div className="safety-icon"><ShieldCheck /></div>
          <div>
            <div className="eyebrow">TRAVEL WITH CONFIDENCE</div>
            <h2>Your safety is part<br />of the journey.</h2>
            <p>Find essential travel guidance and understand local safety information before you go.</p>
          </div>
          <div className="safety-points">
            <span><CheckCircle2 /> Travel guidance</span>
            <span><CheckCircle2 /> Emergency contact information</span>
            <span><CheckCircle2 /> Responsible travel tips</span>
            <small>Emergency calling and live location sharing are not enabled in this prototype.</small>
          </div>
        </section>

      </main>

      <footer>
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark"><Plane size={19} /></span>
          <span>MUSAFIR<small>HAR SAFAR, SMART SAFAR</small></span>
        </a>
        <p>Your journey. Your budget. Your way.</p>
        <span>© 2026 MUSAFIR · Hackathon prototype</span>
      </footer>

    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
