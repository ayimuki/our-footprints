# ChatGPT → Our Footprints (draft)

Use the import screen to copy the format prompt, then plan in ChatGPT and paste or upload the JSON. Validate and preview before adding a separate trip. No OpenAI API key is required. No live ChatGPT integration or direct account transfer is performed. New trips use existing snapshot sync; normalized per-trip sheet projection and shared LA engine are not yet implemented. Extended event fields are preserved on import but need rendering/edit support in the shared engine. Never put private itinerary data or credentials in this public repository.

## Format prompt

Our Footprints 가져오기용 JSON을 생성해 줘. 아래 규격을 그대로 사용하고 설명 없이 JSON 코드 블록 하나로 출력해. 실제 여행 계획에 없는 예약 완료, 좌표, 운영시간, 금액을 추측하지 말고 생략하거나 메모에 미확인이라고 적어. 날짜는 YYYY-MM-DD, 시간은 HH:MM. 일정/예약/준비물/실제 지출/추억만 작성하며 예산은 실제 지출로 넣지 말고 일정 메모에 남겨. 여행 이름, 국가, 대표 도시, 출발일, 귀국일 필수. timezone은 IANA 시간대. 예시 형식:
{
  "format": "our-footprints-trip",
  "version": 1,
  "trip": {
    "name": "고베 여행 예시",
    "country": "일본",
    "destination": "고베",
    "start": "2027-02-20",
    "end": "2027-02-23",
    "timezone": "Asia/Tokyo"
  },
  "dayTitles": {
    "2027-02-20": "고베 도착"
  },
  "entries": [
    {
      "kind": "event",
      "date": "2027-02-20",
      "time": "16:00",
      "name": "고베 하버랜드",
      "category": "관광",
      "reference": "Kobe Harborland, Kobe, Japan",
      "note": "방문 예정"
    },
    {
      "kind": "reservation",
      "date": "2027-02-20",
      "name": "숙소 예약 확인",
      "category": "숙소",
      "done": true
    },
    {
      "kind": "task",
      "name": "여권",
      "category": "서류"
    }
  ]
}
분류: event=관광,맛집,쇼핑,숙소,교통,공연,휴식,기타; task=서류,의류,전자기기,세면·건강,예약,기타; reservation=항공,숙소,교통,식당,투어·공연,기타; expense=식비,숙박,교통,쇼핑,관광,기타; memory=일기,사진,기타. event는 address,hours,website,transport,duration,latitude,longitude 선택 필드 사용 가능. website는 검증된 HTTPS 주소만. expense는 실제 지출 amount(숫자), currency(ISO 3글자). task에는 date 없음.
