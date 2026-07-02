import type { LucideIcon } from 'lucide-react'
import { Atom, Bot, CarFront, Glasses, Rocket, Sparkles } from 'lucide-react'

export interface TechStat {
  value: number
  suffix: string
  label: string
  /** 연도처럼 쉼표 없이 표시할 숫자 */
  plain?: boolean
}

export interface Technology {
  id: string
  name: string
  english: string
  icon: LucideIcon
  /** 디자인 토큰의 포인트 컬러 (index.css @theme 참고) */
  color: string
  tagline: string
  summary: string
  definition: string
  analogy: string
  why: string
  examples: string[]
  stats: TechStat[]
  keywords: string[]
}

export const technologies: Technology[] = [
  {
    id: 'ai',
    name: '생성형 AI',
    english: 'Generative AI',
    icon: Sparkles,
    color: 'var(--color-cyan)',
    tagline: '글·그림·영상·코드를 스스로 만들어내는 인공지능',
    summary:
      '방대한 데이터로 학습해 사람처럼 대화하고, 새로운 콘텐츠를 창작하는 AI. 지금 가장 빠르게 세상을 바꾸고 있는 기술입니다.',
    definition:
      '생성형 AI는 수많은 글과 이미지를 학습한 뒤, 질문이나 요청에 맞춰 완전히 새로운 글·그림·영상·코드를 "생성"해내는 인공지능입니다.',
    analogy:
      '수억 권의 책을 읽은 똑똑한 조수가 옆에 앉아 있다고 상상해 보세요. 무엇을 부탁하든 몇 초 만에 초안을 만들어 주고, 마음에 들 때까지 고쳐 줍니다.',
    why: '검색하던 시대에서 "대화로 일을 시키는" 시대로 바뀌고 있습니다. 보고서 작성, 번역, 코딩, 디자인처럼 전문가만 하던 일의 문턱이 크게 낮아졌고, 신약 개발·과학 연구의 속도까지 끌어올리고 있습니다.',
    examples: [
      'ChatGPT · Claude — 대화하며 글쓰기, 요약, 공부를 도와주는 AI 비서',
      'Midjourney · Nano Banana — 문장 한 줄로 그림과 사진을 만드는 이미지 AI',
      'GitHub Copilot · Claude Code — 개발자 대신 코드를 짜 주는 코딩 AI',
      'AlphaFold — 단백질 구조를 예측해 노벨상까지 이어진 과학 연구 AI',
    ],
    stats: [
      { value: 8, suffix: '억+', label: '대화형 AI 주간 사용자 수' },
      { value: 90, suffix: '%', label: '대기업의 생성형 AI 도입·검토 비율' },
      { value: 10, suffix: '초', label: '보고서 초안이 만들어지는 시간' },
    ],
    keywords: ['LLM', '챗봇', '이미지 생성', 'AI 에이전트'],
  },
  {
    id: 'quantum',
    name: '양자 컴퓨팅',
    english: 'Quantum Computing',
    icon: Atom,
    color: 'var(--color-violet)',
    tagline: '0과 1을 동시에 다루는 완전히 새로운 계산 방식',
    summary:
      '양자역학의 원리를 이용해, 기존 슈퍼컴퓨터로는 수만 년 걸릴 계산을 몇 분 만에 풀어내는 것을 목표로 하는 차세대 컴퓨터입니다.',
    definition:
      '일반 컴퓨터는 0 아니면 1로 계산하지만, 양자 컴퓨터의 "큐비트"는 0과 1을 동시에 가질 수 있습니다. 덕분에 특정 문제를 압도적으로 빠르게 풀 수 있습니다.',
    analogy:
      '미로를 푼다고 생각해 보세요. 일반 컴퓨터는 갈림길을 하나씩 가 보지만, 양자 컴퓨터는 모든 갈림길을 동시에 걸어 보는 탐험가와 같습니다.',
    why: '신약과 배터리 소재 개발은 분자 세계의 시뮬레이션이 핵심인데, 이는 일반 컴퓨터가 가장 못하는 일입니다. 양자 컴퓨터가 성숙하면 재료·의학·금융·암호 분야가 근본적으로 바뀝니다. 지금의 암호 체계를 대체할 "양자 내성 암호" 준비도 이미 시작됐습니다.',
    examples: [
      'Google Willow 칩 — 슈퍼컴퓨터로 10²⁵년 걸릴 계산을 5분 만에 수행',
      'IBM Quantum — 클라우드로 누구나 양자 컴퓨터를 체험 가능',
      '신약·배터리 연구 — 분자 시뮬레이션으로 개발 기간 단축 시도',
      '양자 내성 암호(PQC) — 미래의 해킹에 대비한 새 보안 표준',
    ],
    stats: [
      { value: 105, suffix: '큐비트', label: 'Google Willow 칩의 규모' },
      { value: 5, suffix: '분', label: '슈퍼컴퓨터 10²⁵년 분량의 계산 시간' },
      { value: 2030, suffix: '년대', label: '실용화가 기대되는 시기', plain: true },
    ],
    keywords: ['큐비트', '중첩', '양자 우월성', '양자 암호'],
  },
  {
    id: 'robot',
    name: '휴머노이드 로봇',
    english: 'Humanoid Robot',
    icon: Bot,
    color: 'var(--color-pink)',
    tagline: 'AI라는 두뇌에 사람을 닮은 몸을 달아주다',
    summary:
      '사람의 몸 구조를 닮아, 사람을 위해 만들어진 공간(공장·창고·가정)에서 그대로 일할 수 있는 로봇입니다.',
    definition:
      '휴머노이드는 두 팔과 두 다리로 걷고 물건을 집는, 사람 형태의 로봇입니다. 최근 생성형 AI가 "두뇌" 역할을 하면서 스스로 보고 판단해 움직이는 수준으로 발전하고 있습니다.',
    analogy:
      '챗봇이 "말로 일하는 AI"라면, 휴머노이드는 그 AI에게 몸을 주어 "손발로 일하게 만든 AI"입니다. 세상이 이미 사람 기준으로 지어져 있으니, 사람을 닮은 몸이 가장 활용하기 좋은 셈이죠.',
    why: '전 세계적으로 일할 사람이 줄어드는 시대, 위험하고 반복적인 일을 대신할 존재가 필요합니다. 공장·물류창고에서 시작해 언젠가 가정까지 들어온다면, 스마트폰 이후 가장 큰 산업이 될 것이라는 전망도 있습니다.',
    examples: [
      'Tesla Optimus — 전기차 공장에서 부품 운반을 학습 중인 로봇',
      'Figure — BMW 공장에서 조립 작업을 시험한 AI 휴머노이드',
      'Boston Dynamics Atlas — 백덤블링까지 하는 운동 능력의 끝판왕',
      'Unitree — 누구나 살 수 있는 가격대를 연 중국의 로봇 기업',
    ],
    stats: [
      { value: 38, suffix: '억 달러', label: '2035년 예상 시장 규모 (골드만삭스)' },
      { value: 2026, suffix: '년', label: '양산 원년으로 꼽히는 해', plain: true },
      { value: 24, suffix: '시간', label: '지치지 않고 일할 수 있는 시간' },
    ],
    keywords: ['피지컬 AI', '액추에이터', '자율 작업', '스마트 팩토리'],
  },
  {
    id: 'xr',
    name: '공간 컴퓨팅',
    english: 'Spatial Computing (AR/VR)',
    icon: Glasses,
    color: 'var(--color-amber)',
    tagline: '화면 밖으로 나온 컴퓨터, 현실 위에 그려지는 디지털',
    summary:
      '안경이나 헤드셋을 쓰면 눈앞의 현실 공간 위에 디지털 화면과 3D 콘텐츠가 겹쳐 보이는 기술입니다.',
    definition:
      '공간 컴퓨팅은 현실 공간 자체를 화면처럼 쓰는 기술입니다. 가상현실(VR)은 완전히 다른 세계로 들어가고, 증강현실(AR)은 현실 위에 디지털 정보를 얹습니다.',
    analogy:
      '지금은 손바닥만 한 스마트폰 화면 안에서 모든 걸 하지만, 공간 컴퓨팅 시대에는 거실 벽이 영화관이 되고, 책상 위에 3D 설계도가 떠 있는 식으로 "온 세상이 화면"이 됩니다.',
    why: '스마트폰 다음의 컴퓨터 형태를 두고 빅테크가 총력전을 벌이는 분야입니다. 수술 시뮬레이션, 파일럿 훈련, 공장 설비를 똑같이 복제한 "디지털 트윈"처럼 산업 현장에서 이미 가치를 증명하고 있습니다.',
    examples: [
      'Apple Vision Pro — 눈과 손짓만으로 조작하는 공간 컴퓨터',
      'Meta Quest — 가장 대중적인 VR 헤드셋, 게임과 피트니스에 활용',
      '스마트 글래스 — AI와 대화하며 눈앞 상황을 인식하는 안경',
      '디지털 트윈 — 공장·도시를 가상에 복제해 미리 실험하는 기술',
    ],
    stats: [
      { value: 2300, suffix: '만+', label: '판매된 Quest 시리즈 대수' },
      { value: 12, suffix: '개', label: 'Vision Pro에 탑재된 카메라 수' },
      { value: 90, suffix: 'Hz+', label: '멀미 없는 경험을 위한 화면 주사율' },
    ],
    keywords: ['VR', 'AR', 'MR', '디지털 트윈'],
  },
  {
    id: 'auto',
    name: '자율주행',
    english: 'Autonomous Driving',
    icon: CarFront,
    color: 'var(--color-lime)',
    tagline: '운전대를 잡지 않아도 도시를 달리는 자동차',
    summary:
      '카메라·레이더·라이다로 세상을 인식하고 AI가 판단해 스스로 달리는 자동차. 이미 미국 여러 도시에서 무인 택시가 유료로 달리고 있습니다.',
    definition:
      '자율주행차는 사람 대신 센서(눈)와 AI(두뇌)가 주변을 인식하고 판단해 운전하는 자동차입니다. 보조 수준(레벨 2)부터 완전 무인(레벨 5)까지 단계로 나뉩니다.',
    analogy:
      '수백만 명의 운전 경험을 모두 학습한 베테랑 기사가 24시간 졸지도, 한눈팔지도 않고 운전한다고 생각하면 됩니다. 사람의 실수로 일어나는 사고를 줄이는 것이 핵심 목표입니다.',
    why: '교통사고의 대부분은 사람의 실수에서 나옵니다. 자율주행이 보편화되면 사고·교통체증·주차 문제의 풍경이 달라지고, 이동 시간이 "자유 시간"으로 바뀝니다. 운송·물류 산업의 비용 구조도 근본적으로 변합니다.',
    examples: [
      'Waymo — 미국 주요 도시에서 운전자 없는 로보택시 유료 운행 중',
      'Tesla FSD — 카메라와 AI만으로 목적지까지 주행하는 소프트웨어',
      '자율주행 트럭 — 고속도로 장거리 화물 운송 시험 운행',
      '서울 심야 자율주행 버스 — 국내에서도 달리는 자율주행 대중교통',
    ],
    stats: [
      { value: 25, suffix: '만+', label: 'Waymo의 주간 유료 운행 횟수' },
      { value: 90, suffix: '%', label: '사람 실수로 발생하는 교통사고 비율' },
      { value: 5, suffix: '단계', label: '자율주행 기술 레벨 (1~5)' },
    ],
    keywords: ['라이다', '로보택시', '레벨 4', 'V2X'],
  },
  {
    id: 'space',
    name: '우주 기술',
    english: 'Space Technology',
    icon: Rocket,
    color: 'var(--color-sky)',
    tagline: '로켓 재사용이 연 뉴 스페이스 시대',
    summary:
      '한 번 쓰고 버리던 로켓을 비행기처럼 재사용하면서 우주로 가는 비용이 극적으로 낮아졌고, 민간 기업이 주도하는 우주 산업이 폭발적으로 성장 중입니다.',
    definition:
      '우주 기술은 로켓 발사, 인공위성, 우주 탐사를 아우르는 분야입니다. 최근의 핵심 변화는 "재사용 로켓"으로, 발사 비용을 10분의 1 수준으로 낮추며 우주의 문턱을 허물었습니다.',
    analogy:
      '비행기를 한 번 타고 버린다면 항공권이 수십억 원이겠죠. 로켓도 마찬가지였습니다. 재사용 로켓은 "타고 버리는 비행기"를 "다시 타는 비행기"로 바꾼 혁신입니다.',
    why: '위성 인터넷은 오지·재난 지역까지 연결하고, 위성 데이터는 기후 관측·농업·국방의 눈이 됩니다. 달과 화성 탐사는 자원과 과학의 새 지평이며, 우주는 이미 국가가 아닌 기업들의 경쟁 무대가 됐습니다.',
    examples: [
      'SpaceX Falcon 9 — 같은 로켓을 20회 이상 재사용하는 발사체',
      'Starlink — 8천 기 이상의 위성으로 전 세계에 인터넷 제공',
      'Starship — 화성 이주를 목표로 개발 중인 초대형 우주선',
      'Artemis — 인류를 다시 달로 보내는 국제 유인 탐사 계획',
    ],
    stats: [
      { value: 130, suffix: '회+', label: 'SpaceX의 연간 로켓 발사 횟수' },
      { value: 8000, suffix: '기+', label: '궤도에서 작동 중인 Starlink 위성' },
      { value: 10, suffix: '분의 1', label: '재사용으로 낮아진 발사 비용' },
    ],
    keywords: ['재사용 로켓', '위성 인터넷', '달 탐사', '뉴 스페이스'],
  },
]
