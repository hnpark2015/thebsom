import { Link } from 'react-router-dom'
import './PostRow.css'

const TONES = ['', ' post-row--tone-alt', ' post-row--tone-accent']

export default function PostRow({ post, index = 0 }) {
  const reverse = index % 2 === 1
  const tone = TONES[index % TONES.length]

  return (
    <Link
      to={`/post/${post.slug}`}
      className={`post-row${reverse ? ' post-row--reverse' : ''}${tone}`}
    >
      <div className="post-row__media placeholder-texture">
        {post.cover && (
          <img src={post.cover} alt={post.title} loading="lazy" />
        )}
      </div>
      <div className="post-row__body">
        {post.category && (
          <span className="tag post-row__tag">{post.category}</span>
        )}
        <h2 className="post-row__title">{post.title}</h2>
        {post.excerpt && <p className="post-row__excerpt">{post.excerpt}</p>}
        <span className="post-row__link">
          자세히 보기 <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  )
}
