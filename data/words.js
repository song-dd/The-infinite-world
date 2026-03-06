// 영단어 데이터 - 30일치 (일별로 구성)
const WORD_DATA = {
  1: [
    { word: "abundant", pronunciation: "/əˈbʌndənt/", meaning: "풍부한, 넘치는", example: "The forest is abundant with wildlife.", exampleKo: "그 숲은 야생동물이 풍부하다." },
    { word: "acquire", pronunciation: "/əˈkwaɪər/", meaning: "습득하다, 얻다", example: "She acquired new skills through practice.", exampleKo: "그녀는 연습을 통해 새로운 기술을 습득했다." },
    { word: "ambiguous", pronunciation: "/æmˈbɪɡjuəs/", meaning: "모호한, 애매한", example: "His answer was ambiguous and unclear.", exampleKo: "그의 대답은 모호하고 불분명했다." },
    { word: "assert", pronunciation: "/əˈsɜːrt/", meaning: "주장하다, 단언하다", example: "She asserted her right to speak.", exampleKo: "그녀는 말할 권리를 주장했다." },
    { word: "attain", pronunciation: "/əˈteɪn/", meaning: "달성하다, 이루다", example: "He attained his goal after years of hard work.", exampleKo: "그는 수년간의 노력 끝에 목표를 달성했다." },
  ],
  2: [
    { word: "balance", pronunciation: "/ˈbæləns/", meaning: "균형, 균형을 잡다", example: "It's important to balance work and life.", exampleKo: "일과 삶의 균형을 잡는 것이 중요하다." },
    { word: "barrier", pronunciation: "/ˈbæriər/", meaning: "장벽, 장애물", example: "Language can be a barrier to communication.", exampleKo: "언어는 소통의 장벽이 될 수 있다." },
    { word: "benefit", pronunciation: "/ˈbenɪfɪt/", meaning: "혜택, 이익; 도움이 되다", example: "Exercise has many health benefits.", exampleKo: "운동은 건강에 많은 이점이 있다." },
    { word: "bold", pronunciation: "/boʊld/", meaning: "대담한, 용감한", example: "She made a bold decision to start her own business.", exampleKo: "그녀는 자신의 사업을 시작하는 대담한 결정을 내렸다." },
    { word: "burden", pronunciation: "/ˈbɜːrdən/", meaning: "짐, 부담", example: "The heavy workload became a burden.", exampleKo: "과중한 업무가 부담이 되었다." },
  ],
  3: [
    { word: "capable", pronunciation: "/ˈkeɪpəbl/", meaning: "능력 있는, 유능한", example: "She is capable of handling the project.", exampleKo: "그녀는 그 프로젝트를 처리할 능력이 있다." },
    { word: "cautious", pronunciation: "/ˈkɔːʃəs/", meaning: "조심스러운, 신중한", example: "Be cautious when crossing the road.", exampleKo: "길을 건널 때 조심해라." },
    { word: "challenge", pronunciation: "/ˈtʃælɪndʒ/", meaning: "도전, 과제; 도전하다", example: "Every challenge is an opportunity to grow.", exampleKo: "모든 도전은 성장의 기회이다." },
    { word: "clarify", pronunciation: "/ˈklærɪfaɪ/", meaning: "명확히 하다, 설명하다", example: "Please clarify your question.", exampleKo: "질문을 명확히 해 주세요." },
    { word: "consistent", pronunciation: "/kənˈsɪstənt/", meaning: "일관된, 한결같은", example: "Consistent effort leads to success.", exampleKo: "꾸준한 노력이 성공으로 이어진다." },
  ],
  4: [
    { word: "dedicate", pronunciation: "/ˈdedɪkeɪt/", meaning: "헌신하다, 전념하다", example: "He dedicated his life to helping others.", exampleKo: "그는 남을 돕는 일에 삶을 헌신했다." },
    { word: "demand", pronunciation: "/dɪˈmænd/", meaning: "요구, 수요; 요구하다", example: "The demand for skilled workers is high.", exampleKo: "숙련된 노동자에 대한 수요가 높다." },
    { word: "demonstrate", pronunciation: "/ˈdemənstreɪt/", meaning: "보여주다, 증명하다", example: "The teacher demonstrated the experiment.", exampleKo: "선생님이 실험을 시연해 보였다." },
    { word: "distinct", pronunciation: "/dɪˈstɪŋkt/", meaning: "뚜렷한, 별개의", example: "The two designs are quite distinct.", exampleKo: "두 디자인은 꽤 뚜렷이 다르다." },
    { word: "dominate", pronunciation: "/ˈdɒmɪneɪt/", meaning: "지배하다, 우세하다", example: "The company dominates the market.", exampleKo: "그 회사는 시장을 지배한다." },
  ],
  5: [
    { word: "eager", pronunciation: "/ˈiːɡər/", meaning: "열심인, 간절히 원하는", example: "She was eager to learn new things.", exampleKo: "그녀는 새로운 것을 배우고 싶어했다." },
    { word: "efficient", pronunciation: "/ɪˈfɪʃənt/", meaning: "효율적인", example: "An efficient worker saves time and energy.", exampleKo: "효율적인 직원은 시간과 에너지를 절약한다." },
    { word: "eliminate", pronunciation: "/ɪˈlɪmɪneɪt/", meaning: "제거하다, 없애다", example: "We need to eliminate unnecessary steps.", exampleKo: "불필요한 단계를 없애야 한다." },
    { word: "enormous", pronunciation: "/ɪˈnɔːrməs/", meaning: "거대한, 엄청난", example: "The task requires an enormous amount of effort.", exampleKo: "그 작업은 엄청난 노력을 필요로 한다." },
    { word: "establish", pronunciation: "/ɪˈstæblɪʃ/", meaning: "설립하다, 확립하다", example: "They established a new company.", exampleKo: "그들은 새 회사를 설립했다." },
  ],
  6: [
    { word: "facilitate", pronunciation: "/fəˈsɪlɪteɪt/", meaning: "촉진하다, 용이하게 하다", example: "Technology facilitates communication.", exampleKo: "기술은 소통을 촉진한다." },
    { word: "flexible", pronunciation: "/ˈfleksɪbl/", meaning: "유연한, 융통성 있는", example: "A flexible schedule allows for more freedom.", exampleKo: "유연한 일정은 더 많은 자유를 허용한다." },
    { word: "focus", pronunciation: "/ˈfoʊkəs/", meaning: "집중, 초점; 집중하다", example: "Focus on what truly matters.", exampleKo: "정말 중요한 것에 집중해라." },
    { word: "fundamental", pronunciation: "/ˌfʌndəˈmentl/", meaning: "기본적인, 근본적인", example: "Trust is fundamental to any relationship.", exampleKo: "신뢰는 모든 관계에 기본이다." },
    { word: "fulfill", pronunciation: "/fʊlˈfɪl/", meaning: "이행하다, 충족시키다", example: "He fulfilled his promise.", exampleKo: "그는 약속을 이행했다." },
  ],
  7: [
    { word: "generate", pronunciation: "/ˈdʒenəreɪt/", meaning: "생성하다, 만들어 내다", example: "Solar panels generate electricity.", exampleKo: "태양광 패널은 전기를 생성한다." },
    { word: "genuine", pronunciation: "/ˈdʒenjuɪn/", meaning: "진정한, 진짜의", example: "Her smile was genuine and warm.", exampleKo: "그녀의 미소는 진정성 있고 따뜻했다." },
    { word: "gradually", pronunciation: "/ˈɡrædʒuəli/", meaning: "점차, 서서히", example: "The situation gradually improved.", exampleKo: "상황이 서서히 나아졌다." },
    { word: "grateful", pronunciation: "/ˈɡreɪtfl/", meaning: "감사하는", example: "I am grateful for your help.", exampleKo: "도움에 감사드립니다." },
    { word: "guarantee", pronunciation: "/ˌɡærənˈtiː/", meaning: "보장하다, 보증하다", example: "Hard work does not always guarantee success.", exampleKo: "열심히 한다고 항상 성공이 보장되지는 않는다." },
  ],
  8: [
    { word: "hesitate", pronunciation: "/ˈhezɪteɪt/", meaning: "망설이다, 주저하다", example: "Don't hesitate to ask for help.", exampleKo: "도움을 요청하는 것을 망설이지 마세요." },
    { word: "highlight", pronunciation: "/ˈhaɪlaɪt/", meaning: "강조하다, 두드러지게 하다", example: "She highlighted the key points in her speech.", exampleKo: "그녀는 연설에서 핵심 포인트를 강조했다." },
    { word: "humble", pronunciation: "/ˈhʌmbl/", meaning: "겸손한, 소박한", example: "A truly great person is always humble.", exampleKo: "진정으로 위대한 사람은 항상 겸손하다." },
    { word: "hypothesis", pronunciation: "/haɪˈpɒθɪsɪs/", meaning: "가설", example: "The scientist tested her hypothesis.", exampleKo: "과학자는 자신의 가설을 검증했다." },
    { word: "harness", pronunciation: "/ˈhɑːrnɪs/", meaning: "활용하다, 이용하다", example: "We can harness renewable energy.", exampleKo: "우리는 재생 에너지를 활용할 수 있다." },
  ],
  9: [
    { word: "identify", pronunciation: "/aɪˈdentɪfaɪ/", meaning: "확인하다, 파악하다", example: "Can you identify the problem?", exampleKo: "문제를 파악할 수 있나요?" },
    { word: "ignore", pronunciation: "/ɪɡˈnɔːr/", meaning: "무시하다", example: "Don't ignore the warning signs.", exampleKo: "경고 신호를 무시하지 마세요." },
    { word: "implement", pronunciation: "/ˈɪmplɪment/", meaning: "시행하다, 실행하다", example: "They implemented a new policy.", exampleKo: "그들은 새 정책을 시행했다." },
    { word: "imply", pronunciation: "/ɪmˈplaɪ/", meaning: "암시하다, 내포하다", example: "His words implied that he was unhappy.", exampleKo: "그의 말은 그가 불행하다는 것을 암시했다." },
    { word: "inspire", pronunciation: "/ɪnˈspaɪər/", meaning: "영감을 주다, 고무하다", example: "Great leaders inspire others.", exampleKo: "위대한 지도자는 다른 사람에게 영감을 준다." },
  ],
  10: [
    { word: "justify", pronunciation: "/ˈdʒʌstɪfaɪ/", meaning: "정당화하다", example: "Can you justify your decision?", exampleKo: "당신의 결정을 정당화할 수 있나요?" },
    { word: "keen", pronunciation: "/kiːn/", meaning: "열심인, 예리한", example: "She has a keen eye for detail.", exampleKo: "그녀는 세부 사항에 대한 예리한 눈을 가지고 있다." },
    { word: "launch", pronunciation: "/lɔːntʃ/", meaning: "시작하다, 출시하다", example: "They launched a new product last week.", exampleKo: "그들은 지난 주에 새 제품을 출시했다." },
    { word: "leverage", pronunciation: "/ˈlevərɪdʒ/", meaning: "활용하다, 이용하다", example: "Leverage your strengths to succeed.", exampleKo: "성공하려면 자신의 강점을 활용하라." },
    { word: "logical", pronunciation: "/ˈlɒdʒɪkl/", meaning: "논리적인", example: "Her argument was clear and logical.", exampleKo: "그녀의 주장은 명확하고 논리적이었다." },
  ],
  11: [
    { word: "maintain", pronunciation: "/meɪnˈteɪn/", meaning: "유지하다, 지속하다", example: "Maintain a positive attitude.", exampleKo: "긍정적인 태도를 유지하세요." },
    { word: "manifest", pronunciation: "/ˈmænɪfest/", meaning: "나타나다, 명백한", example: "His talent manifested at an early age.", exampleKo: "그의 재능은 어린 나이에 나타났다." },
    { word: "minimize", pronunciation: "/ˈmɪnɪmaɪz/", meaning: "최소화하다", example: "We should minimize waste.", exampleKo: "우리는 낭비를 최소화해야 한다." },
    { word: "modify", pronunciation: "/ˈmɒdɪfaɪ/", meaning: "수정하다, 변경하다", example: "They modified the original plan.", exampleKo: "그들은 원래 계획을 수정했다." },
    { word: "motivate", pronunciation: "/ˈmoʊtɪveɪt/", meaning: "동기를 부여하다", example: "Music can motivate you to work harder.", exampleKo: "음악은 더 열심히 일하도록 동기를 부여할 수 있다." },
  ],
  12: [
    { word: "navigate", pronunciation: "/ˈnævɪɡeɪt/", meaning: "항행하다, 헤쳐나가다", example: "She navigated through the complex situation.", exampleKo: "그녀는 복잡한 상황을 헤쳐나갔다." },
    { word: "neglect", pronunciation: "/nɪˈɡlekt/", meaning: "무시하다, 방치하다", example: "Don't neglect your health.", exampleKo: "건강을 소홀히 하지 마세요." },
    { word: "noteworthy", pronunciation: "/ˈnoʊtwɜːrði/", meaning: "주목할 만한", example: "Her achievement is truly noteworthy.", exampleKo: "그녀의 성취는 정말 주목할 만하다." },
    { word: "nurture", pronunciation: "/ˈnɜːrtʃər/", meaning: "양육하다, 키우다", example: "Nurture your talents and skills.", exampleKo: "재능과 기술을 키워라." },
    { word: "numerous", pronunciation: "/ˈnjuːmərəs/", meaning: "수많은, 다수의", example: "There are numerous ways to solve this problem.", exampleKo: "이 문제를 해결하는 방법은 수없이 많다." },
  ],
  13: [
    { word: "objective", pronunciation: "/əbˈdʒektɪv/", meaning: "목표, 객관적인", example: "Set clear objectives before starting.", exampleKo: "시작하기 전에 명확한 목표를 세우세요." },
    { word: "obstacle", pronunciation: "/ˈɒbstəkl/", meaning: "장애물, 방해", example: "Every obstacle is a lesson.", exampleKo: "모든 장애물은 교훈이다." },
    { word: "obvious", pronunciation: "/ˈɒbviəs/", meaning: "명백한, 분명한", example: "The solution was obvious.", exampleKo: "해결책은 명백했다." },
    { word: "optimize", pronunciation: "/ˈɒptɪmaɪz/", meaning: "최적화하다", example: "Optimize your daily routine.", exampleKo: "일상적인 루틴을 최적화하세요." },
    { word: "overcome", pronunciation: "/ˌoʊvərˈkʌm/", meaning: "극복하다", example: "She overcame all the challenges.", exampleKo: "그녀는 모든 어려움을 극복했다." },
  ],
  14: [
    { word: "patience", pronunciation: "/ˈpeɪʃns/", meaning: "인내, 참을성", example: "Patience is a virtue.", exampleKo: "인내는 미덕이다." },
    { word: "perceive", pronunciation: "/pərˈsiːv/", meaning: "인식하다, 감지하다", example: "How do you perceive this situation?", exampleKo: "이 상황을 어떻게 인식하나요?" },
    { word: "persistent", pronunciation: "/pərˈsɪstənt/", meaning: "끈질긴, 지속적인", example: "Be persistent in your efforts.", exampleKo: "노력에서 끈기를 보여라." },
    { word: "potential", pronunciation: "/pəˈtenʃl/", meaning: "잠재력, 가능성", example: "Everyone has potential.", exampleKo: "모든 사람은 잠재력이 있다." },
    { word: "prioritize", pronunciation: "/praɪˈɒrɪtaɪz/", meaning: "우선순위를 두다", example: "Learn to prioritize your tasks.", exampleKo: "업무 우선순위를 정하는 법을 배우세요." },
  ],
  15: [
    { word: "qualify", pronunciation: "/ˈkwɒlɪfaɪ/", meaning: "자격을 얻다, 적합하게 하다", example: "She qualified for the final round.", exampleKo: "그녀는 최종 라운드에 진출할 자격을 얻었다." },
    { word: "rational", pronunciation: "/ˈræʃənl/", meaning: "합리적인, 이성적인", example: "Try to be rational in your decisions.", exampleKo: "결정에서 합리적이어야 합니다." },
    { word: "recognize", pronunciation: "/ˈrekəɡnaɪz/", meaning: "인식하다, 알아보다", example: "I recognized him from across the room.", exampleKo: "방 건너편에서도 그를 알아봤다." },
    { word: "reduce", pronunciation: "/rɪˈdjuːs/", meaning: "줄이다, 감소시키다", example: "We should reduce our carbon footprint.", exampleKo: "우리는 탄소 발자국을 줄여야 한다." },
    { word: "reflect", pronunciation: "/rɪˈflekt/", meaning: "반성하다, 반영하다", example: "Take time to reflect on your day.", exampleKo: "하루를 되돌아볼 시간을 가지세요." },
  ],
  16: [
    { word: "significant", pronunciation: "/sɪɡˈnɪfɪkənt/", meaning: "중요한, 의미 있는", example: "This is a significant achievement.", exampleKo: "이것은 중요한 성취이다." },
    { word: "strategy", pronunciation: "/ˈstrætɪdʒi/", meaning: "전략, 계획", example: "A good strategy is key to success.", exampleKo: "좋은 전략이 성공의 열쇠이다." },
    { word: "sufficient", pronunciation: "/səˈfɪʃnt/", meaning: "충분한", example: "Is there sufficient time to complete the task?", exampleKo: "과제를 완료할 시간이 충분한가요?" },
    { word: "sustain", pronunciation: "/səˈsteɪn/", meaning: "지속하다, 유지하다", example: "Sustain your motivation over time.", exampleKo: "시간이 지나도 동기를 유지하세요." },
    { word: "synthesize", pronunciation: "/ˈsɪnθəsaɪz/", meaning: "종합하다, 합성하다", example: "Synthesize information from multiple sources.", exampleKo: "여러 출처의 정보를 종합하세요." },
  ],
  17: [
    { word: "tangible", pronunciation: "/ˈtændʒɪbl/", meaning: "실질적인, 만질 수 있는", example: "We need tangible results.", exampleKo: "우리는 실질적인 결과가 필요하다." },
    { word: "tendency", pronunciation: "/ˈtendənsi/", meaning: "경향, 성향", example: "She has a tendency to overthink.", exampleKo: "그녀는 지나치게 생각하는 경향이 있다." },
    { word: "thrive", pronunciation: "/θraɪv/", meaning: "번창하다, 잘 자라다", example: "Plants thrive in sunlight.", exampleKo: "식물은 햇빛 속에서 잘 자란다." },
    { word: "transition", pronunciation: "/trænˈzɪʃn/", meaning: "전환, 이행", example: "The transition to remote work was smooth.", exampleKo: "재택근무로의 전환은 순조로웠다." },
    { word: "transparent", pronunciation: "/trænsˈpærənt/", meaning: "투명한, 솔직한", example: "Be transparent about your intentions.", exampleKo: "자신의 의도에 대해 솔직하세요." },
  ],
  18: [
    { word: "unanimous", pronunciation: "/juːˈnænɪməs/", meaning: "만장일치의", example: "The decision was unanimous.", exampleKo: "그 결정은 만장일치였다." },
    { word: "undermine", pronunciation: "/ˌʌndərˈmaɪn/", meaning: "약화시키다, 저해하다", example: "Doubt can undermine confidence.", exampleKo: "의심은 자신감을 약화시킬 수 있다." },
    { word: "unique", pronunciation: "/juːˈniːk/", meaning: "독특한, 유일한", example: "Everyone has a unique talent.", exampleKo: "모든 사람은 독특한 재능을 가지고 있다." },
    { word: "utilize", pronunciation: "/ˈjuːtɪlaɪz/", meaning: "활용하다, 이용하다", example: "Utilize every opportunity to learn.", exampleKo: "배울 모든 기회를 활용하세요." },
    { word: "urgent", pronunciation: "/ˈɜːrdʒənt/", meaning: "긴급한, 절박한", example: "This matter requires urgent attention.", exampleKo: "이 문제는 즉각적인 주의가 필요하다." },
  ],
  19: [
    { word: "validate", pronunciation: "/ˈvælɪdeɪt/", meaning: "검증하다, 확인하다", example: "Validate your assumptions with data.", exampleKo: "데이터로 가정을 검증하세요." },
    { word: "versatile", pronunciation: "/ˈvɜːrsətaɪl/", meaning: "다재다능한, 다용도의", example: "She is a versatile performer.", exampleKo: "그녀는 다재다능한 공연자이다." },
    { word: "vibrant", pronunciation: "/ˈvaɪbrənt/", meaning: "활기찬, 생생한", example: "The city has a vibrant culture.", exampleKo: "그 도시는 활기찬 문화를 가지고 있다." },
    { word: "vision", pronunciation: "/ˈvɪʒn/", meaning: "비전, 시야", example: "A clear vision guides your actions.", exampleKo: "명확한 비전이 행동을 이끈다." },
    { word: "vulnerable", pronunciation: "/ˈvʌlnərəbl/", meaning: "취약한, 상처받기 쉬운", example: "Children are vulnerable to illness.", exampleKo: "아이들은 질병에 취약하다." },
  ],
  20: [
    { word: "withstand", pronunciation: "/wɪðˈstænd/", meaning: "견디다, 저항하다", example: "The bridge can withstand strong winds.", exampleKo: "그 다리는 강한 바람을 견딜 수 있다." },
    { word: "wisdom", pronunciation: "/ˈwɪzdəm/", meaning: "지혜, 슬기", example: "Experience brings wisdom.", exampleKo: "경험은 지혜를 가져온다." },
    { word: "yield", pronunciation: "/jiːld/", meaning: "산출하다, 양보하다", example: "Hard work yields great results.", exampleKo: "열심히 일하면 좋은 결과를 얻는다." },
    { word: "zeal", pronunciation: "/ziːl/", meaning: "열정, 열심", example: "She approached every task with zeal.", exampleKo: "그녀는 모든 일을 열정적으로 처리했다." },
    { word: "accelerate", pronunciation: "/əkˈseləreɪt/", meaning: "가속하다, 속도를 높이다", example: "Technology accelerates progress.", exampleKo: "기술은 발전을 가속화한다." },
  ],
  21: [
    { word: "acknowledge", pronunciation: "/əkˈnɒlɪdʒ/", meaning: "인정하다, 감사하다", example: "Acknowledge your mistakes and learn.", exampleKo: "실수를 인정하고 배우세요." },
    { word: "adapt", pronunciation: "/əˈdæpt/", meaning: "적응하다, 맞추다", example: "You must adapt to change.", exampleKo: "변화에 적응해야 한다." },
    { word: "allocate", pronunciation: "/ˈæləkeɪt/", meaning: "배분하다, 할당하다", example: "Allocate your time wisely.", exampleKo: "시간을 현명하게 배분하세요." },
    { word: "anticipate", pronunciation: "/ænˈtɪsɪpeɪt/", meaning: "예상하다, 기대하다", example: "Anticipate challenges before they arise.", exampleKo: "어려움이 생기기 전에 미리 예상하세요." },
    { word: "articulate", pronunciation: "/ɑːrˈtɪkjuleɪt/", meaning: "명확히 표현하다, 발음이 분명한", example: "She articulated her ideas clearly.", exampleKo: "그녀는 자신의 생각을 명확하게 표현했다." },
  ],
  22: [
    { word: "collaborate", pronunciation: "/kəˈlæbəreɪt/", meaning: "협력하다, 공동 작업하다", example: "Teams collaborate to achieve goals.", exampleKo: "팀은 목표를 달성하기 위해 협력한다." },
    { word: "competent", pronunciation: "/ˈkɒmpɪtənt/", meaning: "유능한, 능숙한", example: "She is a competent manager.", exampleKo: "그녀는 유능한 관리자이다." },
    { word: "compose", pronunciation: "/kəmˈpoʊz/", meaning: "구성하다, 작성하다", example: "He composed a beautiful melody.", exampleKo: "그는 아름다운 멜로디를 작곡했다." },
    { word: "concentrate", pronunciation: "/ˈkɒnsntreɪt/", meaning: "집중하다", example: "Concentrate on your breathing.", exampleKo: "호흡에 집중하세요." },
    { word: "contribute", pronunciation: "/kənˈtrɪbjuːt/", meaning: "기여하다, 공헌하다", example: "Everyone can contribute to a better world.", exampleKo: "모두가 더 나은 세상에 기여할 수 있다." },
  ],
  23: [
    { word: "deliberate", pronunciation: "/dɪˈlɪbərət/", meaning: "의도적인, 신중한", example: "Make deliberate choices in life.", exampleKo: "삶에서 의도적인 선택을 하세요." },
    { word: "discipline", pronunciation: "/ˈdɪsɪplɪn/", meaning: "훈련, 규율; 훈련하다", example: "Discipline is the key to success.", exampleKo: "규율은 성공의 열쇠이다." },
    { word: "diverse", pronunciation: "/daɪˈvɜːrs/", meaning: "다양한, 여러 가지의", example: "Our team is diverse in background.", exampleKo: "우리 팀은 배경이 다양하다." },
    { word: "dynamic", pronunciation: "/daɪˈnæmɪk/", meaning: "역동적인, 활동적인", example: "The market is constantly dynamic.", exampleKo: "시장은 끊임없이 역동적이다." },
    { word: "embody", pronunciation: "/ɪmˈbɒdi/", meaning: "구현하다, 표현하다", example: "She embodies grace and strength.", exampleKo: "그녀는 우아함과 강인함을 구현한다." },
  ],
  24: [
    { word: "emerge", pronunciation: "/ɪˈmɜːrdʒ/", meaning: "나타나다, 부상하다", example: "New trends emerge every year.", exampleKo: "매년 새로운 트렌드가 나타난다." },
    { word: "emphasize", pronunciation: "/ˈemfəsaɪz/", meaning: "강조하다", example: "Emphasize your strengths in an interview.", exampleKo: "면접에서 강점을 강조하세요." },
    { word: "evaluate", pronunciation: "/ɪˈvæljueɪt/", meaning: "평가하다", example: "Evaluate your progress regularly.", exampleKo: "진행 상황을 정기적으로 평가하세요." },
    { word: "evolve", pronunciation: "/ɪˈvɒlv/", meaning: "발전하다, 진화하다", example: "Ideas evolve over time.", exampleKo: "아이디어는 시간이 지남에 따라 발전한다." },
    { word: "exceed", pronunciation: "/ɪkˈsiːd/", meaning: "초과하다, 능가하다", example: "Exceed expectations with your work.", exampleKo: "당신의 작업으로 기대치를 능가하세요." },
  ],
  25: [
    { word: "expand", pronunciation: "/ɪkˈspænd/", meaning: "확장하다, 늘리다", example: "The company plans to expand globally.", exampleKo: "그 회사는 글로벌로 확장할 계획이다." },
    { word: "explicit", pronunciation: "/ɪkˈsplɪsɪt/", meaning: "명시적인, 분명한", example: "Give explicit instructions.", exampleKo: "명시적인 지시를 주세요." },
    { word: "extraordinary", pronunciation: "/ɪkˈstrɔːrdɪneri/", meaning: "특별한, 비범한", example: "She has an extraordinary talent.", exampleKo: "그녀는 특별한 재능을 가지고 있다." },
    { word: "factor", pronunciation: "/ˈfæktər/", meaning: "요인, 요소", example: "Many factors affect the outcome.", exampleKo: "많은 요인이 결과에 영향을 미친다." },
    { word: "formulate", pronunciation: "/ˈfɔːrmjuleɪt/", meaning: "공식화하다, 계획하다", example: "Formulate a clear plan.", exampleKo: "명확한 계획을 세우세요." },
  ],
  26: [
    { word: "grasp", pronunciation: "/ɡræsp/", meaning: "파악하다, 이해하다", example: "It took a while to grasp the concept.", exampleKo: "개념을 파악하는 데 시간이 좀 걸렸다." },
    { word: "impact", pronunciation: "/ˈɪmpækt/", meaning: "영향, 충격; 영향을 미치다", example: "Your actions have an impact.", exampleKo: "당신의 행동은 영향을 미친다." },
    { word: "innovative", pronunciation: "/ˈɪnəveɪtɪv/", meaning: "혁신적인", example: "An innovative approach solves old problems.", exampleKo: "혁신적인 접근법은 오래된 문제를 해결한다." },
    { word: "integrate", pronunciation: "/ˈɪntɪɡreɪt/", meaning: "통합하다, 합치다", example: "Integrate new habits into your routine.", exampleKo: "새로운 습관을 루틴에 통합하세요." },
    { word: "interpret", pronunciation: "/ɪnˈtɜːrprɪt/", meaning: "해석하다, 통역하다", example: "How do you interpret this poem?", exampleKo: "이 시를 어떻게 해석하나요?" },
  ],
  27: [
    { word: "mentor", pronunciation: "/ˈmentɔːr/", meaning: "멘토, 조언자; 지도하다", example: "Find a mentor who inspires you.", exampleKo: "당신에게 영감을 주는 멘토를 찾으세요." },
    { word: "observe", pronunciation: "/əbˈzɜːrv/", meaning: "관찰하다, 지켜보다", example: "Observe the details around you.", exampleKo: "주변의 세부 사항을 관찰하세요." },
    { word: "persevere", pronunciation: "/ˌpɜːrsɪˈvɪər/", meaning: "인내하다, 꾸준히 하다", example: "Persevere through difficult times.", exampleKo: "어려운 시기를 인내하며 버티세요." },
    { word: "perspective", pronunciation: "/pərˈspektɪv/", meaning: "관점, 시각", example: "See things from a new perspective.", exampleKo: "새로운 관점에서 사물을 보세요." },
    { word: "proactive", pronunciation: "/ˌproʊˈæktɪv/", meaning: "적극적인, 능동적인", example: "Be proactive in solving problems.", exampleKo: "문제 해결에 적극적으로 나서세요." },
  ],
  28: [
    { word: "resilient", pronunciation: "/rɪˈzɪliənt/", meaning: "회복력 있는, 탄력적인", example: "Be resilient in the face of adversity.", exampleKo: "역경에 맞서 회복력을 가지세요." },
    { word: "resolve", pronunciation: "/rɪˈzɒlv/", meaning: "결의하다, 해결하다", example: "Resolve to be your best self.", exampleKo: "최고의 자신이 되겠다고 결의하세요." },
    { word: "revolutionize", pronunciation: "/ˌrevəˈluːʃənaɪz/", meaning: "혁명을 일으키다, 혁신하다", example: "AI will revolutionize many industries.", exampleKo: "AI는 많은 산업을 혁신할 것이다." },
    { word: "stimulate", pronunciation: "/ˈstɪmjuleɪt/", meaning: "자극하다, 촉진하다", example: "Reading stimulates the imagination.", exampleKo: "독서는 상상력을 자극한다." },
    { word: "structured", pronunciation: "/ˈstrʌktʃərd/", meaning: "구조화된, 체계적인", example: "A structured routine improves productivity.", exampleKo: "구조화된 루틴은 생산성을 향상시킨다." },
  ],
  29: [
    { word: "transform", pronunciation: "/trænsˈfɔːrm/", meaning: "변환하다, 탈바꿈시키다", example: "Education can transform lives.", exampleKo: "교육은 삶을 바꿀 수 있다." },
    { word: "trigger", pronunciation: "/ˈtrɪɡər/", meaning: "유발하다, 방아쇠", example: "Stress can trigger health problems.", exampleKo: "스트레스는 건강 문제를 유발할 수 있다." },
    { word: "ultimate", pronunciation: "/ˈʌltɪmət/", meaning: "궁극적인, 최종의", example: "The ultimate goal is happiness.", exampleKo: "궁극적인 목표는 행복이다." },
    { word: "unfold", pronunciation: "/ʌnˈfoʊld/", meaning: "전개되다, 펼쳐지다", example: "Watch how the story unfolds.", exampleKo: "이야기가 어떻게 전개되는지 보세요." },
    { word: "unify", pronunciation: "/ˈjuːnɪfaɪ/", meaning: "통합하다, 하나로 만들다", example: "Sports can unify people.", exampleKo: "스포츠는 사람들을 하나로 만들 수 있다." },
  ],
  30: [
    { word: "uphold", pronunciation: "/ʌpˈhoʊld/", meaning: "지지하다, 유지하다", example: "Uphold your values in all situations.", exampleKo: "모든 상황에서 가치관을 지키세요." },
    { word: "venture", pronunciation: "/ˈventʃər/", meaning: "모험, 사업; 과감히 나서다", example: "Venture outside your comfort zone.", exampleKo: "안전지대 밖으로 과감히 나서세요." },
    { word: "verify", pronunciation: "/ˈverɪfaɪ/", meaning: "확인하다, 검증하다", example: "Always verify information before sharing.", exampleKo: "공유하기 전에 항상 정보를 확인하세요." },
    { word: "willingness", pronunciation: "/ˈwɪlɪŋnəs/", meaning: "기꺼이 하는 마음, 의향", example: "Show willingness to learn and grow.", exampleKo: "배우고 성장하려는 의지를 보여주세요." },
    { word: "worthy", pronunciation: "/ˈwɜːrði/", meaning: "가치 있는, 훌륭한", example: "Every effort is worthy of praise.", exampleKo: "모든 노력은 칭찬받을 가치가 있다." },
  ],
};

// 오늘 날짜를 기반으로 Day 번호 계산 (1~30 순환)
function getTodayDayNumber() {
  const start = new Date('2026-01-01');
  const today = new Date();
  const diff = Math.floor((today - start) / (1000 * 60 * 60 * 24));
  return (diff % 30) + 1;
}

// 특정 Day의 단어 가져오기
function getWordsForDay(day) {
  return WORD_DATA[day] || WORD_DATA[1];
}
