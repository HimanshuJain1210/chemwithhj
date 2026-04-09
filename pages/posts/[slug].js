import Link from 'next/link';
import Layout from '../../components/Layout';
import { getPost, getAllSlugs } from '../../lib/posts';

const CAT_LABELS = {
  chemistry: 'Chemistry',
  strategy: 'Strategy',
  motivation: 'Motivation',
};

export default function PostPage({ post }) {
  return (
    <Layout>
      <div className="article-wrap">
        <Link href="/" className="back-btn">← Back to all posts</Link>

        <header className="article-header">
          <p className="article-cat" data-cat={post.category}>
            {CAT_LABELS[post.category] || post.category}
          </p>
          <h1 className="article-title">{post.title}</h1>
          <div className="article-meta">
            <span>{post.date}</span>
            <span>{post.readTime} read</span>
          </div>
        </header>

        <div
          className="article-body"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </div>
    </Layout>
  );
}

export async function getStaticPaths() {
  return { paths: getAllSlugs(), fallback: false };
}

export async function getStaticProps({ params }) {
  const post = await getPost(params.slug);
  return { props: { post } };
}
