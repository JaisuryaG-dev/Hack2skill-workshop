import { useState } from 'react';
import { motion } from 'framer-motion';
import Universe from './Universe';

const features = [
  'AI Assistant',
  'Calendar',
  'Notes',
  'Finance',
  'Health',
  'Learning Roadmap',
  'Career Planning',
  'Document Search',
  'Reminders',
  'Memory Timeline',
  'Voice Interaction',
];

function App() {
  const [query, setQuery] = useState('');
  const suggestions = features.filter((feature) =>
    feature.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">HumanOS AI</p>
          <h1>Personal intelligence, built for your day.</h1>
        </div>
      </header>

      <main className="content-grid">
        <section className="hero-card">
          <h2>Welcome to your workspace</h2>
          <p>
            Browse features, ask the assistant, and launch your day from one
            intelligent hub.
          </p>
          <div className="search-box">
            <label htmlFor="search">Search features</label>
            <input
              id="search"
              type="search"
              placeholder="Find notes, schedule, or AI help"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <div className="suggestions">
            {suggestions.length > 0 ? (
              suggestions.map((feature) => (
                <button key={feature} className="suggestion-chip">
                  {feature}
                </button>
              ))
            ) : (
              <p className="empty-state">No matching feature found.</p>
            )}
          </div>
        </section>

        <section className="assistant-panel">
          <motion.div
            className="assistant-card"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h2>Ask your assistant</h2>
            <p>Start a quick prompt or preview AI tasks.</p>
            <div className="assistant-actions">
              <button>Summarize notes</button>
              <button>Schedule meeting</button>
              <button>Search documents</button>
            </div>
            <div className="assistant-input">
              <input
                type="text"
                placeholder="Try: 'Plan my week'"
                aria-label="Assistant query"
              />
            </div>
          </motion.div>

          <Universe />
        </section>
      </main>

      <section className="feature-grid">
        {features.map((feature) => (
          <motion.article
            key={feature}
            className="feature-card"
            whileHover={{ y: -5 }}
            transition={{ type: 'spring', stiffness: 250, damping: 22 }}
          >
            <h3>{feature}</h3>
            <p>
              A lightweight preview of the {feature.toLowerCase()} feature.
            </p>
          </motion.article>
        ))}
      </section>
    </div>
  );
}

export default App;
