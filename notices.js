/**
 * 사이트 접속 시 뜨는 공지사항 팝업 데이터
 * ------------------------------------------------------------------------
 * 이 파일은 공지사항.xlsx 에서 extract_notices.py 스크립트로 자동 생성됩니다.
 * 직접 이 파일을 수정하지 말고, 엑셀에서 수정한 뒤 auto_update 를 실행하세요.
 *
 *   id         : 고유 값
 *   team       : 작성 팀/구분 이름 - 카드에 태그로 표시됨
 *   level      : "info"(파랑) | "warning"(주황) | "danger"(빨강)
 *   title      : 공지 제목
 *   body       : 공지 내용 (줄바꿈 \n, 굵게 <b>...</b>)
 *   image      : (선택) 이미지 경로
 *   startDate  : (선택) "YYYY-MM-DD"
 *   endDate    : (선택) "YYYY-MM-DD"
 *   pinned     : true 면 항상 상단 고정
 *
 * 원본: C:\Users\jinhong\Desktop\jmp-platform\데이터관리\알림창\공지사항.xlsx
 * 생성 시각: 2026-12-03 10:08:29
 */
let SITE_NOTICES = [
   {
    id: "1",
    team: "관리자",
    level: "danger",
    title: "자료업데이트관련",
    body: "매일 10시에 자료가 업데이트 됩니다.",
    startDate: "",
    endDate: "",
    pinned: true
   },
   {
    id: "2",
    team: "관리자",
    level: "danger",
    title: "현장 지도 기능 업데이트",
    body: "지도 내 면적·길이 측정 및 지적도, 지번 검색 기능이 새롭게 업데이트되었습니다. 현장 업무에 활용해 보세요!",
    startDate: "",
    endDate: "2026-12-31",
    pinned: false
   },
   {
    id: "3",
    team: "관리자",
    level: "danger",
    title: "현장 지도 기능 업데이트",
    body: "위성지도나 항공사진 지도에서 계획선을 확인하실수 있습니다.",
    startDate: "",
    endDate: "2026-12-31",
    pinned: false
   },
   {
    id: "4",
    team: "관리자",
    level: "warning",
    title: "주요일정 관련 업데이트",
    body: "각 팀별 주요일정이 있으시면 미리 말씀해주세요~",
    startDate: "",
    endDate: "",
    pinned: false
   },
   {
    id: "5",
    team: "관리팀",
    level: "info",
    title: "Family Day 알림",
    image: "assets/notice/family_day.png",
    body: "자세한 내용은 이미지를 참고해주세요.",
    startDate: "",
    endDate: "2026-08-31",
    pinned: false
   },
   {
    id: "6",
    team: "관리팀",
    level: "info",
    title: "Family Day 알림",
    image: "assets/notice/family_day_202609.png",
    body: "자세한 내용은 이미지를 참고해주세요.",
    startDate: "2026-09-01",
    endDate: "2026-09-30",
    pinned: false
   },
   {
    id: "7",
    team: "관리팀",
    level: "info",
    title: "Family Day 알림",
    image: "assets/notice/family_day_202610.png",
    body: "자세한 내용은 이미지를 참고해주세요.",
    startDate: "2026-10-01",
    endDate: "2026-10-31",
    pinned: false
   },
   {
    id: "8",
    team: "관리팀",
    level: "info",
    title: "Family Day 알림",
    image: "assets/notice/family_day_202611.png",
    body: "자세한 내용은 이미지를 참고해주세요.",
    startDate: "2026-11-01",
    endDate: "2026-11-30",
    pinned: false
   },
   {
    id: "9",
    team: "관리팀",
    level: "info",
    title: "Family Day 알림",
    image: "assets/notice/family_day_202612.png",
    body: "자세한 내용은 이미지를 참고해주세요.",
    startDate: "2026-12-01",
    endDate: "2026-12-31",
    pinned: false
   },
   {
    id: "*   team       : 작성 팀/구분 이름 (예: \"안전관리팀\", \"품질관리팀\", \"현장사무소\") - 카드에 태그로 표시됨",
    team: "",
    level: "info",
    title: "",
    body: "지도 내 면적·길이 측정 및 지적도, 지번 검색 기능이 새롭게 업데이트되었습니다. 현장 업무에 활용해 보세요!",
    startDate: "",
    endDate: "",
    pinned: false
   }
];
