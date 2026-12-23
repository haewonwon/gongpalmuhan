/**
 * 프로필/경력 정보의 단일 출처입니다.
 * 기간, 소속, 역할은 이력서(public/kim-haewon-resume.pdf)와 같은 표기를 유지합니다.
 */

export type ProfileLinkIcon = 'github' | 'mail' | 'resume';

export type ProfileLink = {
  label: string;
  href: string;
  icon: ProfileLinkIcon;
  external: boolean;
};

export type TimelineItem = {
  title: string;
  detail?: string;
  period: string;
  bullets?: string[];
  /** 관련 프로젝트 상세 slug */
  projectSlugs?: string[];
};

const resume = '/kim-haewon-resume.pdf';
const github = 'https://github.com/haewonwon';
const email = 'khcw1029@daum.net';

export const profile = {
  name: '김해원',
  title: '풀스택 개발자',
  summary: [
    '기능 하나를 바꿀 때 같은 코드를 여러 곳에서 고치지 않도록 설계하고, AI에 맡긴 코드는 직접 확인한 뒤 반영합니다.',
    '프랜더에서 인턴으로 일하며 AI 교육 서비스의 화면을 Django 템플릿에서 React로 옮겼습니다. Django 서버에서는 9개 차시에 걸쳐 반복되던 채팅 코드를 하나로 합치고 차시 번호로 수업을 구분했습니다.',
    'BRIFO에서는 프론트엔드 리드로서 API 요청 함수와 타입 생성을 자동화하고, 서버 응답을 검증하고 변환하는 코드를 화면에서 분리했습니다. 공통 컴포넌트는 기준을 먼저 정하고 AI와 명세를 만든 뒤 Codex에 구현을 맡겼고, 변경된 코드와 화면을 직접 확인해 반영했습니다.',
  ].join('\n\n'),
  location: 'Incheon, Korea',
  email,
  github,
  resume,
  links: [
    { label: '이력서', href: resume, icon: 'resume', external: true },
    { label: 'GitHub', href: github, icon: 'github', external: true },
    { label: 'Email', href: `mailto:${email}`, icon: 'mail', external: false },
  ] satisfies ProfileLink[],
  experience: [
    {
      title: '주식회사 프랜더',
      detail: '개발팀 프론트엔드 인턴',
      period: '2025.09 ~ 2025.12',
      bullets: [
        'DreamPath와 InnoLAB의 Django 풀스택 구조를 Django 백엔드와 React 프론트엔드로 분리하고 영어, 일본어, 중국어, 스페인어 UI를 적용했습니다.',
        '고객사 웹 서비스는 배포할 때마다 동영상과 이미지까지 전송해 약 15분이 걸렸습니다. 미디어 파일을 서버의 별도 디렉터리에 두고 Nginx의 alias로 제공해 빌드 결과물을 447MB에서 약 5MB로 줄였습니다.',
        '기존에는 서비스 파일을 먼저 삭제해 새 파일을 전송하는 동안 403 오류가 발생했습니다. GitHub Actions로 빌드 결과물을 압축해 전송하고 새 디렉터리에 압축을 푼 뒤, 기존 디렉터리를 백업하고 새 디렉터리를 서비스 경로로 옮기도록 바꿨습니다.',
      ],
      projectSlugs: ['dreampath-innoworks'],
    },
    {
      title: 'CU 군포장미점',
      detail: '매장 근무 (아르바이트)',
      period: '2024.03 ~ 2025.06',
      bullets: [
        '교대할 때 말로 전하던 내용이 빠지는 일이 있어 메모를 남기기 시작했습니다. 이후 앞뒤 근무자도 메모로 인수인계했습니다.',
      ],
    },
  ] satisfies TimelineItem[],
  activities: [
    {
      title: 'UMC INHA 10기',
      detail: '프론트엔드',
      period: '2026.03 ~ 2026.08',
      projectSlugs: ['brifo'],
    },
    {
      title: 'TAVE 17기',
      detail: '프론트엔드',
      period: '2026.03 ~ 2026.07',
      projectSlugs: ['unplan-app'],
    },
    {
      title: '스테이지어스 프론트엔드 부트캠프 15기',
      detail: '수료',
      period: '2023.05 ~ 2024.02',
    },
  ] satisfies TimelineItem[],
  education: [
    {
      title: '인하대학교',
      detail: '경영학(주전공), 소프트웨어융합공학(연계전공)',
      period: '2021.03 ~ 2027.02 (졸업 예정)',
    },
  ] satisfies TimelineItem[],
  certificates: [
    { title: 'SQL 개발자(SQLD)', period: '2026.03' },
    { title: '데이터분석준전문가(ADsP)', period: '2025.02' },
  ] satisfies TimelineItem[],
  archiving: [
    {
      label: 'Velog',
      description: '공부 기록과 회고',
      href: 'https://velog.io/@haewonwon/posts',
    },
  ],
};
