import { useState } from 'react';
import Link from 'next/link';
import Layout from '../components/Layout';
import { getAllPosts } from '../lib/posts';

const CAT_LABELS = {
  chemistry: 'Chemistry',
  strategy: 'Strategy',
  motivation: 'Motivation',
};

export default function Home({ posts }) {
  const [activeCat, setActiveCat] = useState('all');

  const filtered = activeCat === 'all'
    ? posts
    : posts.filter(p => p.category === activeCat);

  const featured = filtered.find(p => p.featured);
  const rest = filtered.filter(p => !p.featured);

  return (
    <Layout>
      {/* HERO */}
      <div className="hero">
        <p className="hero-eyebrow">Writing that matters</p>
        <h1>
          Chemistry.<br />
          <em>Strategy.</em><br />
          Motivation.
        </h1>
        <p className="hero-sub">
          Deep dives into the science of chemistry, the art of thinking clearly,
          and the discipline of becoming who you want to be.
        </p>
      </div>

      {/* CATEGORY FILTER */}
      <div className="category-bar">
        {['all', 'chemistry', 'strategy', 'motivation'].map(cat => (
          <button
            key={cat}
            className={`pill${activeCat === cat ? ' active' : ''}`}
            data-cat={cat}
            onClick={() => setActiveCat(cat)}
          >
            {cat === 'all' ? 'All Posts' : CAT_LABELS[cat]}
          </button>
        ))}
      </div>

      {/* POSTS GRID */}
      <div className="posts-grid">
        {featured && (
          <Link href={`/posts/${featured.slug}`}>
            <article className="post-card featured" data-cat={featured.category}>
              <div>
                <p className="card-cat">{CAT_LABELS[featured.category]}</p>
                <h2>{featured.title}</h2>
              </div>
              <div>
                <p>{featured.excerpt}</p>
                <div className="card-meta">
                  <span>{featured.date}</span>
                  <span className="card-read">{featured.readTime} →</span>
                </div>
              </div>
            </article>
          </Link>
        )}

        {rest.map(post => (
          <Link href={`/posts/${post.slug}`} key={post.slug}>
            <article className="post-card" data-cat={post.category}>
              <p className="card-cat">{CAT_LABELS[post.category]}</p>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <div className="card-meta">
                <span>{post.date}</span>
                <span className="card-read">{post.readTime} →</span>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </Layout>
  );
}

export async function getStaticProps() {
  const posts = getAllPosts();
  return { props: { posts } };
}
