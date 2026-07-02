export interface TimelineEvent {
  year: string
  title: string
  description: string
  color: string
}

export const timeline: TimelineEvent[] = [
  {
    year: '2016',
    title: '알파고, 이세돌을 이기다',
    description:
      'AI가 인간 최고수를 바둑에서 꺾으며 전 세계에 "AI의 시대"가 온다는 것을 알린 상징적 사건.',
    color: 'var(--color-cyan)',
  },
  {
    year: '2017',
    title: '트랜스포머 논문 발표',
    description:
      '"Attention Is All You Need" — 오늘날 모든 생성형 AI의 뼈대가 된 구조가 이 한 편의 논문에서 시작됐다.',
    color: 'var(--color-violet)',
  },
  {
    year: '2019',
    title: '구글, 양자 우월성 첫 주장',
    description:
      '슈퍼컴퓨터로 1만 년 걸릴 계산을 양자 칩 "시커모어"가 200초 만에 수행했다고 발표.',
    color: 'var(--color-violet)',
  },
  {
    year: '2020',
    title: '알파폴드2, 단백질 구조 해독',
    description:
      '50년 난제였던 단백질 접힘 문제를 AI가 풀어내며 신약 개발의 판을 바꿨다. 이 연구는 2024년 노벨 화학상으로 이어졌다.',
    color: 'var(--color-cyan)',
  },
  {
    year: '2022',
    title: 'ChatGPT 공개',
    description:
      '출시 두 달 만에 사용자 1억 명. 인류 역사상 가장 빠르게 퍼진 서비스가 되며 생성형 AI 시대의 문을 열었다.',
    color: 'var(--color-cyan)',
  },
  {
    year: '2023',
    title: 'GPT-4와 멀티모달 AI',
    description:
      '글을 넘어 이미지를 이해하는 AI가 등장. 애플은 첫 공간 컴퓨터 "비전 프로"를 발표했다.',
    color: 'var(--color-amber)',
  },
  {
    year: '2024',
    title: 'AI, 노벨상을 받다',
    description:
      'AI 연구자들이 노벨 물리학상·화학상을 수상. 구글은 105큐비트 양자 칩 "윌로우"를 공개했다.',
    color: 'var(--color-violet)',
  },
  {
    year: '2025',
    title: 'AI 에이전트와 로보택시의 확산',
    description:
      '스스로 일하는 AI 에이전트가 업무 현장에 들어오고, 웨이모 로보택시는 주간 25만 회 이상 유료 운행을 기록.',
    color: 'var(--color-lime)',
  },
  {
    year: '2026',
    title: '휴머노이드 양산의 원년 (전망)',
    description:
      '테슬라·피규어 등이 휴머노이드 로봇의 본격 생산을 예고한 해. "피지컬 AI" 경쟁이 시작된다.',
    color: 'var(--color-pink)',
  },
]
