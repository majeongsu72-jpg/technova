import type { LucideIcon } from 'lucide-react'
import {
  Blocks,
  Boxes,
  Palette,
  ShieldCheck,
  Wand2,
  Wind,
  Zap,
} from 'lucide-react'

export interface StackItem {
  name: string
  role: string
  icon: LucideIcon
  color: string
  description: string
}

/** 이 웹사이트를 실제로 만드는 데 사용한 기술들 */
export const stack: StackItem[] = [
  {
    name: 'React',
    role: '프론트엔드 프레임워크',
    icon: Blocks,
    color: 'var(--color-cyan)',
    description:
      '화면을 "컴포넌트"라는 레고 블록처럼 조립하는 도구입니다. 이 사이트의 카드, 버튼, 섹션이 모두 하나하나의 블록이에요. 페이스북(메타)이 만들었고, 전 세계에서 가장 많이 쓰입니다.',
  },
  {
    name: 'TypeScript',
    role: '프로그래밍 언어',
    icon: ShieldCheck,
    color: 'var(--color-sky)',
    description:
      '자바스크립트에 "타입 검사"를 더한 언어입니다. 코드를 실행하기 전에 오타나 실수를 미리 잡아 주는 맞춤법 검사기 같은 존재라, 큰 프로젝트일수록 필수로 쓰입니다.',
  },
  {
    name: 'Vite',
    role: '빌드 도구 · 개발 서버',
    icon: Zap,
    color: 'var(--color-amber)',
    description:
      '코드를 저장하면 브라우저에 즉시 반영해 주는 초고속 개발 서버입니다. 완성된 사이트를 배포용으로 작고 빠르게 포장(빌드)하는 일도 담당해요. 이름은 프랑스어로 "빠르다"는 뜻입니다.',
  },
  {
    name: 'Tailwind CSS',
    role: '스타일링 도구',
    icon: Wind,
    color: 'var(--color-cyan)',
    description:
      '미리 만들어진 스타일 조각(클래스)을 조합해 디자인하는 도구입니다. CSS 파일을 오가지 않고 HTML 안에서 바로 꾸밀 수 있어 요즘 가장 인기 있는 방식이에요.',
  },
  {
    name: '디자인 시스템',
    role: '디자인 토큰 + UI 컴포넌트',
    icon: Palette,
    color: 'var(--color-pink)',
    description:
      '색상·글꼴·간격을 "토큰"이라는 변수로 한곳에 정의하고, 카드·배지·버튼 같은 UI 부품을 재사용합니다. 덕분에 사이트 전체의 디자인이 일관되고, 색 하나만 바꿔도 전체가 함께 바뀌어요.',
  },
  {
    name: 'Framer Motion',
    role: '애니메이션 · 인터랙션',
    icon: Wand2,
    color: 'var(--color-violet)',
    description:
      '스크롤하면 스르륵 나타나는 효과, 숫자가 차오르는 카운터, 부드러운 호버 반응이 모두 이 라이브러리 작품입니다. "어떻게 움직일지"만 선언하면 복잡한 계산은 알아서 해 줘요.',
  },
  {
    name: 'Three.js (R3F)',
    role: '3D 그래픽',
    icon: Boxes,
    color: 'var(--color-lime)',
    description:
      '웹 브라우저에서 3D를 그리는 표준 라이브러리입니다. 첫 화면의 일렁이는 구체와 떠다니는 입자들이 Three.js로 만든 실시간 3D예요. React Three Fiber(R3F)로 React와 자연스럽게 연결했습니다.',
  },
]

/** 초보자를 위한 추천 학습 순서 */
export const learningPath = [
  { step: 'HTML & CSS', desc: '웹의 뼈대와 옷 — 모든 것의 시작' },
  { step: 'JavaScript', desc: '웹을 움직이게 하는 언어' },
  { step: 'React', desc: '컴포넌트로 화면을 조립하는 법' },
  { step: 'Tailwind CSS', desc: '빠르고 일관된 스타일링' },
  { step: 'TypeScript', desc: '실수를 줄이는 안전장치' },
  { step: 'Motion & 3D', desc: '애니메이션과 Three.js로 감동 더하기' },
]
