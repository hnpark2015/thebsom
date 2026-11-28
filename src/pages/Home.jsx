import { getAllPosts } from '../utils/posts'
import Logo from '../components/Logo'
import PostRow from '../components/PostRow'
import './Home.css'

export default function Home() {
  const posts = getAllPosts()

  return (
    <div className="home">
      <section className="home__hero container">
        <Logo size="lg" />
      </section>

      {posts.length === 0 ? (
        <p className="home__empty container">
          아직 작성된 글이 없습니다. <code>src/posts</code> 폴더에 마크다운
          파일을 추가해보세요.
        </p>
      ) : (
        <section className="post-rows">
          {posts.map((post, index) => (
            <PostRow key={post.slug} post={post} index={index} />
          ))}
        </section>
      )}
    </div>
  )
}
