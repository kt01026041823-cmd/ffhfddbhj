/* 영단어 학습지 — 단어 목록 (초등 200 · 중등 300 · 고등 400, Day마다 20개)
   한 줄 = 단어|품사|뜻|짝꿍 표현|표현 뜻 */
(function () {
  const RAW = {
    e: `
family|n.|가족|my family|우리 가족
mother|n.|어머니|my mother|나의 어머니
father|n.|아버지|help my father|아버지를 돕다
brother|n.|형제, 남자 형제|my little brother|내 남동생
sister|n.|자매, 여자 형제|my big sister|우리 언니(누나)
baby|n.|아기|a cute baby|귀여운 아기
friend|n.|친구|my best friend|가장 친한 친구
teacher|n.|선생님|ask the teacher|선생님께 묻다
student|n.|학생|a new student|새로 온 학생
boy|n.|소년|a tall boy|키 큰 소년
girl|n.|소녀|a happy girl|행복한 소녀
man|n.|남자|an old man|나이 든 남자
woman|n.|여자|a kind woman|친절한 여자
people|n.|사람들|many people|많은 사람들
name|n.|이름|my name is ~|내 이름은 ~이다
grandmother|n.|할머니|visit my grandmother|할머니 댁에 가다
grandfather|n.|할아버지|my grandfather's house|할아버지 댁
parent|n.|부모 (중 한 명)|my parents|우리 부모님
child|n.|아이|a little child|어린아이
uncle|n.|삼촌, 외삼촌|my uncle's car|삼촌의 차
head|n.|머리|nod my head|고개를 끄덕이다
face|n.|얼굴|wash my face|세수하다
eye|n.|눈|close your eyes|눈을 감아
ear|n.|귀|big ears|큰 귀
nose|n.|코|a long nose|긴 코
mouth|n.|입|open your mouth|입을 벌려
tooth|n.|이, 치아|a bad tooth|썩은 이
hair|n.|머리카락|short hair|짧은 머리
hand|n.|손|raise your hand|손을 들어
arm|n.|팔|a broken arm|부러진 팔
leg|n.|다리|long legs|긴 다리
foot|n.|발|on foot|걸어서
finger|n.|손가락|ten fingers|열 손가락
shoulder|n.|어깨|my shoulder hurts|어깨가 아프다
body|n.|몸|a strong body|튼튼한 몸
heart|n.|심장, 마음|a warm heart|따뜻한 마음
sick|adj.|아픈|feel sick|몸이 안 좋다
tired|adj.|피곤한|so tired|너무 피곤한
hungry|adj.|배고픈|I'm hungry.|나 배고파.
thirsty|adj.|목마른|feel thirsty|목이 마르다
house|n.|집|a big house|큰 집
home|n.|집, 가정|go home|집에 가다
room|n.|방|clean my room|내 방을 청소하다
door|n.|문|open the door|문을 열다
window|n.|창문|close the window|창문을 닫다
kitchen|n.|부엌|in the kitchen|부엌에서
bed|n.|침대|go to bed|자러 가다
table|n.|탁자, 식탁|set the table|상을 차리다
chair|n.|의자|sit on a chair|의자에 앉다
school|n.|학교|go to school|학교에 가다
classroom|n.|교실|in the classroom|교실에서
desk|n.|책상|on the desk|책상 위에
book|n.|책|read a book|책을 읽다
pencil|n.|연필|a sharp pencil|뾰족한 연필
eraser|n.|지우개|borrow an eraser|지우개를 빌리다
bag|n.|가방|a heavy bag|무거운 가방
library|n.|도서관|at the library|도서관에서
homework|n.|숙제|do my homework|숙제를 하다
class|n.|수업, 반|English class|영어 수업
playground|n.|운동장, 놀이터|on the playground|운동장에서
food|n.|음식|Korean food|한국 음식
apple|n.|사과|a red apple|빨간 사과
banana|n.|바나나|peel a banana|바나나 껍질을 벗기다
bread|n.|빵|bread and butter|버터 바른 빵
milk|n.|우유|a glass of milk|우유 한 잔
water|n.|물|drink water|물을 마시다
juice|n.|주스|orange juice|오렌지 주스
egg|n.|달걀|a boiled egg|삶은 달걀
rice|n.|쌀, 밥|eat rice|밥을 먹다
meat|n.|고기|cook meat|고기를 요리하다
fish|n.|물고기, 생선|catch a fish|물고기를 잡다
vegetable|n.|채소|fresh vegetables|신선한 채소
fruit|n.|과일|fruit salad|과일 샐러드
candy|n.|사탕|too much candy|너무 많은 사탕
cake|n.|케이크|a birthday cake|생일 케이크
breakfast|n.|아침 식사|eat breakfast|아침을 먹다
lunch|n.|점심 식사|lunch time|점심시간
dinner|n.|저녁 식사|have dinner|저녁을 먹다
delicious|adj.|맛있는|delicious food|맛있는 음식
sweet|adj.|달콤한|sweet candy|달콤한 사탕
animal|n.|동물|wild animals|야생 동물
dog|n.|개|walk the dog|개를 산책시키다
cat|n.|고양이|a black cat|검은 고양이
bird|n.|새|birds sing|새들이 노래한다
rabbit|n.|토끼|a white rabbit|하얀 토끼
tiger|n.|호랑이|a strong tiger|힘센 호랑이
lion|n.|사자|a brave lion|용감한 사자
monkey|n.|원숭이|a funny monkey|웃긴 원숭이
elephant|n.|코끼리|a big elephant|커다란 코끼리
horse|n.|말|ride a horse|말을 타다
cow|n.|소|a brown cow|갈색 소
pig|n.|돼지|a fat pig|살찐 돼지
duck|n.|오리|a yellow duck|노란 오리
tree|n.|나무|climb a tree|나무에 오르다
flower|n.|꽃|smell the flowers|꽃 냄새를 맡다
river|n.|강|swim in the river|강에서 수영하다
mountain|n.|산|climb a mountain|산에 오르다
sea|n.|바다|by the sea|바닷가에서
sky|n.|하늘|a blue sky|파란 하늘
zoo|n.|동물원|go to the zoo|동물원에 가다
weather|n.|날씨|nice weather|좋은 날씨
sunny|adj.|화창한|a sunny day|화창한 날
rainy|adj.|비 오는|a rainy day|비 오는 날
cloudy|adj.|흐린|a cloudy sky|흐린 하늘
windy|adj.|바람 부는|a windy day|바람 부는 날
snow|n.|눈|play in the snow|눈 속에서 놀다
rain|n.|비|in the rain|빗속에서
hot|adj.|더운, 뜨거운|a hot summer|더운 여름
cold|adj.|추운, 차가운|cold water|차가운 물
warm|adj.|따뜻한|warm clothes|따뜻한 옷
cool|adj.|시원한|a cool wind|시원한 바람
spring|n.|봄|in spring|봄에
summer|n.|여름|summer vacation|여름 방학
fall|n.|가을|in the fall|가을에
winter|n.|겨울|a cold winter|추운 겨울
season|n.|계절|four seasons|사계절
morning|n.|아침|in the morning|아침에
night|n.|밤|at night|밤에
today|n.|오늘|today's weather|오늘의 날씨
tomorrow|n.|내일|see you tomorrow|내일 보자
color|n.|색|my favorite color|가장 좋아하는 색
red|adj.|빨간|a red rose|빨간 장미
blue|adj.|파란|blue jeans|청바지
yellow|adj.|노란|a yellow banana|노란 바나나
green|adj.|초록색의|green leaves|초록 잎
white|adj.|흰|white snow|하얀 눈
black|adj.|검은|black hair|검은 머리
circle|n.|원, 동그라미|draw a circle|원을 그리다
square|n.|정사각형|a small square|작은 정사각형
number|n.|숫자, 수|a phone number|전화번호
first|adj.|첫 번째의|the first day|첫날
hundred|n.|백(100)|a hundred people|백 명의 사람들
big|adj.|큰|a big box|큰 상자
small|adj.|작은|a small dog|작은 개
long|adj.|긴|a long river|긴 강
short|adj.|짧은, 키 작은|a short pencil|짧은 연필
tall|adj.|키 큰, 높은|a tall tree|키 큰 나무
new|adj.|새로운|a new bike|새 자전거
old|adj.|늙은, 오래된|an old house|오래된 집
many|adj.|많은 (셀 수 있는)|many books|많은 책
go|v.|가다|go shopping|쇼핑하러 가다
come|v.|오다|come home|집에 오다
eat|v.|먹다|eat lunch|점심을 먹다
drink|v.|마시다|drink milk|우유를 마시다
sleep|v.|자다|sleep well|잘 자다
run|v.|달리다|run fast|빨리 달리다
walk|v.|걷다|walk to school|걸어서 학교에 가다
jump|v.|뛰다, 점프하다|jump rope|줄넘기하다
swim|v.|수영하다|swim in the pool|수영장에서 수영하다
sing|v.|노래하다|sing a song|노래를 부르다
dance|v.|춤추다|dance together|함께 춤추다
play|v.|놀다, (운동·악기를) 하다|play soccer|축구를 하다
read|v.|읽다|read a story|이야기를 읽다
write|v.|쓰다|write a letter|편지를 쓰다
draw|v.|그리다|draw a picture|그림을 그리다
listen|v.|듣다|listen to music|음악을 듣다
speak|v.|말하다|speak English|영어로 말하다
open|v.|열다|open the box|상자를 열다
close|v.|닫다|close the door|문을 닫다
sit|v.|앉다|sit down|앉다
help|v.|돕다|help me|나를 도와줘
like|v.|좋아하다|like apples|사과를 좋아하다
love|v.|사랑하다|love my family|가족을 사랑하다
want|v.|원하다|want a cookie|쿠키를 원하다
make|v.|만들다|make a cake|케이크를 만들다
cook|v.|요리하다|cook dinner|저녁을 요리하다
wash|v.|씻다|wash your hands|손을 씻어
clean|v.|청소하다|clean the room|방을 청소하다
buy|v.|사다|buy a gift|선물을 사다
sell|v.|팔다|sell fruit|과일을 팔다
give|v.|주다|give a present|선물을 주다
take|v.|가지고 가다, 타다|take a bus|버스를 타다
know|v.|알다|I know that.|나 그거 알아.
think|v.|생각하다|think about it|그것에 대해 생각하다
learn|v.|배우다|learn English|영어를 배우다
study|v.|공부하다|study math|수학을 공부하다
visit|v.|방문하다|visit Jeju|제주를 방문하다
meet|v.|만나다|nice to meet you|만나서 반가워
call|v.|전화하다, 부르다|call me later|나중에 전화해
wait|v.|기다리다|wait for me|나를 기다려
happy|adj.|행복한|a happy day|행복한 날
sad|adj.|슬픈|a sad story|슬픈 이야기
angry|adj.|화난|get angry|화가 나다
scared|adj.|무서워하는|feel scared|무서움을 느끼다
excited|adj.|신이 난|so excited|너무 신나는
kind|adj.|친절한|a kind friend|친절한 친구
pretty|adj.|예쁜|a pretty dress|예쁜 드레스
fun|n.|재미|have fun|재미있게 놀다
park|n.|공원|in the park|공원에서
hospital|n.|병원|go to the hospital|병원에 가다
store|n.|가게|a toy store|장난감 가게
bank|n.|은행|work at a bank|은행에서 일하다
street|n.|거리|cross the street|길을 건너다
city|n.|도시|a big city|대도시
country|n.|나라, 시골|a beautiful country|아름다운 나라
bus|n.|버스|by bus|버스로
car|n.|자동차|drive a car|차를 운전하다
bike|n.|자전거|ride a bike|자전거를 타다
money|n.|돈|save money|돈을 모으다
birthday|n.|생일|Happy birthday!|생일 축하해!`,
    m: `
subject|n.|과목, 주제|my favorite subject|가장 좋아하는 과목
exam|n.|시험|pass the exam|시험에 합격하다
grade|n.|학년, 성적|get a good grade|좋은 성적을 받다
explain|v.|설명하다|explain the rule|규칙을 설명하다
answer|v.|대답하다|answer the question|질문에 답하다
question|n.|질문|ask a question|질문하다
practice|v.|연습하다|practice every day|매일 연습하다
mistake|n.|실수|make a mistake|실수하다
remember|v.|기억하다|remember his name|그의 이름을 기억하다
forget|v.|잊다|forget my homework|숙제를 잊다
understand|v.|이해하다|understand the lesson|수업을 이해하다
solve|v.|풀다, 해결하다|solve a problem|문제를 풀다
problem|n.|문제|a big problem|큰 문제
difficult|adj.|어려운|a difficult test|어려운 시험
easy|adj.|쉬운|an easy question|쉬운 질문
borrow|v.|빌리다|borrow a book|책을 빌리다
lend|v.|빌려주다|lend me your pen|펜 좀 빌려줘
club|n.|동아리|a book club|독서 동아리
join|v.|가입하다, 함께하다|join a club|동아리에 가입하다
graduate|v.|졸업하다|graduate from school|학교를 졸업하다
feel|v.|느끼다|feel better|기분이 나아지다
worried|adj.|걱정하는|be worried about|~에 대해 걱정하다
nervous|adj.|긴장한|feel nervous|긴장되다
proud|adj.|자랑스러운|be proud of|~을 자랑스러워하다
surprised|adj.|놀란|be surprised at|~에 놀라다
bored|adj.|지루해하는|get bored|지루해지다
lonely|adj.|외로운|feel lonely|외로움을 느끼다
upset|adj.|속상한|be upset about|~에 속상하다
calm|adj.|침착한|stay calm|침착함을 유지하다
brave|adj.|용감한|a brave soldier|용감한 군인
honest|adj.|정직한|an honest answer|정직한 대답
polite|adj.|예의 바른|be polite to|~에게 예의 바르다
shy|adj.|수줍은|a shy boy|수줍은 소년
curious|adj.|호기심 많은|be curious about|~에 호기심이 있다
friendly|adj.|친근한|a friendly smile|친근한 미소
smart|adj.|똑똑한|a smart idea|똑똑한 생각
lazy|adj.|게으른|a lazy cat|게으른 고양이
careful|adj.|조심하는, 신중한|Be careful!|조심해!
gentle|adj.|온화한, 부드러운|a gentle voice|부드러운 목소리
personality|n.|성격|a cheerful personality|명랑한 성격
healthy|adj.|건강한|healthy food|건강한 음식
exercise|v.|운동하다|exercise regularly|규칙적으로 운동하다
habit|n.|습관|a good habit|좋은 습관
diet|n.|식단|a balanced diet|균형 잡힌 식단
medicine|n.|약|take medicine|약을 먹다
fever|n.|열|have a fever|열이 나다
cough|n.|기침|a bad cough|심한 기침
headache|n.|두통|have a headache|두통이 있다
rest|n.|휴식|get some rest|좀 쉬다
sleepy|adj.|졸린|feel sleepy|졸리다
weight|n.|무게, 체중|lose weight|살을 빼다
skip|v.|거르다, 빼먹다|skip breakfast|아침을 거르다
stress|n.|스트레스|reduce stress|스트레스를 줄이다
relax|v.|휴식을 취하다|relax at home|집에서 쉬다
condition|n.|상태, 조건|in good condition|좋은 상태로
energy|n.|에너지, 활력|full of energy|활력이 넘치는
injury|n.|부상|a serious injury|심각한 부상
hurt|v.|다치게 하다, 아프다|hurt my leg|다리를 다치다
recover|v.|회복하다|recover from a cold|감기에서 회복하다
prevent|v.|예방하다, 막다|prevent accidents|사고를 막다
hobby|n.|취미|a new hobby|새로운 취미
favorite|adj.|가장 좋아하는|my favorite song|가장 좋아하는 노래
collect|v.|모으다, 수집하다|collect stamps|우표를 모으다
movie|n.|영화|watch a movie|영화를 보다
concert|n.|콘서트, 연주회|go to a concert|콘서트에 가다
instrument|n.|악기|play an instrument|악기를 연주하다
painting|n.|그림|an oil painting|유화
camping|n.|캠핑|go camping|캠핑하러 가다
hiking|n.|등산|go hiking|등산하러 가다
travel|v.|여행하다|travel around the world|세계 여행을 하다
trip|n.|여행|a school trip|수학여행
vacation|n.|방학, 휴가|plan a vacation|휴가를 계획하다
plan|v.|계획하다|plan a party|파티를 계획하다
enjoy|v.|즐기다|enjoy the game|경기를 즐기다
popular|adj.|인기 있는|a popular singer|인기 있는 가수
famous|adj.|유명한|be famous for|~로 유명하다
team|n.|팀|a soccer team|축구 팀
win|v.|이기다|win the game|경기에서 이기다
lose|v.|지다, 잃다|lose the key|열쇠를 잃어버리다
ticket|n.|표, 입장권|buy a ticket|표를 사다
community|n.|지역 사회, 공동체|the local community|지역 사회
volunteer|n.|자원봉사자|work as a volunteer|자원봉사자로 일하다
neighbor|n.|이웃|my next-door neighbor|옆집 이웃
share|v.|나누다, 공유하다|share ideas|생각을 나누다
rule|n.|규칙|follow the rules|규칙을 따르다
law|n.|법|break the law|법을 어기다
right|n.|권리|human rights|인권
respect|v.|존중하다|respect others|다른 사람을 존중하다
donate|v.|기부하다|donate money|돈을 기부하다
support|v.|지지하다, 돕다|support the team|팀을 응원하다
public|adj.|공공의|public places|공공장소
citizen|n.|시민|a good citizen|좋은 시민
vote|v.|투표하다|vote for him|그에게 투표하다
government|n.|정부|the Korean government|한국 정부
poor|adj.|가난한|poor people|가난한 사람들
rich|adj.|부유한|a rich family|부유한 가족
disabled|adj.|장애가 있는|disabled people|장애인
elderly|adj.|연세가 드신|the elderly|어르신들
equal|adj.|평등한, 같은|equal rights|평등한 권리
fair|adj.|공정한|a fair game|공정한 경기
environment|n.|환경|protect the environment|환경을 보호하다
protect|v.|보호하다|protect animals|동물을 보호하다
pollution|n.|오염|air pollution|대기 오염
recycle|v.|재활용하다|recycle paper|종이를 재활용하다
waste|n.|쓰레기, 낭비|food waste|음식물 쓰레기
trash|n.|쓰레기|pick up trash|쓰레기를 줍다
plastic|n.|플라스틱|plastic bottles|플라스틱 병
save|v.|아끼다, 구하다|save energy|에너지를 절약하다
reduce|v.|줄이다|reduce waste|쓰레기를 줄이다
reuse|v.|재사용하다|reuse bags|봉투를 재사용하다
nature|n.|자연|love nature|자연을 사랑하다
forest|n.|숲|a deep forest|깊은 숲
ocean|n.|대양, 바다|the Pacific Ocean|태평양
earth|n.|지구, 땅|life on earth|지구상의 생명
climate|n.|기후|climate change|기후 변화
global|adj.|지구의, 세계적인|global warming|지구 온난화
disappear|v.|사라지다|disappear forever|영원히 사라지다
destroy|v.|파괴하다|destroy the forest|숲을 파괴하다
natural|adj.|자연의, 천연의|natural beauty|자연의 아름다움
resource|n.|자원|natural resources|천연자원
science|n.|과학|science class|과학 수업
experiment|n.|실험|do an experiment|실험을 하다
invent|v.|발명하다|invent a machine|기계를 발명하다
invention|n.|발명품|a great invention|위대한 발명품
technology|n.|기술|new technology|신기술
computer|n.|컴퓨터|use a computer|컴퓨터를 사용하다
robot|n.|로봇|build a robot|로봇을 만들다
information|n.|정보|useful information|유용한 정보
discover|v.|발견하다|discover a new star|새 별을 발견하다
create|v.|창조하다, 만들다|create a game|게임을 만들다
develop|v.|개발하다, 발달시키다|develop a new drug|신약을 개발하다
result|n.|결과|the test result|시험 결과
research|n.|연구|do research|연구를 하다
planet|n.|행성|a distant planet|먼 행성
space|n.|우주, 공간|travel into space|우주로 여행하다
scientist|n.|과학자|a famous scientist|유명한 과학자
electricity|n.|전기|use electricity|전기를 사용하다
machine|n.|기계|a washing machine|세탁기
smartphone|n.|스마트폰|a new smartphone|새 스마트폰
online|adv.|온라인으로|shop online|온라인으로 쇼핑하다
culture|n.|문화|Korean culture|한국 문화
history|n.|역사|world history|세계사
tradition|n.|전통|an old tradition|오래된 전통
traditional|adj.|전통적인|traditional food|전통 음식
festival|n.|축제|a music festival|음악 축제
holiday|n.|휴일, 명절|a national holiday|국경일
custom|n.|관습|a local custom|지역 관습
language|n.|언어|a foreign language|외국어
foreign|adj.|외국의|a foreign country|외국
national|adj.|국가의|a national park|국립 공원
ancient|adj.|고대의|ancient Rome|고대 로마
king|n.|왕|a wise king|현명한 왕
war|n.|전쟁|win the war|전쟁에서 이기다
peace|n.|평화|world peace|세계 평화
museum|n.|박물관|visit a museum|박물관을 방문하다
build|v.|짓다|build a house|집을 짓다
century|n.|세기, 100년|the 21st century|21세기
symbol|n.|상징|a symbol of peace|평화의 상징
heritage|n.|유산|cultural heritage|문화유산
celebrate|v.|기념하다, 축하하다|celebrate Chuseok|추석을 쇠다
opinion|n.|의견|in my opinion|내 생각에는
agree|v.|동의하다|agree with you|너에게 동의하다
disagree|v.|동의하지 않다|disagree with him|그에게 동의하지 않다
believe|v.|믿다|believe in yourself|너 자신을 믿어
suggest|v.|제안하다|suggest an idea|아이디어를 제안하다
advice|n.|조언|give advice|조언하다
decide|v.|결정하다|decide to go|가기로 결정하다
choose|v.|고르다|choose a color|색을 고르다
promise|v.|약속하다|promise to come|오겠다고 약속하다
invite|v.|초대하다|invite friends|친구들을 초대하다
reply|v.|답장하다|reply to a message|메시지에 답장하다
message|n.|메시지|send a message|메시지를 보내다
conversation|n.|대화|have a conversation|대화를 나누다
discuss|v.|토론하다, 논의하다|discuss the plan|계획을 논의하다
express|v.|표현하다|express feelings|감정을 표현하다
mean|v.|의미하다|What do you mean?|무슨 뜻이야?
describe|v.|묘사하다|describe the picture|그림을 묘사하다
introduce|v.|소개하다|introduce myself|내 소개를 하다
thank|v.|감사하다|thank you for ~|~에 대해 고마워
excuse|v.|용서하다|Excuse me.|실례합니다.
job|n.|직업, 일|get a job|일자리를 얻다
work|v.|일하다|work hard|열심히 일하다
future|n.|미래|in the future|미래에
dream|n.|꿈|follow your dream|꿈을 좇다
career|n.|직업, 경력|a career in science|과학 분야 직업
company|n.|회사|a big company|큰 회사
office|n.|사무실|in the office|사무실에서
earn|v.|(돈을) 벌다|earn money|돈을 벌다
spend|v.|(돈·시간을) 쓰다|spend time|시간을 보내다
price|n.|가격|a low price|낮은 가격
cheap|adj.|값싼|a cheap ticket|싼 표
expensive|adj.|비싼|an expensive bag|비싼 가방
customer|n.|손님, 고객|a regular customer|단골손님
product|n.|제품|a new product|신제품
pay|v.|지불하다|pay for it|그 값을 치르다
chef|n.|요리사|a great chef|훌륭한 요리사
engineer|n.|기술자, 엔지니어|a software engineer|소프트웨어 엔지니어
nurse|n.|간호사|a kind nurse|친절한 간호사
lawyer|n.|변호사|become a lawyer|변호사가 되다
skill|n.|기술, 솜씨|a useful skill|유용한 기술
always|adv.|항상|always late|항상 늦는
usually|adv.|보통|usually get up early|보통 일찍 일어나다
often|adv.|자주|often go there|그곳에 자주 가다
sometimes|adv.|가끔|sometimes cry|가끔 울다
never|adv.|결코 ~않다|never give up|절대 포기하지 마
already|adv.|이미|already finished|이미 끝난
still|adv.|아직도|still sleeping|아직 자고 있는
during|prep.|~ 동안|during the vacation|방학 동안
until|prep.|~까지|until tomorrow|내일까지
since|prep.|~ 이후로|since 2020|2020년 이후로
ago|adv.|~ 전에|two years ago|2년 전에
later|adv.|나중에|see you later|나중에 보자
soon|adv.|곧|come back soon|곧 돌아와
because|conj.|~ 때문에|because it rained|비가 와서
although|conj.|비록 ~이지만|although he was tired|그는 피곤했지만
however|adv.|그러나|However, it was late.|하지만 늦었다.
instead|adv.|대신에|instead of coffee|커피 대신에
finally|adv.|마침내|finally arrived|마침내 도착했다
suddenly|adv.|갑자기|suddenly stopped|갑자기 멈췄다
together|adv.|함께|work together|함께 일하다
important|adj.|중요한|an important test|중요한 시험
different|adj.|다른|different from|~와 다른
same|adj.|같은|the same class|같은 반
special|adj.|특별한|a special day|특별한 날
dangerous|adj.|위험한|a dangerous road|위험한 길
safe|adj.|안전한|a safe place|안전한 장소
possible|adj.|가능한|if possible|가능하다면
impossible|adj.|불가능한|an impossible mission|불가능한 임무
useful|adj.|유용한|useful tips|유용한 팁
interesting|adj.|흥미로운|an interesting story|흥미로운 이야기
boring|adj.|지루한|a boring movie|지루한 영화
amazing|adj.|놀라운|an amazing view|놀라운 경치
terrible|adj.|끔찍한|a terrible accident|끔찍한 사고
wonderful|adj.|멋진|a wonderful time|멋진 시간
strange|adj.|이상한|a strange sound|이상한 소리
quiet|adj.|조용한|a quiet room|조용한 방
noisy|adj.|시끄러운|a noisy street|시끄러운 거리
crowded|adj.|붐비는|a crowded bus|붐비는 버스
empty|adj.|빈|an empty box|빈 상자
whole|adj.|전체의|the whole world|온 세상
become|v.|~이 되다|become a doctor|의사가 되다
begin|v.|시작하다|begin the class|수업을 시작하다
finish|v.|끝내다|finish my work|내 일을 끝내다
arrive|v.|도착하다|arrive at the station|역에 도착하다
leave|v.|떠나다, 남기다|leave home|집을 떠나다
return|v.|돌아오다, 돌려주다|return the book|책을 반납하다
bring|v.|가져오다|bring an umbrella|우산을 가져오다
carry|v.|나르다|carry a box|상자를 나르다
change|v.|바꾸다|change the plan|계획을 바꾸다
grow|v.|자라다, 기르다|grow vegetables|채소를 기르다
happen|v.|일어나다|What happened?|무슨 일이야?
keep|v.|유지하다|keep a diary|일기를 쓰다
move|v.|움직이다, 이사하다|move to Seoul|서울로 이사하다
need|v.|필요하다|need help|도움이 필요하다
try|v.|시도하다|try again|다시 해 보다
worry|v.|걱정하다|Don't worry.|걱정하지 마.
hope|v.|바라다|hope to see you|너를 보기를 바라다
wish|n.|소원, 바람|make a wish|소원을 빌다
check|v.|확인하다|check the answer|답을 확인하다
fix|v.|고치다|fix the bike|자전거를 고치다
station|n.|역|a subway station|지하철역
airport|n.|공항|at the airport|공항에서
subway|n.|지하철|take the subway|지하철을 타다
train|n.|기차|by train|기차로
map|n.|지도|look at the map|지도를 보다
road|n.|길, 도로|a busy road|번잡한 도로
corner|n.|모퉁이|turn the corner|모퉁이를 돌다
straight|adv.|똑바로|go straight|직진하다
traffic|n.|교통|a traffic jam|교통 체증
accident|n.|사고|a car accident|자동차 사고
building|n.|건물|a tall building|높은 건물
village|n.|마을|a small village|작은 마을
restaurant|n.|식당|an Italian restaurant|이탈리아 식당
market|n.|시장|a traditional market|전통 시장
bridge|n.|다리|cross the bridge|다리를 건너다
island|n.|섬|a beautiful island|아름다운 섬
abroad|adv.|해외로|study abroad|유학하다
journey|n.|여행, 여정|a long journey|긴 여정
distance|n.|거리|a short distance|짧은 거리
direction|n.|방향|the wrong direction|잘못된 방향
experience|n.|경험|a great experience|멋진 경험
chance|n.|기회|a second chance|두 번째 기회
goal|n.|목표|reach my goal|목표에 도달하다
success|n.|성공|the key to success|성공의 열쇠
fail|v.|실패하다|fail the test|시험에 떨어지다
effort|n.|노력|make an effort|노력하다
reason|n.|이유|the reason why|~하는 이유
idea|n.|생각, 아이디어|a good idea|좋은 생각
memory|n.|기억, 추억|a happy memory|행복한 추억
moment|n.|순간|at the moment|지금
secret|n.|비밀|keep a secret|비밀을 지키다
truth|n.|진실|tell the truth|진실을 말하다
example|n.|예|for example|예를 들어
fact|n.|사실|in fact|사실은
situation|n.|상황|a difficult situation|어려운 상황
difference|n.|차이|make a difference|변화를 가져오다
advantage|n.|장점, 이점|take advantage of|~을 이용하다
attention|n.|주의, 관심|pay attention to|~에 주의를 기울이다
courage|n.|용기|have the courage|용기를 갖다
health|n.|건강|good for your health|건강에 좋은`,
    h: `
analyze|v.|분석하다|analyze data|데이터를 분석하다
abundant|adj.|풍부한|abundant resources|풍부한 자원
consequence|n.|결과|face the consequences|결과를 감수하다
contribute|v.|기여하다|contribute to society|사회에 기여하다
crucial|adj.|매우 중요한|a crucial role|매우 중요한 역할
diverse|adj.|다양한|diverse cultures|다양한 문화
emphasize|v.|강조하다|emphasize the importance|중요성을 강조하다
evaluate|v.|평가하다|evaluate the results|결과를 평가하다
evidence|n.|증거|scientific evidence|과학적 증거
inevitable|adj.|피할 수 없는|an inevitable result|피할 수 없는 결과
perspective|n.|관점|from a new perspective|새로운 관점에서
phenomenon|n.|현상|a natural phenomenon|자연 현상
significant|adj.|중요한, 상당한|a significant change|상당한 변화
sustainable|adj.|지속 가능한|sustainable development|지속 가능한 발전
tendency|n.|경향|a tendency to forget|잊어버리는 경향
ambiguous|adj.|모호한|an ambiguous answer|모호한 대답
acquire|v.|습득하다, 얻다|acquire knowledge|지식을 습득하다
alternative|n.|대안|an alternative to oil|석유의 대안
anticipate|v.|예상하다|anticipate problems|문제를 예상하다
assume|v.|가정하다, 추정하다|assume the worst|최악을 가정하다
comprehensive|adj.|포괄적인|a comprehensive study|포괄적인 연구
conventional|adj.|관습적인, 전통적인|conventional methods|기존의 방법
deteriorate|v.|악화되다|deteriorate rapidly|급속히 악화되다
distinguish|v.|구별하다|distinguish A from B|A와 B를 구별하다
enhance|v.|향상시키다|enhance performance|성능을 향상시키다
exaggerate|v.|과장하다|exaggerate the danger|위험을 과장하다
hypothesis|n.|가설|test a hypothesis|가설을 검증하다
implication|n.|함축, 영향|serious implications|심각한 영향
interpret|v.|해석하다|interpret the data|데이터를 해석하다
maintain|v.|유지하다, 주장하다|maintain balance|균형을 유지하다
obstacle|n.|장애물|overcome obstacles|장애물을 극복하다
perceive|v.|인식하다|perceive danger|위험을 인식하다
precise|adj.|정확한|precise measurements|정확한 측정
reluctant|adj.|꺼리는|be reluctant to|~하기를 꺼리다
substitute|n.|대체물|a substitute for sugar|설탕 대체물
vulnerable|adj.|취약한|vulnerable to attack|공격에 취약한
abandon|v.|버리다, 포기하다|abandon the plan|계획을 포기하다
accommodate|v.|수용하다|accommodate guests|손님을 수용하다
accumulate|v.|축적하다|accumulate wealth|부를 축적하다
adapt|v.|적응하다|adapt to change|변화에 적응하다
cognitive|adj.|인지의|cognitive ability|인지 능력
perception|n.|인식, 지각|public perception|대중의 인식
motivation|n.|동기 부여|lack of motivation|동기 부족
anxiety|n.|불안|reduce anxiety|불안을 줄이다
confidence|n.|자신감|gain confidence|자신감을 얻다
emotion|n.|감정|control your emotions|감정을 조절하다
instinct|n.|본능|survival instinct|생존 본능
attitude|n.|태도|a positive attitude|긍정적인 태도
behavior|n.|행동|human behavior|인간 행동
conscious|adj.|의식하는|be conscious of|~을 의식하다
unconscious|adj.|무의식의|an unconscious habit|무의식적인 습관
empathy|n.|공감|show empathy|공감을 보이다
frustration|n.|좌절|a sense of frustration|좌절감
curiosity|n.|호기심|out of curiosity|호기심에서
bias|n.|편견, 편향|confirmation bias|확증 편향
intuition|n.|직관|trust your intuition|직관을 믿다
memorize|v.|암기하다|memorize words|단어를 암기하다
concentrate|v.|집중하다|concentrate on|~에 집중하다
distract|v.|산만하게 하다|distract attention|주의를 흩뜨리다
overwhelm|v.|압도하다|be overwhelmed by|~에 압도당하다
society|n.|사회|modern society|현대 사회
individual|n.|개인|respect the individual|개인을 존중하다
generation|n.|세대|the next generation|다음 세대
population|n.|인구|population growth|인구 증가
policy|n.|정책|government policy|정부 정책
democracy|n.|민주주의|protect democracy|민주주의를 지키다
authority|n.|권위, 당국|the local authority|지방 당국
conflict|n.|갈등|resolve a conflict|갈등을 해결하다
cooperation|n.|협력|international cooperation|국제 협력
discrimination|n.|차별|racial discrimination|인종 차별
inequality|n.|불평등|social inequality|사회적 불평등
welfare|n.|복지|social welfare|사회 복지
institution|n.|제도, 기관|educational institutions|교육 기관
norm|n.|규범|social norms|사회 규범
privacy|n.|사생활|invade privacy|사생활을 침해하다
majority|n.|다수|the majority of people|대다수 사람들
minority|n.|소수|ethnic minorities|소수 민족
urban|adj.|도시의|urban areas|도시 지역
rural|adj.|시골의|rural life|시골 생활
diversity|n.|다양성|cultural diversity|문화적 다양성
economy|n.|경제|the global economy|세계 경제
economic|adj.|경제의|economic growth|경제 성장
consumer|n.|소비자|consumer rights|소비자 권리
consume|v.|소비하다|consume energy|에너지를 소비하다
produce|v.|생산하다|produce goods|상품을 생산하다
demand|n.|수요, 요구|supply and demand|수요와 공급
supply|n.|공급|a supply of water|물 공급
profit|n.|이익|make a profit|이익을 내다
investment|n.|투자|a good investment|좋은 투자
budget|n.|예산|a tight budget|빠듯한 예산
income|n.|소득|a high income|높은 소득
expense|n.|비용|at the expense of|~을 희생하여
afford|v.|(~할) 여유가 있다|can't afford to buy|살 여유가 없다
purchase|v.|구매하다|purchase a ticket|표를 구매하다
industry|n.|산업|the car industry|자동차 산업
commercial|adj.|상업의|commercial use|상업적 이용
labor|n.|노동|cheap labor|값싼 노동력
wealth|n.|부, 재산|share the wealth|부를 나누다
competition|n.|경쟁|fierce competition|치열한 경쟁
efficient|adj.|효율적인|an efficient system|효율적인 시스템
organism|n.|유기체, 생물|a living organism|살아 있는 생물
species|n.|(생물의) 종|endangered species|멸종 위기종
evolution|n.|진화|the theory of evolution|진화론
extinct|adj.|멸종한|become extinct|멸종하다
habitat|n.|서식지|natural habitat|자연 서식지
ecosystem|n.|생태계|protect the ecosystem|생태계를 보호하다
emission|n.|배출|carbon emissions|탄소 배출
fossil|n.|화석|fossil fuels|화석 연료
renewable|adj.|재생 가능한|renewable energy|재생 에너지
atmosphere|n.|대기, 분위기|the Earth's atmosphere|지구의 대기
temperature|n.|온도|room temperature|실온
substance|n.|물질|a toxic substance|독성 물질
particle|n.|입자|tiny particles|아주 작은 입자
gravity|n.|중력|the force of gravity|중력
genetic|adj.|유전의|genetic information|유전 정보
mutation|n.|돌연변이|a genetic mutation|유전자 돌연변이
absorb|v.|흡수하다|absorb water|물을 흡수하다
release|v.|방출하다, 풀어 주다|release heat|열을 방출하다
laboratory|n.|실험실|in the laboratory|실험실에서
observe|v.|관찰하다|observe the stars|별을 관찰하다
argue|v.|주장하다, 논쟁하다|argue that ~|~라고 주장하다
claim|v.|주장하다|claim to be right|옳다고 주장하다
conclude|v.|결론짓다|conclude that ~|~라고 결론짓다
conclusion|n.|결론|reach a conclusion|결론에 이르다
logical|adj.|논리적인|a logical explanation|논리적 설명
reasonable|adj.|합리적인, 적당한|a reasonable price|적당한 가격
contradict|v.|모순되다, 반박하다|contradict each other|서로 모순되다
justify|v.|정당화하다|justify the cost|비용을 정당화하다
criticize|v.|비판하다|criticize the policy|정책을 비판하다
objective|adj.|객관적인|an objective view|객관적인 견해
subjective|adj.|주관적인|a subjective opinion|주관적 의견
abstract|adj.|추상적인|an abstract idea|추상적 개념
concrete|adj.|구체적인|a concrete example|구체적인 예
principle|n.|원리, 원칙|a basic principle|기본 원리
theory|n.|이론|a scientific theory|과학 이론
assumption|n.|가정|a false assumption|잘못된 가정
factor|n.|요인|a key factor|핵심 요인
correlation|n.|상관관계|a strong correlation|강한 상관관계
cause|n.|원인|the main cause|주요 원인
effect|n.|효과, 결과|side effects|부작용
transform|v.|변형시키다|transform society|사회를 변화시키다
modify|v.|수정하다|modify the plan|계획을 수정하다
expand|v.|확장하다|expand the business|사업을 확장하다
decline|v.|감소하다, 거절하다|decline sharply|급격히 감소하다
increase|v.|증가하다|increase rapidly|빠르게 증가하다
decrease|v.|감소하다|decrease by 10%|10% 감소하다
emerge|v.|나타나다|emerge from the water|물에서 나타나다
evolve|v.|진화하다, 발달하다|evolve over time|시간이 흐르며 발달하다
replace|v.|대체하다|replace A with B|A를 B로 대체하다
remove|v.|제거하다|remove the stain|얼룩을 제거하다
eliminate|v.|없애다|eliminate waste|낭비를 없애다
restore|v.|복원하다|restore the building|건물을 복원하다
proceed|v.|진행하다|proceed with the plan|계획을 진행하다
process|n.|과정|the learning process|학습 과정
stage|n.|단계, 무대|the early stage|초기 단계
gradual|adj.|점진적인|a gradual change|점진적인 변화
rapid|adj.|빠른|rapid growth|빠른 성장
constant|adj.|끊임없는, 일정한|constant noise|끊임없는 소음
temporary|adj.|일시적인|a temporary job|임시직
permanent|adj.|영구적인|permanent damage|영구적 손상
convince|v.|확신시키다, 설득하다|convince him to go|그가 가도록 설득하다
persuade|v.|설득하다|persuade people|사람들을 설득하다
negotiate|v.|협상하다|negotiate a deal|거래를 협상하다
compromise|n.|타협|reach a compromise|타협에 이르다
acknowledge|v.|인정하다|acknowledge the mistake|실수를 인정하다
admit|v.|인정하다|admit defeat|패배를 인정하다
deny|v.|부인하다|deny the rumor|소문을 부인하다
refuse|v.|거절하다|refuse to answer|대답을 거부하다
insist|v.|주장하다, 고집하다|insist on going|가겠다고 고집하다
complain|v.|불평하다|complain about the food|음식에 대해 불평하다
apologize|v.|사과하다|apologize for being late|늦은 것을 사과하다
appreciate|v.|감사하다, 진가를 알다|appreciate your help|도움에 감사하다
encourage|v.|격려하다|encourage students|학생들을 격려하다
inspire|v.|영감을 주다|inspire young people|젊은이들에게 영감을 주다
respond|v.|응답하다, 반응하다|respond to a question|질문에 답하다
mention|v.|언급하다|as mentioned above|위에서 언급했듯이
indicate|v.|나타내다, 가리키다|indicate that ~|~임을 나타내다
imply|v.|암시하다|imply a meaning|의미를 암시하다
clarify|v.|명확히 하다|clarify the point|요점을 명확히 하다
convey|v.|전달하다|convey a message|메시지를 전달하다
humble|adj.|겸손한|a humble attitude|겸손한 태도
generous|adj.|관대한|a generous gift|후한 선물
sincere|adj.|진실한|a sincere apology|진심 어린 사과
arrogant|adj.|거만한|an arrogant manner|거만한 태도
responsible|adj.|책임 있는|be responsible for|~에 책임이 있다
independent|adj.|독립적인|an independent country|독립국
passive|adj.|수동적인|a passive role|수동적 역할
active|adj.|활동적인, 적극적인|an active member|적극적인 회원
flexible|adj.|유연한|a flexible schedule|유연한 일정
stubborn|adj.|고집 센|a stubborn child|고집 센 아이
patient|adj.|참을성 있는|be patient with|~에게 인내심을 갖다
optimistic|adj.|낙관적인|an optimistic view|낙관적인 견해
pessimistic|adj.|비관적인|a pessimistic outlook|비관적인 전망
cautious|adj.|조심스러운|a cautious approach|신중한 접근
eager|adj.|열망하는|be eager to learn|배우기를 열망하다
willing|adj.|기꺼이 하는|be willing to help|기꺼이 돕다
modest|adj.|겸손한, 적당한|a modest income|적당한 소득
ethical|adj.|윤리적인|an ethical decision|윤리적 결정
loyal|adj.|충실한|a loyal friend|충실한 친구
considerate|adj.|사려 깊은|be considerate of others|남을 배려하다
achieve|v.|성취하다|achieve a goal|목표를 이루다
attempt|v.|시도하다|attempt to escape|탈출을 시도하다
avoid|v.|피하다|avoid mistakes|실수를 피하다
require|v.|요구하다, 필요로 하다|require attention|주의를 요하다
involve|v.|포함하다, 관련시키다|be involved in|~에 관련되다
obtain|v.|얻다|obtain permission|허가를 얻다
pursue|v.|추구하다|pursue happiness|행복을 추구하다
seek|v.|찾다, 추구하다|seek advice|조언을 구하다
reveal|v.|드러내다|reveal the secret|비밀을 드러내다
determine|v.|결정하다, 알아내다|determine the cause|원인을 밝혀내다
establish|v.|설립하다, 확립하다|establish a company|회사를 설립하다
participate|v.|참여하다|participate in|~에 참여하다
occur|v.|발생하다|occur suddenly|갑자기 일어나다
depend|v.|의존하다|depend on|~에 의존하다
consist|v.|구성되다|consist of|~로 구성되다
belong|v.|속하다|belong to|~에 속하다
reflect|v.|반영하다, 반사하다|reflect light|빛을 반사하다
represent|v.|대표하다, 나타내다|represent Korea|한국을 대표하다
regard|v.|여기다|regard A as B|A를 B로 여기다
recognize|v.|알아보다, 인정하다|recognize the face|얼굴을 알아보다
aspect|n.|측면|every aspect of life|삶의 모든 측면
approach|n.|접근(법)|a new approach|새로운 접근법
capacity|n.|능력, 수용력|a capacity for learning|학습 능력
circumstance|n.|상황, 환경|under any circumstances|어떤 상황에서도
component|n.|구성 요소|a key component|핵심 구성 요소
context|n.|맥락|in this context|이 맥락에서
criterion|n.|기준|meet the criterion|기준을 충족하다
dimension|n.|차원, 크기|a new dimension|새로운 차원
element|n.|요소|an important element|중요한 요소
feature|n.|특징|a key feature|주요 특징
function|n.|기능|the function of the heart|심장의 기능
framework|n.|틀, 체계|a legal framework|법적 체계
method|n.|방법|a teaching method|교수법
purpose|n.|목적|on purpose|일부러
quality|n.|질, 특성|high quality|고품질
quantity|n.|양|a large quantity|많은 양
range|n.|범위|a wide range of|광범위한
source|n.|원천, 출처|a source of energy|에너지원
strategy|n.|전략|a learning strategy|학습 전략
structure|n.|구조|the structure of a cell|세포의 구조
accurate|adj.|정확한|accurate information|정확한 정보
adequate|adj.|충분한, 적절한|adequate sleep|충분한 수면
apparent|adj.|명백한, 겉보기의|for no apparent reason|뚜렷한 이유 없이
appropriate|adj.|적절한|appropriate behavior|적절한 행동
essential|adj.|필수적인|essential nutrients|필수 영양소
evident|adj.|분명한|It is evident that ~|~임이 분명하다
extensive|adj.|광범위한|extensive research|광범위한 연구
fundamental|adj.|근본적인|a fundamental change|근본적인 변화
identical|adj.|동일한|identical twins|일란성 쌍둥이
initial|adj.|처음의|the initial step|첫 단계
moderate|adj.|적당한|moderate exercise|적당한 운동
numerous|adj.|수많은|numerous examples|수많은 예
obvious|adj.|명백한|an obvious mistake|명백한 실수
potential|adj.|잠재적인|potential risks|잠재적 위험
relevant|adj.|관련 있는|relevant information|관련 정보
sufficient|adj.|충분한|sufficient evidence|충분한 증거
typical|adj.|전형적인|a typical example|전형적인 예
valid|adj.|타당한, 유효한|a valid argument|타당한 주장
various|adj.|다양한|various reasons|여러 가지 이유
visible|adj.|보이는|visible to the eye|눈에 보이는
literature|n.|문학|English literature|영문학
architecture|n.|건축|modern architecture|현대 건축
masterpiece|n.|걸작|a true masterpiece|진정한 걸작
creativity|n.|창의성|encourage creativity|창의성을 북돋우다
imagination|n.|상상력|use your imagination|상상력을 발휘해
audience|n.|청중, 관객|a large audience|많은 관객
perform|v.|공연하다, 수행하다|perform a task|과제를 수행하다
exhibit|v.|전시하다|exhibit paintings|그림을 전시하다
artistic|adj.|예술적인|artistic talent|예술적 재능
aesthetic|adj.|미적인|aesthetic value|미적 가치
curriculum|n.|교육과정|the school curriculum|학교 교육과정
academic|adj.|학업의, 학문의|academic performance|학업 성적
knowledge|n.|지식|basic knowledge|기초 지식
intellectual|adj.|지적인|intellectual curiosity|지적 호기심
literacy|n.|읽고 쓰는 능력|media literacy|미디어 리터러시
discipline|n.|규율, 학과목|strict discipline|엄격한 규율
instruction|n.|지시, 교육|follow the instructions|지시를 따르다
assess|v.|평가하다|assess the damage|피해를 평가하다
feedback|n.|피드백|give feedback|피드백을 주다
lecture|n.|강의|attend a lecture|강의를 듣다
digital|adj.|디지털의|the digital age|디지털 시대
device|n.|장치, 기기|a mobile device|모바일 기기
artificial|adj.|인공의|artificial intelligence|인공 지능
automatic|adj.|자동의|an automatic door|자동문
innovation|n.|혁신|technological innovation|기술 혁신
access|n.|접근, 이용|have access to|~에 접근할 수 있다
virtual|adj.|가상의|virtual reality|가상 현실
data|n.|자료, 데이터|collect data|자료를 수집하다
network|n.|망, 네트워크|a social network|소셜 네트워크
update|v.|갱신하다|update the software|소프트웨어를 업데이트하다
security|n.|보안, 안전|online security|온라인 보안
media|n.|매체, 언론|social media|소셜 미디어
broadcast|v.|방송하다|broadcast live|생방송하다
advertisement|n.|광고|a TV advertisement|TV 광고
platform|n.|플랫폼, 승강장|an online platform|온라인 플랫폼
algorithm|n.|알고리즘|a search algorithm|검색 알고리즘
efficiency|n.|효율|energy efficiency|에너지 효율
convenient|adj.|편리한|a convenient location|편리한 위치
addicted|adj.|중독된|addicted to games|게임에 중독된
reliable|adj.|믿을 만한|a reliable source|믿을 만한 출처
political|adj.|정치의|political power|정치 권력
legal|adj.|법률의, 합법적인|legal rights|법적 권리
justice|n.|정의|social justice|사회 정의
crime|n.|범죄|commit a crime|범죄를 저지르다
punish|v.|처벌하다|punish criminals|범죄자를 처벌하다
regulation|n.|규제, 규정|safety regulations|안전 규정
freedom|n.|자유|freedom of speech|언론의 자유
protest|n.|시위, 항의|a peaceful protest|평화 시위
election|n.|선거|a presidential election|대통령 선거
candidate|n.|후보자|a strong candidate|유력한 후보
international|adj.|국제적인|international trade|국제 무역
treaty|n.|조약|sign a treaty|조약에 서명하다
territory|n.|영토|national territory|국토
immigrant|n.|이민자|new immigrants|새로운 이민자들
refugee|n.|난민|a refugee camp|난민 수용소
crisis|n.|위기|an economic crisis|경제 위기
debate|n.|토론|a heated debate|열띤 토론
issue|n.|쟁점, 문제|a social issue|사회 문제
impose|v.|부과하다|impose a tax|세금을 부과하다
violate|v.|위반하다|violate the law|법을 위반하다
anxious|adj.|불안한, 갈망하는|anxious about the exam|시험이 걱정되는
grateful|adj.|감사하는|be grateful for|~에 감사하다
embarrassed|adj.|당황한|feel embarrassed|당황하다
desperate|adj.|절박한|a desperate attempt|필사적인 시도
indifferent|adj.|무관심한|be indifferent to|~에 무관심하다
sympathy|n.|동정, 공감|feel sympathy for|~을 동정하다
regret|v.|후회하다|regret the decision|결정을 후회하다
envy|v.|부러워하다|envy his success|그의 성공을 부러워하다
relief|n.|안도|a sigh of relief|안도의 한숨
shame|n.|수치심|a sense of shame|수치심
despair|n.|절망|in despair|절망하여
delight|n.|기쁨|to my delight|기쁘게도
fascinate|v.|매혹하다|be fascinated by|~에 매료되다
annoy|v.|짜증 나게 하다|annoy people|사람들을 짜증 나게 하다
astonish|v.|깜짝 놀라게 하다|be astonished at|~에 깜짝 놀라다
tremendous|adj.|엄청난|a tremendous effort|엄청난 노력
vivid|adj.|생생한|a vivid memory|생생한 기억
subtle|adj.|미묘한|a subtle difference|미묘한 차이
dramatic|adj.|극적인|a dramatic change|극적인 변화
severe|adj.|심각한|severe weather|악천후
affect|v.|영향을 미치다|affect health|건강에 영향을 미치다
effective|adj.|효과적인|an effective method|효과적인 방법
economical|adj.|절약하는, 경제적인|an economical car|연비 좋은 차
sensible|adj.|분별 있는|a sensible decision|현명한 결정
sensitive|adj.|민감한|sensitive skin|민감한 피부
considerable|adj.|상당한|a considerable amount|상당한 양
imaginary|adj.|상상의|an imaginary friend|상상 속 친구
imaginative|adj.|상상력이 풍부한|an imaginative writer|상상력 풍부한 작가
industrious|adj.|근면한|an industrious worker|근면한 노동자
industrial|adj.|산업의|the Industrial Revolution|산업 혁명
successive|adj.|연속적인|three successive days|사흘 연속
successful|adj.|성공적인|a successful career|성공적인 경력
respectful|adj.|존중하는|be respectful of|~을 존중하다
respective|adj.|각각의|their respective roles|그들 각자의 역할
literal|adj.|문자 그대로의|the literal meaning|문자 그대로의 의미
literate|adj.|읽고 쓸 줄 아는|computer literate|컴퓨터를 다룰 줄 아는
adopt|v.|채택하다, 입양하다|adopt a child|아이를 입양하다
alter|v.|바꾸다|alter the course|진로를 바꾸다
raise|v.|올리다, 기르다|raise a question|문제를 제기하다
rise|v.|오르다|rise sharply|급격히 오르다
nutrition|n.|영양|good nutrition|좋은 영양
symptom|n.|증상|common symptoms|흔한 증상
disease|n.|질병|heart disease|심장병
infection|n.|감염|a bacterial infection|세균 감염
immune|adj.|면역의|the immune system|면역 체계
treatment|n.|치료|medical treatment|의학적 치료
therapy|n.|치료(법)|music therapy|음악 치료
diagnose|v.|진단하다|diagnose a disease|병을 진단하다
chronic|adj.|만성의|chronic pain|만성 통증
obesity|n.|비만|childhood obesity|소아 비만
mental|adj.|정신의|mental health|정신 건강
physical|adj.|신체의, 물리적인|physical activity|신체 활동
fatigue|n.|피로|physical fatigue|육체적 피로
consumption|n.|소비, 섭취|sugar consumption|설탕 섭취
ingredient|n.|재료, 성분|fresh ingredients|신선한 재료
routine|n.|일상, 판에 박힌 일|a daily routine|일과
balance|n.|균형|keep a balance|균형을 유지하다
cure|v.|치료하다|cure a disease|병을 고치다
survive|v.|살아남다|survive the winter|겨울을 나다
expose|v.|노출시키다|be exposed to|~에 노출되다
paradox|n.|역설|a strange paradox|이상한 역설
dilemma|n.|딜레마|face a dilemma|딜레마에 빠지다
irony|n.|아이러니, 반어|the irony of fate|운명의 아이러니
legacy|n.|유산|leave a legacy|유산을 남기다
consensus|n.|합의|reach a consensus|합의에 이르다
incentive|n.|동기, 장려책|a tax incentive|세금 혜택
prejudice|n.|편견|racial prejudice|인종적 편견
stereotype|n.|고정 관념|break stereotypes|고정 관념을 깨다
autonomy|n.|자율성|personal autonomy|개인의 자율성
integrity|n.|진실성, 고결함|a person of integrity|정직한 사람
inherent|adj.|내재된|inherent risks|내재된 위험
intrinsic|adj.|내재적인, 본질적인|intrinsic motivation|내재적 동기
arbitrary|adj.|임의적인|an arbitrary decision|임의적 결정
compatible|adj.|양립하는, 호환되는|compatible with|~와 호환되는
complement|v.|보완하다|complement each other|서로 보완하다
undermine|v.|약화시키다|undermine trust|신뢰를 약화시키다
facilitate|v.|용이하게 하다|facilitate learning|학습을 촉진하다
foster|v.|기르다, 촉진하다|foster creativity|창의성을 기르다
manipulate|v.|조작하다|manipulate data|데이터를 조작하다
deliberately|adv.|의도적으로|deliberately ignore|의도적으로 무시하다`
  };
  const THEMES = {
    e: ['사람과 가족', '우리 몸', '집과 학교', '음식', '동물과 자연', '날씨와 시간', '색·모양·크기', '움직임 동사 ①', '생활 동사 ②', '감정과 장소'],
    m: ['학교생활', '감정과 성격', '건강', '여가와 취미', '사회와 공동체', '환경', '과학과 기술', '문화와 역사', '의사소통', '일과 경제', '시간과 연결어', '꼭 아는 형용사', '꼭 아는 동사', '장소와 교통', '생각을 나타내는 명사'],
    h: ['수능 필수 ①', '수능 필수 ②', '마음과 인지', '사회', '경제', '과학과 환경', '논리와 사고', '변화와 과정', '의사소통 동사', '태도와 성품', '빈출 동사', '빈출 명사', '빈출 형용사', '문화·예술·교육', '기술과 미디어', '정치·법·국제', '감정과 묘사', '헷갈리는 단어', '건강과 의학', '고난도 어휘']
  };
  const V = { levels: [['e', '초등', '#22A06B'], ['m', '중등', '#4C7DFF'], ['h', '고등', '#C2185B']], themes: THEMES };
  for (const k in RAW) V[k] = RAW[k].trim().split('\n').map(l => l.split('|'));
  /* 외우기 비법 — 접두사·접미사 */
  V.roots = [
    ['un-', '반대·아닌', 'unhappy, unconscious, unusual'], ['dis-', '반대·분리', 'disagree, disappear, discover'], ['in- / im-', '아닌', 'impossible, inevitable, independent'],
    ['re-', '다시·뒤로', 'reuse, recycle, restore, return'], ['pre-', '미리', 'prevent, prepare, predict'], ['ex-', '밖으로', 'express, expose, expand, exhibit'],
    ['con- / com-', '함께', 'conversation, compromise, community'], ['sub-', '아래', 'subway, substitute, subjective'], ['inter-', '사이', 'international, interpret, internet'],
    ['trans-', '가로질러·바꿔', 'transform, transport, translate'], ['-tion / -sion', '명사로', 'invention, conclusion, emission'], ['-ment', '명사로', 'environment, development, government'],
    ['-ness / -ity', '명사로 (성질)', 'kindness, diversity, curiosity'], ['-ful', '~이 가득한', 'useful, careful, wonderful'], ['-less', '~이 없는', 'careless, homeless, useless'],
    ['-ous', '~한 성질의', 'dangerous, famous, numerous'], ['-able / -ible', '~할 수 있는', 'sustainable, renewable, visible'], ['-ize', '~하게 만들다 (동사)', 'memorize, emphasize, criticize']
  ];
  window.VOCAB = V;
})();
