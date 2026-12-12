const $ = (selector) => document.querySelector(selector);
const form = $('#symptom-form');
const results = $('#results');
const fieldIds = ['symptoms', 'onset', 'severity', 'associated', 'history'];

const workbookGuide = [
  ['발열', '아세트아미노펜, 이부프로펜(소아·성인), 덱시부프로펜', '타이레놀, 챔프, 어린이 부루펜, 부루펜, 맥시부펜', '생후 3개월 미만, 3일 이상, 경련·의식저하·호흡곤란, 목 경직·발진'],
  ['두통', '아세트아미노펜, 이부프로펜, 나프록센, 복합 진통제', '타이레놀, 부루펜, 이지엔6, 탁센, 게보린, 사리돈에이', '갑작스러운 극심한 통증, 시야·언어·운동 이상, 외상 후, 발열·목 경직'],
  ['생리통', '이부프로펜, 나프록센, 덱시부프로펜, 아세트아미노펜', '이지엔6, 탁센, 낙센, 부루펜', '갑자기 심해진 통증, 과다 출혈, 일상생활이 어려움'],
  ['치통', '아세트아미노펜, 이부프로펜, 나프록센', '타이레놀, 부루펜, 게보린', '얼굴 붓기·열, 삼키기·숨쉬기 불편, 2~3일 이상 지속'],
  ['근육통·염좌·타박상', '경구·외용 NSAIDs, 파스(살리실산메틸·멘톨)', '부루펜, 이지엔6, 케토톱, 볼타렌 에멀겔, 신신파스', '심한 부종·멍, 체중을 못 싣는 통증·변형, 감각 저하'],
  ['관절통·허리 결림', '경구·외용 NSAIDs, 서방 아세트아미노펜', '타이레놀 이알서방정, 써스펜, 탁센, 케토톱', '발열·붉어짐·붓기, 다리 힘 빠짐·저림'],
  ['감기 몸살(열·콧물·인후통 복합)', '종합감기약(복합 성분)', '판콜에이, 판피린, 콜대원, 화이투벤', '호흡곤란, 가슴통증, 고열 3일 이상, 증상이 다시 악화'],
  ['콧물·재채기', '2세대 항히스타민(세티리진·로라타딘·펙소페나딘)', '지르텍, 클라리틴, 알레그라', '호흡곤란·쌕쌕거림, 안면 부종, 누런 콧물+고열+얼굴 통증'],
  ['코막힘', '비충혈 제거 스프레이(자일로메타졸린), 생리식염수', '오트리빈, 생리식염수 스프레이', '스프레이 5~7일 이상 연속 사용 금지, 한쪽만 막힘, 2주 이상 지속'],
  ['마른기침', '진해제(덱스트로메토르판)', '기침약 시럽·정, 종합감기약', '2주 이상, 피 섞인 가래, 호흡곤란·쌕쌕거림'],
  ['가래 낀 기침', '거담제(구아이페네신·암브록솔·브롬헥신)', '거담 시럽·정, 종합감기약', '누렇고 끈적한 가래+고열, 호흡곤란, 가슴통증'],
  ['인후통', '트로키, 아세트아미노펜·NSAIDs, 소독 가글', '스트렙실 트로키, 헥사메딘 가글, 타이레놀', '침 삼키기 어려움, 편도 고름·고열, 5일 이상'],
  ['알레르기 두드러기·피부 가려움', '2세대 항히스타민, 국소 항히스타민·멘톨 외용제', '지르텍, 클라리틴, 알레그라, 버물리', '입술·혀·얼굴 붓기, 호흡곤란, 어지러움은 즉시 119'],
  ['모기·벌레 물림', '항히스타민 외용, 멘톨 외용', '버물리 등', '전신 두드러기·호흡곤란·어지러움, 눈 주변·입안 물림'],
  ['속쓰림·위산과다', '제산제, 알긴산 제제', '겔포스엠, 알마겔, 암포젤엠, 개비스콘', '체중 감소, 삼킴 곤란, 흑색변·토혈, 가슴 압박통'],
  ['소화불량·더부룩함', '소화효소제, 생약 소화제', '베아제, 훼스탈, 활명수, 까스활명수큐', '심한 복통, 반복 구토, 혈변, 발열 동반'],
  ['복부팽만·가스', '소포제(시메티콘), 소화효소', '복합 소화제(제품별 성분 확인)', '복통+구토+배변·방귀 없음, 체중 감소'],
  ['설사', '경구수액(ORS), 정장제(유산균), 제한적 지사제', 'ORS, 비오페르민, 이모디움, 정로환', '혈변·고열·심한 복통, 탈수, 영유아·노인, 3일 이상'],
  ['변비', '자극성·삼투성 완하제, 관장', '둘코락스에스, 마그밀, 글리세린 관장액', '혈변, 복통+구토, 체중 감소, 1주 이상 배변 없음'],
  ['멀미·어지럼', '스코폴라민 패취, 항히스타민', '키미테 패취', '갑작스러운 심한 어지럼+말 어눌/마비/시야 이상은 119'],
  ['탈수(설사·구토 후)', '경구수액(ORS)', 'ORS, 이온음료', '소변이 거의 안 나옴, 의식저하'],
  ['찰과상·얕은 상처', '세척·소독제, 항생연고, 습윤드레싱·밴드', '베타딘, 후시딘, 마데카솔, 메디폼, 듀오덤', '출혈 10분 이상, 깊은 상처·동물 물림, 고름·붉은 선·발열'],
  ['경미한 화상', '흐르는 찬물 냉각 후 습윤드레싱', '메디폼, 듀오덤(연고는 약사 상담)', '얼굴·손·관절·생식기, 넓은 물집, 화학물질·전기 화상'],
  ['무좀·곰팡이 피부감염', '항진균제(테르비나핀·클로트리마졸)', '라미실, 카네스텐', '손톱·발톱 무좀, 당뇨, 2~4주 사용해도 호전 없음'],
  ['구내염·입안 상처', '국소 스테로이드, 수렴·소독 제제', '오라메디, 알보칠, 헥사메딘 가글', '2주 이상 낫지 않는 궤양, 크기가 크거나 반복 발생'],
  ['잇몸 출혈·염증', '치주 보조제, 소독 가글', '인사돌, 이가탄, 헥사메딘 가글', '잇몸 고름·부기, 치아 흔들림은 치과 진료'],
  ['안구건조·눈 이물감', '인공눈물(히알루론산 등)', '히아레인, 시스테인, 리프레쉬', '시력 저하, 심한 통증·충혈, 빛 번짐, 화학물질 노출'],
  ['피로·눈 피로', '비타민 B군 복합제, 휴식', '아로나민골드, 삐콤씨, 박카스(일시적)', '수주 이상 지속, 체중 감소, 숨참 동반'],
  ['탈수성 입마름·구갈', '수분·전해질 보충', '경구수액, 이온음료', '당뇨 병력과 극심한 갈증·다뇨']
].map(([symptom, ingredients, brands, redFlags]) => ({symptom, ingredients, brands, redFlags}));

