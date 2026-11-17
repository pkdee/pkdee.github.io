// Content Collections 스키마(src/content.config.ts)와 Keystatic 편집 화면(keystatic.config.ts)이 함께 쓰는 형식 규칙
export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
/** 블로그 글 번호. 글 주소 /blog/<번호>/에 쓴다. 1부터 시작하고 앞에 0을 붙이지 않는다(ARCHITECTURE.md #6.3). */
export const POST_NUMBER_PATTERN = /^[1-9]\d*$/;
/** 블로그 글 파일명(확장자 제외). <글 번호>-<영문 이름>. 예: 2-spring-transaction. 주소에는 쓰이지 않는다. */
export const POST_FILE_PATTERN = /^([1-9]\d*)-[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * 다음 글 번호. 지금까지 쓴 번호(초안 포함)의 최댓값에 1을 더한다.
 * 지운 번호를 다시 쓰거나 당기지 않는다. 한 번 공개한 주소가 다른 글을 가리키지 않게 하기 위해서이다.
 * sources는 글 파일의 원문이다. 브라우저(Keystatic)에서도 쓰므로 파일 시스템을 읽지 않는다.
 */
export function nextPostNumber(sources: readonly string[]): number {
  let max = 0;
  for (const source of sources) {
    const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(source)?.[1] ?? '';
    const value = /^slug:\s*(['"]?)([1-9]\d*)\1\s*$/m.exec(frontmatter)?.[2];
    if (value) max = Math.max(max, Number(value));
  }
  return max + 1;
}
export const TAG_PATTERN = /^[A-Za-z0-9][A-Za-z0-9 .+#-]*$/;
/** 프로젝트 기간(연-월). 예: 2026-03 */
export const MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;

/** 프로젝트 상태. 값은 frontmatter에, label은 화면과 편집 화면에 쓴다. */
export const PROJECT_STATUSES = [
  { value: 'in-progress', label: '진행 중' },
  { value: 'completed', label: '완료' },
  { value: 'stopped', label: '중단' },
] as const;
