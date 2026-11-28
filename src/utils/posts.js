// src/posts 폴더의 마크다운 파일을 읽어 포스트 목록으로 변환합니다.
// 새 글을 추가하려면 이 폴더에 .md 파일 하나만 추가하면 자동으로 반영됩니다.
const modules = import.meta.glob('../posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

function parseFrontmatter(raw) {
  const normalized = raw.replace(/\r\n/g, '\n')
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!match) return { data: {}, content: normalized.trim() }

  const [, frontmatter, content] = match
  const data = {}

  frontmatter.split('\n').forEach((line) => {
    const index = line.indexOf(':')
    if (index === -1) return
    const key = line.slice(0, index).trim()
    const value = line
      .slice(index + 1)
      .trim()
      .replace(/^["']|["']$/g, '')
    data[key] = value
  })

  return { data, content: content.trim() }
}

let cachedPosts = null

export function getAllPosts() {
  if (cachedPosts) return cachedPosts

  cachedPosts = Object.entries(modules)
    .map(([path, raw]) => {
      const slug = path.split('/').pop().replace(/\.md$/, '')
      const { data, content } = parseFrontmatter(raw)

      return {
        slug,
        content,
        title: data.title || slug,
        date: data.date || '',
        category: data.category || '',
        cover: data.cover || '',
        excerpt: data.excerpt || '',
      }
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date))

  return cachedPosts
}

export function getPostBySlug(slug) {
  return getAllPosts().find((post) => post.slug === slug)
}
