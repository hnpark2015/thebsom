import { Link } from 'react-router-dom'
import './PostCard.css'

export default function PostCard({ post, featured = false }) {
  return (
    <Link
      to={`/post/${post.slug}`}
      className={`post-card${featured ? ' post-card--featured' : ''}`}
    >
      <div className="post-card__media placeholder-texture">
        {post.cover && (
          <img src={post.cover} alt={post.title} loading="lazy" />
        )}
      </div>
      <div className="post-card__body">
        {post.category && (
          <span className="tag post-card__tag">{post.category}</span>
        )}
        <h3 className="post-card__title">{post.title}</h3>
        {post.excerpt && (
          <p className="post-card__excerpt">{post.excerpt}</p>
        )}
        {post.date && <time className="post-card__date">{post.date}</time>}
      </div>
    </Link>
  )
}
