(function () {    
    'use strict';
    // ------------------------------------------------------- //
    // Calendar
    // ------------------------------------------------------ //
	jQuery(function() {
		// page is ready
		jQuery('#calendar').fullCalendar({
			themeSystem: 'bootstrap4',
			// emphasizes business hours
			businessHours: false,
			defaultView: 'month',
			// event dragging & resizing
			editable: false,
			// header
			header: {
				left: 'prev',
				center: 'title',
				right: 'next'
			},
			locale: 'ko',
			events: [
				{
					title: '렛미플라이 - 김해',
					description: '노인 남원 役 | 김태한<br>선희 役 | 방진의<br>청년 남원 役 | 안지환<br>정분 役 | 임예진',
					start: '2024-01-06 15:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이 - 세종',
					description: '노인 남원 役 | 김도빈<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 임예진',
					start: '2024-01-12 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '한국뮤지컬어워즈',
					description: '조연상(남자) 노미네이트',
					start: '2024-01-15 19:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">첫 공연(프리뷰)</p>데미안 役 | 조풍래<br>싱클레어 役 | 안지환<br>크나우어 役 | 강은빈<br>알폰스 벡 役 | 김기리',
					start: '2024-01-17 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '렛미플라이 - 대구',
					description: '노인 남원 役 | 이형훈<br>선희 役 | 방진의<br>청년 남원 役 | 안지환<br>정분 役 | 임예진',
					start: '2024-01-18 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">프리뷰</p>데미안 役 | 성연<br>싱클레어 役 | 안지환<br>크나우어 役 | 허영손<br>알폰스 벡 役 | 오정택',
					start: '2024-01-19 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">프리뷰</p>데미안 役 | 김도빈<br>싱클레어 役 | 안지환<br>크나우어 役 | 허영손<br>알폰스 벡 役 | 안창용',
					start: '2024-01-21 14:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '바톤콘서트',
					description: "이종석 안지환 정우연<br><p class='event'>- 안지환 Setlist -<br><font style='font-weight:normal'>뮤지컬 &lt;Dear Evan Hansen> - For Forever<br>뮤지컬 <와일드 그레이> - 안개<br>뮤지컬 <나르치스와 골드문트> - 깊은 바다에 잠긴 그대<br>존박 - I'm Your Man</font></p>",
					start: '2024-01-23 20:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">커튼콜 데이</p>데미안 役 | 조풍래<br>싱클레어 役 | 안지환<br>크나우어 役 | 강은빈<br>알폰스 벡 役 | 안창용',
					start: '2024-01-24 16:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">커튼콜 데이</p>데미안 役 | 성연<br>싱클레어 役 | 안지환<br>크나우어 役 | 허영손<br>알폰스 벡 役 | 김기리',
					start: '2024-01-24 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '렛미플라이 - 울산',
					description: '노인 남원 役 | 이형훈<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 임예진',
					start: '2024-01-27 17:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">커튼콜 데이</p>데미안 役 | 김도빈<br>싱클레어 役 | 안지환<br>크나우어 役 | 김서환<br>알폰스 벡 役 | 오정택',
					start: '2024-01-28 14:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '뮤이어 스테이지',
					description: '민찬홍 작곡가 음악 콘서트 게스트',
					start: '2024-01-29 19:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">스페셜 커튼콜 데이 : 11장 마지막 수업</p>데미안 役 | 성연<br>싱클레어 役 | 안지환<br>크나우어 役 | 김서환<br>알폰스 벡 役 | 오정택',
					start: '2024-01-30 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">스페셜 커튼콜 데이 : 2장 만남</p>데미안 役 | 김도빈<br>싱클레어 役 | 안지환<br>크나우어 役 | 허영손<br>알폰스 벡 役 | 안창용',
					start: '2024-01-31 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '바톤콘서트',
					description: "안지환 송상훈 이종석<br><p class='event'>- 안지환 Setlist -<br><font style='font-weight:normal'>뮤지컬 &lt;Dear Evan Hansen> - For Forever<br>뮤지컬 <와일드 그레이> - 안개<br>뮤지컬 <나르치스와 골드문트> - 깊은 바다에 잠긴 그대<br>자우림 - 샤이닝</font></p>",
					start: '2024-02-01 20:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '바톤콘서트',
					description: "최민우 정우연 안지환<br><p class='event'>- 안지환 Setlist -<font style='font-weight:normal'><br>뮤지컬 &lt;Dear Evan Hansen> - For Forever<br>뮤지컬 <와일드 그레이> - 안개<br>뮤지컬 <나르치스와 골드문트> - 깊은 바다에 잠긴 그대<br>뮤지컬 <비더슈탄트> - 질문들</font></p>",
					start: '2024-02-03 15:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '바톤콘서트',
					description: "김방언 안지환 변희상<br><p class='event'>- 안지환 Setlist -<font style='font-weight:normal'><br>뮤지컬 &lt;Dear Evan Hansen> - For Forever<br>뮤지컬 <와일드 그레이> - 안개<br>뮤지컬 <나르치스와 골드문트> - 깊은 바다에 잠긴 그대<br>HYNN(박혜원) - 시든 꽃에 물을 주듯</font></p> ",
					start: '2024-02-03 19:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">스페셜 커튼콜 데이 : 8장 수용</p>데미안 役 | 조풍래<br>싱클레어 役 | 안지환<br>크나우어 役 | 강은빈<br>알폰스 벡 役 | 오정택',
					start: '2024-02-04 14:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">더블 적립</p>데미안 役 | 김도빈<br>싱클레어 役 | 안지환<br>크나우어 役 | 김서환<br>알폰스 벡 役 | 안창용',
					start: '2024-02-07 16:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">더블 적립</p>데미안 役 | 조풍래<br>싱클레어 役 | 안지환<br>크나우어 役 | 강은빈<br>알폰스 벡 役 | 오정택',
					start: '2024-02-08 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '바톤콘서트',
					description: "안지환 권태하 변희상<br><p class='event'>- 안지환 Setlist -<font style='font-weight:normal'><br>뮤지컬 &lt;Dear Evan Hansen> - For Forever<br>뮤지컬 <와일드 그레이> - 안개<br>뮤지컬 <나르치스와 골드문트> - 깊은 바다에 잠긴 그대<br>아이유 - 밤편지</font></p>",
					start: '2024-02-09 14:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">더블 적립</p>데미안 役 | 성연<br>싱클레어 役 | 안지환<br>크나우어 役 | 허영손<br>알폰스 벡 役 | 오정택',
					start: '2024-02-11 18:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">럭키 드로우</p>데미안 役 | 조풍래<br>싱클레어 役 | 안지환<br>크나우어 役 | 강은빈<br>알폰스 벡 役 | 오정택',
					start: '2024-02-15 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">럭키 드로우</p>데미안 役 | 성연<br>싱클레어 役 | 안지환<br>크나우어 役 | 김서환<br>알폰스 벡 役 | 안창용',
					start: '2024-02-18 18:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">스페셜 커튼콜 데이 : 온 더 로드 VER.</p>데미안 役 | 성연<br>싱클레어 役 | 안지환<br>크나우어 役 | 허영손<br>알폰스 벡 役 | 김기리',
					start: '2024-02-21 16:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">스페셜 커튼콜 데이 : 온 더 로드 VER.</p>데미안 役 | 김도빈<br>싱클레어 役 | 안지환<br>크나우어 役 | 허영손<br>알폰스 벡 役 | 안창용',
					start: '2024-02-21 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">스페셜 커튼콜 데이 : 편지 VER.</p>데미안 役 | 성연<br>싱클레어 役 | 안지환<br>크나우어 役 | 강은빈<br>알폰스 벡 役 | 김기리',
					start: '2024-02-24 15:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">인생네컷 증정</p>데미안 役 | 성연<br>싱클레어 役 | 안지환<br>크나우어 役 | 허영손<br>알폰스 벡 役 | 오정택',
					start: '2024-02-27 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">인생네컷 증정</p>데미안 役 | 조풍래<br>싱클레어 役 | 안지환<br>크나우어 役 | 강은빈<br>알폰스 벡 役 | 김기리',
					start: '2024-03-01 14:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">인생네컷 증정</p>데미안 役 | 성연<br>싱클레어 役 | 안지환<br>크나우어 役 | 허영손<br>알폰스 벡 役 | 오정택',
					start: '2024-03-02 15:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">스페셜 커튼콜 데이 : 다즐링 VER.</p>데미안 役 | 조풍래<br>싱클레어 役 | 안지환<br>크나우어 役 | 강은빈<br>알폰스 벡 役 | 김기리',
					start: '2024-03-06 16:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">스페셜 커튼콜 데이 : 보름달 VER.</p>데미안 役 | 김도빈<br>싱클레어 役 | 안지환<br>크나우어 役 | 김서환<br>알폰스 벡 役 | 오정택',
					start: '2024-03-10 18:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">커튼콜 데이</p>데미안 役 | 성연<br>싱클레어 役 | 안지환<br>크나우어 役 | 김서환<br>알폰스 벡 役 | 안창용',
					start: '2024-03-13 16:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">커튼콜 데이 + 스페셜 커튼콜 : 온 더 로드 VER.(SPIN-OFF) (스페셜 게스트: 손유동)</p>데미안 役 | 조풍래<br>싱클레어 役 | 안지환<br>크나우어 役 | 김서환<br>알폰스 벡 役 | 김기리',
					start: '2024-03-13 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">커튼콜 데이 + 스페셜 커튼콜 : 11장 마지막 수업<br>(스페셜 게스트: 손유동, 김기택)</p>데미안 役 | 성연<br>싱클레어 役 | 안지환<br>크나우어 役 | 김서환<br>알폰스 벡 役 | 오정택',
					start: '2024-03-15 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">더블 적립</p>데미안 役 | 성연<br>싱클레어 役 | 안지환<br>크나우어 役 | 강은빈<br>알폰스 벡 役 | 안창용',
					start: '2024-03-19 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">더블 적립</p>데미안 役 | 조풍래<br>싱클레어 役 | 안지환<br>크나우어 役 | 김서환<br>알폰스 벡 役 | 오정택',
					start: '2024-03-21 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">더블 적립</p>데미안 役 | 김도빈<br>싱클레어 役 | 안지환<br>크나우어 役 | 허영손<br>알폰스 벡 役 | 오정택',
					start: '2024-03-22 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">더블 적립</p>데미안 役 | 조풍래<br>싱클레어 役 | 안지환<br>크나우어 役 | 강은빈<br>알폰스 벡 役 | 오정택',
					start: '2024-03-24 14:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">더블 적립</p>데미안 役 | 조풍래<br>싱클레어 役 | 안지환<br>크나우어 役 | 허영손<br>알폰스 벡 役 | 오정택',
					start: '2024-03-24 18:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '렛미플라이 - 대만',
					description: '노인 남원 役 | 김태한<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 나하나',
					start: '2024-03-26 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이 - 대만',
					description: '노인 남원 役 | 이형훈<br>선희 役 | 최수진<br>청년 남원 役 | 안지환<br>정분 役 | 나하나',
					start: '2024-03-27 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이 - 대만',
					description: '노인 남원 役 | 김도빈<br>선희 役 | 방진의<br>청년 남원 役 | 안지환<br>정분 役 | 임예진',
					start: '2024-03-28 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">자화상 데이</p>데미안 役 | 김도빈<br>싱클레어 役 | 안지환<br>크나우어 役 | 허영손<br>알폰스 벡 役 | 김기리',
					start: '2024-03-30 15:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">자화상 데이</p>데미안 役 | 김도빈<br>싱클레어 役 | 안지환<br>크나우어 役 | 강은빈<br>알폰스 벡 役 | 안창용',
					start: '2024-03-30 19:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '데미안 役 | 조풍래<br>싱클레어 役 | 안지환<br>크나우어 役 | 강은빈<br>알폰스 벡 役 | 안창용',
					start: '2024-04-02 16:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '데미안 役 | 조풍래<br>싱클레어 役 | 안지환<br>크나우어 役 | 강은빈<br>알폰스 벡 役 | 오정택',
					start: '2024-04-02 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '데미안 役 | 성연<br>싱클레어 役 | 안지환<br>크나우어 役 | 강은빈<br>알폰스 벡 役 | 김기리',
					start: '2024-04-04 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '데미안 役 | 김도빈<br>싱클레어 役 | 안지환<br>크나우어 役 | 김서환<br>알폰스 벡 役 | 안창용',
					start: '2024-04-06 15:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '헤르츠클란',
					description: '<p class="event">마지막 공연(무대 인사)</p>데미안 役 | 김도빈<br>싱클레어 役 | 안지환<br>크나우어 役 | 김서환<br>알폰스 벡 役 | 김기리',
					start: '2024-04-06 19:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '오걸작-오선지 걸어가는 작곡가',
					description: '이지혜 작곡가 - 꼬까리 하우스<br>게스트<br>김건우 김경록 김지웅 신주원 안지환 이휘종 정자영',
					start: '2024-04-20 15:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">첫 공연(프리뷰)</p>토루 役 | 안지환<br>요시오 役 | 유희제<br>유우카 役 | 김보정<br>카즈에 役 | 김계림<br>타쿠지 役 | 장태민<br>마사미 役 | 김보나<br>쿄코 役 | 송희정<br>켄토 役 | 장용철',
					start: '2024-05-17 20:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">커튼콜 데이</p>토루 役 | 안지환<br>요시오 役 | 도예준<br>유우카 役 | 김보정<br>카즈에 役 | 이아진<br>타쿠지 役 | 정명군<br>마사미 役 | 김보나<br>쿄코 役 | 문경희<br>켄토 役 | 장용철',
					start: '2024-05-22 20:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">커튼콜 데이</p>토루 役 | 안지환<br>요시오 役 | 도예준<br>유우카 役 | 김보정<br>카즈에 役 | 오현서 <br>타쿠지 役 | 이형훈<br>마사미 役 | 최지혜<br>쿄코 役 | 문경희<br>켄토 役 | 장용철',
					start: '2024-05-25 15:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">커튼콜 데이</p>토루 役 | 안지환<br>요시오 役 | 도예준<br>유우카 役 | 김보정<br>카즈에 役 | 오현서 <br>타쿠지 役 | 이형훈<br>마사미 役 | 최지혜<br>쿄코 役 | 문경희<br>켄토 役 | 장용철',
					start: '2024-05-25 19:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">커튼콜 데이</p>토루 役 | 안지환<br>요시오 役 | 김바다<br>유우카 役 | 한수림<br>카즈에 役 | 이아진<br>타쿠지 役 | 정명군<br>마사미 役 | 김진이<br>쿄코 役 | 송희정<br>켄토 役 | 장용철',
					start: '2024-05-26 14:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">지정 폴라 데이</p>토루 役 | 안지환<br>요시오 役 | 김바다<br>유우카 役 | 한수림<br>카즈에 役 | 김계림<br>타쿠지 役 | 이형훈<br>마사미 役 | 최지혜<br>쿄코 役 | 문경희<br>켄토 役 | 서진원',
					start: '2024-05-31 16:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">지정 폴라 데이</p>토루 役 | 안지환<br>요시오 役 | 김바다<br>유우카 役 | 한수림<br>카즈에 役 | 김계림<br>타쿠지 役 | 이형훈<br>마사미 役 | 최지혜<br>쿄코 役 | 문경희<br>켄토 役 | 서진원',
					start: '2024-05-31 20:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '토루 役 | 안지환<br>요시오 役 | 유희제<br>유우카 役 | 김보정<br>카즈에 役 | 이아진<br>타쿠지 役 | 이형훈<br>마사미 役 | 최지혜<br>쿄코 役 | 문경희<br>켄토 役 | 장용철',
					start: '2024-06-04 20:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '혜화로운 공연생활 공부 방송 : 쇄골에 천사가 잠들고 있다',
					description: '안지환, 유희제, 김보정, 이형훈 배우 & 변영진 연출',
					start: '2024-06-04 22:30',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">더블 적립</p>토루 役 | 안지환<br>요시오 役 | 유희제<br>유우카 役 | 강연정<br>카즈에 役 | 김계림<br>타쿠지 役 | 장태민<br>마사미 役 | 김진이<br>쿄코 役 | 문경희<br>켄토 役 | 서진원',
					start: '2024-06-06 15:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">더블 적립</p>토루 役 | 안지환<br>요시오 役 | 유희제<br>유우카 役 | 강연정<br>카즈에 役 | 김계림<br>타쿠지 役 | 장태민<br>마사미 役 | 김진이<br>쿄코 役 | 문경희<br>켄토 役 | 서진원',
					start: '2024-06-06 19:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">더블 적립</p>토루 役 | 안지환<br>요시오 役 | 김바다<br>유우카 役 | 강연정<br>카즈에 役 | 이아진<br>타쿠지 役 | 정명군<br>마사미 役 | 최지혜<br>쿄코 役 | 문경희<br>켄토 役 | 서진원',
					start: '2024-06-09 15:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">스페셜 커튼콜 데이</p>토루 役 | 안지환<br>요시오 役 | 김바다<br>유우카 役 | 강연정<br>카즈에 役 | 오현서<br>타쿠지 役 | 정명군<br>마사미 役 | 최지혜<br>쿄코 役 | 송희정<br>켄토 役 | 장용철',
					start: '2024-06-12 20:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">첫 공연(프리뷰)</p>김영운 役 | 김지철<br>최윤 役 | 안지환<br>초 役 | 김서환<br>정진명 役 | 박선영<br>이경신 役 | 황두현',
					start: '2024-06-13 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">스페셜 커튼콜 데이</p>토루 役 | 안지환<br>요시오 役 | 유희제<br>유우카 役 | 강연정<br>카즈에 役 | 오현서<br>타쿠지 役 | 정명군<br>마사미 役 | 김보나<br>쿄코 役 | 송희정<br>켄토 役 | 장용철',
					start: '2024-06-15 15:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">프리뷰</p>김영운 役 | 김재범<br>최윤 役 | 안지환<br>초 役 | 박준휘<br>정진명 役 | 박선영<br>이경신 役 | 임태현',
					start: '2024-06-16 18:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">더블 적립</p>토루 役 | 안지환<br>요시오 役 | 도예준<br>유우카 役 | 강연정<br>카즈에 役 | 이아진<br>타쿠지 役 | 이형훈<br>마사미 役 | 김보나<br>쿄코 役 | 문경희<br>켄토 役 | 서진원',
					start: '2024-06-18 20:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">커튼콜 데이 & 프로필 엽서 5종 증정</p>김영운 役 | 김지철<br>최윤 役 | 안지환<br>초 役 | 박준휘<br>정진명 役 | 박선영<br>이경신 役 | 황두현',
					start: '2024-06-19 16:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">더블 적립</p>토루 役 | 안지환<br>요시오 役 | 김바다<br>유우카 役 | 한수림<br>카즈에 役 | 오현서<br>타쿠지 役 | 이형훈<br>마사미 役 | 김진이<br>쿄코 役 | 송희정<br>켄토 役 | 서진원',
					start: '2024-06-21 16:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">커튼콜 데이 & 프로필 엽서 5종 증정</p>김영운 役 | 김지철<br>최윤 役 | 안지환<br>초 役 | 김서환<br>정진명 役 | 박선영<br>이경신 役 | 황두현',
					start: '2024-06-22 15:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">커튼콜 데이 & 프로필 엽서 5종 증정</p>김영운 役 | 유승현<br>최윤 役 | 안지환<br>초 役 | 강찬<br>정진명 役 | 김경록<br>이경신 役 | 임태현',
					start: '2024-06-23 18:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">스페셜 커튼콜 데이</p>토루 役 | 안지환<br>요시오 役 | 김바다<br>유우카 役 | 강연정<br>카즈에 役 | 김계림<br>타쿠지 役 | 이형훈<br>마사미 役 | 김진이<br>쿄코 役 | 송희정<br>켄토 役 | 장용철',
					start: '2024-06-25 20:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">미공개 캐릭터 엽서 5종 증정</p>김영운 役 | 유승현<br>최윤 役 | 안지환<br>초 役 | 강찬<br>정진명 役 | 김경록<br>이경신 役 | 임태현',
					start: '2024-06-26 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">스페셜 커튼콜 데이</p>토루 役 | 안지환<br>요시오 役 | 도예준<br>유우카 役 | 김보정<br>카즈에 役 | 김계림<br>타쿠지 役 | 정명군<br>마사미 役 | 김보나<br>쿄코 役 | 문경희<br>켄토 役 | 장용철',
					start: '2024-06-28 16:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">미공개 캐릭터 엽서 5종 증정</p>김영운 役 | 김지철<br>최윤 役 | 안지환<br>초 役 | 김서환<br>정진명 役 | 박선영<br>이경신 役 | 임태현',
					start: '2024-06-29 15:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">미공개 캐릭터 엽서 5종 증정</p>김영운 役 | 김지철<br>최윤 役 | 안지환<br>초 役 | 강찬<br>정진명 役 | 박선영<br>이경신 役 | 임태현',
					start: '2024-06-29 19:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">관객과의 대화</p>토루 役 | 안지환<br>요시오 役 | 유희제<br>유우카 役 | 강연정<br>카즈에 役 | 오현서<br>타쿠지 役 | 정명군<br>마사미 役 | 최지혜<br>쿄코 役 | 송희정<br>켄토 役 | 서진원',
					start: '2024-06-30 15:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">더블 적립</p>김영운 役 | 유승현<br>최윤 役 | 안지환<br>초 役 | 박준휘<br>정진명 役 | 김경록<br>이경신 役 | 황두현',
					start: '2024-07-03 16:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">지정 폴라 데이</p>토루 役 | 안지환<br>요시오 役 | 김바다<br>유우카 役 | 한수림<br>카즈에 役 | 오현서<br>타쿠지 役 | 장태민<br>마사미 役 | 최지혜<br>쿄코 役 | 문경희<br>켄토 役 | 서진원',
					start: '2024-07-04 20:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">더블 적립</p>김영운 役 | 김재범<br>최윤 役 | 안지환<br>초 役 | 강찬<br>정진명 役 | 박선영<br>이경신 役 | 황두현',
					start: '2024-07-05 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">지정 폴라 데이</p>토루 役 | 안지환<br>요시오 役 | 김바다<br>유우카 役 | 강연정<br>카즈에 役 | 오현서<br>타쿠지 役 | 이형훈<br>마사미 役 | 김보나<br>쿄코 役 | 문경희<br>켄토 役 | 장용철',
					start: '2024-07-06 15:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">지정 폴라 데이</p>토루 役 | 안지환<br>요시오 役 | 김바다<br>유우카 役 | 한수림<br>카즈에 役 | 이아진<br>타쿠지 役 | 정명군<br>마사미 役 | 김진이<br>쿄코 役 | 문경희<br>켄토 役 | 장용철',
					start: '2024-07-06 19:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">더블 적립</p>김영운 役 | 유승현<br>최윤 役 | 안지환<br>초 役 | 강찬<br>정진명 役 | 박선영<br>이경신 役 | 황두현',
					start: '2024-07-07 14:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">더블 적립</p>김영운 役 | 유승현<br>최윤 役 | 안지환<br>초 役 | 김서환<br>정진명 役 | 박선영<br>이경신 役 | 황두현',
					start: '2024-07-07 18:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">스페셜 커튼콜 데이 : M11. 그런 세상</p>김영운 役 | 김재범<br>최윤 役 | 안지환<br>초 役 | 박준휘<br>정진명 役 | 김경록<br>이경신 役 | 임태현',
					start: '2024-07-09 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">스페셜 커튼콜 데이 : M1. 등등곡</p>김영운 役 | 김지철<br>최윤 役 | 안지환<br>초 役 | 강찬<br>정진명 役 | 김경록<br>이경신 役 | 임태현',
					start: '2024-07-11 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '토루 役 | 안지환<br>요시오 役 | 김바다<br>유우카 役 | 강연정<br>카즈에 役 | 김계림<br>타쿠지 役 | 이형훈<br>마사미 役 | 김보나<br>쿄코 役 | 문경희<br>켄토 役 | 장용철',
					start: '2024-07-12 20:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '토루 役 | 안지환<br>요시오 役 | 도예준<br>유우카 役 | 김보정<br>카즈에 役 | 오현서<br>타쿠지 役 | 정명군<br>마사미 役 | 김보나<br>쿄코 役 | 송희정<br>켄토 役 | 장용철',
					start: '2024-07-13 19:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">스페셜 커튼콜 데이 : M16. 그래도 가겠다</p>김영운 役 | 유승현<br>최윤 役 | 안지환<br>초 役 | 김서환<br>정진명 役 | 박선영<br>이경신 役 | 임태현',
					start: '2024-07-14 14:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">스페셜 커튼콜 데이</p>토루 役 | 안지환<br>요시오 役 | 도예준<br>유우카 役 | 강연정<br>카즈에 役 | 오현서<br>타쿠지 役 | 장태민<br>마사미 役 | 김보나<br>쿄코 役 | 문경희<br>켄토 役 | 서진원',
					start: '2024-07-16 20:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">스페셜 커튼콜 데이</p>토루 役 | 안지환<br>요시오 役 | 김바다<br>유우카 役 | 김보정<br>카즈에 役 | 이아진<br>타쿠지 役 | 정명군<br>마사미 役 | 김진이<br>쿄코 役 | 송희정<br>켄토 役 | 장용철',
					start: '2024-07-17 20:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">인터파크 피크닉 #4</p>김영운 役 | 김재범<br>최윤 役 | 안지환<br>초 役 | 강찬<br>정진명 役 | 김경록<br>이경신 役 | 임태현',
					start: '2024-07-19 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">자석 오프너 버튼 랜덤 1종 증정</p>김영운 役 | 유승현<br>최윤 役 | 안지환<br>초 役 | 강찬<br>정진명 役 | 박선영<br>이경신 役 | 황두현',
					start: '2024-07-20 15:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">자석 오프너 버튼 랜덤 1종 증정</p>김영운 役 | 유승현<br>최윤 役 | 안지환<br>초 役 | 김서환<br>정진명 役 | 박선영<br>이경신 役 | 황두현',
					start: '2024-07-20 19:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '쇄골에 천사가 잠들고 있다',
					description: '<p class="event">마지막 공연(무대 인사)</p>토루 役 | 안지환<br>요시오 役 | 유희제<br>유우카 役 | 김보정<br>카즈에 役 | 김계림<br>타쿠지 役 | 장태민<br>마사미 役 | 김보나<br>쿄코 役 | 송희정<br>켄토 役 | 장용철',
					start: '2024-07-21 15:00',
					className: 'bg-green',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">스페셜 커튼콜 데이 : M19. 영운</p>김영운 役 | 유승현<br>최윤 役 | 안지환<br>초 役 | 김서환<br>정진명 役 | 박선영<br>이경신 役 | 임태현',
					start: '2024-07-23 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">스페셜 커튼콜 데이 : M9. 놀아보자</p>김영운 役 | 김재범<br>최윤 役 | 안지환<br>초 役 | 강찬<br>정진명 役 | 김경록<br>이경신 役 | 황두현',
					start: '2024-07-24 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">스페셜 커튼콜 데이 : M12. 태평성대</p>김영운 役 | 김지철<br>최윤 役 | 안지환<br>초 役 | 박준휘<br>정진명 役 | 박선영<br>이경신 役 | 황두현',
					start: '2024-07-28 18:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">등등회 엽전 증정 & 커튼콜 데이</p>김영운 役 | 김지철<br>최윤 役 | 안지환<br>초 役 | 김서환<br>정진명 役 | 김경록<br>이경신 役 | 임태현',
					start: '2024-07-31 16:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">등등회 엽전 증정 & 커튼콜 데이</p>김영운 役 | 김재범<br>최윤 役 | 안지환<br>초 役 | 박준휘<br>정진명 役 | 김경록<br>이경신 役 | 황두현',
					start: '2024-08-01 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">등등회 엽전 증정 & 커튼콜 데이</p>김영운 役 | 유승현<br>최윤 役 | 안지환<br>초 役 | 박준휘<br>정진명 役 | 김경록<br>이경신 役 | 황두현',
					start: '2024-08-03 19:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '김영운 役 | 유승현<br>최윤 役 | 안지환<br>초 役 | 박준휘<br>정진명 役 | 김경록<br>이경신 役 | 임태현',
					start: '2024-08-07 16:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '김영운 役 | 김지철<br>최윤 役 | 안지환<br>초 役 | 강찬<br>정진명 役 | 박선영<br>이경신 役 | 황두현',
					start: '2024-08-08 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '김영운 役 | 유승현<br>최윤 役 | 안지환<br>초 役 | 박준휘<br>정진명 役 | 김경록<br>이경신 役 | 황두현',
					start: '2024-08-10 15:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">마지막 공연(무대 인사)</p>김영운 役 | 김지철<br>최윤 役 | 안지환<br>초 役 | 김서환<br>정진명 役 | 박선영<br>이경신 役 | 임태현',
					start: '2024-08-11 14:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '<p class="event">첫 공연(프리뷰)</p>알란 役 | 이상홍<br>폴 役 | 임주환<br>데이비 役 | 안지환',
					start: '2024-09-28 18:30',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '<p class="event">프리뷰</p>알란 役 | 김수현<br>폴 役 | 김경남<br>데이비 役 | 안지환',
					start: '2024-10-01 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '렛미플라이 - 울진',
					description: '노인 남원 役 | 이형훈<br>선희 役 | 최수진<br>청년 남원 役 | 안지환<br>정분 役 | 임예진',
					start: '2024-10-04 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이 - 울진',
					description: '노인 남원 役 | 이형훈<br>선희 役 | 최수진<br>청년 남원 役 | 안지환<br>정분 役 | 임예진',
					start: '2024-10-05 14:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '<p class="event">더블 적립</p>알란 役 | 최영준<br>폴 役 | 김경남<br>데이비 役 | 안지환',
					start: '2024-10-06 15:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '<p class="event">커튼콜 데이</p>알란 役 | 이상홍<br>폴 役 | 이동하<br>데이비 役 | 안지환',
					start: '2024-10-09 18:30',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '<p class="event">커튼콜 데이</p>알란 役 | 김수현<br>폴 役 | 김경남<br>데이비 役 | 안지환',
					start: '2024-10-11 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '<p class="event">커튼콜 데이</p>알란 役 | 이상홍<br>폴 役 | 임주환<br>데이비 役 | 안지환',
					start: '2024-10-12 15:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '알란 役 | 이상홍<br>폴 役 | 임주환<br>데이비 役 | 안지환',
					start: '2024-10-16 16:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '알란 役 | 최영준<br>폴 役 | 김경남<br>데이비 役 | 안지환',
					start: '2024-10-16 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '알란 役 | 김수현<br>폴 役 | 이동하<br>데이비 役 | 안지환',
					start: '2024-10-18 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '알란 役 | 최영준<br>폴 役 | 김경남<br>데이비 役 | 안지환',
					start: '2024-10-19 18:30',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '알란 役 | 이상홍<br>폴 役 | 김경남<br>데이비 役 | 안지환',
					start: '2024-10-22 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '알란 役 | 이상홍<br>폴 役 | 이동하<br>데이비 役 | 안지환',
					start: '2024-10-23 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '렛미플라이 - 구미',
					description: '노인 남원 役 | 김태한<br>선희 役 | 방진의<br>청년 남원 役 | 안지환<br>정분 役 | 임예진',
					start: '2024-10-25 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이 - 구미',
					description: '노인 남원 役 | 김태한<br>선희 役 | 방진의<br>청년 남원 役 | 안지환<br>정분 役 | 임예진',
					start: '2024-10-26 14:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '알란 役 | 최영준<br>폴 役 | 김경남<br>데이비 役 | 안지환',
					start: '2024-10-27 18:30',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '<p class="event">집들이 이벤트</p>알란 役 | 이상홍<br>폴 役 | 이동하<br>데이비 役 | 안지환',
					start: '2024-10-29 19:30',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '렛미플라이 - 의성',
					description: '노인 남원 役 | 김도빈<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 나하나',
					start: '2024-10-31 19:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이 - 의성',
					description: '노인 남원 役 | 김도빈<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 나하나',
					start: '2024-11-01 19:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '알란 役 | 김수현<br>폴 役 | 이동하<br>데이비 役 | 안지환',
					start: '2024-11-03 15:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '알란 役 | 이상홍<br>폴 役 | 임주환<br>데이비 役 | 안지환',
					start: '2024-11-03 18:30',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '알란 役 | 김수현<br>폴 役 | 이동하<br>데이비 役 | 안지환',
					start: '2024-11-07 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '<p class="event">럭키드로우</p>알란 役 | 이상홍<br>폴 役 | 김경남<br>데이비 役 | 안지환',
					start: '2024-11-09 15:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '<p class="event">럭키드로우</p>알란 役 | 이상홍<br>폴 役 | 임주환<br>데이비 役 | 안지환',
					start: '2024-11-09 18:30',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '<p class="event">더블 적립</p>알란 役 | 김수현<br>폴 役 | 김경남<br>데이비 役 | 안지환',
					start: '2024-11-13 16:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '<p class="event">더블 적립</p>알란 役 | 최영준<br>폴 役 | 이동하<br>데이비 役 | 안지환',
					start: '2024-11-13 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '<p class="event">더블 적립</p>알란 役 | 김수현<br>폴 役 | 임주환<br>데이비 役 | 안지환',
					start: '2024-11-16 15:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '<p class="event">커튼콜 데이</p>알란 役 | 김수현<br>폴 役 | 이동하<br>데이비 役 | 안지환',
					start: '2024-11-19 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '<p class="event">커튼콜 데이</p>알란 役 | 최영준<br>폴 役 | 임주환<br>데이비 役 | 안지환',
					start: '2024-11-22 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '<p class="event">커튼콜 데이</p>알란 役 | 김수현<br>폴 役 | 이동하<br>데이비 役 | 안지환',
					start: '2024-11-23 18:30',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '<p class="event">앵콜 배웅데이</p>알란 役 | 이상홍<br>폴 役 | 김경남<br>데이비 役 | 안지환',
					start: '2024-11-26 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '알란 役 | 최영준<br>폴 役 | 임주환<br>데이비 役 | 안지환',
					start: '2024-11-29 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '킬롤로지',
					description: '<p class="event">마지막 공연(무대 인사)</p>알란 役 | 최영준<br>폴 役 | 임주환<br>데이비 役 | 안지환',
					start: '2024-12-01 18:30',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '🎉데뷔 9주년',
					description: '안지환 배우님 데뷔 9주년🥳',
					start: '2024-12-11',
					className: 'bg-white',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">프리뷰, 첫 공연 무대 인사</p>서정인 役 | 홍나현<br>윤석영 役 | 안지환<br>강재호役 | 김석환<br>김만중 役 | 김지훈<br>이복자 役 | 이선주',
					start: '2025-01-22 16:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">프리뷰</p>서정인 役 | 허혜진<br>윤석영 役 | 안지환<br>강재호役 | 이강혁<br>김만중 役 | 조훈<br>이복자 役 | 이유경',
					start: '2025-01-23 20:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">프리뷰</p>서정인 役 | 허혜진<br>윤석영 役 | 안지환<br>강재호役 | 김석환<br>김만중 役 | 김지훈<br>이복자 役 | 이유경',
					start: '2025-01-25 14:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">프리뷰</p>서정인 役 | 허혜진<br>윤석영 役 | 안지환<br>강재호役 | 김석환<br>김만중 役 | 김지훈<br>이복자 役 | 이유경',
					start: '2025-01-25 18:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '김바다, 김이담 토크 콘서트 < PIZZA BBANG >',
					description: '김바다, 김이담<br>게스트 : 안지환, 황순종',
					start: '2025-01-26 18:30',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">커튼콜 데이</p>서정인 役 | 홍나현<br>윤석영 役 | 안지환<br>강재호役 | 김석환<br>김만중 役 | 김지훈<br>이복자 役 | 이유경',
					start: '2025-01-27 16:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">커튼콜 데이</p>서정인 役 | 허혜진<br>윤석영 役 | 안지환<br>강재호役 | 김석환<br>김만중 役 | 김지훈<br>이복자 役 | 이유경',
					start: '2025-01-27 20:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">커튼콜 데이 / 산실데이</p>서정인 役 | 허혜진<br>윤석영 役 | 안지환<br>강재호役 | 이강혁<br>김만중 役 | 조훈<br>이복자 役 | 이선주',
					start: '2025-01-30 14:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">커튼콜 데이</p>서정인 役 | 홍나현<br>윤석영 役 | 안지환<br>강재호役 | 김석환<br>김만중 役 | 김지훈<br>이복자 役 | 이유경',
					start: '2025-01-31 20:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">커튼콜 데이</p>서정인 役 | 홍나현<br>윤석영 役 | 안지환<br>강재호役 | 이강혁<br>김만중 役 | 김지훈<br>이복자 役 | 이선주',
					start: '2025-02-02 14:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">커튼콜 데이</p>서정인 役 | 홍나현<br>윤석영 役 | 안지환<br>강재호役 | 이강혁<br>김만중 役 | 김지훈<br>이복자 役 | 이선주',
					start: '2025-02-02 18:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">스페셜 커튼콜 데이 : M8. 어느 날 갑자기</p>서정인 役 | 홍나현<br>윤석영 役 | 안지환<br>강재호役 | 이강혁<br>김만중 役 | 조훈<br>이복자 役 | 이유경',
					start: '2025-02-05 16:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">스페셜 커튼콜 데이 : M3. 글자들을 따라</p>서정인 役 | 허혜진<br>윤석영 役 | 안지환<br>강재호役 | 이강혁<br>김만중 役 | 조훈<br>이복자 役 | 이유경',
					start: '2025-02-05 20:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">스페셜 커튼콜 데이 : M15. 편지</p>서정인 役 | 허혜진<br>윤석영 役 | 안지환<br>강재호役 | 김석환<br>김만중 役 | 조훈<br>이복자 役 | 이유경',
					start: '2025-02-07 20:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">스페셜 커튼콜 데이 : M4. 물고기 이야기</p>서정인 役 | 홍나현<br>윤석영 役 | 안지환<br>강재호役 | 이강혁<br>김만중 役 | 조훈<br>이복자 役 | 이선주',
					start: '2025-02-08 14:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">스페셜 커튼콜 데이 : M2. 수내리에 온 걸 환영해</p>서정인 役 | 홍나현<br>윤석영 役 | 안지환<br>강재호役 | 이강혁<br>김만중 役 | 조훈<br>이복자 役 | 이선주',
					start: '2025-02-08 18:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">셀카 포토카드 5종 SET 증정 / 실황 촬영</p>서정인 役 | 허혜진<br>윤석영 役 | 안지환<br>강재호役 | 이강혁<br>김만중 役 | 조훈<br>이복자 役 | 이유경',
					start: '2025-02-11 20:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">셀카 포토카드 5종 SET 증정</p>서정인 役 | 홍나현<br>윤석영 役 | 안지환<br>강재호役 | 김석환<br>김만중 役 | 김지훈<br>이복자 役 | 이선주',
					start: '2025-02-12 16:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">셀카 포토카드 5종 SET 증정</p>서정인 役 | 홍나현<br>윤석영 役 | 안지환<br>강재호役 | 이강혁<br>김만중 役 | 김지훈<br>이복자 役 | 이선주',
					start: '2025-02-12 20:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">셀카 포토카드 5종 SET 증정</p>서정인 役 | 홍나현<br>윤석영 役 | 안지환<br>강재호役 | 김석환<br>김만중 役 | 조훈<br>이복자 役 | 이선주',
					start: '2025-02-14 20:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">셀카 포토카드 5종 SET 증정</p>서정인 役 | 홍나현<br>윤석영 役 | 안지환<br>강재호役 | 김석환<br>김만중 役 | 김지훈<br>이복자 役 | 이유경',
					start: '2025-02-16 14:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">랜덤 폴라 데이</p>서정인 役 | 홍나현<br>윤석영 役 | 안지환<br>강재호役 | 이강혁<br>김만중 役 | 김지훈<br>이복자 役 | 이유경',
					start: '2025-02-19 16:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">랜덤 폴라 데이</p>서정인 役 | 홍나현<br>윤석영 役 | 안지환<br>강재호役 | 이강혁<br>김만중 役 | 김지훈<br>이복자 役 | 이유경',
					start: '2025-02-19 20:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">랜덤 폴라 데이</p>서정인 役 | 허혜진<br>윤석영 役 | 안지환<br>강재호役 | 김석환<br>김만중 役 | 조훈<br>이복자 役 | 이유경',
					start: '2025-02-21 20:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">랜덤 폴라 데이</p>서정인 役 | 허혜진<br>윤석영 役 | 안지환<br>강재호役 | 김석환<br>김만중 役 | 김지훈<br>이복자 役 | 이선주',
					start: '2025-02-23 14:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">랜덤 폴라 데이</p>서정인 役 | 허혜진<br>윤석영 役 | 안지환<br>강재호役 | 김석환<br>김만중 役 | 김지훈<br>이복자 役 | 이선주',
					start: '2025-02-23 18:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">배웅회</p>서정인 役 | 허혜진<br>윤석영 役 | 안지환<br>강재호役 | 이강혁<br>김만중 役 | 김지훈<br>이복자 役 | 이유경',
					start: '2025-02-25 20:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">커튼콜 데이</p>서정인 役 | 허혜진<br>윤석영 役 | 안지환<br>강재호役 | 김석환<br>김만중 役 | 조훈<br>이복자 役 | 이유경',
					start: '2025-02-27 20:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">커튼콜 데이</p>서정인 役 | 홍나현<br>윤석영 役 | 안지환<br>강재호役 | 이강혁<br>김만중 役 | 김지훈<br>이복자 役 | 이선주',
					start: '2025-02-28 16:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">커튼콜 데이</p>서정인 役 | 홍나현<br>윤석영 役 | 안지환<br>강재호役 | 김석환<br>김만중 役 | 김지훈<br>이복자 役 | 이선주',
					start: '2025-02-28 20:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름',
					description: '<p class="event">마지막 공연(무대 인사)</p>서정인 役 | 홍나현<br>윤석영 役 | 안지환<br>강재호役 | 김석환<br>김만중 役 | 김지훈<br>이복자 役 | 이선주',
					start: '2025-03-02 14:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '킹콩 by 스타쉽 계약',
					description: '',
					start: '2025-03-13',
					className: 'bg-white',
					allDay: false
				},
				{
					title: '그해 여름 - 세종',
					description: '서정인 役 | 홍나현<br>윤석영 役 | 안지환<br>강재호役 | 이강혁<br>김만중 役 | 김지훈<br>이복자 役 | 이선주',
					start: '2025-05-09 19:30',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '그해 여름 - 세종',
					description: '서정인 役 | 홍나현<br>윤석영 役 | 안지환<br>강재호役 | 이강혁<br>김만중 役 | 김지훈<br>이복자 役 | 이선주',
					start: '2025-05-10 15:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">첫 공연 & WEDDING PHOTO DAY</p>첼릭 役 | 주민진<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 안창용',
					start: '2025-06-26 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">첫 공연(프리뷰) & 길삼봉 원형 부채 증정</p>김영운 役 | 안재영<br>최윤 役 | 안지환<br>초 役 | 강찬<br>정진명 役 | 박선영<br>이경신 役 | 황두현',
					start: '2025-06-27 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">프리뷰 & WEDDING PHOTO DAY</p>첼릭 役 | 주민진<br>아덤 役 | 안지환<br>메이役 | 조은정<br>벡스役 | 안창용',
					start: '2025-06-28 15:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">프리뷰 & WEDDING PHOTO DAY</p>첼릭 役 | 김도빈<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 안창용',
					start: '2025-06-28 19:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">프리뷰 + 길삼봉 원형 부채 증정</p>김영운 役 | 고상호<br>최윤 役 | 안지환<br>초 役 | 박상혁<br>정진명 役 | 정서안<br>이경신 役 | 황두현',
					start: '2025-06-29 14:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">등등회 캐릭터 엽서 5종 증정 & 커튼콜 데이</p>김영운 役 | 김재범<br>최윤 役 | 안지환<br>초 役 | 강찬<br>정진명 役 | 박주혁<br>이경신 役 | 임태현',
					start: '2025-07-03 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">WELCOME GIFT 증정</p>첼릭 役 | 김재범<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 김세환',
					start: '2025-07-04 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">WELCOME GIFT 증정</p>첼릭 役 | 김도빈<br>아덤 役 | 안지환<br>메이役 | 조은정<br>벡스役 | 김세환',
					start: '2025-07-05 15:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">WELCOME GIFT 증정</p>첼릭 役 | 주민진<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 김세환',
					start: '2025-07-05 19:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">등등회 캐릭터 엽서 5종 증정 + 커튼콜 데이</p>김영운 役 | 고상호<br>최윤 役 | 안지환<br>초 役 | 김서환<br>정진명 役 | 정서안<br>이경신 役 | 김준식',
					start: '2025-07-06 18:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">더블 적립</p>첼릭 役 | 김재범<br>아덤 役 | 안지환<br>메이役 | 조은정<br>벡스役 | 김세환',
					start: '2025-07-10 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">미공개 캐릭터 스티커 증정</p>김영운 役 | 김재범<br>최윤 役 | 안지환<br>초 役 | 김서환<br>정진명 役 | 박선영<br>이경신 役 | 김준식',
					start: '2025-07-11 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">더블 적립</p>첼릭 役 | 김도빈<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 안창용',
					start: '2025-07-12 19:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">더블 적립</p>첼릭 役 | 주민진<br>아덤 役 | 안지환<br>메이役 | 조은정<br>벡스役 | 안창용',
					start: '2025-07-13 18:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">더블 적립</p>김영운 役 | 고상호<br>최윤 役 | 안지환<br>초 役 | 박상혁<br>정진명 役 | 박주혁<br>이경신 役 | 임태현',
					start: '2025-07-15 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">SPECIAL 하객 맞이</p>첼릭 役 | 김도빈<br>아덤 役 | 안지환<br>메이役 | 조은정<br>벡스役 | 김세환',
					start: '2025-07-16 16:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">SPECIAL 하객 맞이</p>첼릭 役 | 주민진<br>아덤 役 | 안지환<br>메이役 | 조은정<br>벡스役 | 김세환',
					start: '2025-07-16 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">더블 적립</p>김영운 役 | 김재범<br>최윤 役 | 안지환<br>초 役 | 강찬<br>정진명 役 | 박선영<br>이경신 役 | 황두현',
					start: '2025-07-17 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '그해 여름 - 전주',
					description: '서정인 役 | 홍나현<br>윤석영 役 | 안지환<br>강재호役 | 이강혁<br>김만중 役 | 김지훈<br>이복자 役 | 이선주',
					start: '2025-07-19 15:00',
					className: 'bg-sky',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">WEDDING INVITATION 증정</p>첼릭 役 | 김도빈<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 안창용',
					start: '2025-07-23 16:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">WEDDING INVITATION 증정</p>첼릭 役 | 김도빈<br>아덤 役 | 안지환<br>메이役 | 조은정<br>벡스役 | 안창용',
					start: '2025-07-23 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">전관 & 커튼콜 데이</p>김영운 役 | 고상호<br>최윤 役 | 안지환<br>초 役 | 강찬<br>정진명 役 | 정서안<br>이경신 役 | 김준식',
					start: '2025-07-24 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '🎉생일',
					description: '안지환 배우님 생일🥳',
					start: '2025-07-25',
					className: 'bg-white',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">커튼콜 데이</p>김영운 役 | 고상호<br>최윤 役 | 안지환<br>초 役 | 김서환<br>정진명 役 | 정서안<br>이경신 役 | 김준식',
					start: '2025-07-26 15:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">WEDDING INVITATION 증정</p>첼릭 役 | 김재범<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 안창용',
					start: '2025-07-27 18:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">SPECIAL VIDEO OPEN</p>첼릭 役 | 주민진<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 김세환',
					start: '2025-07-29 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">스페셜 커튼콜 데이 : M12. 태평성대</p>김영운 役 | 안재영<br>최윤 役 | 안지환<br>초 役 | 김서환<br>정진명 役 | 박선영<br>이경신 役 | 김준식',
					start: '2025-07-30 16:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">SPECIAL VIDEO OPEN</p>첼릭 役 | 주민진<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 김세환',
					start: '2025-07-31 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">스페셜 커튼콜 데이 : M19. 영운</p>김영운 役 | 안재영<br>최윤 役 | 안지환<br>초 役 | 박상혁<br>정진명 役 | 박선영<br>이경신 役 | 임태현',
					start: '2025-08-01 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">SPECIAL VIDEO OPEN</p>첼릭 役 | 김도빈<br>아덤 役 | 안지환<br>메이役 | 조은정<br>벡스役 | 김세환',
					start: '2025-08-02 15:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">스페셜 커튼콜 데이 : M9. 놀아보자</p>김영운 役 | 김재범<br>최윤 役 | 안지환<br>초 役 | 박상혁<br>정진명 役 | 박선영<br>이경신 役 | 황두현',
					start: '2025-08-03 14:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">스크래치 행운권 & 엽전 증정</p>김영운 役 | 김재범<br>최윤 役 | 안지환<br>초 役 | 박상혁<br>정진명 役 | 박선영<br>이경신 役 | 황두현',
					start: '2025-08-06 16:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">스크래치 행운권 & 엽전 증정</p>김영운 役 | 김재범<br>최윤 役 | 안지환<br>초 役 | 강찬<br>정진명 役 | 정서안<br>이경신 役 | 김준식',
					start: '2025-08-08 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">WEDDING PHOTO DAY</p>첼릭 役 | 김도빈<br>아덤 役 | 안지환<br>메이役 | 조은정<br>벡스役 | 안창용',
					start: '2025-08-09 15:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">WEDDING PHOTO DAY</p>첼릭 役 | 주민진<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 안창용',
					start: '2025-08-09 19:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">스크래치 행운권 & 엽전 증정</p>김영운 役 | 고상호<br>최윤 役 | 안지환<br>초 役 | 김서환<br>정진명 役 | 정서안<br>이경신 役 | 김준식',
					start: '2025-08-10 18:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">SPECIAL BOOK - 1 증정</p>첼릭 役 | 주민진<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 김세환',
					start: '2025-08-12 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">전관 & SPECIAL BOOK - 1 증정</p>첼릭 役 | 김재범<br>아덤 役 | 안지환<br>메이役 | 조은정<br>벡스役 | 안창용',
					start: '2025-08-13 16:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">SPECIAL BOOK - 1 증정</p>첼릭 役 | 김재범<br>아덤 役 | 안지환<br>메이役 | 조은정<br>벡스役 | 안창용',
					start: '2025-08-13 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">폴라로이드 사진 증정</p>김영운 役 | 김재범<br>최윤 役 | 안지환<br>초 役 | 김서환<br>정진명 役 | 정서안<br>이경신 役 | 임태현',
					start: '2025-08-15 14:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">폴라로이드 사진 증정</p>김영운 役 | 안재영<br>최윤 役 | 안지환<br>초 役 | 박상혁<br>정진명 役 | 박주혁<br>이경신 役 | 김준식',
					start: '2025-08-15 18:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">SPECIAL BOOK - 1 증정</p>첼릭 役 | 주민진<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 김세환',
					start: '2025-08-16 15:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">SPECIAL BOOK - 1 증정</p>첼릭 役 | 김도빈<br>아덤 役 | 안지환<br>메이役 | 조은정<br>벡스役 | 김세환',
					start: '2025-08-16 19:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">행운 부적 증정</p>김영운 役 | 안재영<br>최윤 役 | 안지환<br>초 役 | 김서환<br>정진명 役 | 박주혁<br>이경신 役 | 황두현',
					start: '2025-08-17 14:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">SPECIAL BOOK - 2 증정</p>첼릭 役 | 김재범<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 김세환',
					start: '2025-08-19 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">스페셜 커튼콜 데이 : M12. 태평성대</p>김영운 役 | 고상호<br>최윤 役 | 안지환<br>초 役 | 강찬<br>정진명 役 | 박주혁<br>이경신 役 | 임태현',
					start: '2025-08-20 16:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">스페셜 커튼콜 데이 : M5+6. 길삼봉이 돌아왔다+내 아버지는</p>김영운 役 | 김지철<br>최윤 役 | 안지환<br>초 役 | 박상혁<br>정진명 役 | 박주혁<br>이경신 役 | 김준식',
					start: '2025-08-22 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">스페셜 커튼콜 데이 : M1. 등등곡</p>김영운 役 | 안재영<br>최윤 役 | 안지환<br>초 役 | 김서환<br>정진명 役 | 정서안<br>이경신 役 | 황두현',
					start: '2025-08-23 19:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">SPECIAL BOOK - 2 증정</p>첼릭 役 | 김재범<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 안창용',
					start: '2025-08-24 14:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">SPECIAL BOOK - 2 증정</p>첼릭 役 | 김재범<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 안창용',
					start: '2025-08-24 18:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">WEDDING PARTY(기념 뱃지 증정)</p>첼릭 役 | 주민진<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 김세환',
					start: '2025-08-26 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">스페셜 커튼콜 데이 : M16. 그래도 가겠다</p>김영운 役 | 김지철<br>최윤 役 | 안지환<br>초 役 | 김서환<br>정진명 役 | 정서안<br>이경신 役 | 황두현',
					start: '2025-08-27 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">전관</p>김영운 役 | 안재영<br>최윤 役 | 안지환<br>초 役 | 강찬<br>정진명 役 | 박선영<br>이경신 役 | 김준식',
					start: '2025-08-28 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">WEDDING PARTY(기념 뱃지 증정)</p>첼릭 役 | 김도빈<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 안창용',
					start: '2025-08-31 18:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">럭키드로우</p>김영운 役 | 김재범<br>최윤 役 | 안지환<br>초 役 | 박상혁<br>정진명 役 | 박주혁<br>이경신 役 | 임태현',
					start: '2025-09-02 20:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">전관</p>첼릭 役 | 김재범<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 김세환',
					start: '2025-09-04 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '미러',
					description: '첼릭 役 | 주민진<br>아덤 役 | 안지환<br>메이役 | 조은정<br>벡스役 | 안창용',
					start: '2025-09-05 16:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '미러',
					description: '첼릭 役 | 김재범<br>아덤 役 | 안지환<br>메이役 | 조은정<br>벡스役 | 안창용',
					start: '2025-09-05 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '미러',
					description: '첼릭 役 | 주민진<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 김세환',
					start: '2025-09-06 19:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">럭키드로우</p>김영운 役 | 김지철<br>최윤 役 | 안지환<br>초 役 | 박상혁<br>정진명 役 | 박주혁<br>이경신 役 | 김준식',
					start: '2025-09-07 14:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '미러',
					description: '첼릭 役 | 김재범<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 안창용',
					start: '2025-09-11 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '미러',
					description: '첼릭 役 | 김도빈<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 안창용',
					start: '2025-09-13 15:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '미러',
					description: '<p class="event">마지막 공연</p>첼릭 役 | 김재범<br>아덤 役 | 안지환<br>메이役 | 이서현<br>벡스役 | 안창용',
					start: '2025-09-13 19:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '등등곡',
					description: '<p class="event">마지막 공연</p>김영운 役 | 김지철<br>최윤 役 | 안지환<br>초 役 | 강찬<br>정진명 役 | 박주혁<br>이경신 役 | 임태현',
					start: '2025-09-14 18:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: '등등곡 - 울산',
					description: '김영운 役 | 안재영<br>최윤 役 | 안지환<br>초 役 | 박상혁<br>정진명 役 | 정서안<br>이경신 役 | 황두현',
					start: '2025-09-27 18:00',
					className: 'bg-red',
					allDay: false
				},
				{
					title: 'tvn 출장십오야 X 스타쉽 전국체전',
					description: '11.06 오전 9시 유튜브 "채널 십오야"에서 FULL 공개',
					start: '2025-11-05 22:50',
					className: 'bg-orange',
					allDay: false
				},
				{
					title: 'tvn 출장십오야 X 스타쉽 전국체전',
					description: '11.13 오전 9시 유튜브 "채널 십오야"에서 FULL 공개',
					start: '2025-11-12 22:50',
					className: 'bg-orange',
					allDay: false
				},
				{
					title: 'tvn 출장십오야 X 스타쉽 전국체전',
					description: '11.20 오전 9시 유튜브 "채널 십오야"에서 FULL 공개',
					start: '2025-11-19 22:50',
					className: 'bg-orange',
					allDay: false
				},
				{
					title: '렛미플라이 - 홍콩',
					description: '노인 남원 役 | 김태한<br>선희 役 | 방진의<br>청년 남원 役 | 안지환<br>정분 役 | 홍지희',
					start: '2025-11-21 20:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이 - 홍콩',
					description: '노인 남원 役 | 김태한<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 나하나',
					start: '2025-11-22 15:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이 - 홍콩',
					description: '노인 남원 役 | 김태한<br>선희 役 | 방진의<br>청년 남원 役 | 안지환<br>정분 役 | 홍지희',
					start: '2025-11-22 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이 - 홍콩',
					description: '노인 남원 役 | 김태한<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 나하나',
					start: '2025-11-23 15:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '🎉데뷔 10주년',
					description: '안지환 배우님 데뷔 10주년🥳',
					start: '2025-12-11',
					className: 'bg-white',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">첫 공연 & 웰컴 쿠폰팩 증정</p>조반니 役 | 안지환<br>캄파넬라 役 | 주민진',
					start: '2025-12-24 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">웰컴 쿠폰팩 증정</p>조반니 役 | 안지환<br>캄파넬라 役 | 윤승우',
					start: '2025-12-27 15:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">웰컴 쿠폰팩 증정</p>조반니 役 | 안지환<br>캄파넬라 役 | 윤승우',
					start: '2025-12-28 18:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">커튼콜 위크</p>조반니 役 | 안지환<br>캄파넬라 役 | 박좌헌',
					start: '2025-12-31 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">커튼콜 위크</p>조반니 役 | 안지환<br>캄파넬라 役 | 윤승우',
					start: '2026-01-01 18:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">커튼콜 위크</p>조반니 役 | 안지환<br>캄파넬라 役 | 박좌헌',
					start: '2026-01-04 14:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">더블 적립</p>조반니 役 | 안지환<br>캄파넬라 役 | 주민진',
					start: '2026-01-08 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">더블 적립</p>조반니 役 | 안지환<br>캄파넬라 役 | 주민진',
					start: '2026-01-10 15:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">더블 적립</p>조반니 役 | 안지환<br>캄파넬라 役 | 윤승우',
					start: '2026-01-11 18:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">스페셜 커튼콜 위크 : M10. 어이, 해달가죽</p>조반니 役 | 안지환<br>캄파넬라 役 | 박좌헌',
					start: '2026-01-14 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">스페셜 커튼콜 위크 : M2. 우리가 사는 세상</p>조반니 役 | 안지환<br>캄파넬라 役 | 박좌헌',
					start: '2026-01-17 15:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">스페셜 커튼콜 위크 : M3. 켄타우루스 축제의 밤</p>조반니 役 | 안지환<br>캄파넬라 役 | 윤승우',
					start: '2026-01-18 18:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">스페셜 티켓 증정</p>조반니 役 | 안지환<br>캄파넬라 役 | 주민진',
					start: '2026-01-20 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">스페셜 티켓 증정</p>조반니 役 | 안지환<br>캄파넬라 役 | 주민진',
					start: '2026-01-22 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">스페셜 티켓 증정</p>조반니 役 | 안지환<br>캄파넬라 役 | 박좌헌',
					start: '2026-01-25 18:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">네컷 사진 증정</p>조반니 役 | 안지환<br>캄파넬라 役 | 주민진',
					start: '2026-01-28 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">네컷 사진 증정</p>조반니 役 | 안지환<br>캄파넬라 役 | 박좌헌',
					start: '2026-01-31 19:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">네컷 사진 증정</p>조반니 役 | 안지환<br>캄파넬라 役 | 윤승우',
					start: '2026-02-01 14:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">지침서 증정</p>조반니 役 | 안지환<br>캄파넬라 役 | 주민진',
					start: '2026-02-04 16:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">지침서 증정</p>조반니 役 | 안지환<br>캄파넬라 役 | 주민진',
					start: '2026-02-07 19:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">지침서 증정</p>조반니 役 | 안지환<br>캄파넬라 役 | 윤승우',
					start: '2026-02-08 18:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">스페셜 커튼콜 : M2. 은하철도에 몸을 싣고서</p>조반니 役 | 안지환<br>캄파넬라 役 | 주민진',
					start: '2026-02-10 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">스페셜 커튼콜 : M7. 시그너스와 페이튼</p>조반니 役 | 안지환<br>캄파넬라 役 | 박좌헌',
					start: '2026-02-11 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">대본집 증정</p>조반니 役 | 안지환<br>캄파넬라 役 | 윤승우',
					start: '2026-02-15 14:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">대본집 증정</p>조반니 役 | 안지환<br>캄파넬라 役 | 주민진',
					start: '2026-02-16 18:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">폴라로이드 증정</p>조반니 役 | 안지환<br>캄파넬라 役 | 박좌헌',
					start: '2026-02-18 14:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">대본집 증정</p>조반니 役 | 안지환<br>캄파넬라 役 | 박좌헌',
					start: '2026-02-21 19:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">더블 적립</p>조반니 役 | 안지환<br>캄파넬라 役 | 주민진',
					start: '2026-02-26 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">더블 적립</p>조반니 役 | 안지환<br>캄파넬라 役 | 박좌헌',
					start: '2026-03-01 14:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">더블 적립</p>조반니 役 | 안지환<br>캄파넬라 役 | 윤승우',
					start: '2026-03-01 18:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">포토카드 증정 + 커튼콜 데이</p>조반니 役 | 안지환<br>캄파넬라 役 | 주민진',
					start: '2026-03-04 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">피쳐링 데이 전관</p>조반니 役 | 안지환<br>캄파넬라 役 | 윤승우',
					start: '2026-03-06 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">포토카드 증정 + 커튼콜 데이</p>조반니 役 | 안지환<br>캄파넬라 役 | 박좌헌',
					start: '2026-03-08 14:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">메모리북 증정</p>조반니 役 | 안지환<br>캄파넬라 役 | 박좌헌',
					start: '2026-03-11 20:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">메모리북 증정</p>조반니 役 | 안지환<br>캄파넬라 役 | 윤승우',
					start: '2026-03-14 15:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '은하철도의 밤',
					description: '<p class="event">마지막 공연(무대 인사)</p>조반니 役 | 안지환<br>캄파넬라 役 | 주민진',
					start: '2026-03-15 18:00',
					className: 'bg-purple',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">첫 공연(프리뷰)</p>헥터 役 | 오대석<br>어윈 役 | 박정복<br>린톳 役 | 송희정<br>교장 役 | 김수환<br>데이킨 役 | 박은석<br>포스너 役 | 안지환<br>스크립스 役 | 진태화<br>럿지 役 | 김주헌<br>락우드 役 | 차현성<br>악타 役 | 신은호<br>팀스 役 | 민현기<br>크라우더 役 | 김보근',
					start: '2026-03-19 19:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">프리뷰</p>헥터 役 | 견민성<br>어윈 役 | 오정택<br>린톳 役 | 송희정<br>교장 役 | 김수환<br>데이킨 役 | 강영석<br>포스너 役 | 안지환<br>스크립스 役 | 진태화<br>럿지 役 | 김주헌<br>락우드 役 | 박상혁<br>악타 役 | 신은호<br>팀스 役 | 민현기<br>크라우더 役 | 김보근',
					start: '2026-03-22 14:00',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">웰컴쿠폰팩 증정 & 커튼콜위크</p>헥터 役 | 견민성<br>어윈 役 | 박정복<br>린톳 役 | 송희정<br>교장 役 | 김평조<br>데이킨 役 | 박은석<br>포스너 役 | 안지환<br>스크립스 役 | 진태화<br>럿지 役 | 김주헌<br>락우드 役 | 박상혁<br>악타 役 | 장원혁<br>팀스 役 | 민현기<br>크라우더 役 | 김보근',
					start: '2026-03-25 15:00',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">웰컴쿠폰팩 증정 & 커튼콜위크</p>헥터 役 | 정청민<br>어윈 役 | 오정택<br>린톳 役 | 송희정<br>교장 役 | 김수환<br>데이킨 役 | 강영석<br>포스너 役 | 안지환<br>스크립스 役 | 김한빈<br>럿지 役 | 홍순기<br>락우드 役 | 박상혁<br>악타 役 | 장원혁<br>팀스 役 | 신준석<br>크라우더 役 | 김보근',
					start: '2026-03-28 14:00',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">웰컴쿠폰팩 증정 & 커튼콜위크</p>헥터 役 | 오대석<br>어윈 役 | 박정복<br>린톳 役 | 윤진성<br>교장 役 | 김평조<br>데이킨 役 | 윤승우<br>포스너 役 | 안지환<br>스크립스 役 | 송광일<br>럿지 役 | 김주헌<br>락우드 役 | 차현성<br>악타 役 | 신은호<br>팀스 役 | 민현기<br>크라우더 役 | 조원준',
					start: '2026-03-29 18:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">증명사진 증정</p>헥터 役 | 정청민<br>어윈 役 | 오정택<br>린톳 役 | 송희정<br>교장 役 | 김수환<br>데이킨 役 | 박은석<br>포스너 役 | 안지환<br>스크립스 役 | 송광일<br>럿지 役 | 홍순기<br>락우드 役 | 차현성<br>악타 役 | 신은호<br>팀스 役 | 신준석<br>크라우더 役 | 조원준',
					start: '2026-04-01 19:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">증명사진 증정</p>헥터 役 | 정청민<br>어윈 役 | 손유동<br>린톳 役 | 윤진성<br>교장 役 | 김평조<br>데이킨 役 | 최정우<br>포스너 役 | 안지환<br>스크립스 役 | 김한빈<br>럿지 役 | 홍순기<br>락우드 役 | 차현성<br>악타 役 | 장원혁<br>팀스 役 | 신준석<br>크라우더 役 | 조원준',
					start: '2026-04-03 19:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">증명사진 증정</p>헥터 役 | 견민성<br>어윈 役 | 박정복<br>린톳 役 | 윤진성<br>교장 役 | 김수환<br>데이킨 役 | 강영석<br>포스너 役 | 안지환<br>스크립스 役 | 진태화<br>럿지 役 | 홍순기<br>락우드 役 | 차현성<br>악타 役 | 장원혁<br>팀스 役 | 민현기<br>크라우더 役 | 조원준',
					start: '2026-04-05 14:00',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">스페셜 오픈 데이(강영석, 안지환, 차현성, 장원혁)</p>헥터 役 | 오대석<br>어윈 役 | 오정택<br>린톳 役 | 송희정<br>교장 役 | 김평조<br>데이킨 役 | 강영석<br>포스너 役 | 안지환<br>스크립스 役 | 진태화<br>럿지 役 | 홍순기<br>락우드 役 | 차현성<br>악타 役 | 장원혁<br>팀스 役 | 민현기<br>크라우더 役 | 조원준',
					start: '2026-04-08 19:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">트리플 적립</p>헥터 役 | 견민성<br>어윈 役 | 박정복<br>린톳 役 | 송희정<br>교장 役 | 김평조<br>데이킨 役 | 윤승우<br>포스너 役 | 안지환<br>스크립스 役 | 진태화<br>럿지 役 | 홍순기<br>락우드 役 | 차현성<br>악타 役 | 신은호<br>팀스 役 | 민현기<br>크라우더 役 | 조원준',
					start: '2026-04-11 18:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">트리플 적립</p>헥터 役 | 정청민<br>어윈 役 | 오정택<br>린톳 役 | 윤진성<br>교장 役 | 김수환<br>데이킨 役 | 박은석<br>포스너 役 | 안지환<br>스크립스 役 | 송광일<br>럿지 役 | 김주헌<br>락우드 役 | 박상혁<br>악타 役 | 장원혁<br>팀스 役 | 신준석<br>크라우더 役 | 김보근',
					start: '2026-04-12 18:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">폴라로이드 증정</p>헥터 役 | 견민성<br>어윈 役 | 오정택<br>린톳 役 | 송희정<br>교장 役 | 김수환<br>데이킨 役 | 윤승우<br>포스너 役 | 안지환<br>스크립스 役 | 송광일<br>럿지 役 | 김주헌<br>락우드 役 | 박상혁<br>악타 役 | 장원혁<br>팀스 役 | 신준석<br>크라우더 役 | 김보근',
					start: '2026-04-15 19:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">폴라로이드 증정</p>헥터 役 | 오대석<br>어윈 役 | 손유동<br>린톳 役 | 송희정<br>교장 役 | 김평조<br>데이킨 役 | 강영석<br>포스너 役 | 안지환<br>스크립스 役 | 김한빈<br>럿지 役 | 홍순기<br>락우드 役 | 차현성<br>악타 役 | 신은호<br>팀스 役 | 민현기<br>크라우더 役 | 조원준',
					start: '2026-04-16 19:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">폴라로이드 증정</p>헥터 役 | 오대석<br>어윈 役 | 손유동<br>린톳 役 | 송희정<br>교장 役 | 김평조<br>데이킨 役 | 최정우<br>포스너 役 | 안지환<br>스크립스 役 | 송광일<br>럿지 役 | 김주헌<br>락우드 役 | 차현성<br>악타 役 | 신은호<br>팀스 役 | 민현기<br>크라우더 役 | 조원준',
					start: '2026-04-18 18:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">스페셜 커튼콜 : 행운을 빌어줘</p>헥터 役 | 정청민<br>어윈 役 | 박정복<br>린톳 役 | 윤진성<br>교장 役 | 김수환<br>데이킨 役 | 윤승우<br>포스너 役 | 안지환<br>스크립스 役 | 진태화<br>럿지 役 | 홍순기<br>락우드 役 | 차현성<br>악타 役 | 신은호<br>팀스 役 | 민현기<br>크라우더 役 | 김보근',
					start: '2026-04-22 19:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">스페셜 커튼콜 : 행운을 빌어줘</p>헥터 役 | 오대석<br>어윈 役 | 박정복<br>린톳 役 | 윤진성<br>교장 役 | 김평조<br>데이킨 役 | 최정우<br>포스너 役 | 안지환<br>스크립스 役 | 진태화<br>럿지 役 | 김주헌<br>락우드 役 | 박상혁<br>악타 役 | 신은호<br>팀스 役 | 민현기<br>크라우더 役 | 김보근',
					start: '2026-04-25 14:00',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">스페셜 커튼콜 : 행운을 빌어줘</p>헥터 役 | 오대석<br>어윈 役 | 오정택<br>린톳 役 | 윤진성<br>교장 役 | 김평조<br>데이킨 役 | 강영석<br>포스너 役 | 안지환<br>스크립스 役 | 진태화<br>럿지 役 | 김주헌<br>락우드 役 | 박상혁<br>악타 役 | 신은호<br>팀스 役 | 민현기<br>크라우더 役 | 김보근',
					start: '2026-04-25 18:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">무대사진 책갈피 증정</p>헥터 役 | 견민성<br>어윈 役 | 손유동<br>린톳 役 | 윤진성<br>교장 役 | 김수환<br>데이킨 役 | 윤승우<br>포스너 役 | 안지환<br>스크립스 役 | 김한빈<br>럿지 役 | 김주헌<br>락우드 役 | 차현성<br>악타 役 | 신은호<br>팀스 役 | 민현기<br>크라우더 役 | 김보근',
					start: '2026-04-29 15:00',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">무대사진 책갈피 증정</p>헥터 役 | 오대석<br>어윈 役 | 오정택<br>린톳 役 | 송희정<br>교장 役 | 김수환<br>데이킨 役 | 최정우<br>포스너 役 | 안지환<br>스크립스 役 | 진태화<br>럿지 役 | 홍순기<br>락우드 役 | 차현성<br>악타 役 | 신은호<br>팀스 役 | 신준석<br>크라우더 役 | 조원준',
					start: '2026-04-30 19:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">무대사진 책갈피 증정</p>헥터 役 | 오대석<br>어윈 役 | 박정복<br>린톳 役 | 송희정<br>교장 役 | 김평조<br>데이킨 役 | 윤승우<br>포스너 役 | 안지환<br>스크립스 役 | 송광일<br>럿지 役 | 홍순기<br>락우드 役 | 박상혁<br>악타 役 | 장원혁<br>팀스 役 | 민현기<br>크라우더 役 | 김보근',
					start: '2026-05-03 18:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">어린이날  포토카드 증정</p>헥터 役 | 견민성<br>어윈 役 | 손유동<br>린톳 役 | 윤진성<br>교장 役 | 김평조<br>데이킨 役 | 강영석<br>포스너 役 | 안지환<br>스크립스 役 | 송광일<br>럿지 役 | 홍순기<br>락우드 役 | 박상혁<br>악타 役 | 장원혁<br>팀스 役 | 신준석<br>크라우더 役 | 김보근',
					start: '2026-05-05 18:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">어린이날  포토카드 증정</p>헥터 役 | 견민성<br>어윈 役 | 오정택<br>린톳 役 | 송희정<br>교장 役 | 김평조<br>데이킨 役 | 강영석<br>포스너 役 | 안지환<br>스크립스 役 | 진태화<br>럿지 役 | 김주헌<br>락우드 役 | 차현성<br>악타 役 | 신은호<br>팀스 役 | 민현기<br>크라우더 役 | 조원준',
					start: '2026-05-08 19:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">어린이날  포토카드 증정</p>헥터 役 | 정청민<br>어윈 役 | 손유동<br>린톳 役 | 송희정<br>교장 役 | 김평조<br>데이킨 役 | 최정우<br>포스너 役 | 안지환<br>스크립스 役 | 진태화<br>럿지 役 | 홍순기<br>락우드 役 | 차현성<br>악타 役 | 신은호<br>팀스 役 | 민현기<br>크라우더 役 | 조원준',
					start: '2026-05-10 14:00',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '헥터 役 | 정청민<br>어윈 役 | 오정택<br>린톳 役 | 윤진성<br>교장 役 | 김평조<br>데이킨 役 | 윤승우<br>포스너 役 | 안지환<br>스크립스 役 | 진태화<br>럿지 役 | 김주헌<br>락우드 役 | 차현성<br>악타 役 | 장원혁<br>팀스 役 | 신준석<br>크라우더 役 | 김보근',
					start: '2026-05-12 19:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '헥터 役 | 정청민<br>어윈 役 | 오정택<br>린톳 役 | 송희정<br>교장 役 | 김수환<br>데이킨 役 | 윤승우<br>포스너 役 | 안지환<br>스크립스 役 | 김한빈<br>럿지 役 | 김주헌<br>락우드 役 | 박상혁<br>악타 役 | 신은호<br>팀스 役 | 민현기<br>크라우더 役 | 김보근',
					start: '2026-05-16 14:00',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '헥터 役 | 견민성<br>어윈 役 | 박정복<br>린톳 役 | 윤진성<br>교장 役 | 김평조<br>데이킨 役 | 최정우<br>포스너 役 | 안지환<br>스크립스 役 | 송광일<br>럿지 役 | 김주헌<br>락우드 役 | 차현성<br>악타 役 | 장원혁<br>팀스 役 | 신준석<br>크라우더 役 | 조원준',
					start: '2026-05-17 18:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '헥터 役 | 오대석<br>어윈 役 | 손유동<br>린톳 役 | 송희정<br>교장 役 | 김수환<br>데이킨 役 | 윤승우<br>포스너 役 | 안지환<br>스크립스 役 | 진태화<br>럿지 役 | 김주헌<br>락우드 役 | 차현성<br>악타 役 | 장원혁<br>팀스 役 | 신준석<br>크라우더 役 | 김보근',
					start: '2026-05-20 15:00',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '헥터 役 | 오대석<br>어윈 役 | 손유동<br>린톳 役 | 송희정<br>교장 役 | 김수환<br>데이킨 役 | 강영석<br>포스너 役 | 안지환<br>스크립스 役 | 김한빈<br>럿지 役 | 김주헌<br>락우드 役 | 차현성<br>악타 役 | 장원혁<br>팀스 役 | 신준석<br>크라우더 役 | 김보근',
					start: '2026-05-20 19:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '헥터 役 | 정청민<br>어윈 役 | 오정택<br>린톳 役 | 윤진성<br>교장 役 | 김수환<br>데이킨 役 | 윤승우<br>포스너 役 | 안지환<br>스크립스 役 | 송광일<br>럿지 役 | 홍순기<br>락우드 役 | 박상혁<br>악타 役 | 장원혁<br>팀스 役 | 민현기<br>크라우더 役 | 조원준',
					start: '2026-05-23 14:00',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '헥터 役 | 오대석<br>어윈 役 | 박정복<br>린톳 役 | 송희정<br>교장 役 | 김평조<br>데이킨 役 | 강영석<br>포스너 役 | 안지환<br>스크립스 役 | 송광일<br>럿지 役 | 홍순기<br>락우드 役 | 차현성<br>악타 役 | 신은호<br>팀스 役 | 신준석<br>크라우더 役 | 김보근',
					start: '2026-05-24 18:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '헥터 役 | 오대석<br>어윈 役 | 손유동<br>린톳 役 | 송희정<br>교장 役 | 김평조<br>데이킨 役 | 최정우<br>포스너 役 | 안지환<br>스크립스 役 | 김한빈<br>럿지 役 | 김주헌<br>락우드 役 | 차현성<br>악타 役 | 장원혁<br>팀스 役 | 신준석<br>크라우더 役 | 김보근',
					start: '2026-05-27 19:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '헥터 役 | 정청민<br>어윈 役 | 박정복<br>린톳 役 | 윤진성<br>교장 役 | 김수환<br>데이킨 役 | 윤승우<br>포스너 役 | 안지환<br>스크립스 役 | 송광일<br>럿지 役 | 홍순기<br>락우드 役 | 차현성<br>악타 役 | 장원혁<br>팀스 役 | 신준석<br>크라우더 役 | 조원준',
					start: '2026-05-28 19:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '헥터 役 | 정청민<br>어윈 役 | 손유동<br>린톳 役 | 윤진성<br>교장 役 | 김평조<br>데이킨 役 | 최정우<br>포스너 役 | 안지환<br>스크립스 役 | 김한빈<br>럿지 役 | 김주헌<br>락우드 役 | 차현성<br>악타 役 | 장원혁<br>팀스 役 | 신준석<br>크라우더 役 | 김보근',
					start: '2026-05-30 18:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '헥터 役 | 견민성<br>어윈 役 | 박정복<br>린톳 役 | 윤진성<br>교장 役 | 김수환<br>데이킨 役 | 최정우<br>포스너 役 | 안지환<br>스크립스 役 | 송광일<br>럿지 役 | 김주헌<br>락우드 役 | 차현성<br>악타 役 | 신은호<br>팀스 役 | 민현기<br>크라우더 役 | 김보근',
					start: '2026-06-03 18:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">첫 공연(프리뷰)</p>갈릴레오 役 | 안재영<br>케플러 役 | 안지환<br>마리아 役 | 이상아',
					start: '2026-06-05 20:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '헥터 役 | 오대석<br>어윈 役 | 박정복<br>린톳 役 | 송희정<br>교장 役 | 김수환<br>데이킨 役 | 박은석<br>포스너 役 | 안지환<br>스크립스 役 | 진태화<br>럿지 役 | 김주헌<br>락우드 役 | 차현성<br>악타 役 | 신은호<br>팀스 役 | 민현기<br>크라우더 役 | 김보근',
					start: '2026-06-06 14:00',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '히스토리 보이즈',
					description: '<p class="event">마지막 공연</p>헥터 役 | 오대석<br>어윈 役 | 박정복<br>린톳 役 | 송희정<br>교장 役 | 김수환<br>데이킨 役 | 최정우<br>포스너 役 | 안지환<br>스크립스 役 | 송광일<br>럿지 役 | 김주헌<br>락우드 役 | 차현성<br>악타 役 | 신은호<br>팀스 役 | 민현기<br>크라우더 役 | 김보근',
					start: '2026-06-06 18:30',
					className: 'bg-beige',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">프리뷰</p>갈릴레오 役 | 박민성<br>케플러 役 | 안지환<br>마리아 役 | 이상아',
					start: '2026-06-07 15:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">프리뷰</p>갈릴레오 役 | 김지철<br>케플러 役 | 안지환<br>마리아 役 | 유낙원',
					start: '2026-06-09 20:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '갈릴레오 役 | 박민성<br>케플러 役 | 안지환<br>마리아 役 | 이상아',
					start: '2026-06-13 18:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '갈릴레오 役 | 안재영<br>케플러 役 | 안지환<br>마리아 役 | 유낙원',
					start: '2026-06-14 18:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">커튼콜 위크</p>갈릴레오 役 | 김지철<br>케플러 役 | 안지환<br>마리아 役 | 유낙원',
					start: '2026-06-19 20:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">커튼콜 위크</p>갈릴레오 役 | 박민성<br>케플러 役 | 안지환<br>마리아 役 | 유낙원',
					start: '2026-06-21 15:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">셀카 포토카드 증정 </p>갈릴레오 役 | 김지철<br>케플러 役 | 안지환<br>마리아 役 | 이상아',
					start: '2026-06-23 20:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">셀카 포토카드 증정 </p>갈릴레오 役 | 안재영<br>케플러 役 | 안지환<br>마리아 役 | 이상아',
					start: '2026-06-27 15:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">셀카 포토카드 증정 </p>갈릴레오 役 | 안재영<br>케플러 役 | 안지환<br>마리아 役 | 유낙원',
					start: '2026-06-28 18:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">스페셜 커튼콜 : M4. 기억을 넘어</p>갈릴레오 役 | 김지철<br>케플러 役 | 안지환<br>마리아 役 | 이상아',
					start: '2026-07-01 20:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">스페셜 커튼콜 : M3. 살아나</p>갈릴레오 役 | 박민성<br>케플러 役 | 안지환<br>마리아 役 | 이상아',
					start: '2026-07-03 20:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">스페셜 커튼콜 : M13. 돌아갈 수 없어</p>갈릴레오 役 | 안재영<br>케플러 役 | 안지환<br>마리아 役 | 이상아',
					start: '2026-07-05 18:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">공연 사진 엽서 증정</p>갈릴레오 役 | 김지철<br>케플러 役 | 안지환<br>마리아 役 | 유낙원',
					start: '2026-07-10 20:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">폴라로이드 증정</p>갈릴레오 役 | 안재영<br>케플러 役 | 안지환<br>마리아 役 | 유낙원',
					start: '2026-07-12 15:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">하이파이브회</p>갈릴레오 役 | 박민성<br>케플러 役 | 안지환<br>마리아 役 | 이상아',
					start: '2026-07-15 20:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">커튼콜 위크</p>갈릴레오 役 | 김지철<br>케플러 役 | 안지환<br>마리아 役 | 유낙원',
					start: '2026-07-17 18:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">커튼콜 위크</p>갈릴레오 役 | 박민성<br>케플러 役 | 안지환<br>마리아 役 | 유낙원',
					start: '2026-07-19 15:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">커튼콜 위크</p>갈릴레오 役 | 박민성<br>케플러 役 | 안지환<br>마리아 役 | 이상아',
					start: '2026-07-22 20:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">커튼콜 위크</p>갈릴레오 役 | 김지철<br>케플러 役 | 안지환<br>마리아 役 | 유낙원',
					start: '2026-07-24 20:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '🎉생일',
					description: '안지환 배우님 생일🥳',
					start: '2026-07-25',
					className: 'bg-white',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">커튼콜 위크</p>갈릴레오 役 | 김지철<br>케플러 役 | 안지환<br>마리아 役 | 이상아',
					start: '2026-07-25 18:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">관객과의 대화 with 우주먼지</p>갈릴레오 役 | 안재영<br>케플러 役 | 안지환<br>마리아 役 | 유낙원',
					start: '2026-07-29 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">스페셜 커튼콜 : M12. 난 떠나</p>갈릴레오 役 | 안재영<br>케플러 役 | 안지환<br>마리아 役 | 이상아',
					start: '2026-07-31 20:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">스페셜 커튼콜 : M7. 시데레우스 눈치우스</p>갈릴레오 役 | 김지철<br>케플러 役 | 안지환<br>마리아 役 | 유낙원',
					start: '2026-08-01 18:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">스페셜 커튼콜 : M11. 얼룩</p>갈릴레오 役 | 박민성<br>케플러 役 | 안지환<br>마리아 役 | 이상아',
					start: '2026-08-04 20:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">혜화로운공연생활 전관</p>갈릴레오 役 | 안재영<br>케플러 役 | 안지환<br>마리아 役 | 유낙원',
					start: '2026-08-06 20:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">공연 사진 엽서 증정</p>갈릴레오 役 | 김지철<br>케플러 役 | 안지환<br>마리아 役 | 유낙원',
					start: '2026-08-09 15:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">공연 사진 엽서 증정</p>갈릴레오 役 | 박민성<br>케플러 役 | 안지환<br>마리아 役 | 유낙원',
					start: '2026-08-12 20:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">폴라로이드 증정</p>갈릴레오 役 | 김지철<br>케플러 役 | 안지환<br>마리아 役 | 이상아',
					start: '2026-08-13 20:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">셀카 포토카드 증정</p>갈릴레오 役 | 김지철<br>케플러 役 | 안지환<br>마리아 役 | 유낙원',
					start: '2026-08-16 15:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">셀카 포토카드 증정</p>갈릴레오 役 | 안재영<br>케플러 役 | 안지환<br>마리아 役 | 유낙원',
					start: '2026-08-16 18:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">피쳐링 데이 전관</p>갈릴레오 役 | 박민성<br>케플러 役 | 안지환<br>마리아 役 | 이상아',
					start: '2026-08-19 20:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">셀카 포토카드 증정</p>갈릴레오 役 | 김지철<br>케플러 役 | 안지환<br>마리아 役 | 유낙원',
					start: '2026-08-22 15:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">셀카 포토카드 증정</p>갈릴레오 役 | 박민성<br>케플러 役 | 안지환<br>마리아 役 | 이상아',
					start: '2026-08-23 18:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">굿바이 메시지 증정</p>갈릴레오 役 | 안재영<br>케플러 役 | 안지환<br>마리아 役 | 유낙원',
					start: '2026-08-26 20:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">굿바이 메시지 증정</p>갈릴레오 役 | 박민성<br>케플러 役 | 안지환<br>마리아 役 | 유낙원',
					start: '2026-08-27 20:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '시데레우스',
					description: '<p class="event">마지막 공연(무대 인사), 굿바이 메시지 증정</p>갈릴레오 役 | 안재영<br>케플러 役 | 안지환<br>마리아 役 | 이상아',
					start: '2026-08-30 18:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">첫 공연 무대인사(프리뷰), 쿠폰팩 증정</p>맥스 役 | 임태현<br>스티비 役 | 안지환',
					start: '2026-09-01 20:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">첫 공연 무대인사(프리뷰), 쿠폰팩 증정</p>맥스 役 | 홍성원<br>스티비 役 | 안지환',
					start: '2026-09-04 20:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">쿠폰팩 증정</p>맥스 役 | 임태현<br>스티비 役 | 안지환',
					start: '2026-09-05 15:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">쿠폰팩 증정</p>맥스 役 | 임태현<br>스티비 役 | 안지환',
					start: '2026-09-10 20:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">쿠폰팩 증정</p>맥스 役 | 허영손<br>스티비 役 | 안지환',
					start: '2026-09-11 20:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">쿠폰팩 증정</p>맥스 役 | 홍성원<br>스티비 役 | 안지환',
					start: '2026-09-12 18:30',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">커튼콜 데이, 네컷 사진 증정</p>맥스 役 | 허영손<br>스티비 役 | 안지환',
					start: '2026-09-16 20:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">커튼콜 데이, 네컷 사진 증정</p>맥스 役 | 홍성원<br>스티비 役 | 안지환',
					start: '2026-09-19 15:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">커튼콜 데이, 네컷 사진 증정</p>맥스 役 | 임태현<br>스티비 役 | 안지환',
					start: '2026-09-19 18:30',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">더블 적립, 엽서 증정</p>맥스 役 | 임태현<br>스티비 役 | 안지환',
					start: '2026-09-25 15:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">더블 적립, 엽서 증정</p>맥스 役 | 홍성원<br>스티비 役 | 안지환',
					start: '2026-09-27 15:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">포토카드 증정, 스페셜 커튼콜(디스코 파티 설명하기: 맥스의 마지막 기회)</p>맥스 役 | 임태현<br>스티비 役 | 안지환',
					start: '2026-09-30 20:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">포토카드 증정, 스페셜 커튼콜(맥스와 릴 코자의 랩 배틀)</p>맥스 役 | 임태현<br>스티비 役 | 안지환',
					start: '2026-10-02 16:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">포토카드 증정, 스페셜 커튼콜(실라와 마초맨 랜디 새비지 스티커북)</p>맥스 役 | 임태현<br>스티비 役 | 안지환',
					start: '2026-10-03 15:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '<p class="event">첫 공연(프리뷰), 미래탐사 꾸러미 증정</p>노인 남원 役 | 오의식<br>선희 役 | 김지현<br>청년 남원 役 | 안지환<br>정분 役 | 나하나',
					start: '2026-10-06 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">전관</p>맥스 役 | 허영손<br>스티비 役 | 안지환',
					start: '2026-10-07 20:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '<p class="event">미래탐사 꾸러미 증정(프리뷰)</p>노인 남원 役 | 이형훈<br>선희 役 | 배해선<br>청년 남원 役 | 안지환<br>정분 役 | 박슬기',
					start: '2026-10-09 14:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '<p class="event">미래탐사 꾸러미 증정(프리뷰)</p>노인 남원 役 | 이형훈<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 박슬기',
					start: '2026-10-10 19:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">디스코 파티</p>맥스 役 | 임태현<br>스티비 役 | 안지환',
					start: '2026-10-11 15:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">디스코 파티</p>맥스 役 | 임태현<br>스티비 役 | 안지환',
					start: '2026-10-11 18:30',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '<p class="event">럭키드로우, 커튼콜 위크</p>노인 남원 役 | 이희준<br>선희 役 | 김지현<br>청년 남원 役 | 안지환<br>정분 役 | 이수빈',
					start: '2026-10-14 15:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '<p class="event">럭키드로우, 커튼콜 위크</p>노인 남원 役 | 안재욱<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 홍지희',
					start: '2026-10-15 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">페어 폴라로이드 증정</p>맥스 役 | 임태현<br>스티비 役 | 안지환',
					start: '2026-10-16 16:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '<p class="event">럭키드로우, 커튼콜 위크</p>노인 남원 役 | 오의식<br>선희 役 | 김지현<br>청년 남원 役 | 안지환<br>정분 役 | 박슬기',
					start: '2026-10-17 19:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">페어 폴라로이드 증정, 관객과의 대화</p>맥스 役 | 홍성원<br>스티비 役 | 안지환',
					start: '2026-10-18 18:30',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '<p class="event">전관</p>노인 남원 役 | 오의식<br>선희 役 | 김지현<br>청년 남원 役 | 안지환<br>정분 役 | 나하나',
					start: '2026-10-20 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">페어 폴라로이드 증정</p>맥스 役 | 허영손<br>스티비 役 | 안지환',
					start: '2026-10-21 20:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '<p class="event">스페셜 커튼콜 데이(M2. 세상은 변해가)</p>노인 남원 役 | 안재욱<br>선희 役 | 김지현<br>청년 남원 役 | 안지환<br>정분 役 | 홍지희',
					start: '2026-10-23 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">페어 폴라로이드 증정</p>맥스 役 | 홍성원<br>스티비 役 | 안지환',
					start: '2026-10-24 15:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '<p class="event">스페셜 커튼콜 데이(M5. 정분아)</p>노인 남원 役 | 이형훈<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 나하나',
					start: '2026-10-25 18:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 이희준<br>선희 役 | 배해선<br>청년 남원 役 | 안지환<br>정분 役 | 박슬기',
					start: '2026-10-29 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">스페셜 커튼콜(실라와 마초맨 랜디 새비지 스티커북)</p>맥스 役 | 임태현<br>스티비 役 | 안지환',
					start: '2026-10-30 16:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 안재욱<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 홍지희',
					start: '2026-10-31 15:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 오의식<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 박슬기',
					start: '2026-10-31 19:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">스페셜 커튼콜(맥스와 릴 코자의 랩 배틀)</p>맥스 役 | 허영손<br>스티비 役 | 안지환',
					start: '2026-11-01 20:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '<p class="event">커튼콜 데이</p>노인 남원 役 | 오의식<br>선희 役 | 김지현<br>청년 남원 役 | 안지환<br>정분 役 | 나하나',
					start: '2026-11-03 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">사인회</p>맥스 役 | 홍성원<br>스티비 役 | 안지환',
					start: '2026-11-04 20:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '<p class="event">커튼콜 데이</p>노인 남원 役 | 오의식<br>선희 役 | 김지현<br>청년 남원 役 | 안지환<br>정분 役 | 나하나',
					start: '2026-11-05 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">오렌지드로우 위크</p>맥스 役 | 홍성원<br>스티비 役 | 안지환',
					start: '2026-11-06 16:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '<p class="event">커튼콜 데이</p>노인 남원 役 | 안재욱<br>선희 役 | 김지현<br>청년 남원 役 | 안지환<br>정분 役 | 이수빈',
					start: '2026-11-07 19:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">오렌지드로우 위크</p>맥스 役 | 허영손<br>스티비 役 | 안지환',
					start: '2026-11-08 18:30',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '<p class="event">스페셜 티켓 증정</p>노인 남원 役 | 오의식<br>선희 役 | 김지현<br>청년 남원 役 | 안지환<br>정분 役 | 이수빈',
					start: '2026-11-10 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">커튼콜 위크+더블적립</p>맥스 役 | 임태현<br>스티비 役 | 안지환',
					start: '2026-11-12 20:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '<p class="event">스페셜 티켓 증정</p>노인 남원 役 | 안재욱<br>선희 役 | 김지현<br>청년 남원 役 | 안지환<br>정분 役 | 홍지희',
					start: '2026-11-13 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">커튼콜 위크+더블적립</p>맥스 役 | 허영손<br>스티비 役 | 안지환',
					start: '2026-11-14 15:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">커튼콜 위크+더블적립</p>맥스 役 | 허영손<br>스티비 役 | 안지환',
					start: '2026-11-14 18:30',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '<p class="event">스페셜 티켓 증정</p>노인 남원 役 | 안재욱<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 홍지희',
					start: '2026-11-15 18:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '<p class="event">스페셜 커튼콜 데이(M12.컵케이크)</p>노인 남원 役 | 오의식<br>선희 役 | 김지현<br>청년 남원 役 | 안지환<br>정분 役 | 박슬기',
					start: '2026-11-17 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '<p class="event">스페셜 커튼콜 데이(M10.여행)</p>노인 남원 役 | 이희준<br>선희 役 | 배해선<br>청년 남원 役 | 안지환<br>정분 役 | 홍지희',
					start: '2026-11-18 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">럭키드로우</p>맥스 役 | 임태현<br>스티비 役 | 안지환',
					start: '2026-11-20 16:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">럭키드로우</p>맥스 役 | 허영손<br>스티비 役 | 안지환',
					start: '2026-11-20 20:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">럭키드로우</p>맥스 役 | 홍성원<br>스티비 役 | 안지환',
					start: '2026-11-21 18:30',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '<p class="event">스페셜 커튼콜 데이(M10.여행)</p>노인 남원 役 | 안재욱<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 이수빈',
					start: '2026-11-22 18:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">사인회</p>맥스 役 | 임태현<br>스티비 役 | 안지환',
					start: '2026-11-24 20:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 이희준<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 홍지희',
					start: '2026-11-25 15:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '충주 THE NEXT SHOW II [탄금풍류 - 우륵의 길 2]',
					description: '특별출연',
					start: '2026-11-26 15:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '충주 THE NEXT SHOW II [탄금풍류 - 우륵의 길 2]',
					description: '특별출연',
					start: '2026-11-26 19:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">럭키드로우</p>맥스 役 | 홍성원<br>스티비 役 | 안지환',
					start: '2026-11-27 16:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">럭키드로우</p>맥스 役 | 임태현<br>스티비 役 | 안지환',
					start: '2026-11-27 20:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 오의식<br>선희 役 | 배해선<br>청년 남원 役 | 안지환<br>정분 役 | 이수빈',
					start: '2026-11-28 15:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 이희준<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 박슬기',
					start: '2026-11-29 18:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 이희준<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 이수빈',
					start: '2026-12-01 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 이희준<br>선희 役 | 배해선<br>청년 남원 役 | 안지환<br>정분 役 | 홍지희',
					start: '2026-12-02 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">굿바이 포토카드 증정</p>맥스 役 | 홍성원<br>스티비 役 | 안지환',
					start: '2026-12-03 16:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">굿바이 포토카드 증정</p>맥스 役 | 임태현<br>스티비 役 | 안지환',
					start: '2026-12-04 16:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: 'VL',
					description: '<p class="event">마지막 공연(무대인사)</p>맥스 役 | 임태현<br>스티비 役 | 안지환',
					start: '2026-12-05 15:00',
					className: 'bg-yellow',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 오의식<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 박슬기',
					start: '2026-12-06 14:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 안재욱<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 홍지희',
					start: '2026-12-06 18:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 이희준<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 홍지희',
					start: '2026-12-08 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 이희준<br>선희 役 | 배해선<br>청년 남원 役 | 안지환<br>정분 役 | 이수빈',
					start: '2026-12-09 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '🎉데뷔 11주년',
					description: '안지환 배우님 데뷔 11주년🥳',
					start: '2026-12-11',
					className: 'bg-white',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 이형훈<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 이수빈',
					start: '2026-12-12 15:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 안재욱<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 이수빈',
					start: '2026-12-12 19:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 오의식<br>선희 役 | 김지현<br>청년 남원 役 | 안지환<br>정분 役 | 박슬기',
					start: '2026-12-13 18:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 안재욱<br>선희 役 | 배해선<br>청년 남원 役 | 안지환<br>정분 役 | 홍지희',
					start: '2026-12-15 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 이희준<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 이수빈',
					start: '2026-12-16 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 이형훈<br>선희 役 | 배해선<br>청년 남원 役 | 안지환<br>정분 役 | 박슬기',
					start: '2026-12-18 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 안재욱<br>선희 役 | 배해선<br>청년 남원 役 | 안지환<br>정분 役 | 박슬기',
					start: '2026-12-20 14:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 오의식<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 이수빈',
					start: '2026-12-20 18:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '<p class="event">첫 공연(프리뷰)</p>리플리',
					description: '박재이 役 | 안지환<br>강우영 役 | 한상훈',
					start: '2026-12-23 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 이형훈<br>선희 役 | 김지현<br>청년 남원 役 | 안지환<br>정분 役 | 홍지희',
					start: '2026-12-24 15:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 오의식<br>선희 役 | 김지현<br>청년 남원 役 | 안지환<br>정분 役 | 홍지희',
					start: '2026-12-24 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 안재욱<br>선희 役 | 배해선<br>청년 남원 役 | 안지환<br>정분 役 | 박슬기',
					start: '2026-12-25 18:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '<p class="event">프리뷰</p>리플리',
					description: '박재이 役 | 안지환<br>강우영 役 | 황휘',
					start: '2026-12-26 15:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 오의식<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 박슬기',
					start: '2026-12-27 18:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 이희준<br>선희 役 | 윤공주<br>청년 남원 役 | 안지환<br>정분 役 | 홍지희',
					start: '2026-12-29 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 이희준<br>선희 役 | 김지현<br>청년 남원 役 | 안지환<br>정분 役 | 이수빈',
					start: '2026-12-30 19:30',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '리플리',
					description: '박재이 役 | 안지환<br>강우영 役 | 한상훈',
					start: '2026-12-31 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 안재욱<br>선희 役 | 배해선<br>청년 남원 役 | 안지환<br>정분 役 | 홍지희',
					start: '2027-01-01 18:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '렛미플라이',
					description: '노인 남원 役 | 이희준<br>선희 役 | 배해선<br>청년 남원 役 | 안지환<br>정분 役 | 박슬기',
					start: '2027-01-02 19:00',
					className: 'bg-blue',
					allDay: false
				},
				{
					title: '리플리',
					description: '박재이 役 | 안지환<br>강우영 役 | 김수호',
					start: '2027-01-03 18:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '리플리',
					description: '박재이 役 | 안지환<br>강우영 役 | 황휘',
					start: '2027-01-06 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '리플리',
					description: '박재이 役 | 안지환<br>강우영 役 | 황휘',
					start: '2027-01-09 19:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '리플리',
					description: '박재이 役 | 안지환<br>강우영 役 | 한상훈',
					start: '2027-01-10 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '리플리',
					description: '박재이 役 | 안지환<br>강우영 役 | 김수호',
					start: '2027-01-15 20:00',
					className: 'bg-gray',
					allDay: false
				},
				{
					title: '리플리',
					description: '박재이 役 | 안지환<br>강우영 役 | 김수호',
					start: '2027-01-17 18:00',
					className: 'bg-gray',
					allDay: false
				}
			],
			eventClick: function(event, jsEvent, view) {
			        jQuery('.event-icon').html("<i class='fa fa-"+event.icon+"'></i>");
					jQuery('.event-title').html(event.title);
					jQuery('.event-body').html(event.description);
					jQuery('.event-date').html(event.start._i);
					jQuery('#modal-view-event').modal();
			},
		})
	});  
})(jQuery);