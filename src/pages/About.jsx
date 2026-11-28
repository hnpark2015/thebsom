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
      <HandDrawnDivider />
      <p className="about__disclosure">
        일부 게시물에는 제휴 링크(affiliate link)가 포함되어 있을 수 있습니다. 해당
        링크를 통해 구매가 이루어지면 저에게 소정의 수수료가 지급될 수 있으며,
        이는 구매자분께 추가 비용을 발생시키지 않습니다. 소개하는 제품은 실제로
        사용해보고 만족한 것만 정직하게 추천하는 것을 원칙으로 하고 있습니다.
      </p>
    </div>
  )
}