function updateCount() {
  const count = fieldIds.reduce((total, id) => total + $(`#${id}`).value.length, 0);
  $('#char-count').textContent = `${count} / 2600`;
}
fieldIds.forEach((id) => $(`#${id}`).addEventListener('input', updateCount));

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

function showError(message) {
  results.hidden = false;
  results.innerHTML = `<div class="result-box"><h2>분석을 완료하지 못했어요</h2><p>${escapeHtml(message)}</p><p class="disclaimer">입력한 문진은 저장하지 않습니다. 잠시 후 다시 시도하거나 의료진·약사에게 상담해 주세요.</p></div>`;
  results.scrollIntoView({behavior:'smooth', block:'start'});
}

function renderResult(data) {
  const matched = new Set(data.matchedSymptoms || []);
  const guides = workbookGuide.filter((item) => matched.has(item.symptom));
  const urgent = data.urgency === 'emergency';
  const safeList = (items) => (Array.isArray(items) ? items : []).map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  results.hidden = false;
  results.innerHTML = `<div class="result-box ${urgent ? 'urgent-result' : ''}"><div class="eyebrow"><span></span> GEMINI SYMPTOM REVIEW</div><h2>${urgent ? '응급 도움을 먼저 받으세요' : '문진 내용을 바탕으로 살펴본 정보'}</h2><p>${escapeHtml(data.summary || '')}</p><div class="result-summary"><div class="result-subbox"><h3>의심 가능성이 있는 상태</h3><ul>${safeList(data.possibleConditions)}</ul></div><div class="result-subbox"><h3>다음 단계와 주의할 점</h3><ul>${safeList(data.nextSteps)}</ul></div></div><p class="disclaimer">AI가 문진에 기반해 제시한 참고 정보이며 진단이 아닙니다. 증상만으로 질환을 확정할 수 없습니다.</p></div><div class="result-box"><div class="eyebrow"><span></span> EXCEL MEDICINE REFERENCE</div><h3>첨부 엑셀 ‘증상별 찾기’ 대조 항목</h3>${guides.length ? guides.map((guide) => `<article class="medicine-item"><b>${escapeHtml(guide.symptom)}</b><p><strong>고려 성분·제형:</strong> ${escapeHtml(guide.ingredients)}</p><p><strong>대표 브랜드:</strong> ${escapeHtml(guide.brands)}</p><p><strong>자가 복용보다 진료가 필요한 신호:</strong> ${escapeHtml(guide.redFlags)}</p></article>`).join('') : '<div class="caution">엑셀의 증상 분류와 명확히 연결되지 않았습니다. 약을 임의로 추천하지 않습니다. 약사나 의료진과 상담해 주세요.</div>'}<p class="disclaimer">엑셀은 일반 참고 목록입니다. 제품별 성분·용법·연령 제한은 포장과 약사 안내로 확인하세요. 용량을 임의로 제시하지 않으며, 복합제 성분 중복에 주의하세요.</p></div><div class="result-actions"><button class="primary" id="edit-result">문진 수정하기</button><button id="clear-result">결과 지우기</button></div>`;
  $('#edit-result').addEventListener('click', () => { $('#check').scrollIntoView({behavior:'smooth'}); $('#symptoms').focus(); });
  $('#clear-result').addEventListener('click', () => { results.hidden = true; results.innerHTML = ''; $('#check').scrollIntoView({behavior:'smooth'}); });
  results.scrollIntoView({behavior:'smooth', block:'start'});
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const answers = Object.fromEntries(fieldIds.map((id) => [id, $(`#${id}`).value.trim()]));
  if (!answers.symptoms || !answers.onset) { (!answers.symptoms ? $('#symptoms') : $('#onset')).focus(); return; }
  const button = form.querySelector('[type="submit"]');
  button.disabled = true;
  button.innerHTML = '문진 내용을 분석하고 있어요 <span>…</span>';
  results.hidden = false;
  results.innerHTML = '<div class="result-box"><h2>문진 내용을 살펴보고 있어요</h2><p>잠시만 기다려 주세요.</p></div>';
  results.scrollIntoView({behavior:'smooth', block:'start'});
  try {
    const response = await fetch('/api/assess', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({answers, age:$('#age').value, risk:$('#risk').checked, workbookGuide})});
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || 'AI 요청에 실패했습니다.');
    renderResult(payload);
  } catch (error) {
    showError(error.message || '서버와 연결할 수 없습니다. 로컬 서버가 실행 중인지 확인해 주세요.');
  } finally {
    button.disabled = false;
    button.innerHTML = '문진 정보 분석하기 <span>→</span>';
  }
});
