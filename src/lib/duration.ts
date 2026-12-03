/**
 * 경과 시간을 화면낭독 프로그램이 읽기 좋은 말로 바꾼다. 예: 72 → "1분 12초", 45 → "45초".
 * 화면의 녹음 시계(1:12)와 같은 값을 말하도록 초 아래는 버린다.
 */
export function formatSpokenDuration(seconds: number): string {
  const total = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(total / 60);
  const rest = total % 60;
  if (minutes === 0) return `${rest}초`;
  return rest === 0 ? `${minutes}분` : `${minutes}분 ${rest}초`;
}
