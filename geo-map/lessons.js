/* 지리 지도 교실 — 학습 내용
   단원마다: 개념(지도 장면 여러 장) → 직접 해보기(지도에서 찾기) → 문제 풀기 → 한 장 정리

   지도 위 대상(items)
     region : 땅 한 덩어리 (우리나라 시·도 이름, 세계 나라의 영어 이름). refs 에 여러 개를 넣으면 한 묶음.
     cont   : 대륙 (세계 지도에서 나라를 눌러 맞힘)
     point  : 점 [경도, 위도]
     line   : 선 [[경도, 위도], ...] (산맥·강·해안선·바람)
     coord  : 좌표 찾기 (at 근처 tol 도 안을 누르면 정답)
   좌표는 모두 [경도, 위도] 순서입니다. 산맥·강은 교과서 지도처럼 대략의 줄기만 그린 것입니다. */
(function () {
  const L = (window.GEO = window.GEO || {});

  /* ── 나라 이름 (지도 데이터의 영어 이름 → 한국어) ── */
  L.KO = {
    'South Korea': '대한민국', 'North Korea': '북한', 'China': '중국', 'Japan': '일본', 'Mongolia': '몽골', 'Taiwan': '타이완',
    'Russia': '러시아', 'India': '인도', 'Pakistan': '파키스탄', 'Bangladesh': '방글라데시', 'Nepal': '네팔', 'Bhutan': '부탄',
    'Sri Lanka': '스리랑카', 'Myanmar': '미얀마', 'Thailand': '태국', 'Laos': '라오스', 'Cambodia': '캄보디아', 'Vietnam': '베트남',
    'Malaysia': '말레이시아', 'Singapore': '싱가포르', 'Indonesia': '인도네시아', 'Philippines': '필리핀', 'Brunei': '브루나이',
    'Timor-Leste': '동티모르', 'Kazakhstan': '카자흐스탄', 'Uzbekistan': '우즈베키스탄', 'Turkmenistan': '투르크메니스탄',
    'Kyrgyzstan': '키르기스스탄', 'Tajikistan': '타지키스탄', 'Afghanistan': '아프가니스탄', 'Iran': '이란', 'Iraq': '이라크',
    'Syria': '시리아', 'Turkey': '튀르키예', 'Saudi Arabia': '사우디아라비아', 'Yemen': '예멘', 'Oman': '오만',
    'United Arab Emirates': '아랍에미리트', 'Qatar': '카타르', 'Kuwait': '쿠웨이트', 'Jordan': '요르단', 'Israel': '이스라엘',
    'Lebanon': '레바논', 'Georgia': '조지아', 'Armenia': '아르메니아', 'Azerbaijan': '아제르바이잔', 'Cyprus': '키프로스',
    'United Kingdom': '영국', 'Ireland': '아일랜드', 'France': '프랑스', 'Germany': '독일', 'Italy': '이탈리아', 'Spain': '스페인',
    'Portugal': '포르투갈', 'Netherlands': '네덜란드', 'Belgium': '벨기에', 'Switzerland': '스위스', 'Austria': '오스트리아',
    'Poland': '폴란드', 'Czechia': '체코', 'Slovakia': '슬로바키아', 'Hungary': '헝가리', 'Romania': '루마니아', 'Bulgaria': '불가리아',
    'Greece': '그리스', 'Serbia': '세르비아', 'Croatia': '크로아티아', 'Bosnia and Herz.': '보스니아 헤르체고비나', 'Albania': '알바니아',
    'Slovenia': '슬로베니아', 'Montenegro': '몬테네그로', 'Macedonia': '북마케도니아', 'Kosovo': '코소보', 'Moldova': '몰도바',
    'Ukraine': '우크라이나', 'Belarus': '벨라루스', 'Lithuania': '리투아니아', 'Latvia': '라트비아', 'Estonia': '에스토니아',
    'Finland': '핀란드', 'Sweden': '스웨덴', 'Norway': '노르웨이', 'Denmark': '덴마크', 'Iceland': '아이슬란드', 'Luxembourg': '룩셈부르크',
    'Egypt': '이집트', 'Libya': '리비아', 'Tunisia': '튀니지', 'Algeria': '알제리', 'Morocco': '모로코', 'W. Sahara': '서사하라',
    'Mauritania': '모리타니', 'Mali': '말리', 'Niger': '니제르', 'Chad': '차드', 'Sudan': '수단', 'S. Sudan': '남수단',
    'Ethiopia': '에티오피아', 'Eritrea': '에리트레아', 'Somalia': '소말리아', 'Somaliland': '소말릴란드', 'Djibouti': '지부티', 'Kenya': '케냐',
    'Uganda': '우간다', 'Tanzania': '탄자니아', 'Rwanda': '르완다', 'Burundi': '부룬디', 'Dem. Rep. Congo': '콩고 민주 공화국',
    'Congo': '콩고', 'Gabon': '가봉', 'Cameroon': '카메룬', 'Nigeria': '나이지리아', 'Benin': '베냉', 'Togo': '토고', 'Ghana': '가나',
    "Côte d'Ivoire": '코트디부아르', 'Liberia': '라이베리아', 'Sierra Leone': '시에라리온', 'Guinea': '기니', 'Guinea-Bissau': '기니비사우',
    'Senegal': '세네갈', 'Gambia': '감비아', 'Burkina Faso': '부르키나파소', 'Central African Rep.': '중앙아프리카 공화국',
    'Eq. Guinea': '적도 기니', 'Angola': '앙골라', 'Zambia': '잠비아', 'Malawi': '말라위', 'Mozambique': '모잠비크', 'Zimbabwe': '짐바브웨',
    'Botswana': '보츠와나', 'Namibia': '나미비아', 'South Africa': '남아프리카 공화국', 'Lesotho': '레소토', 'eSwatini': '에스와티니',
    'Madagascar': '마다가스카르', 'United States of America': '미국', 'Canada': '캐나다', 'Mexico': '멕시코', 'Greenland': '그린란드',
    'Guatemala': '과테말라', 'Belize': '벨리즈', 'Honduras': '온두라스', 'El Salvador': '엘살바도르', 'Nicaragua': '니카라과',
    'Costa Rica': '코스타리카', 'Panama': '파나마', 'Cuba': '쿠바', 'Haiti': '아이티', 'Dominican Rep.': '도미니카 공화국', 'Jamaica': '자메이카',
    'Bahamas': '바하마', 'Puerto Rico': '푸에르토리코', 'Colombia': '콜롬비아', 'Venezuela': '베네수엘라', 'Guyana': '가이아나',
    'Suriname': '수리남', 'Ecuador': '에콰도르', 'Peru': '페루', 'Brazil': '브라질', 'Bolivia': '볼리비아', 'Paraguay': '파라과이',
    'Chile': '칠레', 'Argentina': '아르헨티나', 'Uruguay': '우루과이', 'Falkland Is.': '포클랜드 제도', 'Australia': '오스트레일리아',
    'New Zealand': '뉴질랜드', 'Papua New Guinea': '파푸아뉴기니', 'Fiji': '피지', 'Solomon Is.': '솔로몬 제도', 'Vanuatu': '바누아투',
    'New Caledonia': '뉴칼레도니아', 'Antarctica': '남극 대륙', 'Palestine': '팔레스타인', 'N. Cyprus': '북키프로스'
  };

  /* ── 대륙 (러시아는 우랄산맥 부근 동경 60°를 기준으로 서쪽은 유럽, 동쪽은 아시아로 칠합니다) ── */
  L.CONT_NAMES = { asia: '아시아', europe: '유럽', africa: '아프리카', namerica: '북아메리카', samerica: '남아메리카', oceania: '오세아니아', antarctica: '남극' };
  const C = {
    asia: 'Afghanistan,Armenia,Azerbaijan,Bahrain,Bangladesh,Bhutan,Br. Indian Ocean Ter.,Brunei,Cambodia,China,Cyprus,N. Cyprus,Georgia,Hong Kong,India,Indonesia,Iran,Iraq,Israel,Japan,Jordan,Kazakhstan,Kuwait,Kyrgyzstan,Laos,Lebanon,Macao,Malaysia,Maldives,Mongolia,Myanmar,Nepal,North Korea,Oman,Pakistan,Palestine,Philippines,Qatar,Saudi Arabia,Siachen Glacier,Singapore,South Korea,Sri Lanka,Syria,Taiwan,Tajikistan,Thailand,Timor-Leste,Turkey,Turkmenistan,United Arab Emirates,Uzbekistan,Vietnam,Yemen',
    europe: 'Albania,Andorra,Austria,Belarus,Belgium,Bosnia and Herz.,Bulgaria,Croatia,Czechia,Denmark,Estonia,Faeroe Is.,Finland,France,Germany,Greece,Guernsey,Hungary,Iceland,Ireland,Isle of Man,Italy,Jersey,Kosovo,Latvia,Liechtenstein,Lithuania,Luxembourg,Macedonia,Malta,Moldova,Monaco,Montenegro,Netherlands,Norway,Poland,Portugal,Romania,San Marino,Serbia,Slovakia,Slovenia,Spain,Sweden,Switzerland,Ukraine,United Kingdom,Vatican,Åland',
    africa: "Algeria,Angola,Benin,Botswana,Burkina Faso,Burundi,Cabo Verde,Cameroon,Central African Rep.,Chad,Comoros,Congo,Côte d'Ivoire,Dem. Rep. Congo,Djibouti,Egypt,Eq. Guinea,Eritrea,eSwatini,Ethiopia,Gabon,Gambia,Ghana,Guinea,Guinea-Bissau,Kenya,Lesotho,Liberia,Libya,Madagascar,Malawi,Mali,Mauritania,Mauritius,Morocco,Mozambique,Namibia,Niger,Nigeria,Rwanda,S. Sudan,Saint Helena,Senegal,Seychelles,Sierra Leone,Somalia,Somaliland,South Africa,Sudan,São Tomé and Principe,Tanzania,Togo,Tunisia,Uganda,W. Sahara,Zambia,Zimbabwe,Indian Ocean Ter.",
    namerica: 'Anguilla,Antigua and Barb.,Aruba,Bahamas,Barbados,Belize,Bermuda,British Virgin Is.,Canada,Cayman Is.,Costa Rica,Cuba,Curaçao,Dominica,Dominican Rep.,El Salvador,Greenland,Grenada,Guatemala,Haiti,Honduras,Jamaica,Mexico,Montserrat,Nicaragua,Panama,Puerto Rico,Saint Lucia,Sint Maarten,St-Barthélemy,St-Martin,St. Kitts and Nevis,St. Pierre and Miquelon,St. Vin. and Gren.,Trinidad and Tobago,Turks and Caicos Is.,U.S. Virgin Is.,United States of America',
    samerica: 'Argentina,Bolivia,Brazil,Chile,Colombia,Ecuador,Falkland Is.,Guyana,Paraguay,Peru,S. Geo. and the Is.,Suriname,Uruguay,Venezuela',
    oceania: 'American Samoa,Ashmore and Cartier Is.,Australia,Cook Is.,Fiji,Fr. Polynesia,Guam,Kiribati,Marshall Is.,Micronesia,N. Mariana Is.,Nauru,New Caledonia,New Zealand,Niue,Norfolk Island,Palau,Papua New Guinea,Pitcairn Is.,Samoa,Solomon Is.,Tonga,Vanuatu,Wallis and Futuna Is.',
    antarctica: 'Antarctica,Fr. S. Antarctic Lands,Heard I. and McDonald Is.'
  };
  L.CONT = {};
  Object.keys(C).forEach(k => C[k].split(',').forEach(n => (L.CONT[n] = k)));
  L.CONT['Russia'] = 'russia';
  L.contOf = (name, lon) => (name === 'Russia' ? (lon > 0 && lon < 60 ? 'europe' : 'asia') : L.CONT[name]);

  /* ═════════════════════ 우리나라 지리 ═════════════════════ */
  const KR_ALL = [124.6, 33.0, 131.9, 38.65];
  const KR_PEN = [123.6, 32.9, 132.0, 43.1];

  L.korea = {
    key: 'korea', title: '우리나라 지리', sub: '한반도의 위치·땅·바다·기후·도시', home: KR_ALL,
    units: [
      {
        id: 'k1', t: '우리나라의 위치와 영역', lead: '한반도는 어디에 있고, 우리 땅·바다·하늘은 어디까지일까?', cam: KR_PEN,
        items: [
          { id: 'pen', kind: 'region', name: '한반도', refs: ['@south', 'North Korea'], note: '아시아 대륙 동쪽 끝에 붙어 있는 반도예요.' },
          { id: 'dokdo', kind: 'point', name: '독도', at: [131.8681, 37.2417], note: '우리나라 동쪽 끝(동경 131°52′). 울릉도에서 동남쪽으로 약 87.4km 떨어진 우리 땅이에요.' },
          { id: 'marado', kind: 'point', name: '마라도', at: [126.2669, 33.1167], note: '우리나라 남쪽 끝(북위 33°06′). 제주도 남쪽의 작은 섬이에요.' },
          { id: 'maando', kind: 'point', name: '마안도', at: [124.18, 39.8], note: '우리나라 서쪽 끝(동경 124°11′). 평안북도 용천군에 있는 섬이에요.' },
          { id: 'yuwon', kind: 'point', name: '유원진', at: [129.95, 43.0], note: '우리나라 북쪽 끝(북위 43°00′). 함경북도 온성군에 있어요.' },
          { id: 'eastsea', kind: 'point', sea: true, name: '동해', at: [130.6, 39.6], note: '물이 깊고 해안선이 단조로운 바다예요.' },
          { id: 'westsea', kind: 'point', sea: true, name: '서해(황해)', at: [124.4, 36.4], note: '물이 얕고, 밀물과 썰물의 차이가 커요.' },
          { id: 'southsea', kind: 'point', sea: true, name: '남해', at: [128.0, 33.85], note: '크고 작은 섬이 아주 많은 바다예요.' }
        ],
        concept: [
          { text: '우리나라는 아시아 대륙의 동쪽 끝에 있어요. 북쪽은 대륙과 이어져 있고, 나머지 세 면은 바다로 둘러싸인 반도예요. 이 땅을 한반도라고 불러요.', show: ['pen'], cam: [112, 26, 146, 48] },
          { text: '한반도를 둘러싼 바다는 세 곳이에요. 동쪽에는 동해, 서쪽에는 서해(황해), 남쪽에는 남해가 있어요.', show: ['pen', 'eastsea', 'westsea', 'southsea'], cam: KR_PEN },
          { text: '우리나라는 대략 북위 33°에서 43°, 동경 124°에서 132° 사이에 있어요. 중위도에 있어서 봄·여름·가을·겨울 사계절이 뚜렷해요.', show: ['pen'], grid: true, cam: KR_PEN },
          { text: '우리 국토의 동서남북 끝을 4극이라고 해요. 동쪽 끝은 독도, 서쪽 끝은 마안도, 남쪽 끝은 마라도, 북쪽 끝은 유원진이에요.', show: ['dokdo', 'maando', 'marado', 'yuwon'], cam: KR_PEN },
          { text: '나라의 힘이 미치는 범위를 영역이라고 해요. 땅은 영토, 바다는 영해, 영토와 영해 위의 하늘은 영공이에요. 영해는 기선에서 12해리(약 22km)까지예요.', show: ['pen', 'dokdo'], cam: KR_PEN },
          { text: '독도는 우리나라 가장 동쪽에 있는 섬이에요. 주변 바다에는 따뜻한 물과 차가운 물이 만나서 물고기가 많고, 바다 아래에는 자원도 묻혀 있어 아주 소중한 영토예요.', show: ['dokdo'], cam: [129.5, 36.3, 132.4, 38.2] }
        ],
        practice: ['dokdo', 'marado', 'maando', 'yuwon', 'eastsea', 'westsea', 'southsea'],
        quiz: [
          { q: '우리나라처럼 세 면이 바다로 둘러싸이고 한 면이 대륙과 이어진 땅을 무엇이라고 할까요?', choices: ['반도', '섬', '대륙', '고원'], a: 0, why: '삼면이 바다, 한 면이 대륙에 이어진 땅이 반도예요.' },
          { q: '우리나라의 동쪽 끝은 어디일까요?', choices: ['울릉도', '독도', '마라도', '제주도'], a: 1, why: '동쪽 끝은 독도(동경 131°52′)예요.' },
          { q: '영토와 영해 위의 하늘을 무엇이라고 할까요?', choices: ['영공', '영해', '영토', '대기권'], a: 0, why: '영토·영해 위의 하늘이 영공이에요.' },
          { q: '우리나라의 영해는 기선에서 몇 해리까지일까요? (대한 해협 일부 제외)', choices: ['3해리', '12해리', '24해리', '200해리'], a: 1, why: '대부분 12해리까지예요. 200해리는 배타적 경제 수역이에요.' },
          { q: '우리나라에 사계절이 뚜렷한 까닭과 가장 관계 깊은 것은?', choices: ['중위도에 있어서', '적도에 가까워서', '섬나라라서', '높은 산이 없어서'], a: 0, why: '중위도에 있어 계절마다 기온 차이가 커요.' },
          { find: 'marado' }, { find: 'dokdo' }, { find: 'westsea' }
        ],
        summary: ['한반도: 아시아 대륙 동쪽 끝의 반도, 삼면이 바다(동해·서해·남해)', '위치: 북위 33°~43°, 동경 124°~132° → 중위도, 사계절이 뚜렷함', '4극: 동 독도 · 서 마안도 · 남 마라도 · 북 유원진', '영역 = 영토(땅) + 영해(12해리) + 영공(하늘)']
      },
      {
        id: 'k2', t: '17개 시·도, 행정 구역', lead: '우리나라 지도를 조각 퍼즐처럼 맞춰 봐요.', cam: KR_ALL,
        items: [
          { id: 'seoul', kind: 'region', name: '서울특별시', short: '서울', note: '우리나라의 수도. 정치·경제·문화의 중심이에요.' },
          { id: 'busan', kind: 'region', name: '부산광역시', short: '부산', note: '우리나라 제2의 도시이자 가장 큰 항구 도시예요.' },
          { id: 'daegu', kind: 'region', name: '대구광역시', short: '대구', note: '영남 내륙의 중심 도시. 여름이 무척 더워요.' },
          { id: 'incheon', kind: 'region', name: '인천광역시', short: '인천', note: '국제공항과 항구가 있는 우리나라의 관문이에요.' },
          { id: 'gwangju', kind: 'region', name: '광주광역시', short: '광주', note: '호남 지방의 중심 도시예요.' },
          { id: 'daejeon', kind: 'region', name: '대전광역시', short: '대전', note: '국토의 가운데쯤에 있는 교통·과학의 도시예요.' },
          { id: 'ulsan', kind: 'region', name: '울산광역시', short: '울산', note: '자동차·배·석유 화학 공장이 많은 공업 도시예요.' },
          { id: 'sejong', kind: 'region', name: '세종특별자치시', short: '세종', note: '정부 기관이 많이 옮겨 온 행정 중심 도시예요.' },
          { id: 'gyeonggi', kind: 'region', name: '경기도', short: '경기', lab: [127.45, 37.95], note: '서울을 둘러싸고 있고 인구가 가장 많은 도예요.' },
          { id: 'gangwon', kind: 'region', name: '강원특별자치도', short: '강원', note: '태백산맥이 지나는 산이 많은 지역이에요.' },
          { id: 'chungbuk', kind: 'region', name: '충청북도', short: '충북', note: '바다와 닿지 않은 유일한 도예요.' },
          { id: 'chungnam', kind: 'region', name: '충청남도', short: '충남', note: '서해와 맞닿아 있는 충청 지방의 도예요.' },
          { id: 'jeonbuk', kind: 'region', name: '전북특별자치도', short: '전북', note: '넓은 호남평야가 있는 곡창 지대예요.' },
          { id: 'jeonnam', kind: 'region', name: '전라남도', short: '전남', note: '섬이 가장 많은 도예요.' },
          { id: 'gyeongbuk', kind: 'region', name: '경상북도', short: '경북', note: '면적이 가장 넓은 도. 울릉도와 독도도 여기에 속해요.' },
          { id: 'gyeongnam', kind: 'region', name: '경상남도', short: '경남', note: '남해안의 공업 도시들이 모여 있어요.' },
          { id: 'jeju', kind: 'region', name: '제주특별자치도', short: '제주', note: '우리나라에서 가장 큰 섬, 화산섬이에요.' }
        ],
        concept: [
          { text: '우리나라(대한민국)는 17개의 광역 자치 단체, 곧 시·도로 나뉘어 있어요. 지도에서 색이 다른 조각 하나하나가 시·도예요.', show: ['@all'], cam: KR_ALL },
          { text: '수도 서울은 특별시예요. 부산·대구·인천·광주·대전·울산은 광역시예요. 큰 도시들이죠.', show: ['seoul', 'busan', 'daegu', 'incheon', 'gwangju', 'daejeon', 'ulsan'], cam: KR_ALL },
          { text: '세종은 특별자치시, 제주·강원·전북은 특별자치도예요. 스스로 정하는 일이 더 많은 지역이에요.', show: ['sejong', 'jeju', 'gangwon', 'jeonbuk'], cam: KR_ALL },
          { text: '나머지는 도예요. 경기도, 충청북도, 충청남도, 전라남도, 경상북도, 경상남도, 이렇게 여섯 곳이에요.', show: ['gyeonggi', 'chungbuk', 'chungnam', 'jeonnam', 'gyeongbuk', 'gyeongnam'], cam: KR_ALL },
          { text: '충청북도는 바다와 닿지 않은 유일한 도예요. 경상북도는 면적이 가장 넓고, 경기도는 사는 사람이 가장 많아요.', show: ['chungbuk', 'gyeongbuk', 'gyeonggi'], cam: KR_ALL }
        ],
        practice: '@all',
        quiz: [
          { q: '우리나라의 광역 자치 단체(시·도)는 모두 몇 개일까요?', choices: ['8개', '13개', '17개', '20개'], a: 2, why: '특별시 1, 광역시 6, 특별자치시 1, 특별자치도 3, 도 6 — 모두 17개예요.' },
          { q: '다음 중 광역시가 아닌 곳은?', choices: ['울산', '대전', '세종', '광주'], a: 2, why: '세종은 특별자치시예요.' },
          { q: '바다와 맞닿지 않은 도는 어디일까요?', choices: ['충청남도', '충청북도', '전라남도', '경상북도'], a: 1, why: '충청북도는 사방이 육지로 둘러싸여 있어요.' },
          { q: '울릉도와 독도가 속한 시·도는?', choices: ['강원특별자치도', '경상북도', '경상남도', '울산광역시'], a: 1, why: '울릉도와 독도는 경상북도 울릉군에 속해요.' },
          { find: 'chungbuk' }, { find: 'gwangju' }, { find: 'sejong' }, { find: 'gyeongnam' }, { find: 'gangwon' }
        ],
        summary: ['17개 시·도 = 특별시 1 + 광역시 6 + 특별자치시 1 + 특별자치도 3 + 도 6', '광역시: 부산·대구·인천·광주·대전·울산', '특별자치도: 제주·강원·전북 / 특별자치시: 세종', '충북은 바다와 닿지 않음 · 경북은 가장 넓음 · 경기는 인구가 가장 많음']
      },
      {
        id: 'k3', t: '산지와 하천', lead: '동쪽은 높고 서쪽은 낮은 땅, 강은 어디로 흐를까?', cam: [125.4, 33.0, 130.2, 38.65],
        items: [
          { id: 'taebaek', kind: 'line', name: '태백산맥', path: [[127.55, 39.1], [128.1, 38.5], [128.55, 37.9], [128.95, 37.3], [129.2, 36.6], [129.25, 35.9], [129.1, 35.35]], cls: 'mtn', note: '동해안을 따라 길게 뻗은 우리나라의 등뼈 같은 산맥이에요.' },
          { id: 'sobaek', kind: 'line', name: '소백산맥', path: [[128.9, 37.05], [128.45, 36.85], [127.95, 36.35], [127.78, 35.9], [127.65, 35.45], [127.35, 35.05]], cls: 'mtn', note: '태백산맥에서 남서쪽으로 갈라져 영남과 호남을 나눠요.' },
          { id: 'charyeong', kind: 'line', name: '차령산맥', path: [[128.35, 37.6], [127.85, 37.15], [127.25, 36.7], [126.65, 36.4]], cls: 'mtn', note: '경기와 충청 사이를 비스듬히 지나요.' },
          { id: 'halla', kind: 'point', name: '한라산', at: [126.5329, 33.3617], mtn: true, note: '제주도의 화산. 남한에서 가장 높아요(1,947m).' },
          { id: 'jiri', kind: 'point', name: '지리산', at: [127.7306, 35.3369], mtn: true, note: '소백산맥의 큰 산(1,915m). 우리나라 첫 국립 공원이에요.' },
          { id: 'seorak', kind: 'point', name: '설악산', at: [128.4653, 38.1194], mtn: true, note: '태백산맥의 아름다운 산(1,708m).' },
          { id: 'han', kind: 'line', name: '한강', path: [[128.9, 37.2], [128.5, 37.33], [128.0, 37.3], [127.6, 37.42], [127.3, 37.53], [127.0, 37.52], [126.75, 37.6], [126.52, 37.72]], cls: 'river', note: '서울을 지나 서해로 흘러가는 강이에요.' },
          { id: 'nakdong', kind: 'line', name: '낙동강', path: [[129.0, 37.05], [128.75, 36.6], [128.4, 36.3], [128.4, 35.9], [128.45, 35.55], [128.7, 35.35], [128.95, 35.1]], cls: 'river', note: '남한에서 가장 긴 강. 영남 지방을 지나 남해로 흘러요.' },
          { id: 'geum', kind: 'line', name: '금강', path: [[127.55, 35.65], [127.6, 36.0], [127.55, 36.4], [127.3, 36.5], [127.05, 36.4], [126.9, 36.25], [126.75, 36.05], [126.55, 36.0]], cls: 'river', note: '대전 부근을 돌아 서해로 흘러가요.' },
          { id: 'yeongsan', kind: 'line', name: '영산강', path: [[126.95, 35.25], [126.8, 35.1], [126.6, 34.95], [126.4, 34.8]], cls: 'river', note: '광주와 나주를 지나 서해(목포)로 흘러요.' },
          { id: 'seomjin', kind: 'line', name: '섬진강', path: [[127.25, 35.65], [127.3, 35.35], [127.5, 35.2], [127.7, 35.05], [127.75, 34.95]], cls: 'river', note: '전라도와 경상도 사이를 지나 남해로 흘러요.' }
        ],
        concept: [
          { text: '우리나라는 국토의 약 70%가 산지예요. 그런데 높은 산은 대부분 동쪽에 몰려 있어요. 동쪽은 높고 서쪽은 낮은 땅, 이것을 동고서저 지형이라고 해요.', show: ['taebaek', 'seorak'], cam: [125.4, 33.0, 130.2, 38.65] },
          { text: '태백산맥은 동해안을 따라 길게 뻗어 있어요. 여기서 남서쪽으로 소백산맥과 차령산맥이 갈라져 나와요.', show: ['taebaek', 'sobaek', 'charyeong'], cam: [125.4, 33.0, 130.2, 38.65] },
          { text: '남한에서 가장 높은 산은 제주도의 한라산이에요. 육지에서는 지리산이 가장 높고, 설악산도 유명한 높은 산이에요.', show: ['halla', 'jiri', 'seorak'], cam: [125.4, 33.0, 130.2, 38.65] },
          { text: '땅이 동쪽이 높고 서쪽이 낮으니, 큰 강들은 대부분 서쪽의 서해로 흘러가요. 한강, 금강, 영산강이 그래요.', show: ['han', 'geum', 'yeongsan'], cam: [125.4, 33.8, 130.2, 38.3] },
          { text: '낙동강과 섬진강은 남쪽 남해로 흘러가요. 낙동강은 남한에서 가장 긴 강이에요. 강 주변에는 넓은 평야가 생겨 농사를 짓기 좋아요.', show: ['nakdong', 'seomjin'], cam: [125.4, 33.8, 130.2, 38.3] }
        ],
        practice: ['taebaek', 'sobaek', 'han', 'nakdong', 'geum', 'halla', 'jiri', 'seorak'],
        quiz: [
          { q: '동쪽은 높고 서쪽은 낮은 우리나라 땅의 모양을 무엇이라고 할까요?', choices: ['동고서저', '남고북저', '평탄 지형', '분지 지형'], a: 0, why: '동쪽(東)이 높고(高) 서쪽(西)이 낮아(低) 동고서저예요.' },
          { q: '남한에서 가장 높은 산은?', choices: ['지리산', '설악산', '한라산', '태백산'], a: 2, why: '한라산(1,947m)이 남한에서 가장 높아요.' },
          { q: '남해로 흘러가는 강은?', choices: ['한강', '금강', '영산강', '낙동강'], a: 3, why: '낙동강과 섬진강은 남해로 흘러가요.' },
          { q: '큰 강이 대부분 서해로 흐르는 까닭은?', choices: ['서쪽에 비가 많이 와서', '땅이 동쪽은 높고 서쪽은 낮아서', '서해가 더 깊어서', '바람이 서쪽으로 불어서'], a: 1, why: '물은 높은 곳에서 낮은 곳으로 흐르니까요.' },
          { find: 'taebaek' }, { find: 'han' }, { find: 'nakdong' }, { find: 'jiri' }
        ],
        summary: ['국토의 약 70%가 산지 · 동고서저 지형', '태백산맥(동해안을 따라) → 소백산맥·차령산맥이 남서로 갈라짐', '높은 산: 한라산 1,947m · 지리산 1,915m · 설악산 1,708m', '서해로: 한강·금강·영산강 / 남해로: 낙동강(남한 최장)·섬진강']
      },
      {
        id: 'k4', t: '해안과 섬', lead: '동해안·서해안·남해안은 어떻게 다를까?', cam: [124.4, 33.0, 132.0, 38.65],
        items: [
          { id: 'eastcoast', kind: 'line', name: '동해안', path: [[128.35, 38.6], [128.65, 38.1], [129.1, 37.5], [129.38, 36.8], [129.45, 36.0], [129.35, 35.5]], cls: 'coast', note: '해안선이 단조롭고 물이 깊어요. 모래사장(해수욕장)이 많아요.' },
          { id: 'westcoast', kind: 'line', name: '서해안', path: [[126.6, 37.75], [126.62, 37.2], [126.3, 36.8], [126.5, 36.0], [126.42, 35.4], [126.3, 34.75]], cls: 'coast', note: '해안선이 복잡하고, 물이 얕고 조차가 커서 넓은 갯벌이 있어요.' },
          { id: 'southcoast', kind: 'line', name: '남해안', path: [[126.3, 34.45], [127.0, 34.45], [127.7, 34.72], [128.4, 34.83], [129.05, 35.08]], cls: 'coast', note: '섬이 아주 많은 다도해예요. 양식업이 활발해요.' },
          { id: 'jejudo', kind: 'point', name: '제주도', at: [126.55, 33.38], note: '우리나라에서 가장 큰 섬. 화산 활동으로 만들어졌어요.' },
          { id: 'ulleung', kind: 'point', name: '울릉도', at: [130.87, 37.5], note: '동해의 화산섬. 오징어로 유명하고 눈이 많이 와요.' },
          { id: 'dokdo2', kind: 'point', name: '독도', at: [131.8681, 37.2417], note: '동도와 서도, 그리고 여러 바위섬으로 이루어져 있어요.' },
          { id: 'geoje', kind: 'point', name: '거제도', at: [128.62, 34.88], note: '우리나라에서 두 번째로 큰 섬. 조선소가 있어요.' },
          { id: 'ganghwa', kind: 'point', name: '강화도', at: [126.45, 37.7], note: '한강 하구의 섬. 갯벌이 넓게 펼쳐져 있어요.' },
          { id: 'baengnyeong', kind: 'point', name: '백령도', at: [124.68, 37.96], note: '서해 가장 북쪽의 섬이에요.' },
          { id: 'jindo', kind: 'point', name: '진도', at: [126.26, 34.45], note: '남서해안의 큰 섬. 바닷길이 열리는 곳으로 유명해요.' }
        ],
        concept: [
          { text: '우리나라는 삼면이 바다라서 해안선이 아주 길어요. 그런데 동해안, 서해안, 남해안은 생김새가 서로 달라요.', show: ['eastcoast', 'westcoast', 'southcoast'], cam: [124.4, 33.0, 132.0, 38.65] },
          { text: '동해안은 해안선이 단조롭고 바다가 깊어요. 고운 모래사장이 많아 해수욕장이 발달했어요.', show: ['eastcoast'], cam: [127.6, 35.2, 130.0, 38.7] },
          { text: '서해안은 해안선이 들쭉날쭉 복잡하고 바다가 얕아요. 밀물과 썰물의 차이가 커서, 썰물 때 넓은 갯벌이 드러나요.', show: ['westcoast', 'ganghwa', 'baengnyeong'], cam: [124.2, 34.4, 127.6, 38.2] },
          { text: '남해안은 크고 작은 섬이 아주 많아서 다도해라고 불러요. 물결이 잔잔해 김·굴·전복 같은 양식업이 활발해요.', show: ['southcoast', 'geoje', 'jindo'], cam: [125.8, 33.9, 129.4, 35.5] },
          { text: '우리나라에서 가장 큰 섬은 제주도, 두 번째는 거제도예요. 동해에는 화산섬인 울릉도와 독도가 있어요.', show: ['jejudo', 'geoje', 'ulleung', 'dokdo2'], cam: [124.4, 33.0, 132.0, 38.65] }
        ],
        practice: ['eastcoast', 'westcoast', 'southcoast', 'jejudo', 'ulleung', 'geoje', 'ganghwa', 'baengnyeong'],
        quiz: [
          { q: '넓은 갯벌이 가장 잘 발달한 해안은?', choices: ['동해안', '서해안', '남해안', '울릉도 해안'], a: 1, why: '서해안은 물이 얕고 조차가 커서 갯벌이 넓어요.' },
          { q: '섬이 아주 많아 다도해라고 부르는 바다는?', choices: ['동해', '서해', '남해', '태평양'], a: 2, why: '남해는 섬이 많은 다도해예요.' },
          { q: '동해안의 특징으로 알맞은 것은?', choices: ['해안선이 단조롭고 바다가 깊다', '갯벌이 넓다', '섬이 아주 많다', '조차가 매우 크다'], a: 0, why: '동해안은 단조롭고 깊어요.' },
          { q: '우리나라에서 두 번째로 큰 섬은?', choices: ['강화도', '진도', '거제도', '울릉도'], a: 2, why: '제주도 다음으로 큰 섬은 거제도예요.' },
          { find: 'ulleung' }, { find: 'westcoast' }, { find: 'geoje' }, { find: 'baengnyeong' }
        ],
        summary: ['동해안: 단조로운 해안선 · 깊은 바다 · 모래사장(해수욕장)', '서해안: 복잡한 해안선 · 얕은 바다 · 큰 조차 → 갯벌', '남해안: 섬이 많은 다도해 · 양식업', '큰 섬: 제주도 > 거제도 / 동해의 화산섬: 울릉도·독도']
      },
      {
        id: 'k5', t: '우리나라의 기후', lead: '여름 바람과 겨울 바람, 비와 눈은 어디에 많이 올까?', cam: [122.5, 32.6, 132.2, 40.8],
        items: [
          { id: 'nw', kind: 'line', name: '겨울 북서 계절풍', path: [[122.8, 40.6], [124.6, 39.2], [126.4, 37.9]], cls: 'wind cold', arrow: true, note: '겨울에 대륙에서 차고 건조한 바람이 불어와요.' },
          { id: 'se', kind: 'line', name: '여름 남동·남서 계절풍', path: [[131.6, 32.7], [130.0, 34.0], [128.6, 35.3]], cls: 'wind warm', arrow: true, note: '여름에 바다에서 덥고 습한 바람이 불어와요.' },
          { id: 'jejurain', kind: 'region', name: '제주특별자치도', label: '제주', note: '비가 많이 오는 다우지예요.' },
          { id: 'daegupt', kind: 'point', name: '대구', at: [128.6, 35.87], note: '산에 둘러싸인 분지라 비가 적고 여름이 아주 더워요.' },
          { id: 'ulleung2', kind: 'point', name: '울릉도', at: [130.87, 37.5], note: '겨울에 눈이 아주 많이 오는 다설지예요.' },
          { id: 'daegwal', kind: 'point', name: '대관령', at: [128.72, 37.68], note: '높은 곳이라 여름에도 서늘하고 눈이 많이 와요.' },
          { id: 'gangneung', kind: 'point', name: '강릉', at: [128.9, 37.75], note: '태백산맥이 북서풍을 막아 줘서, 같은 위도의 인천보다 겨울이 따뜻해요.' },
          { id: 'incheonpt', kind: 'point', name: '인천', at: [126.7, 37.46], note: '같은 위도의 강릉보다 겨울이 더 추워요.' }
        ],
        concept: [
          { text: '우리나라는 계절에 따라 부는 바람의 방향이 바뀌어요. 이런 바람을 계절풍이라고 해요.', show: ['nw', 'se'], cam: [122.5, 32.6, 132.2, 40.8] },
          { text: '겨울에는 북서쪽 대륙에서 차갑고 건조한 북서 계절풍이 불어와요. 그래서 겨울은 춥고 맑은 날이 많아요.', show: ['nw'], cam: [122.5, 32.6, 132.2, 40.8] },
          { text: '여름에는 남쪽 바다에서 덥고 습한 바람이 불어와요. 그래서 여름은 덥고, 장마와 태풍 때문에 일 년 비의 절반 이상이 여름에 내려요.', show: ['se'], cam: [122.5, 32.6, 132.2, 40.8] },
          { text: '비가 많이 오는 곳(다우지)은 제주도와 남해안이에요. 대구 같은 영남 내륙은 산에 둘러싸여 비가 적고 여름이 아주 더워요.', show: ['jejurain', 'daegupt'], cam: [124.6, 33.0, 131.0, 38.6] },
          { text: '울릉도와 대관령은 겨울에 눈이 아주 많이 와요. 대관령은 높은 곳이라 여름에도 서늘해요.', show: ['ulleung2', 'daegwal'], cam: [124.6, 33.0, 131.6, 38.6] },
          { text: '강릉과 인천은 위도가 비슷하지만 겨울에는 강릉이 더 따뜻해요. 태백산맥이 차가운 북서풍을 막아 주고, 동해가 깊어 바다의 온기가 남아 있기 때문이에요.', show: ['gangneung', 'incheonpt', 'nw'], cam: [124.6, 35.8, 130.2, 39.6] }
        ],
        practice: ['nw', 'se', 'daegupt', 'ulleung2', 'daegwal', 'gangneung', 'incheonpt'],
        quiz: [
          { q: '우리나라 겨울에 주로 부는 바람은?', choices: ['남동 계절풍', '북서 계절풍', '편서풍', '무역풍'], a: 1, why: '겨울에는 대륙에서 차고 건조한 북서 계절풍이 불어요.' },
          { q: '일 년 강수량의 절반 이상이 내리는 계절은?', choices: ['봄', '여름', '가을', '겨울'], a: 1, why: '장마와 태풍이 있는 여름에 비가 몰려요.' },
          { q: '같은 위도에서 겨울에 더 따뜻한 곳은?', choices: ['인천', '강릉'], a: 1, why: '태백산맥이 북서풍을 막고, 동해가 깊어 따뜻해요.' },
          { q: '눈이 많이 오는 다설지로 알맞은 곳은?', choices: ['대구', '울릉도', '부산', '목포'], a: 1, why: '울릉도는 우리나라 대표 다설지예요.' },
          { find: 'daegupt' }, { find: 'ulleung2' }, { find: 'daegwal' }
        ],
        summary: ['계절풍: 겨울 북서풍(차고 건조) · 여름 남동·남서풍(덥고 습함)', '강수: 여름에 집중(장마·태풍) · 다우지 제주·남해안 · 소우지 영남 내륙(대구)', '다설지: 울릉도·대관령', '같은 위도라도 겨울엔 동해안(강릉)이 서해안(인천)보다 따뜻함']
      },
      {
        id: 'k6', t: '도시와 산업', lead: '사람과 공장은 어디에 모여 있을까?', cam: [125.8, 33.9, 130.0, 38.3],
        items: [
          { id: 'capital', kind: 'region', name: '수도권', refs: ['서울특별시', '경기도', '인천광역시'], note: '서울·인천·경기. 우리나라 인구의 절반 정도가 살아요.' },
          { id: 'ulsanpt', kind: 'point', name: '울산', at: [129.31, 35.54], note: '자동차·배·석유 화학 공업의 도시예요.' },
          { id: 'pohang', kind: 'point', name: '포항', at: [129.36, 36.02], note: '철을 만드는 제철 공업의 도시예요.' },
          { id: 'gwangyang', kind: 'point', name: '광양', at: [127.7, 34.94], note: '포항과 함께 큰 제철소가 있어요.' },
          { id: 'yeosu', kind: 'point', name: '여수', at: [127.66, 34.76], note: '석유 화학 공업 단지가 있어요.' },
          { id: 'changwon', kind: 'point', name: '창원', at: [128.68, 35.23], note: '기계 공업이 발달한 계획 도시예요.' },
          { id: 'gumi', kind: 'point', name: '구미', at: [128.34, 36.12], note: '내륙의 전자 공업 도시예요.' },
          { id: 'geojept', kind: 'point', name: '거제', at: [128.62, 34.88], note: '큰 배를 만드는 조선 공업의 도시예요.' },
          { id: 'busanpt', kind: 'point', name: '부산', at: [129.04, 35.12], note: '우리나라에서 가장 큰 항구 도시예요.' },
          { id: 'sedong', kind: 'line', name: '남동 임해 공업 지역', path: [[129.36, 36.02], [129.31, 35.54], [129.04, 35.12], [128.68, 35.23], [128.62, 34.88], [127.7, 34.94], [127.66, 34.76]], cls: 'belt', note: '포항부터 광양·여수까지 바닷가를 따라 공업 도시가 이어져요.' }
        ],
        concept: [
          { text: '서울과 그 둘레의 인천·경기도를 합쳐 수도권이라고 해요. 좁은 땅이지만 우리나라 사람의 절반 정도가 수도권에 살아요.', show: ['capital'], cam: [125.8, 33.9, 130.0, 38.3] },
          { text: '공장이 많은 공업 도시는 남동쪽 바닷가에 모여 있어요. 원료를 배로 들여오고 만든 물건을 배로 내보내기 좋기 때문이에요. 이곳을 남동 임해 공업 지역이라고 해요.', show: ['sedong', 'pohang', 'ulsanpt', 'busanpt', 'changwon', 'geojept', 'gwangyang', 'yeosu'], cam: [127.0, 34.4, 130.0, 36.4] },
          { text: '포항과 광양에서는 철을 만들어요. 울산은 자동차와 배, 거제도 배를 만들어요. 여수와 울산에는 석유 화학 공장이, 창원에는 기계 공장이 많아요.', show: ['pohang', 'gwangyang', 'ulsanpt', 'geojept', 'yeosu', 'changwon'], cam: [127.0, 34.4, 130.0, 36.4] },
          { text: '구미처럼 바다에서 먼 내륙에도 공업 도시가 있어요. 전자 제품처럼 작고 가벼운 물건은 바다를 거치지 않아도 옮기기 쉽기 때문이에요.', show: ['gumi'], cam: [127.0, 34.4, 130.0, 37.0] }
        ],
        practice: ['capital', 'pohang', 'ulsanpt', 'gwangyang', 'yeosu', 'changwon', 'gumi', 'busanpt'],
        quiz: [
          { q: '수도권에 속하지 않는 곳은?', choices: ['서울', '인천', '경기', '대전'], a: 3, why: '수도권은 서울·인천·경기예요.' },
          { q: '큰 제철소가 있는 두 도시는?', choices: ['포항과 광양', '울산과 구미', '창원과 여수', '부산과 대구'], a: 0, why: '포항과 광양에 큰 제철소가 있어요.' },
          { q: '공업 도시가 남동쪽 바닷가에 많은 까닭은?', choices: ['원료 수입과 제품 수출이 편리해서', '눈이 적게 와서', '산이 많아서', '사람이 적어서'], a: 0, why: '배로 원료를 들여오고 제품을 내보내기 좋아요.' },
          { q: '전자 공업으로 유명한 내륙 도시는?', choices: ['울산', '구미', '여수', '거제'], a: 1, why: '구미는 내륙의 전자 공업 도시예요.' },
          { find: 'capital' }, { find: 'ulsanpt' }, { find: 'pohang' }, { find: 'yeosu' }
        ],
        summary: ['수도권(서울·인천·경기)에 인구의 절반 정도가 모여 있음', '남동 임해 공업 지역: 포항 ~ 울산 ~ 부산 ~ 창원 ~ 거제 ~ 광양·여수', '제철 포항·광양 · 자동차 울산 · 조선 울산·거제 · 석유 화학 울산·여수 · 기계 창원', '내륙 공업 도시: 구미(전자)']
      }
    ]
  };

  /* ═════════════════════ 세계 지리 ═════════════════════ */
  const WORLD = [-179.9, -58, 179.9, 82];
  const cont = (k, extra) => Object.assign({ id: 'c_' + k, kind: 'cont', cont: k, name: L.CONT_NAMES[k] + (k === 'antarctica' ? ' 대륙' : '') }, extra);
  const nation = (id, ref, note, extra) => Object.assign({ id, kind: 'region', ref, name: L.KO[ref], note }, extra);

  L.world = {
    key: 'world', title: '세계 지리', sub: '대륙과 대양·나라·자연·기후', home: WORLD,
    units: [
      {
        id: 'w1', t: '6대륙과 5대양', lead: '지구의 땅과 바다를 크게 나누어 봐요.', cam: WORLD,
        items: [
          cont('asia', { note: '가장 큰 대륙. 세계 인구의 절반 넘게 살아요. 우리나라도 여기 있어요.' }),
          cont('europe', { note: '아시아의 서쪽에 붙어 있는 작은 대륙이에요.' }),
          cont('africa', { note: '두 번째로 큰 대륙. 적도가 가운데를 지나요.' }),
          cont('namerica', { note: '미국·캐나다·멕시코가 있는 대륙이에요.' }),
          cont('samerica', { note: '브라질·아르헨티나가 있고 아마존강이 흘러요.' }),
          cont('oceania', { note: '오스트레일리아와 태평양의 섬나라들이에요.' }),
          cont('antarctica', { note: '두꺼운 얼음으로 덮인 남극 대륙. 나라가 없어요.' }),
          { id: 'pacific', kind: 'point', sea: true, name: '태평양', at: [-150, 8], note: '가장 넓은 바다. 모든 대륙을 합친 것보다 넓어요.' },
          { id: 'atlantic', kind: 'point', sea: true, name: '대서양', at: [-38, 18], note: '두 번째로 넓은 바다. 아메리카와 유럽·아프리카 사이에 있어요.' },
          { id: 'indian', kind: 'point', sea: true, name: '인도양', at: [78, -22], note: '아프리카·아시아·오세아니아 사이의 바다예요.' },
          { id: 'arctic', kind: 'point', sea: true, name: '북극해', at: [20, 79], note: '가장 작은 대양. 겨울에는 대부분 얼어요.' },
          { id: 'southern', kind: 'point', sea: true, name: '남극해', at: [60, -60], note: '남극 대륙을 둘러싼 바다예요.' }
        ],
        concept: [
          { text: '지구 표면의 약 70%는 바다, 약 30%는 땅이에요. 큰 땅덩어리를 대륙, 큰 바다를 대양이라고 해요.', show: [], cam: WORLD },
          { text: '대륙은 아시아, 유럽, 아프리카, 북아메리카, 남아메리카, 오세아니아의 6대륙이 있어요. 여기에 얼음으로 덮인 남극 대륙도 있어요.', show: ['c_asia', 'c_europe', 'c_africa', 'c_namerica', 'c_samerica', 'c_oceania', 'c_antarctica'], cam: WORLD },
          { text: '가장 큰 대륙은 아시아예요. 우리나라도 아시아에 있어요. 러시아는 유럽과 아시아에 걸쳐 있는 나라예요.', show: ['c_asia'], cam: [20, -12, 160, 78] },
          { text: '대양은 태평양, 대서양, 인도양, 북극해, 남극해의 5대양이에요. 가장 넓은 바다는 태평양이에요.', show: ['pacific', 'atlantic', 'indian', 'arctic', 'southern'], cam: WORLD }
        ],
        practice: ['c_asia', 'c_europe', 'c_africa', 'c_namerica', 'c_samerica', 'c_oceania', 'pacific', 'atlantic', 'indian'],
        quiz: [
          { q: '가장 큰 대륙은?', choices: ['아프리카', '아시아', '북아메리카', '유럽'], a: 1, why: '아시아가 가장 크고 사람도 가장 많아요.' },
          { q: '가장 넓은 대양은?', choices: ['대서양', '인도양', '태평양', '북극해'], a: 2, why: '태평양은 모든 대륙을 합친 것보다 넓어요.' },
          { q: '다음 중 6대륙에 들지 않는 것은?', choices: ['오세아니아', '남아메리카', '그린란드', '아프리카'], a: 2, why: '그린란드는 북아메리카에 있는 큰 섬이에요.' },
          { q: '지구 표면에서 바다가 차지하는 비율은 약 얼마일까요?', choices: ['30%', '50%', '70%', '90%'], a: 2, why: '바다가 약 70%, 땅이 약 30%예요.' },
          { find: 'c_africa' }, { find: 'c_samerica' }, { find: 'indian' }, { find: 'atlantic' }, { find: 'c_oceania' }
        ],
        summary: ['바다 약 70% · 땅 약 30%', '6대륙: 아시아(가장 큼)·유럽·아프리카·북아메리카·남아메리카·오세아니아 (+남극 대륙)', '5대양: 태평양(가장 넓음)·대서양·인도양·북극해·남극해']
      },
      {
        id: 'w2', t: '위도와 경도', lead: '지구 위의 주소, 좌표로 위치를 찾아요.', cam: WORLD, grid: true,
        items: [
          { id: 'equator', kind: 'line', name: '적도', path: Array.from({ length: 37 }, (_, i) => [-180 + i * 10, 0]), cls: 'ref eq', note: '위도 0°. 지구를 남반구와 북반구로 나눠요.' },
          { id: 'prime', kind: 'line', name: '본초 자오선', path: Array.from({ length: 19 }, (_, i) => [0, -90 + i * 10]), cls: 'ref', note: '경도 0°. 영국 런던의 그리니치 천문대를 지나요.' },
          { id: 'cancer', kind: 'line', name: '북회귀선', path: Array.from({ length: 37 }, (_, i) => [-180 + i * 10, 23.44]), cls: 'ref thin', note: '북위 23.5°. 하짓날 해가 머리 꼭대기에 와요.' },
          { id: 'capricorn', kind: 'line', name: '남회귀선', path: Array.from({ length: 37 }, (_, i) => [-180 + i * 10, -23.44]), cls: 'ref thin', note: '남위 23.5°. 동짓날 해가 머리 꼭대기에 와요.' },
          { id: 'seoulc', kind: 'coord', name: '북위 37.5°, 동경 127°', at: [127, 37.5], tol: 6, note: '여기는 서울 근처예요!' },
          { id: 'londonc', kind: 'coord', name: '북위 51.5°, 경도 0°', at: [0, 51.5], tol: 6, note: '영국 런던 — 본초 자오선이 지나는 곳이에요.' },
          { id: 'sydneyc', kind: 'coord', name: '남위 34°, 동경 151°', at: [151, -34], tol: 6, note: '오스트레일리아 시드니 근처예요.' },
          { id: 'nyc', kind: 'coord', name: '북위 41°, 서경 74°', at: [-74, 41], tol: 6, note: '미국 뉴욕 근처예요.' },
          { id: 'quitoc', kind: 'coord', name: '위도 0°, 서경 78°', at: [-78, 0], tol: 6, note: '적도 위의 도시 에콰도르 키토 근처예요.' }
        ],
        concept: [
          { text: '지구 위의 위치를 정확하게 말하려고 가로줄과 세로줄을 그었어요. 가로줄은 위선, 세로줄은 경선이에요.', show: [], grid: true, cam: WORLD },
          { text: '위도는 적도를 0°로 하여 북쪽으로 90°(북위), 남쪽으로 90°(남위)까지 있어요. 적도는 지구를 북반구와 남반구로 나눠요.', show: ['equator', 'cancer', 'capricorn'], grid: true, cam: WORLD },
          { text: '경도는 영국 런던을 지나는 본초 자오선을 0°로 하여 동쪽으로 180°(동경), 서쪽으로 180°(서경)까지 있어요.', show: ['prime'], grid: true, cam: WORLD },
          { text: '위도와 경도를 함께 쓰면 지구 위 어느 곳이든 찾을 수 있어요. 서울은 대략 북위 37.5°, 동경 127°에 있어요.', show: ['equator', 'prime', 'seoulc'], grid: true, cam: [70, -5, 180, 65] }
        ],
        practice: ['equator', 'prime', 'seoulc', 'londonc', 'sydneyc', 'nyc'],
        explore: true,
        quiz: [
          { q: '위도 0°인 선의 이름은?', choices: ['본초 자오선', '적도', '북회귀선', '날짜 변경선'], a: 1, why: '적도가 위도 0°예요.' },
          { q: '본초 자오선이 지나는 도시는?', choices: ['파리', '뉴욕', '런던', '서울'], a: 2, why: '영국 런던의 그리니치 천문대를 지나요.' },
          { q: '서울의 위치로 가장 알맞은 것은?', choices: ['북위 37.5°, 동경 127°', '남위 37.5°, 동경 127°', '북위 127°, 동경 37.5°', '북위 37.5°, 서경 127°'], a: 0, why: '서울은 북반구(북위), 본초 자오선의 동쪽(동경)에 있어요.' },
          { q: '경도는 최대 몇 °까지 있을까요? (동경·서경 각각)', choices: ['90°', '180°', '270°', '360°'], a: 1, why: '동쪽으로 180°, 서쪽으로 180°예요. 위도는 90°까지예요.' },
          { find: 'equator' }, { find: 'londonc' }, { find: 'sydneyc' }, { find: 'quitoc' }
        ],
        summary: ['위도: 적도(0°) 기준 북위·남위 각각 0°~90°', '경도: 본초 자오선(0°, 런던) 기준 동경·서경 각각 0°~180°', '북회귀선·남회귀선: 위도 약 23.5°', '서울 ≈ 북위 37.5°, 동경 127°']
      },
      {
        id: 'w3', t: '아시아의 나라들', lead: '우리 이웃 나라부터 서남아시아까지.', cam: [25, -12, 150, 56],
        items: [
          nation('kor', 'South Korea', '우리나라! 한반도의 남쪽에 있어요.'),
          nation('chn', 'China', '인구가 아주 많고 땅이 넓은 나라. 수도는 베이징이에요.'),
          nation('jpn', 'Japan', '네 개의 큰 섬으로 이루어진 섬나라. 수도는 도쿄예요.'),
          nation('mng', 'Mongolia', '초원이 넓은 내륙 나라. 수도는 울란바토르예요.'),
          nation('ind', 'India', '인구가 세계에서 가장 많은 나라. 수도는 뉴델리예요.'),
          nation('vnm', 'Vietnam', 'S자 모양으로 길쭉한 나라. 쌀국수로 유명해요.'),
          nation('tha', 'Thailand', '불교 사원이 많은 동남아시아 나라예요.'),
          nation('idn', 'Indonesia', '17,000개가 넘는 섬으로 이루어진 나라예요.'),
          nation('phl', 'Philippines', '7,000개가 넘는 섬으로 이루어진 나라예요.'),
          nation('sau', 'Saudi Arabia', '사막이 넓고 석유가 많이 나요.'),
          nation('irn', 'Iran', '서남아시아의 큰 나라. 석유와 천연가스가 많아요.'),
          nation('tur', 'Turkey', '아시아와 유럽에 걸친 나라. 수도는 앙카라예요.'),
          nation('kaz', 'Kazakhstan', '바다와 닿지 않은 나라 중 가장 넓어요.')
        ],
        concept: [
          { text: '아시아는 크게 동아시아, 동남아시아, 남부 아시아, 중앙아시아, 서남아시아로 나눠요. 우리나라는 동아시아에 있어요.', show: ['kor'], cam: [25, -12, 150, 56] },
          { text: '동아시아에는 우리나라와 함께 중국, 일본, 몽골이 있어요. 중국은 땅이 넓고, 일본은 섬나라예요.', show: ['kor', 'chn', 'jpn', 'mng'], cam: [90, 18, 150, 54] },
          { text: '동남아시아에는 베트남, 태국 같은 반도의 나라와 인도네시아, 필리핀 같은 섬나라가 있어요. 대부분 일 년 내내 더워요.', show: ['vnm', 'tha', 'idn', 'phl'], cam: [90, -12, 135, 26] },
          { text: '남부 아시아의 인도는 세계에서 인구가 가장 많은 나라예요. 북쪽에는 세계에서 가장 높은 히말라야산맥이 있어요.', show: ['ind'], cam: [60, 2, 100, 38] },
          { text: '서남아시아에는 사우디아라비아, 이란 같은 나라가 있어요. 사막이 넓고 석유가 많이 나요. 튀르키예는 아시아와 유럽에 걸쳐 있어요.', show: ['sau', 'irn', 'tur'], cam: [24, 10, 66, 44] }
        ],
        practice: ['chn', 'jpn', 'mng', 'ind', 'vnm', 'tha', 'idn', 'phl', 'sau', 'tur', 'kaz'],
        quiz: [
          { q: '세계에서 인구가 가장 많은 나라는? (2023년부터)', choices: ['중국', '인도', '인도네시아', '일본'], a: 1, why: '2023년에 인도가 중국을 넘어섰어요.' },
          { q: '1만 7천 개가 넘는 섬으로 이루어진 나라는?', choices: ['필리핀', '일본', '인도네시아', '베트남'], a: 2, why: '인도네시아는 세계에서 섬이 가장 많은 나라 중 하나예요.' },
          { q: '아시아와 유럽에 걸쳐 있는 나라는?', choices: ['튀르키예', '이란', '몽골', '태국'], a: 0, why: '튀르키예(와 러시아)는 두 대륙에 걸쳐 있어요.' },
          { find: 'mng' }, { find: 'vnm' }, { find: 'sau' }, { find: 'phl' }, { find: 'kaz' }
        ],
        summary: ['동아시아: 대한민국·중국·일본·몽골', '동남아시아: 베트남·태국·필리핀·인도네시아 (덥고 비가 많음)', '남부 아시아: 인도(세계 인구 1위) · 히말라야산맥', '서남아시아: 사우디아라비아·이란 (사막·석유) · 튀르키예(아시아+유럽)']
      },
      {
        id: 'w4', t: '유럽의 나라들', lead: '작은 나라들이 모여 있는 대륙.', cam: [-25, 34, 45, 71],
        items: [
          nation('gbr', 'United Kingdom', '섬나라. 수도 런던에 본초 자오선이 지나요.'),
          nation('fra', 'France', '에펠탑이 있는 나라. 수도는 파리예요.'),
          nation('deu', 'Germany', '유럽 한가운데의 공업 나라. 수도는 베를린이에요.'),
          nation('ita', 'Italy', '장화 모양의 반도 나라. 수도는 로마예요.'),
          nation('esp', 'Spain', '이베리아반도의 나라. 수도는 마드리드예요.'),
          nation('grc', 'Greece', '올림픽이 처음 시작된 나라. 섬이 많아요.'),
          nation('nor', 'Norway', '빙하가 깎은 피오르 해안이 멋진 나라예요.'),
          nation('swe', 'Sweden', '스칸디나비아반도의 나라예요.'),
          nation('pol', 'Poland', '넓은 평야가 있는 중부 유럽 나라예요.'),
          nation('ukr', 'Ukraine', '기름진 흑토에서 밀을 많이 길러요.'),
          nation('che', 'Switzerland', '알프스산맥이 지나는 내륙 나라예요.'),
          nation('nld', 'Netherlands', '땅이 바다보다 낮은 곳이 많아 둑과 풍차로 유명해요.')
        ],
        concept: [
          { text: '유럽은 아시아의 서쪽에 붙어 있어요. 땅은 작지만 많은 나라가 모여 있어요.', show: ['gbr', 'fra', 'deu', 'ita', 'esp'], cam: [-25, 34, 45, 71] },
          { text: '서유럽에는 섬나라 영국과 프랑스, 독일, 네덜란드가 있어요. 바다에서 불어오는 편서풍 덕분에 위도에 비해 겨울이 따뜻해요.', show: ['gbr', 'fra', 'deu', 'nld'], cam: [-12, 42, 20, 60] },
          { text: '남유럽에는 이탈리아, 스페인, 그리스가 있어요. 여름이 덥고 건조해 올리브와 포도를 많이 길러요.', show: ['ita', 'esp', 'grc'], cam: [-12, 34, 30, 48] },
          { text: '북유럽의 노르웨이와 스웨덴은 스칸디나비아반도에 있어요. 노르웨이에는 빙하가 깎아 만든 피오르가 있어요.', show: ['nor', 'swe'], cam: [0, 54, 32, 71] },
          { text: '동유럽에는 폴란드, 우크라이나 같은 나라가 있어요. 넓은 평야에서 밀을 많이 길러요. 알프스산맥은 스위스를 지나요.', show: ['pol', 'ukr', 'che'], cam: [0, 42, 42, 58] }
        ],
        practice: ['gbr', 'fra', 'deu', 'ita', 'esp', 'grc', 'nor', 'pol', 'ukr', 'che'],
        quiz: [
          { q: '장화 모양으로 생긴 반도 나라는?', choices: ['스페인', '그리스', '이탈리아', '노르웨이'], a: 2, why: '이탈리아반도는 장화 모양이에요.' },
          { q: '피오르 해안으로 유명한 나라는?', choices: ['노르웨이', '네덜란드', '스페인', '폴란드'], a: 0, why: '빙하가 깎은 골짜기에 바닷물이 들어온 곳이 피오르예요.' },
          { q: '서유럽이 위도에 비해 겨울이 따뜻한 까닭은?', choices: ['적도에 가까워서', '바다에서 불어오는 편서풍 때문에', '산이 많아서', '사막이 있어서'], a: 1, why: '따뜻한 바다 위를 지난 편서풍이 불어와요.' },
          { find: 'fra' }, { find: 'deu' }, { find: 'esp' }, { find: 'grc' }, { find: 'ukr' }
        ],
        summary: ['서유럽: 영국·프랑스·독일·네덜란드 — 편서풍으로 겨울이 온화', '남유럽: 이탈리아·스페인·그리스 — 여름 건조, 올리브·포도', '북유럽: 노르웨이(피오르)·스웨덴', '동유럽: 폴란드·우크라이나(밀) · 알프스산맥: 스위스']
      },
      {
        id: 'w5', t: '아프리카의 나라들', lead: '적도가 가운데를 지나는 큰 대륙.', cam: [-22, -38, 55, 38],
        items: [
          nation('egy', 'Egypt', '나일강과 피라미드의 나라예요.'),
          nation('dza', 'Algeria', '아프리카에서 가장 넓은 나라. 대부분 사하라 사막이에요.'),
          nation('mar', 'Morocco', '아프리카 서북쪽 끝, 유럽과 가까워요.'),
          nation('nga', 'Nigeria', '아프리카에서 인구가 가장 많은 나라예요.'),
          nation('eth', 'Ethiopia', '높은 고원의 나라. 커피의 고향이에요.'),
          nation('ken', 'Kenya', '사바나 초원에 야생 동물이 많아요.'),
          nation('tza', 'Tanzania', '아프리카에서 가장 높은 킬리만자로산이 있어요.'),
          nation('cod', 'Dem. Rep. Congo', '적도 부근의 넓은 열대 우림이 있어요.'),
          nation('zaf', 'South Africa', '아프리카 남쪽 끝의 나라. 금·다이아몬드가 나요.'),
          nation('mdg', 'Madagascar', '아프리카 동남쪽의 큰 섬나라예요.')
        ],
        concept: [
          { text: '아프리카는 두 번째로 큰 대륙이에요. 적도가 대륙 가운데를 지나서 더운 지역이 많아요.', show: [], grid: true, cam: [-22, -38, 55, 38] },
          { text: '북아프리카에는 세계에서 가장 큰 사막인 사하라 사막이 있어요. 이집트, 알제리, 모로코가 있고, 이집트에는 나일강이 흘러요.', show: ['egy', 'dza', 'mar'], cam: [-18, 14, 40, 38] },
          { text: '적도 부근의 콩고 민주 공화국에는 넓은 열대 우림이 있어요. 서쪽의 나이지리아는 아프리카에서 사람이 가장 많아요.', show: ['cod', 'nga'], cam: [-5, -15, 35, 16] },
          { text: '동아프리카의 케냐, 탄자니아에는 사바나 초원이 넓어요. 에티오피아는 커피가 처음 자란 곳이에요.', show: ['ken', 'tza', 'eth'], cam: [24, -14, 52, 16] },
          { text: '남쪽 끝에는 남아프리카 공화국이 있고, 동남쪽 바다에는 큰 섬나라 마다가스카르가 있어요.', show: ['zaf', 'mdg'], cam: [10, -36, 52, -10] }
        ],
        practice: ['egy', 'dza', 'nga', 'eth', 'ken', 'cod', 'zaf', 'mdg'],
        quiz: [
          { q: '피라미드와 나일강으로 유명한 나라는?', choices: ['모로코', '이집트', '케냐', '알제리'], a: 1, why: '이집트 문명은 나일강가에서 시작했어요.' },
          { q: '아프리카에서 인구가 가장 많은 나라는?', choices: ['이집트', '에티오피아', '나이지리아', '남아프리카 공화국'], a: 2, why: '나이지리아의 인구는 2억 명이 넘어요.' },
          { q: '아프리카에서 가장 높은 킬리만자로산이 있는 나라는?', choices: ['케냐', '탄자니아', '에티오피아', '마다가스카르'], a: 1, why: '킬리만자로산(5,895m)은 탄자니아에 있어요.' },
          { find: 'egy' }, { find: 'nga' }, { find: 'zaf' }, { find: 'mdg' }, { find: 'cod' }
        ],
        summary: ['적도가 대륙 가운데를 지남', '북부: 사하라 사막 · 이집트(나일강)·알제리(가장 넓음)·모로코', '중부: 콩고 민주 공화국(열대 우림) · 나이지리아(인구 최다)', '동부: 케냐·탄자니아(사바나·킬리만자로)·에티오피아(커피) / 남부: 남아프리카 공화국·마다가스카르']
      },
      {
        id: 'w6', t: '아메리카와 오세아니아', lead: '태평양 건너편의 대륙들.', cam: [-170, -56, 180, 75],
        items: [
          nation('usa', 'United States of America', '50개 주로 이루어진 나라. 수도는 워싱턴 D.C.예요.'),
          nation('can', 'Canada', '세계에서 두 번째로 넓은 나라예요.'),
          nation('mex', 'Mexico', '옛 아즈텍·마야 문명이 있던 나라예요.'),
          nation('cub', 'Cuba', '카리브해에서 가장 큰 섬나라예요.'),
          nation('bra', 'Brazil', '남아메리카에서 가장 큰 나라. 아마존 열대 우림이 있어요.'),
          nation('arg', 'Argentina', '넓은 초원(팜파스)에서 소를 길러요.'),
          nation('chl', 'Chile', '남북으로 아주 길쭉한 나라예요.'),
          nation('per', 'Peru', '안데스산맥의 잉카 문명 유적 마추픽추가 있어요.'),
          nation('col', 'Colombia', '커피를 많이 기르는 나라예요.'),
          nation('aus', 'Australia', '한 나라가 대륙 하나를 다 차지해요. 캥거루의 나라예요.'),
          nation('nzl', 'New Zealand', '남섬과 북섬으로 이루어진 섬나라. 양을 많이 길러요.'),
          nation('png', 'Papua New Guinea', '뉴기니섬의 동쪽 절반을 차지한 나라예요.'),
          nation('kor_ref', 'South Korea', '우리나라는 북반구에 있어요.', { name: '대한민국(북반구)' })
        ],
        concept: [
          { text: '북아메리카에는 넓은 나라 캐나다와 미국, 그리고 멕시코가 있어요. 캐나다는 러시아 다음으로 넓은 나라예요.', show: ['usa', 'can', 'mex'], cam: [-170, 10, -45, 75] },
          { text: '남아메리카의 브라질은 가장 큰 나라로, 아마존 열대 우림이 있어요. 서쪽에는 안데스산맥을 따라 칠레, 페루, 콜롬비아가 있어요.', show: ['bra', 'chl', 'per', 'col', 'arg'], cam: [-92, -56, -30, 14] },
          { text: '오세아니아의 오스트레일리아는 한 나라가 대륙 하나를 다 차지해요. 그 동남쪽에는 섬나라 뉴질랜드가 있어요.', show: ['aus', 'nzl', 'png'], cam: [108, -48, 180, 2] },
          { text: '오스트레일리아와 뉴질랜드는 남반구에 있어서 우리나라와 계절이 반대예요. 우리가 겨울일 때 그곳은 여름이에요!', show: ['aus', 'nzl', 'kor_ref'], grid: true, cam: [95, -50, 180, 45] }
        ],
        practice: ['usa', 'can', 'mex', 'bra', 'arg', 'chl', 'per', 'aus', 'nzl'],
        quiz: [
          { q: '아마존 열대 우림이 가장 넓게 있는 나라는?', choices: ['아르헨티나', '칠레', '브라질', '멕시코'], a: 2, why: '아마존 열대 우림의 대부분은 브라질에 있어요.' },
          { q: '우리나라가 여름일 때 계절이 겨울인 나라는?', choices: ['캐나다', '오스트레일리아', '멕시코', '쿠바'], a: 1, why: '남반구에 있는 오스트레일리아는 계절이 반대예요.' },
          { q: '세계에서 두 번째로 넓은 나라는?', choices: ['미국', '캐나다', '브라질', '오스트레일리아'], a: 1, why: '1위 러시아, 2위 캐나다예요.' },
          { find: 'can' }, { find: 'chl' }, { find: 'arg' }, { find: 'nzl' }, { find: 'mex' }
        ],
        summary: ['북아메리카: 캐나다(면적 2위)·미국·멕시코 · 카리브해의 쿠바', '남아메리카: 브라질(아마존)·아르헨티나(팜파스)·칠레(길쭉)·페루(잉카)', '오세아니아: 오스트레일리아(대륙=나라)·뉴질랜드·파푸아뉴기니', '남반구 나라는 우리나라와 계절이 반대']
      },
      {
        id: 'w7', t: '세계의 큰 산맥과 강', lead: '지붕 같은 산맥, 대륙을 가로지르는 강.', cam: WORLD,
        items: [
          { id: 'himalaya', kind: 'line', name: '히말라야산맥', path: [[73, 35.5], [77, 32.8], [81, 30], [84, 28.4], [87, 27.8], [91, 27.8], [95, 28.6]], cls: 'mtn', note: '세계에서 가장 높은 산맥. 에베레스트산이 있어요.' },
          { id: 'everest', kind: 'point', name: '에베레스트산', at: [86.925, 27.988], mtn: true, note: '세계에서 가장 높은 산(8,849m).' },
          { id: 'andes', kind: 'line', name: '안데스산맥', path: [[-73, 10], [-77, 4], [-78.5, -2], [-76.5, -11], [-71.5, -16], [-68.8, -22], [-68.8, -28], [-70.2, -34], [-71.6, -40], [-72.5, -46], [-73.4, -51]], cls: 'mtn', note: '남아메리카 서쪽을 따라 뻗은 세계에서 가장 긴 산맥이에요.' },
          { id: 'rocky', kind: 'line', name: '로키산맥', path: [[-128, 59], [-122, 54], [-116.5, 50], [-112.5, 46], [-109, 43], [-106.2, 39.5], [-105.8, 35.5]], cls: 'mtn', note: '북아메리카 서쪽의 큰 산맥이에요.' },
          { id: 'alps', kind: 'line', name: '알프스산맥', path: [[5.8, 44.3], [7, 45.9], [9, 46.4], [11, 47], [13.5, 47.2], [16, 47.6]], cls: 'mtn', note: '유럽의 높은 산맥. 스위스·오스트리아를 지나요.' },
          { id: 'nile', kind: 'line', name: '나일강', path: [[33, 0.4], [32.4, 3.6], [31.6, 9.5], [32.5, 15.6], [33.8, 17.6], [31.4, 21.6], [32.9, 24.1], [31.2, 30], [31, 31.5]], cls: 'river', note: '세계에서 가장 긴 강 중 하나. 지중해로 흘러요.' },
          { id: 'amazon', kind: 'line', name: '아마존강', path: [[-73.5, -4.5], [-69.5, -3.8], [-65, -3.4], [-60, -3.2], [-55, -2.3], [-52, -1.6], [-50, -0.2]], cls: 'river', note: '물의 양이 세계에서 가장 많은 강이에요.' },
          { id: 'mississippi', kind: 'line', name: '미시시피강', path: [[-95, 47.2], [-93.2, 44.9], [-91.2, 42], [-90.2, 38.6], [-89.6, 36], [-91, 33], [-91.2, 31], [-89.4, 29.2]], cls: 'river', note: '미국 한가운데를 흘러 멕시코만으로 가요.' },
          { id: 'yangtze', kind: 'line', name: '창장강(양쯔강)', path: [[97, 32.8], [99.5, 29.8], [101.8, 26.6], [104.6, 28.8], [106.5, 29.6], [110.5, 31], [112.3, 30.3], [114.3, 30.6], [117, 31], [118.8, 32.1], [121.5, 31.4]], cls: 'river', note: '아시아에서 가장 긴 강. 중국을 가로질러요.' },
          { id: 'sahara', kind: 'point', name: '사하라 사막', at: [8, 23], note: '세계에서 가장 큰 사막(극지방 제외)이에요.' }
        ],
        concept: [
          { text: '대륙마다 큰 산맥이 있어요. 아시아의 히말라야산맥에는 세계에서 가장 높은 에베레스트산(8,849m)이 있어요.', show: ['himalaya', 'everest'], cam: [60, 15, 110, 45] },
          { text: '아메리카 대륙의 서쪽에는 높은 산맥이 길게 이어져요. 북쪽에는 로키산맥, 남쪽에는 세계에서 가장 긴 안데스산맥이 있어요.', show: ['rocky', 'andes'], cam: [-140, -56, -40, 62] },
          { text: '유럽에는 알프스산맥이 있어요. 높은 봉우리마다 일 년 내내 눈과 빙하가 덮여 있어요.', show: ['alps'], cam: [-5, 38, 25, 54] },
          { text: '아프리카의 나일강은 세계에서 가장 긴 강 중 하나예요. 남아메리카의 아마존강은 물의 양이 세계에서 가장 많아요.', show: ['nile', 'amazon', 'sahara'], cam: [-85, -25, 50, 38] },
          { text: '북아메리카에는 미시시피강, 아시아에는 창장강(양쯔강)이 흘러요. 큰 강 주변에는 오래전부터 사람들이 모여 살았어요.', show: ['mississippi', 'yangtze'], cam: WORLD }
        ],
        practice: ['himalaya', 'andes', 'rocky', 'alps', 'nile', 'amazon', 'mississippi', 'yangtze', 'sahara'],
        quiz: [
          { q: '세계에서 가장 높은 산은?', choices: ['킬리만자로산', '에베레스트산', '한라산', '몽블랑산'], a: 1, why: '히말라야산맥의 에베레스트산(8,849m)이에요.' },
          { q: '남아메리카 서쪽을 따라 길게 뻗은 산맥은?', choices: ['로키산맥', '알프스산맥', '안데스산맥', '우랄산맥'], a: 2, why: '안데스산맥은 세계에서 가장 긴 산맥이에요.' },
          { q: '물의 양이 세계에서 가장 많은 강은?', choices: ['나일강', '아마존강', '미시시피강', '창장강'], a: 1, why: '아마존강은 열대 우림의 많은 비를 모아 흘러요.' },
          { find: 'himalaya' }, { find: 'nile' }, { find: 'rocky' }, { find: 'yangtze' }, { find: 'sahara' }
        ],
        summary: ['히말라야산맥 — 에베레스트산(8,849m, 세계 최고봉)', '안데스산맥(가장 긺)·로키산맥 — 아메리카 서쪽 / 알프스산맥 — 유럽', '나일강(가장 긴 강 중 하나)·아마존강(유량 1위)·미시시피강·창장강', '사하라 사막 — 아프리카 북부']
      },
      {
        id: 'w8', t: '세계의 기후', lead: '적도에서 극지방까지, 기후는 어떻게 달라질까?', cam: WORLD, grid: true,
        items: [
          { id: 'trop', kind: 'region', name: '열대 기후', refs: ['Brazil', 'Indonesia', 'Dem. Rep. Congo', 'Malaysia', 'Colombia'], cls: 'z-trop', note: '일 년 내내 덥고 비가 많아요. 열대 우림이 자라요.' },
          { id: 'dry', kind: 'region', name: '건조 기후', refs: ['Saudi Arabia', 'Egypt', 'Libya', 'Algeria', 'Mongolia'], cls: 'z-dry', note: '비가 아주 적어요. 사막과 초원(스텝)이 있어요.' },
          { id: 'temp', kind: 'region', name: '온대 기후', refs: ['United Kingdom', 'France', 'Italy', 'New Zealand', 'Uruguay'], cls: 'z-temp', note: '사계절이 있고 사람이 살기 좋아요.' },
          { id: 'cold', kind: 'region', name: '냉대 기후', refs: ['Russia', 'Canada', 'Finland'], cls: 'z-cold', note: '겨울이 길고 아주 추워요. 침엽수림(타이가)이 넓어요.' },
          { id: 'polar', kind: 'region', name: '한대 기후', refs: ['Greenland', 'Antarctica'], cls: 'z-polar', note: '일 년 내내 추워요. 얼음과 눈으로 덮여 있어요.' },
          { id: 'equator2', kind: 'line', name: '적도', path: Array.from({ length: 37 }, (_, i) => [-180 + i * 10, 0]), cls: 'ref eq', note: '적도 부근이 가장 더워요.' }
        ],
        concept: [
          { text: '기후는 한 지역에서 오랫동안 나타나는 날씨의 평균이에요. 적도에서 멀어질수록, 곧 위도가 높아질수록 대체로 추워져요.', show: ['equator2'], grid: true, cam: WORLD },
          { text: '적도 부근은 열대 기후예요. 일 년 내내 덥고 비가 많아 빽빽한 열대 우림이 자라요. 브라질, 인도네시아, 콩고 민주 공화국이 대표적이에요.', show: ['trop', 'equator2'], cam: WORLD },
          { text: '회귀선 부근과 대륙 안쪽에는 비가 아주 적은 건조 기후가 나타나요. 사막과 짧은 풀이 자라는 초원이 있어요.', show: ['dry'], cam: WORLD },
          { text: '중위도에는 사계절이 있는 온대 기후가 나타나요. 서유럽, 뉴질랜드 같은 곳이에요. 우리나라의 남부도 온대 기후예요.', show: ['temp'], cam: WORLD },
          { text: '더 북쪽으로 가면 겨울이 길고 아주 추운 냉대 기후가 나타나요. 러시아와 캐나다에는 끝없는 침엽수림이 있어요. 우리나라 중부와 북부도 냉대 기후예요.', show: ['cold'], cam: WORLD },
          { text: '극지방은 일 년 내내 추운 한대 기후예요. 그린란드와 남극 대륙은 두꺼운 얼음으로 덮여 있어요.', show: ['polar'], cam: WORLD }
        ],
        practice: ['trop', 'dry', 'temp', 'cold', 'polar'],
        quiz: [
          { q: '일 년 내내 덥고 비가 많은 기후는?', choices: ['열대 기후', '건조 기후', '온대 기후', '한대 기후'], a: 0, why: '적도 부근의 열대 기후예요.' },
          { q: '사막이 나타나는 기후는?', choices: ['냉대 기후', '건조 기후', '온대 기후', '열대 기후'], a: 1, why: '비가 아주 적은 건조 기후에 사막이 생겨요.' },
          { q: '침엽수림(타이가)이 넓게 펼쳐진 기후는?', choices: ['열대 기후', '건조 기후', '냉대 기후', '한대 기후'], a: 2, why: '러시아·캐나다의 냉대 기후 지역이에요.' },
          { q: '대체로 위도가 높아질수록 기온은?', choices: ['높아진다', '낮아진다', '변하지 않는다'], a: 1, why: '극지방에 가까워질수록 햇빛을 비스듬히 받아 추워요.' },
          { find: 'trop' }, { find: 'dry' }, { find: 'cold' }, { find: 'polar' }
        ],
        summary: ['위도가 높을수록 대체로 추워짐', '열대(적도 부근, 덥고 습함) → 건조(사막·초원) → 온대(사계절) → 냉대(긴 겨울, 침엽수림) → 한대(얼음)', '우리나라: 남부 온대 · 중부와 북부 냉대']
      }
    ]
  };
})();
