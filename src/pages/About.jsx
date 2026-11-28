import HandDrawnDivider from '../components/HandDrawnDivider'
import './About.css'

export default function About() {
  return (
    <div className="about container">
      <h1 className="about__title hand-underline">소개</h1>
      <HandDrawnDivider />
      <p>미국에서 회사 다니고 아이 키우는 브솜입니다.</p>
      <p>
        직장 생활과 육아, 미국 살면서 겪는 일을 만화로 그립니다.
      </p>
      <p>
        인스타그램{' '}
        <a
          className="about__link"
          href="https://www.instagram.com/bsom.daylog"
          target="_blank"
          rel="noopener noreferrer"
        >
          @bsom.daylog
        </a>
      </p>
    </div>
  )
}
