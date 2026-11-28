import { useParams, Link, Navigate } from 'react-router-dom'
import { marked } from 'marked'
import DOMPurify from 'dompurify'
import { getPostBySlug } from '../utils/posts'
import HandDrawnDivider from '../components/HandDrawnDivider'
import './PostDetail.css'

export default function PostDetail() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)

  if (!post) return <Navigate to="/" replace />

  const html = DOMPurify.sanitize(marked.parse(post.content))

  return (
    <article className="post-detail container">
      <Link to="/" className="post-detail__back">
        ← 목록으로
      </Link>

      <div className="post-detail__meta">
        {post.category && <span className="tag">{post.category}</span>}
        {post.date && <time>{post.date}</time>}
      </div>

      <h1 className="post-detail__title">{post.title}</h1>

      <HandDrawnDivider />

      <div
        className="post-detail__content"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </article>
  )
}
