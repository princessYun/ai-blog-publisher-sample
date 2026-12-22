// Node.js 20+ · 네트워크나 모델 없이 사진 추천 위치가 바뀌는 과정을 확인합니다.
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const draft = readFileSync(new URL('./generated-draft.md', import.meta.url), 'utf8')
const sections = draft.split(/^## /m).slice(1).map(section => section.trim())
const ideas = [
  { anchor: sections[0], scene: '물건을 세 무더기로 나누고 위에서 찍기' },
  { anchor: sections[2], scene: '클립으로 고정한 충전선을 가까이 찍기' },
  { anchor: sections[3], scene: '의자 높이에서 정리된 책상 전체 찍기' },
]

// 글을 편집하면 기존 순번을 버리고, 남아 있는 원문에서 현재 위치를 찾습니다.
function placePhotos(current, photos) {
  return photos.flatMap(({ anchor, scene }) => {
    const index = current.indexOf(anchor)
    if (index === -1) return []
    return [{ 위치: (index + 1) + '번째 단락 뒤', 추천: scene }]
  }).sort((a,b) => a.위치.localeCompare(b.위치, 'ko', { numeric: true }))
}

const before = placePhotos(sections, ideas)
const after = placePhotos(sections.slice(1), ideas)
assert.equal(before.length, 3)
assert.equal(after.length, 2)
assert.equal(after[0].위치, '2번째 단락 뒤')
assert.equal(after[0].추천, ideas[1].scene)
console.log('원고 검토 전')
console.table(before)
console.log('첫 단락을 삭제한 뒤')
console.table(after)
