export interface GlossaryTerm {
  term: string
  english: string
  category: string
  explanation: string
}

export const glossary: GlossaryTerm[] = [
  {
    term: 'LLM (거대 언어 모델)',
    english: 'Large Language Model',
    category: 'AI',
    explanation:
      '인터넷의 방대한 글을 학습해 사람처럼 언어를 이해하고 만들어내는 AI입니다. ChatGPT, Claude 같은 대화형 AI의 심장이 바로 LLM이에요. "거대"라는 이름처럼 수천억 개의 매개변수(파라미터)로 이루어져 있습니다.',
  },
  {
    term: '토큰',
    english: 'Token',
    category: 'AI',
    explanation:
      'AI가 글을 읽고 쓰는 최소 단위입니다. 사람은 글자·단어로 읽지만 AI는 토큰으로 읽어요. 예를 들어 "안녕하세요"가 2~3개의 토큰으로 쪼개집니다. AI 서비스 요금이 보통 토큰 개수로 계산되기 때문에 알아두면 좋은 단어예요.',
  },
  {
    term: '할루시네이션 (환각)',
    english: 'Hallucination',
    category: 'AI',
    explanation:
      'AI가 사실이 아닌 내용을 그럴듯하게 지어내는 현상입니다. AI는 "가장 자연스러운 다음 말"을 예측하는 방식이라, 모르는 것도 아는 것처럼 말할 때가 있어요. 그래서 중요한 정보는 꼭 출처를 확인해야 합니다.',
  },
  {
    term: 'AI 에이전트',
    english: 'AI Agent',
    category: 'AI',
    explanation:
      '한 번 묻고 한 번 답하는 챗봇을 넘어, 목표를 주면 스스로 계획을 세우고 여러 단계를 실행하는 AI입니다. "다음 주 제주도 여행 계획 짜고 예약까지 해줘"처럼 일을 통째로 맡기는 방식이 에이전트의 지향점이에요.',
  },
  {
    term: '큐비트',
    english: 'Qubit',
    category: '양자',
    explanation:
      '양자 컴퓨터의 정보 단위입니다. 일반 컴퓨터의 비트는 0 아니면 1이지만, 큐비트는 0과 1을 동시에 가질 수 있어요(중첩). 큐비트가 늘어날수록 처리 능력이 기하급수적으로 커집니다.',
  },
  {
    term: '양자 우월성',
    english: 'Quantum Supremacy',
    category: '양자',
    explanation:
      '양자 컴퓨터가 세계 최고 슈퍼컴퓨터로도 사실상 불가능한 계산을 해내는 순간을 말합니다. 2019년 구글이 처음 주장했고, 이후 더 강력한 칩들이 계속 등장하고 있어요.',
  },
  {
    term: '라이다',
    english: 'LiDAR',
    category: '자율주행',
    explanation:
      '레이저를 쏘고 반사되어 돌아오는 시간을 재서 주변을 3D로 인식하는 센서입니다. 자율주행차의 "눈" 역할을 해요. 어두운 밤에도 정확하게 거리를 잴 수 있는 것이 장점입니다.',
  },
  {
    term: '자율주행 레벨',
    english: 'Autonomy Level',
    category: '자율주행',
    explanation:
      '자율주행 기술을 0~5단계로 나눈 국제 기준입니다. 레벨 2는 사람이 감시하는 "보조" 수준(현재 대부분의 차), 레벨 4는 정해진 구역에서 완전 무인(로보택시), 레벨 5는 어디서든 완전 무인입니다.',
  },
  {
    term: '디지털 트윈',
    english: 'Digital Twin',
    category: '공간 컴퓨팅',
    explanation:
      '공장, 건물, 도시를 컴퓨터 속에 똑같이 복제한 "쌍둥이"입니다. 현실에서 하기 위험하거나 비싼 실험을 가상에서 먼저 해 볼 수 있어요. 비행기 엔진 정비, 반도체 공장 설계 등에 실제로 쓰입니다.',
  },
  {
    term: '엣지 컴퓨팅',
    english: 'Edge Computing',
    category: '인프라',
    explanation:
      '데이터를 멀리 있는 서버(클라우드)까지 보내지 않고, 기기 근처에서 바로 처리하는 방식입니다. 자율주행차가 0.01초 만에 판단해야 할 때처럼, 속도가 생명인 곳에 꼭 필요한 기술이에요.',
  },
  {
    term: '클라우드',
    english: 'Cloud',
    category: '인프라',
    explanation:
      '내 컴퓨터가 아닌, 인터넷 너머 거대한 데이터센터의 컴퓨터를 빌려 쓰는 것입니다. 넷플릭스 영상도, AI의 답변도 모두 클라우드에서 계산되어 우리 화면으로 옵니다. "남의 컴퓨터를 전기처럼 빌려 쓴다"고 생각하면 쉬워요.',
  },
  {
    term: '오픈소스',
    english: 'Open Source',
    category: '문화',
    explanation:
      '소프트웨어의 설계도(소스 코드)를 누구나 보고, 고치고, 쓸 수 있게 공개하는 문화입니다. 이 웹사이트를 만든 React, Three.js도 모두 오픈소스예요. 전 세계 개발자들이 함께 만들기 때문에 기술 발전이 훨씬 빨라집니다.',
  },
]
