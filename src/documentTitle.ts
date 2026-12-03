import type { RouteName } from './router';

const TITLES: Record<RouteName, string> = {
  title: 'TAKE THE OFFER',
  hideout: '아지트',
  palaces: '팰리스',
  palace: '팰리스 조사',
  card: '예고장',
  infiltrate: '잠입',
  result: '작전 결과',
  stats: '괴도 능력치',
  settings: '설정',
};

/**
 * 브라우저 탭과 방문 기록에 쓰는 문서 제목.
 * 팰리스 상세는 회사마다 화면이 다르므로 회사 이름을 앞에 붙여 탭끼리 구분되게 한다.
 */
export function documentTitle(name: RouteName, companyName?: string): string {
  if (name === 'title') return 'TAKE THE OFFER — 면접 리허설 작전';
  const company = name === 'palace' ? companyName?.trim() : '';
  return company ? `${company} — ${TITLES[name]} | TAKE THE OFFER` : `${TITLES[name]} | TAKE THE OFFER`;
}
