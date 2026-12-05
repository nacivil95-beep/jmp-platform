/**
 * 안전/보건팀 유해위험작업 데이터 (날짜별)
 * 생성 스크립트: extract_safety.py
 * '데이터관리/안전팀' 폴더의 '유해위험작업_YYYYMMDD.xlsx' 파일들을 읽어 날짜별로 모읍니다.
 * 새로 추가되거나 수정된 파일만 다시 읽고, 그 외 과거 날짜는 이전 결과를 그대로 유지합니다.
 * 원본 엑셀에 있는 행 순서 그대로, 전부 표시합니다 (점검차수별로 여러 줄이어도 각각 별개 항목입니다).
 * 노출 항목: 작업일자, 업체명, 등급, 작업명, 작업장소, 작업상태 (그 외 항목은 원본에만 있고 여기엔 없음)
 */
let SAFETY_DATA = {
  "2026-07-31": [
    {
      "company": "토우산업(주)",
      "date": "2026-07-31",
      "grade": "일상A",
      "location": "BL.2,5,13, 중로(집)3-14",
      "status": "작업승인",
      "work_name": "법면정리, 가도개설, 소할, 침사지설치, 단부 소단다이크설치"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-07-31",
      "grade": "일상A",
      "location": "BL.2,5,13, 중로(집)3-14",
      "status": "작업승인",
      "work_name": "법면정리, 가도개설, 소할, 침사지설치, 단부 소단다이크설치"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-07-31",
      "grade": "일상A",
      "location": "BL.13",
      "status": "작업승인",
      "work_name": "침사지 설치  작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-07-31",
      "grade": "일상A",
      "location": "BL.13",
      "status": "작업승인",
      "work_name": "침사지 설치  작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-07-31",
      "grade": "일상A",
      "location": "5BL",
      "status": "작업승인",
      "work_name": "발파암 소할작업"
    }
  ],
  "2026-08-03": [
    {
      "company": "토우산업(주)",
      "date": "2026-08-04",
      "grade": "일상",
      "location": "BL.2,5,중로(집)3-14",
      "status": "작업승인",
      "work_name": "법면정리, 소할"
    }
  ],
  "2026-08-11": [
    {
      "company": "토우산업(주)",
      "date": "2026-08-12",
      "grade": "일상",
      "location": "BL.2,5,중로(집)3-14",
      "status": "작업승인",
      "work_name": "법면정리, 소할"
    }
  ],
  "2026-08-13": [
    {
      "company": "토우산업(주)",
      "date": "2026-08-13",
      "grade": "일상",
      "location": "BL.2,5,중로(집)3-14",
      "status": "작업승인",
      "work_name": "법면정리, 소할"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-13",
      "grade": "일상",
      "location": "BL03,05",
      "status": "작업승인",
      "work_name": "나무 집목 및 임목폐기물 운반"
    }
  ],
  "2026-08-14": [
    {
      "company": "토우산업(주)",
      "date": "2026-08-14",
      "grade": "일상",
      "location": "BL.2,5,중로(집)3-14",
      "status": "작업승인",
      "work_name": "법면정리, 소할"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-14",
      "grade": "일상",
      "location": "BL03,05",
      "status": "작업승인",
      "work_name": "나무 집목 및 임목폐기물 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-14",
      "grade": "일상A",
      "location": "BL.22 / BL.24",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    }
  ],
  "2026-08-19": [
    {
      "company": "토우산업(주)",
      "date": "2026-08-19",
      "grade": "일상A",
      "location": "BL.2,5,13,22,중로(집)3-14",
      "status": "작업승인",
      "work_name": "법면정리, 소할, 작업로 정지(성토)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-19",
      "grade": "일상",
      "location": "BL03,05",
      "status": "작업승인",
      "work_name": "나무 집목 및 임목폐기물 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-19",
      "grade": "일상A",
      "location": "BL.22 / BL.24",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-19",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    }
  ],
  "2026-08-20": [
    {
      "company": "토우산업(주)",
      "date": "2026-08-20",
      "grade": "일상",
      "location": "BL.2,5,13,22,중로(집)3-14",
      "status": "작업승인",
      "work_name": "법면정리, 소할"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-20",
      "grade": "일상",
      "location": "BL03,05",
      "status": "작업승인",
      "work_name": "나무 집목 및 임목폐기물 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-20",
      "grade": "일상A",
      "location": "BL.22 / BL.24",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-20",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    }
  ],
  "2026-08-21": [
    {
      "company": "토우산업(주)",
      "date": "2026-08-21",
      "grade": "일상",
      "location": "BL.2,중로(집)3-14,중로(집)3-14",
      "status": "작업승인",
      "work_name": "법면정리, 소할"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-21",
      "grade": "일상",
      "location": "BL03,05",
      "status": "작업승인",
      "work_name": "나무 집목 및 임목폐기물 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-21",
      "grade": "일상A",
      "location": "BL.22 / BL.24",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-21",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-21",
      "grade": "일상A",
      "location": "BL.12",
      "status": "작업승인",
      "work_name": "임시 침사지 안전난간대 설치"
    }
  ],
  "2026-08-24": [
    {
      "company": "토우산업(주)",
      "date": "2026-08-24",
      "grade": "일상",
      "location": "중로(집)3-16,BL.2,13",
      "status": "작업승인",
      "work_name": "법면정리, 침사지 가배수로 터파기"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-24",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-24",
      "grade": "일상A",
      "location": "BL.22 / BL.24",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-24",
      "grade": "일상A",
      "location": "BL.12 , 사면부",
      "status": "작업승인",
      "work_name": "임시 침사지 안전난간대 설치 및 사면정리작업"
    }
  ],
  "2026-08-25": [
    {
      "company": "토우산업(주)",
      "date": "2026-08-25",
      "grade": "일상",
      "location": "중로(집)3-16,BL.2,13",
      "status": "작업승인",
      "work_name": "법면정리, 가배수로 터파기"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-25",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-25",
      "grade": "일상A",
      "location": "BL.22 / BL.24",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-25",
      "grade": "일상A",
      "location": "BL.12 , 사면부",
      "status": "작업승인",
      "work_name": "임시 침사지 안전난간대 설치 및 사면정리작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-25",
      "grade": "일상",
      "location": "기존하천",
      "status": "작업승인",
      "work_name": "하천 준설및가배수로 작업"
    }
  ],
  "2026-08-26": [
    {
      "company": "토우산업(주)",
      "date": "2026-08-26",
      "grade": "일상",
      "location": "중로(집)3-16,BL.2",
      "status": "작업승인",
      "work_name": "법면정리, 배수로정비"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-26",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-26",
      "grade": "일상A",
      "location": "BL.22 / BL.24",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-26",
      "grade": "일상A",
      "location": "BL.12 , 사면부",
      "status": "작업승인",
      "work_name": "임시 침사지 안전난간대 설치 및 사면정리작업"
    }
  ],
  "2026-08-27": [
    {
      "company": "토우산업(주)",
      "date": "2026-08-27",
      "grade": "일상",
      "location": "중로(집)3-16,BL.2",
      "status": "작업승인",
      "work_name": "법면정리, 표토제거"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-27",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-27",
      "grade": "일상A",
      "location": "BL.22 / BL.24",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-27",
      "grade": "일상A",
      "location": "BL.12 , 사면부",
      "status": "작업승인",
      "work_name": "임시 침사지 안전난간대 설치 및 사면정리작업"
    }
  ],
  "2026-08-28": [
    {
      "company": "토우산업(주)",
      "date": "2026-08-28",
      "grade": "일상",
      "location": "중로(집)3-16,BL.2",
      "status": "작업승인",
      "work_name": "법면정리, 표토제거"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-28",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-28",
      "grade": "일상A",
      "location": "BL.22 / BL.24",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-28",
      "grade": "일상A",
      "location": "BL.12 , 사면부",
      "status": "작업승인",
      "work_name": "임시 침사지 안전난간대 설치 및 사면정리작업"
    }
  ],
  "2026-08-31": [
    {
      "company": "토우산업(주)",
      "date": "2026-08-31",
      "grade": "일상",
      "location": "중로(집)3-16,BL.2",
      "status": "작업승인",
      "work_name": "법면정리, 표토제거"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-31",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업 취소",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-31",
      "grade": "일상A",
      "location": "BL.22 / BL.24",
      "status": "작업 취소",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-08-31",
      "grade": "일상A",
      "location": "BL.12 , 사면부",
      "status": "작업 취소",
      "work_name": "임시 침사지 안전난간대 설치 및 사면정리작업"
    }
  ],
  "2026-09-01": [
    {
      "company": "토우산업(주)",
      "date": "2026-09-01",
      "grade": "일상",
      "location": "중로(집)3-16,BL.2",
      "status": "작업승인",
      "work_name": "법면정리, 표토제거"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-01",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-01",
      "grade": "일상A",
      "location": "BL.22 / BL.24",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    }
  ],
  "2026-09-02": [
    {
      "company": "토우산업(주)",
      "date": "2026-09-02",
      "grade": "일상",
      "location": "중로(집)3-16,BL.2",
      "status": "작업승인",
      "work_name": "법면정리, 표토제거"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-02",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-02",
      "grade": "일상A",
      "location": "BL.22 / BL.24",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-02",
      "grade": "일상",
      "location": "기존하천",
      "status": "작업승인",
      "work_name": "하천 준설 및 가배수로 작업"
    }
  ],
  "2026-09-03": [
    {
      "company": "토우산업(주)",
      "date": "2026-09-03",
      "grade": "일상",
      "location": "중로(집)3-16,BL.2,5,6,13",
      "status": "작업승인",
      "work_name": "법면정리, 표토제거, 가도정지"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-03",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-03",
      "grade": "일상A",
      "location": "BL.22 / BL.24",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-03",
      "grade": "일상",
      "location": "BL.01",
      "status": "작업승인",
      "work_name": "현장 환경 청소 및 자재정리"
    }
  ],
  "2026-09-04": [
    {
      "company": "토우산업(주)",
      "date": "2026-09-04",
      "grade": "일상",
      "location": "중로(집)3-16,BL.2,5,6,13",
      "status": "작업승인",
      "work_name": "법면정리, 표토제거, 가설도로정지"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-04",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-04",
      "grade": "일상A",
      "location": "BL.22 / BL.24",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-04",
      "grade": "일상",
      "location": "BL01",
      "status": "작업승인",
      "work_name": "기존가옥 정리정돈 작업"
    }
  ],
  "2026-09-07": [
    {
      "company": "토우산업(주)",
      "date": "2026-09-07",
      "grade": "일상A",
      "location": "중로(집)3-16,BL.6,10,22,23",
      "status": "작업승인",
      "work_name": "법면정리, 흙깍기 및 흙쌓기, 운반, 벌개제근, 가도정지"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-07",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-07",
      "grade": "일상A",
      "location": "BL.22 / BL.24",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-07",
      "grade": "일상",
      "location": "BL01",
      "status": "작업승인",
      "work_name": "기존가옥 정리정돈 작업"
    }
  ],
  "2026-09-08": [
    {
      "company": "토우산업(주)",
      "date": "2026-09-08",
      "grade": "일상A",
      "location": "중로(집)3-16,BL.5,6,10,22,23",
      "status": "작업승인",
      "work_name": "법면정리, 흙깍기 및 흙쌓기, 운반, 벌개제근, 표토제거,가도정지"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-09-08",
      "grade": "일상",
      "location": "BL.22~24",
      "status": "작업승인",
      "work_name": "기존도로 사면 정리정돈 작업 및 무근콘크리트깨기"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-08",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-08",
      "grade": "일상A",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-08",
      "grade": "일상",
      "location": "BL.01",
      "status": "작업승인",
      "work_name": "기존가옥 정리정돈 작업"
    }
  ],
  "2026-09-09": [
    {
      "company": "토우산업(주)",
      "date": "2026-09-09",
      "grade": "일상A",
      "location": "중로(집)3-16,BL.5,6,10,22,23",
      "status": "작업승인",
      "work_name": "법면정리, 흙깍기 및 흙쌓기, 운반, 벌개제근, 표토제거,가도개설"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-09-09",
      "grade": "일상",
      "location": "BL.22~24",
      "status": "작업승인",
      "work_name": "기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-09",
      "grade": "일상",
      "location": "BL.01",
      "status": "",
      "work_name": "기존가옥 정리정돈 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-09",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-09",
      "grade": "일상A",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-09",
      "grade": "일상",
      "location": "BL1",
      "status": "작업승인",
      "work_name": "기존가옥 정리작업"
    }
  ],
  "2026-09-10": [
    {
      "company": "토우산업(주)",
      "date": "2026-09-10",
      "grade": "일상A",
      "location": "중로(집)3-16,BL.5,6,10,22,23",
      "status": "작업승인",
      "work_name": "법면정리, 흙깍기 및 흙쌓기, 운반, 벌개제근, 표토제거,가도개설, 기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-10",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-10",
      "grade": "일상A",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-10",
      "grade": "일상",
      "location": "BL.13",
      "status": "작업승인",
      "work_name": "관정폐공 덮개 거푸집설치 및 레미콘타설"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-10",
      "grade": "중점",
      "location": "관정폐쇄작업구간",
      "status": "작업대기",
      "work_name": "이동식 크레인 작업"
    }
  ],
  "2026-09-11": [
    {
      "company": "토우산업(주)",
      "date": "2026-09-11",
      "grade": "일상A",
      "location": "중로(보)1-10,BL.2,5,6,10,22,23",
      "status": "작업승인",
      "work_name": "법면정리, 흙깍기 및 흙쌓기, 운반, 벌개제근, 표토제거,가도개설, 기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-11",
      "grade": "중점",
      "location": "전구간",
      "status": "작업대기",
      "work_name": "이동식 크레인 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-11",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-11",
      "grade": "일상A",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-11",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "관정 폐공  작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-11",
      "grade": "일상",
      "location": "BL.1",
      "status": "작업승인",
      "work_name": "기존가옥 정리정돈 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-11",
      "grade": "일상",
      "location": "기존하천",
      "status": "작업승인",
      "work_name": "하천 준설 및 가배수로 작업"
    }
  ],
  "2026-09-12": [
    {
      "company": "토우산업(주)",
      "date": "2026-09-12",
      "grade": "일상A",
      "location": "중로(보)1-10,BL.2,5,6,10,19,22,23,저류지,폐수처리장",
      "status": "작업승인",
      "work_name": "법면정리, 흙깍기,암깍기, 흙쌓기, 운반, 벌개제근, 표토제거,가도개설, 기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-12",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-12",
      "grade": "일상A",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-12",
      "grade": "일상",
      "location": "BL.1",
      "status": "작업승인",
      "work_name": "기존 가옥 정리정돈 작업"
    }
  ],
  "2026-09-14": [
    {
      "company": "토우산업(주)",
      "date": "2026-09-14",
      "grade": "일상A",
      "location": "중로(보)1-10,BL.2,5,6,10,19,22,23,저류지, 폐수처리장",
      "status": "작업승인",
      "work_name": "법면정리, 흙깍기,암깍기 및 흙쌓기, 운반, 벌개제근, 표토제거,가도개설, 기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-09-14",
      "grade": "일상A",
      "location": "중로(보)1-10,BL.2,5,6,10,19,22,23,저류지, 폐수처리장",
      "status": "작업승인",
      "work_name": "법면정리, 흙깍기,암깍기 및 흙쌓기, 운반, 벌개제근, 표토제거,가도개설, 기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-14",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-14",
      "grade": "일상A",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-14",
      "grade": "일상",
      "location": "BL.1",
      "status": "작업승인",
      "work_name": "기존 가옥 정리정돈 작업"
    }
  ],
  "2026-09-15": [
    {
      "company": "토우산업(주)",
      "date": "2026-09-15",
      "grade": "일상",
      "location": "중로(보)1-10,BL.2,5,6,10,19,22,23,저류지, 폐수처리장",
      "status": "작업승인",
      "work_name": "법면정리, 흙깍기,암깍기 및 흙쌓기, 운반, 벌개제근, 표토제거,가도개설, 기존구조물철거(무근콘크리트깨기,돌망태헐기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-15",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-15",
      "grade": "일상A",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-15",
      "grade": "일상",
      "location": "BL.1",
      "status": "작업승인",
      "work_name": "기존 가옥 정리정돈 작업"
    }
  ],
  "2026-09-16": [
    {
      "company": "토우산업(주)",
      "date": "2026-09-16",
      "grade": "일상",
      "location": "BL.2,5,6,9,10,12,13,17,19,22,23",
      "status": "작업승인",
      "work_name": "법면정리, 흙깍기,암깍기 및 흙쌓기, 운반, 벌개제근, 표토제거,가도개설, 기존구조물철거(무근콘크리트깨기,돌망태헐기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-09-16",
      "grade": "일상",
      "location": "BL.2,5,6,9,10,12,13,17,19,22,23",
      "status": "작업승인",
      "work_name": "법면정리, 흙깍기,암깍기 및 흙쌓기, 운반, 벌개제근, 표토제거,가도개설, 기존구조물철거(무근콘크리트깨기,돌망태헐기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-16",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-16",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-16",
      "grade": "일상A",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-16",
      "grade": "일상",
      "location": "BL.1",
      "status": "작업승인",
      "work_name": "기존 가옥 정리정돈 작업"
    }
  ],
  "2026-09-17": [
    {
      "company": "토우산업(주)",
      "date": "2026-09-17",
      "grade": "일상",
      "location": "중로(집)3-16,BL.2,5,6,9,12,13,17,19,25,폐수처리장",
      "status": "작업승인",
      "work_name": "법면정리, 흙깍기,암깍기 및 흙쌓기, 운반, 벌개제근, 표토제거,가도개설, 기존구조물철거(무근콘크리트깨기,돌망태헐기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-17",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-17",
      "grade": "일상A",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-17",
      "grade": "일상",
      "location": "BL.1",
      "status": "작업승인",
      "work_name": "기존 가옥 정리정돈 작업"
    }
  ],
  "2026-09-18": [
    {
      "company": "토우산업(주)",
      "date": "2026-09-18",
      "grade": "일상",
      "location": "폐기물매립장,BL.2,5,6,9,12,13,17,19,25,폐수처리장",
      "status": "작업승인",
      "work_name": "법면정리, 흙깍기,암깍기 및 흙쌓기, 운반, 벌개제근, 표토제거,가도개설, 기존구조물철거(무근콘크리트깨기,돌망태헐기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-18",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-18",
      "grade": "일상A",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-18",
      "grade": "일상",
      "location": "BL.1",
      "status": "작업승인",
      "work_name": "기존 가옥 정리정돈 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-18",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "기존 가옥 철거 및 콘크리트깨기"
    }
  ],
  "2026-09-19": [
    {
      "company": "토우산업(주)",
      "date": "2026-09-19",
      "grade": "일상",
      "location": "중로(집)3-16,BL.2,5,6,9,12,13,17,19,25,폐수처리장",
      "status": "작업승인",
      "work_name": "노체성토,법면정리, 흙깍기,암깍기 및 흙쌓기, 운반, 벌개제근, 표토제거,가도개설, 기존구조물철거(무근콘크리트깨기,돌망태헐기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-19",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-19",
      "grade": "일상A",
      "location": "BL.6",
      "status": "작업 취소",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-19",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "기존 가옥 철거 및 콘크리트깨기"
    }
  ],
  "2026-09-21": [
    {
      "company": "토우산업(주)",
      "date": "2026-09-21",
      "grade": "일상",
      "location": "중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,13,19,폐수처리장",
      "status": "작업승인",
      "work_name": "노체성토,법면정리, 흙깎기,암깎기 및 흑쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기,돌망태헐기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-21",
      "grade": "중점",
      "location": "전구간",
      "status": "작업대기",
      "work_name": "이동식 크레인 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-21",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-21",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-21",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "관정 폐공 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-21",
      "grade": "일상",
      "location": "BL.13",
      "status": "작업승인",
      "work_name": "사면 천막 해체작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-21",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "기존 가옥 철거 및 콘크리트깨기"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-21",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목집적 및 적재"
    }
  ],
  "2026-09-22": [
    {
      "company": "토우산업(주)",
      "date": "2026-09-22",
      "grade": "일상",
      "location": "중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,12,13,23",
      "status": "작업승인",
      "work_name": "노체성토,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기,돌망태헐기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-22",
      "grade": "중점",
      "location": "전구간",
      "status": "작업대기",
      "work_name": "이동식 크레인 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-22",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-22",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-22",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "관정 폐공 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-22",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "기존 가옥 철거 및 콘크리트깨기"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-22",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목집적 및 적재"
    }
  ],
  "2026-09-28": [
    {
      "company": "토우산업(주)",
      "date": "2026-09-28",
      "grade": "일상",
      "location": "중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,12,13,23",
      "status": "작업승인",
      "work_name": "노체성토,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기,돌망태헐기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-28",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-28",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-28",
      "grade": "일상",
      "location": "BL.13",
      "status": "작업 취소",
      "work_name": "관정폐공 거푸집 설치작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-28",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "기존 가옥 철거 및 콘크리트깨기"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-28",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적,적재 / 임목 및 제근 뿌리 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-28",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "현장 내 정리정돈 작업"
    }
  ],
  "2026-09-29": [
    {
      "company": "토우산업(주)",
      "date": "2026-09-29",
      "grade": "일상",
      "location": "중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,12,13,23",
      "status": "작업승인",
      "work_name": "노체성토,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기,돌망태헐기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-29",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-29",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-29",
      "grade": "일상",
      "location": "BL.13",
      "status": "작업승인",
      "work_name": "관정폐공 거푸집 설치작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-29",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "기존 가옥 철거 및 콘크리트깨기"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-29",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적,적재 / 임목 및 제근 뿌리 운반"
    }
  ],
  "2026-09-30": [
    {
      "company": "토우산업(주)",
      "date": "2026-09-30",
      "grade": "일상",
      "location": "중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,12,13,23",
      "status": "작업승인",
      "work_name": "노체성토,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기,돌망태헐기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-30",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-30",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-09-30",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적,적재 / 임목 운반"
    }
  ],
  "2026-10-01": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-01",
      "grade": "일상",
      "location": "중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기,돌망태헐기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-01",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-01",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-01",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적,적재 / 임목 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-01",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "기존 가옥 철거 및 콘크리트깨기"
    }
  ],
  "2026-10-02": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-02",
      "grade": "일상",
      "location": "중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기,돌망태헐기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-02",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-02",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업 취소",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-02",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "기존 가옥 / 비닐하우스 철거 및 콘크리트깨기"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-02",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적,적재 / 임목 운반"
    }
  ],
  "2026-10-05": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-05",
      "grade": "일상",
      "location": "중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기,돌망태헐기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-05",
      "grade": "일상",
      "location": "중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기,돌망태헐기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-05",
      "grade": "일상",
      "location": "중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기,돌망태헐기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-05",
      "grade": "일상",
      "location": "중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기,돌망태헐기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-05",
      "grade": "일상",
      "location": "중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기,돌망태헐기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-05",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-05",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-05",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-05",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-05",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "기존 가옥 / 비닐하우스 철거 및 콘크리트깨기"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-05",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적,적재 / 임목 운반"
    }
  ],
  "2026-10-06": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-06",
      "grade": "일상",
      "location": "중로(보)1-10,중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기,돌망태헐기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-06",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-06",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-06",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "기존 가옥 / 비닐하우스 철거 및 콘크리트깨기"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-06",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적,적재 / 임목 운반"
    }
  ],
  "2026-10-07": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-07",
      "grade": "일상",
      "location": "중로(보)1-10,중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-07",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-07",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-07",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-07",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "기존 가옥 / 비닐하우스 철거 및 콘크리트깨기"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-07",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적,적재 / 임목 운반"
    }
  ],
  "2026-10-08": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-08",
      "grade": "일상",
      "location": "중로(보)1-10,중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,12,13,23",
      "status": "작업승인",
      "work_name": "노체성토,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-08",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-08",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-08",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "기존 가옥 / 비닐하우스 철거 및 콘크리트깨기"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-08",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적,적재 / 임목 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-08",
      "grade": "일상",
      "location": "BL.5,13",
      "status": "작업승인",
      "work_name": "사면천막 해체 및 침사지 안전난간 해체 작업"
    }
  ],
  "2026-10-09": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-09",
      "grade": "일상",
      "location": "중로(보)1-10,중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,12,13,23",
      "status": "작업승인",
      "work_name": "노체성토,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-09",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-09",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-09",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적,적재 / 임목 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-09",
      "grade": "일상",
      "location": "BL.5,13",
      "status": "작업승인",
      "work_name": "사면천막 해체 및 침사지 안전난간 해체 작업"
    }
  ],
  "2026-10-10": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-10",
      "grade": "일상",
      "location": "중로(보)1-10,중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,10,12,13,23",
      "status": "작업승인",
      "work_name": "노체성토,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-10",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-10",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적,적재 / 임목 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-10",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "현장 내 정리정돈 작업"
    }
  ],
  "2026-10-12": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-12",
      "grade": "일상",
      "location": "중로(보)1-10,중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,10,12,13,23",
      "status": "작업승인",
      "work_name": "노체성토,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기),PCBOX터파기"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-12",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-12",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-12",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적,적재 / 임목 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-12",
      "grade": "일상",
      "location": "BL.5,13",
      "status": "작업승인",
      "work_name": "침사지 안전난간 해체 작업"
    }
  ],
  "2026-10-13": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-13",
      "grade": "일상",
      "location": "중로(보)1-10,중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,10,12,13,23",
      "status": "작업승인",
      "work_name": "노체성토,암노출,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기),PCBOX터파기"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-13",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업 취소",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-13",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업 취소",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-13",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업 취소",
      "work_name": "벌개제근 및 임목 집적,적재 / 임목 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-13",
      "grade": "일상",
      "location": "BL.5,13",
      "status": "작업 취소",
      "work_name": "침사지 안전난간 해체 작업"
    }
  ],
  "2026-10-14": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-14",
      "grade": "일상",
      "location": "중로(보)1-10,중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,10,12,13,23",
      "status": "작업승인",
      "work_name": "노체성토,암노출,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기),PCBOX터파기"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-14",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-14",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-14",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업 취소",
      "work_name": "벌개제근 및 임목 집적,적재 / 임목 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-14",
      "grade": "일상",
      "location": "BL.5,13",
      "status": "작업승인",
      "work_name": "침사지 안전난간 해체 작업"
    }
  ],
  "2026-10-15": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-15",
      "grade": "일상",
      "location": "중로(보)1-10,중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,10,12,13,23",
      "status": "작업승인",
      "work_name": "노체성토,암노출,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기),PCBOX터파기"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-15",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-15",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-15",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적,적재 / 임목 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-15",
      "grade": "일상",
      "location": "BL.5,13",
      "status": "작업승인",
      "work_name": "침사지 안전난간 해체 작업"
    }
  ],
  "2026-10-16": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-16",
      "grade": "일상",
      "location": "중로(보)1-10,중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,10,12,13,23",
      "status": "작업승인",
      "work_name": "노체성토,암노출,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기),PCBOX터파기"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-16",
      "grade": "일상",
      "location": "중로(보)1-10,중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,10,12,13,23",
      "status": "작업승인",
      "work_name": "노체성토,암노출,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기),PCBOX터파기"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-16",
      "grade": "일상",
      "location": "중로(보)1-10,중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,10,12,13,23",
      "status": "작업승인",
      "work_name": "노체성토,암노출,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기),PCBOX터파기"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-16",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-16",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-16",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-16",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-16",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적,적재 / 임목 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-16",
      "grade": "일상",
      "location": "BL.5,13",
      "status": "작업승인",
      "work_name": "침사지 안전난간 해체 작업"
    }
  ],
  "2026-10-17": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-17",
      "grade": "일상",
      "location": "중로(보)1-10,중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,10,12,13,23",
      "status": "작업 종료",
      "work_name": "노체성토,암노출,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기),PCBOX터파기"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-17",
      "grade": "일상",
      "location": "중로(보)1-10,중로(집)3-12, 중로(집)3-16,BL.2,5,6,9,10,12,13,23",
      "status": "작업 종료",
      "work_name": "노체성토,암노출,법면정리, 흙깎기,암깎기 및 흙쌓기,운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기),PCBOX터파기"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-17",
      "grade": "일상",
      "location": "현장 내 전구역",
      "status": "작업 종료",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-17",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업 취소",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-17",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업 종료",
      "work_name": "벌개제근 및 임목 집적,적재 / 임목 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-17",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업 종료",
      "work_name": "벌개제근 및 임목 집적,적재 / 임목 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-17",
      "grade": "일상",
      "location": "BL.5,13",
      "status": "작업 취소",
      "work_name": "침사지 안전난간 해체 작업"
    }
  ],
  "2026-10-19": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-19",
      "grade": "일상A",
      "location": "중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23",
      "status": "작업종료요청",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-19",
      "grade": "일상A",
      "location": "중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23",
      "status": "작업종료요청",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-19",
      "grade": "일상A",
      "location": "중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23",
      "status": "작업종료요청",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-19",
      "grade": "일상A",
      "location": "중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23",
      "status": "작업종료요청",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-19",
      "grade": "일상A",
      "location": "중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23",
      "status": "작업종료요청",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-19",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업종료요청",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-19",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업종료요청",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-19",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업종료요청",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-19",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업 종료",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-19",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업 종료",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-19",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업 종료",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-19",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업 종료",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-19",
      "grade": "일상A",
      "location": "BL.6",
      "status": "작업 취소",
      "work_name": "벌개제근 및 임목 집적, 적재/임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-19",
      "grade": "일상A",
      "location": "BL.5,13",
      "status": "작업 취소",
      "work_name": "침사지 안전난간 해체 작업"
    }
  ],
  "2026-10-20": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-20",
      "grade": "일상A",
      "location": "중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-20",
      "grade": "일상A",
      "location": "중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-20",
      "grade": "일상A",
      "location": "중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-20",
      "grade": "일상A",
      "location": "중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-20",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-20",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-20",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-20",
      "grade": "일상A",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적, 적재/임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-20",
      "grade": "일상",
      "location": "BL.9,13,중로(집)2-05",
      "status": "작업승인",
      "work_name": "발파암 노출 청소 작업"
    }
  ],
  "2026-10-21": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-21",
      "grade": "일상A",
      "location": "중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-21",
      "grade": "일상A",
      "location": "중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-21",
      "grade": "일상A",
      "location": "중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-21",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-21",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-21",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-21",
      "grade": "일상A",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적, 적재/임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-21",
      "grade": "일상",
      "location": "BL.9,13,중로(집)2-05",
      "status": "작업 취소",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-21",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-21",
      "grade": "일상",
      "location": "5BL",
      "status": "작업승인",
      "work_name": "천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-21",
      "grade": "일상",
      "location": "5BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    }
  ],
  "2026-10-22": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-22",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-22",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-22",
      "grade": "일상",
      "location": "전구간",
      "status": "",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-22",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-22",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-22",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-22",
      "grade": "일상A",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적, 적재/임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-22",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-22",
      "grade": "일상",
      "location": "2BL",
      "status": "작업승인",
      "work_name": "천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-22",
      "grade": "일상",
      "location": "2BL",
      "status": "작업승인",
      "work_name": "천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-22",
      "grade": "일상",
      "location": "2BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-22",
      "grade": "일상",
      "location": "2BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    }
  ],
  "2026-10-23": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-23",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-23",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-23",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-23",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업 취소",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-23",
      "grade": "일상A",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적, 적재/임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-23",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-23",
      "grade": "일상",
      "location": "BL.9,13,중로(집)2-05",
      "status": "작업승인",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-23",
      "grade": "일상A",
      "location": "2BL",
      "status": "작업승인",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-23",
      "grade": "일상A",
      "location": "2BL",
      "status": "작업승인",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-23",
      "grade": "일상",
      "location": "2BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    }
  ],
  "2026-10-24": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-24",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,벌개제근,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-24",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-24",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적, 적재/임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-24",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-24",
      "grade": "일상",
      "location": "BL.9,13,중로(집)2-05",
      "status": "작업승인",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-24",
      "grade": "일상",
      "location": "2BL",
      "status": "작업승인",
      "work_name": "천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-24",
      "grade": "일상",
      "location": "2BL",
      "status": "작업승인",
      "work_name": "작업면평탄화"
    }
  ],
  "2026-10-26": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-26",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-26",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-26",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업 취소",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-26",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적, 적재/임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-26",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-26",
      "grade": "일상",
      "location": "BL.9,13,중로(집)2-05",
      "status": "작업승인",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-26",
      "grade": "일상A",
      "location": "2BL",
      "status": "작업승인",
      "work_name": "천공 및 발파"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-26",
      "grade": "일상",
      "location": "2BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    }
  ],
  "2026-10-27": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-27",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-27",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-27",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-27",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-27",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-27",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-27",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-27",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적, 적재/임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-27",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-27",
      "grade": "일상",
      "location": "BL.9,13,중로(집)2-05",
      "status": "작업승인",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-27",
      "grade": "일상A",
      "location": "2BL 발파 , 5BL 천공",
      "status": "작업승인",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-27",
      "grade": "일상A",
      "location": "2BL 발파 , 5BL 천공",
      "status": "작업승인",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-27",
      "grade": "일상A",
      "location": "2BL 발파 , 5BL 천공",
      "status": "작업승인",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-27",
      "grade": "일상A",
      "location": "2BL 발파 , 5BL 천공",
      "status": "작업승인",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-27",
      "grade": "일상",
      "location": "5BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-27",
      "grade": "일상",
      "location": "5BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    }
  ],
  "2026-10-29": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-29",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-29",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-29",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-29",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-29",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적, 적재/임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-29",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-29",
      "grade": "일상",
      "location": "BL.9,13,중로(집)2-05",
      "status": "작업승인",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-29",
      "grade": "일상A",
      "location": "5BL발파 , 5BL천공",
      "status": "작업승인",
      "work_name": "천공및 발파"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-29",
      "grade": "일상A",
      "location": "5BL발파 , 5BL천공",
      "status": "작업승인",
      "work_name": "천공및 발파"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-29",
      "grade": "일상A",
      "location": "5BL발파 , 5BL천공",
      "status": "작업승인",
      "work_name": "천공및 발파"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-29",
      "grade": "일상",
      "location": "5BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-29",
      "grade": "일상",
      "location": "5BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    }
  ],
  "2026-10-30": [
    {
      "company": "토우산업(주)",
      "date": "2026-10-30",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-10-30",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-30",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-30",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-30",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적, 적재/임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-30",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-10-30",
      "grade": "일상",
      "location": "BL.9,13,중로(집)2-05",
      "status": "작업승인",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-30",
      "grade": "일상A",
      "location": "5BL",
      "status": "작업승인",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-10-30",
      "grade": "일상",
      "location": "5BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    }
  ],
  "2026-11-02": [
    {
      "company": "토우산업(주)",
      "date": "2026-11-02",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-02",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-02",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업 취소",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-02",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업 취소",
      "work_name": "벌개제근 및 임목 집적, 적재/임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-02",
      "grade": "일상",
      "location": "전구간",
      "status": "작업 취소",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-02",
      "grade": "일상",
      "location": "BL.9,13,중로(집)2-05",
      "status": "작업 취소",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-02",
      "grade": "일상",
      "location": "전구간",
      "status": "",
      "work_name": "기존 가옥 철거"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-02",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "기존 가옥 철거"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-02",
      "grade": "일상A",
      "location": "5BL",
      "status": "작업승인",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-02",
      "grade": "일상",
      "location": "5BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-02",
      "grade": "일상A",
      "location": "BL9 ,13",
      "status": "작업승인",
      "work_name": "암깍기 작업 및 운반"
    }
  ],
  "2026-11-03": [
    {
      "company": "토우산업(주)",
      "date": "2026-11-03",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-03",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-03",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-03",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적, 적재/임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-03",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-03",
      "grade": "일상",
      "location": "BL.9,13,중로(집)2-05",
      "status": "작업승인",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-03",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "기존 가옥 철거"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-03",
      "grade": "일상A",
      "location": "13BL 천공 및 발파",
      "status": "작업승인",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-03",
      "grade": "일상",
      "location": "13BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-03",
      "grade": "일상A",
      "location": "9BL, 13BL",
      "status": "작업승인",
      "work_name": "절성토 작업 및 운반"
    }
  ],
  "2026-11-04": [
    {
      "company": "토우산업(주)",
      "date": "2026-11-04",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-04",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-04",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-04",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적, 적재/임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-04",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-04",
      "grade": "일상",
      "location": "BL.9,13,중로(집)2-05",
      "status": "작업 취소",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-04",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "기존 가옥 철거"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-04",
      "grade": "일상A",
      "location": "5BL  천공및 발파",
      "status": "작업승인",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-04",
      "grade": "일상",
      "location": "13BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-04",
      "grade": "일상A",
      "location": "9BL, 13BL",
      "status": "작업승인",
      "work_name": "절성토 작업 및 운반"
    }
  ],
  "2026-11-05": [
    {
      "company": "토우산업(주)",
      "date": "2026-11-05",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-05",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-05",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업 취소",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-05",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업 취소",
      "work_name": "벌개제근 및 임목 집적, 적재/임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-05",
      "grade": "일상",
      "location": "전구간",
      "status": "작업 취소",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-05",
      "grade": "일상",
      "location": "BL.9,13,중로(집)2-05",
      "status": "작업 취소",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-05",
      "grade": "일상",
      "location": "전구간",
      "status": "작업 취소",
      "work_name": "기존 가옥 철거"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-05",
      "grade": "일상A",
      "location": "5BL 발파,  13BL 천공",
      "status": "작업 취소",
      "work_name": "발파및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-05",
      "grade": "일상",
      "location": "13BL",
      "status": "작업 취소",
      "work_name": "작업면 평탄화"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-05",
      "grade": "일상A",
      "location": "9BL, 13BL",
      "status": "작업승인",
      "work_name": "절성토 작업 및 운반"
    }
  ],
  "2026-11-06": [
    {
      "company": "토우산업(주)",
      "date": "2026-11-06",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-06",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-06",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-06",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적, 적재/임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-06",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-06",
      "grade": "일상",
      "location": "전구간",
      "status": "작업 취소",
      "work_name": "기존 가옥 철거"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-06",
      "grade": "일상",
      "location": "침사지 안전난간 해체 작업",
      "status": "작업승인",
      "work_name": "침사지 안전난간 해체 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-06",
      "grade": "일상A",
      "location": "5, 13BL  발파 ,   13BL 천공",
      "status": "작업승인",
      "work_name": "발파및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-06",
      "grade": "일상",
      "location": "13블럭",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-06",
      "grade": "일상A",
      "location": "9BL, 13BL",
      "status": "작업승인",
      "work_name": "절성토 작업 및 운반"
    }
  ],
  "2026-11-07": [
    {
      "company": "토우산업(주)",
      "date": "2026-11-07",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-11-07",
      "grade": "일상",
      "location": "현장 내",
      "status": "작업승인",
      "work_name": "장비수리작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-07",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-07",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-07",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적, 적재/임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-07",
      "grade": "일상",
      "location": "침사지 안전난간 해체 작업",
      "status": "작업승인",
      "work_name": "침사지 안전난간 해체 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-07",
      "grade": "일상",
      "location": "BL.9,13,중로(집)2-05",
      "status": "작업 취소",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-07",
      "grade": "일상",
      "location": "현장 내",
      "status": "작업승인",
      "work_name": "장비수리작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-07",
      "grade": "일상",
      "location": "13BL 천공",
      "status": "작업승인",
      "work_name": "천공작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-07",
      "grade": "일상",
      "location": "13BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-07",
      "grade": "일상",
      "location": "전현장",
      "status": "작업승인",
      "work_name": "장비수리작업"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-07",
      "grade": "일상A",
      "location": "9BL, 13BL",
      "status": "작업승인",
      "work_name": "절성토 작업 및 운반"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-07",
      "grade": "일상A",
      "location": "9BL, 13BL",
      "status": "작업승인",
      "work_name": "절성토 작업 및 운반"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-07",
      "grade": "일상",
      "location": "전현장",
      "status": "작업승인",
      "work_name": "장비수리작업"
    }
  ],
  "2026-11-09": [
    {
      "company": "토우산업(주)",
      "date": "2026-11-09",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기)"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-11-09",
      "grade": "일상",
      "location": "현장 내",
      "status": "작업승인",
      "work_name": "장비수리작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-09",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-09",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-09",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-09",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적, 적재/임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-09",
      "grade": "일상",
      "location": "BL.9,13,중로(집)2-05",
      "status": "작업승인",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-09",
      "grade": "일상",
      "location": "현장 내",
      "status": "작업승인",
      "work_name": "장비수리작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-09",
      "grade": "일상",
      "location": "BL.10,11,매립장",
      "status": "작업승인",
      "work_name": "비옥토 보양 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-09",
      "grade": "일상A",
      "location": "5,13BL 발파 및 13BL 천공",
      "status": "작업승인",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-09",
      "grade": "일상A",
      "location": "5,13BL 발파 및 13BL 천공",
      "status": "작업승인",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-09",
      "grade": "일상",
      "location": "13BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-09",
      "grade": "일상",
      "location": "13블럭  외부 a/s 기사 방문",
      "status": "작업승인",
      "work_name": "굴착기 (8201)  A/S    ( 부품교환)"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-09",
      "grade": "일상A",
      "location": "9BL, 13BL",
      "status": "작업승인",
      "work_name": "절성토 작업 및 운반"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-09",
      "grade": "일상",
      "location": "전현장",
      "status": "작업승인",
      "work_name": "장비수리작업"
    }
  ],
  "2026-11-10": [
    {
      "company": "토우산업(주)",
      "date": "2026-11-10",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기),소할"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-11-10",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기),소할"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-11-10",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기),소할"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-11-10",
      "grade": "일상",
      "location": "현장 내",
      "status": "작업승인",
      "work_name": "장비수리작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-10",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-10",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-10",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-10",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-10",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적, 적재/임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-10",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적, 적재/임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-10",
      "grade": "일상",
      "location": "BL.9,13,중로(집)2-05",
      "status": "작업승인",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-10",
      "grade": "일상",
      "location": "현장 내",
      "status": "작업승인",
      "work_name": "장비수리작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-10",
      "grade": "일상",
      "location": "BL.10,11,매립장",
      "status": "작업승인",
      "work_name": "비옥토 보양 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-10",
      "grade": "일상A",
      "location": "13BL 천공 및 발파, 2BL 락볼트 천공",
      "status": "작업승인",
      "work_name": "발파 및 발파 천공 , 락볼트 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-10",
      "grade": "일상A",
      "location": "13BL 천공 및 발파, 2BL 락볼트 천공",
      "status": "작업승인",
      "work_name": "발파 및 발파 천공 , 락볼트 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-10",
      "grade": "일상",
      "location": "BL 5,6 중로(집)3-13",
      "status": "작업승인",
      "work_name": "작업면 평탄화 및 발파암 소할"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-10",
      "grade": "일상A",
      "location": "9BL, 13BL",
      "status": "작업승인",
      "work_name": "절성토 작업 및 운반"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-10",
      "grade": "일상A",
      "location": "9BL, 13BL",
      "status": "작업승인",
      "work_name": "절성토 작업 및 운반"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-10",
      "grade": "일상",
      "location": "전현장",
      "status": "작업승인",
      "work_name": "장비수리작업"
    }
  ],
  "2026-11-11": [
    {
      "company": "토우산업(주)",
      "date": "2026-11-11",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기),소할"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-11-11",
      "grade": "일상",
      "location": "현장 내",
      "status": "작업승인",
      "work_name": "장비수리작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-11",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-11",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-11",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적, 적재/임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-11",
      "grade": "일상",
      "location": "BL.9,13,중로(집)2-05",
      "status": "작업승인",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-11",
      "grade": "일상",
      "location": "현장 내",
      "status": "작업승인",
      "work_name": "장비수리작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-11",
      "grade": "일상",
      "location": "BL.10,11,매립장",
      "status": "작업승인",
      "work_name": "비옥토 보양 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-11",
      "grade": "일상A",
      "location": "13블록 발파 및 천공,  2블록 록볼트 천공",
      "status": "작업승인",
      "work_name": "발파및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-11",
      "grade": "일상",
      "location": "BL 5,6 중로(집)3-13",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-11",
      "grade": "일상A",
      "location": "9BL, 13BL",
      "status": "작업승인",
      "work_name": "절성토 작업 및 운반"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-11",
      "grade": "일상A",
      "location": "9BL, 13BL",
      "status": "작업승인",
      "work_name": "절성토 작업 및 운반"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-11",
      "grade": "일상",
      "location": "현장 내",
      "status": "작업승인",
      "work_name": "장비수리작업"
    }
  ],
  "2026-11-12": [
    {
      "company": "토우산업(주)",
      "date": "2026-11-12",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12,중로(집)3-16,BL.1,2,5,6,9,10,12,13,23,폐기물매립장,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리,흙깎기,암깎기 및 흙쌓기, 운반,표토제거,가도개설,기존구조물철거(무근콘크리트깨기),소할"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-12",
      "grade": "일상A",
      "location": "현장 내 전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-12",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-12",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집적, 적재/임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-12",
      "grade": "일상",
      "location": "BL.9,13,중로(집)2-05",
      "status": "작업승인",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-12",
      "grade": "일상",
      "location": "현장 내",
      "status": "작업승인",
      "work_name": "장비수리작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-12",
      "grade": "일상",
      "location": "BL.10,11,매립장",
      "status": "작업승인",
      "work_name": "비옥토 보양 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-12",
      "grade": "일상A",
      "location": "13BL  천공 및 발파",
      "status": "작업승인",
      "work_name": "발파및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-12",
      "grade": "일상",
      "location": "5.6 BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-12",
      "grade": "일상",
      "location": "2BL 락볼트 천공",
      "status": "작업승인",
      "work_name": "락볼트"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-12",
      "grade": "일상A",
      "location": "9BL, 13BL",
      "status": "작업승인",
      "work_name": "절성토 작업 및 운반"
    }
  ],
  "2026-11-16": [
    {
      "company": "토우산업(주)",
      "date": "2026-11-16",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-16",
      "grade": "일상A",
      "location": "현장내  전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-16",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-16",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "벌개제근 및 임목 집하, 적재 /임목운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-16",
      "grade": "일상",
      "location": "BL.9,13 중로(집)2-05",
      "status": "작업승인",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-16",
      "grade": "일상",
      "location": "BL.10,11 매립장",
      "status": "작업승인",
      "work_name": "비옥토 보양작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-16",
      "grade": "일상A",
      "location": "13BL발파,   (5,6) BL 천공",
      "status": "작업승인",
      "work_name": "발파 및  천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-16",
      "grade": "일상",
      "location": "5BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-16",
      "grade": "일상",
      "location": "2BL",
      "status": "작업승인",
      "work_name": "락볼트 천공"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-16",
      "grade": "일상A",
      "location": "9BL, 13BL",
      "status": "작업승인",
      "work_name": "절성토 작업 및 운반"
    }
  ],
  "2026-11-17": [
    {
      "company": "토우산업(주)",
      "date": "2026-11-17",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-17",
      "grade": "일상A",
      "location": "현장내  전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-17",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-17",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "뿌리쪼개기 및 우드칩 적재 , 임목 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-17",
      "grade": "일상",
      "location": "BL.9,13 중로(집)2-05",
      "status": "작업승인",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-17",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-17",
      "grade": "일상A",
      "location": "5,6BL",
      "status": "작업승인",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-17",
      "grade": "일상",
      "location": "5,6BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-17",
      "grade": "일상",
      "location": "2BL",
      "status": "작업승인",
      "work_name": "사면보강 락볼트"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-17",
      "grade": "중점",
      "location": "2BL",
      "status": "작업대기",
      "work_name": "차량탑재형 고소작업대 작업"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-17",
      "grade": "일상A",
      "location": "9BL, 13BL",
      "status": "작업승인",
      "work_name": "절성토 작업 및 운반"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-17",
      "grade": "일상A",
      "location": "9BL, 13BL",
      "status": "작업승인",
      "work_name": "절성토 작업 및 운반"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-17",
      "grade": "일상A",
      "location": "9BL, 13BL",
      "status": "작업승인",
      "work_name": "절성토 작업 및 운반"
    }
  ],
  "2026-11-18": [
    {
      "company": "토우산업(주)",
      "date": "2026-11-18",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-18",
      "grade": "일상A",
      "location": "현장내  전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-18",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-18",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "뿌리쪼개기 및 우드칩 적재 , 임목 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-18",
      "grade": "일상",
      "location": "BL.9,13 중로(집)2-05",
      "status": "작업승인",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-18",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-18",
      "grade": "일상A",
      "location": "5,6BL",
      "status": "작업승인",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-18",
      "grade": "일상",
      "location": "5,6 BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-18",
      "grade": "중점",
      "location": "2BL",
      "status": "작업승인",
      "work_name": "차량탑재형 고소작업대 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-18",
      "grade": "중점",
      "location": "2BL",
      "status": "작업승인",
      "work_name": "차량탑재형 고소작업대 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-18",
      "grade": "중점",
      "location": "2BL",
      "status": "작업승인",
      "work_name": "차량탑재형 고소작업대 작업"
    },
    {
      "company": "(주)티에치건설",
      "date": "2026-11-18",
      "grade": "일상A",
      "location": "9BL, 13BL",
      "status": "작업승인",
      "work_name": "절성토 작업 및 운반"
    }
  ],
  "2026-11-19": [
    {
      "company": "토우산업(주)",
      "date": "2026-11-19",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-11-19",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-19",
      "grade": "일상A",
      "location": "현장내  전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-19",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-19",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-19",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-19",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "뿌리쪼개기 및 우드칩 적재 , 임목 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-19",
      "grade": "일상",
      "location": "BL.9,13 중로(집)2-05",
      "status": "작업승인",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-19",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-19",
      "grade": "일상",
      "location": "5.6BL, 13BL",
      "status": "작업승인",
      "work_name": "천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-19",
      "grade": "일상",
      "location": "5.6BL, 13BL",
      "status": "작업승인",
      "work_name": "천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-19",
      "grade": "일상",
      "location": "13BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-19",
      "grade": "일상",
      "location": "2BL",
      "status": "작업 취소",
      "work_name": "락볼트 천공"
    }
  ],
  "2026-11-20": [
    {
      "company": "토우산업(주)",
      "date": "2026-11-20",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업 종료",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-11-20",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업 종료",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-11-20",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업 종료",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-11-20",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업 종료",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-11-20",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업 종료",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-11-20",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업 종료",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-20",
      "grade": "일상A",
      "location": "현장내  전구역",
      "status": "작업 종료",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-20",
      "grade": "일상A",
      "location": "현장내  전구역",
      "status": "작업 종료",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-20",
      "grade": "일상A",
      "location": "현장내  전구역",
      "status": "작업 종료",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-20",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업 취소",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-20",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업 종료",
      "work_name": "뿌리쪼개기 및 우드칩 적재 , 임목 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-20",
      "grade": "일상",
      "location": "BL.9,13 중로(집)2-05",
      "status": "작업 종료",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-20",
      "grade": "일상",
      "location": "전구간",
      "status": "작업 종료",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-20",
      "grade": "일상A",
      "location": "5BL발파 ,  13, 5,6BL 천공",
      "status": "작업 종료",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-20",
      "grade": "일상A",
      "location": "5BL발파 ,  13, 5,6BL 천공",
      "status": "작업 종료",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-20",
      "grade": "일상A",
      "location": "5BL발파 ,  13, 5,6BL 천공",
      "status": "작업 종료",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-20",
      "grade": "일상A",
      "location": "5BL발파 ,  13, 5,6BL 천공",
      "status": "작업 종료",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-20",
      "grade": "일상",
      "location": "13BL",
      "status": "작업 종료",
      "work_name": "작업면 평탄화"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-20",
      "grade": "일상",
      "location": "2BL",
      "status": "작업 취소",
      "work_name": "락볼트 천공"
    }
  ],
  "2026-11-21": [
    {
      "company": "토우산업(주)",
      "date": "2026-11-21",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-21",
      "grade": "일상A",
      "location": "현장내  전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-21",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-21",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "뿌리쪼개기 및 우드칩 적재 , 임목 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-21",
      "grade": "일상",
      "location": "BL.9,13 중로(집)2-05",
      "status": "작업승인",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-21",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-21",
      "grade": "일상A",
      "location": "13, 5,6BL 천공",
      "status": "작업승인",
      "work_name": "천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-21",
      "grade": "일상",
      "location": "13BL, 5BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화 및 소할"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-21",
      "grade": "일상",
      "location": "2BL",
      "status": "작업승인",
      "work_name": "락볼트 천공"
    }
  ],
  "2026-11-23": [
    {
      "company": "토우산업(주)",
      "date": "2026-11-23",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-23",
      "grade": "일상A",
      "location": "현장내  전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-23",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-23",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "뿌리쪼개기 및 우드칩 적재 , 임목 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-23",
      "grade": "일상",
      "location": "BL.9,13 중로(집)2-05",
      "status": "작업승인",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-23",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-23",
      "grade": "일상A",
      "location": "5.6BL시험발파 ,  13,BL 천공",
      "status": "작업승인",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-23",
      "grade": "일상",
      "location": "5.6BL , 13BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화 및 소할"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-23",
      "grade": "일상",
      "location": "2BL",
      "status": "작업승인",
      "work_name": "락볼트 천공 및 철근 주입"
    }
  ],
  "2026-11-24": [
    {
      "company": "토우산업(주)",
      "date": "2026-11-24",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-11-24",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-24",
      "grade": "일상A",
      "location": "현장내  전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-24",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업 취소",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-24",
      "grade": "일상",
      "location": "BL.9,13 중로(집)2-05",
      "status": "작업승인",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-24",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-24",
      "grade": "일상A",
      "location": "5,6BL 발파, 13BL천공",
      "status": "작업승인",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-24",
      "grade": "일상",
      "location": "5,6 BL,  13BL, 5BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화 및 발파암 소할"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-24",
      "grade": "일상",
      "location": "2BL",
      "status": "작업승인",
      "work_name": "사면보강 그라우팅 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-24",
      "grade": "일상",
      "location": "2BL",
      "status": "작업승인",
      "work_name": "사면보강 그라우팅 작업"
    }
  ],
  "2026-11-25": [
    {
      "company": "토우산업(주)",
      "date": "2026-11-25",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-11-25",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-11-25",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-11-25",
      "grade": "일상A",
      "location": "3-14법면",
      "status": "작업승인",
      "work_name": "철망 자재 반입 및 조립"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-11-25",
      "grade": "일상A",
      "location": "3-14법면",
      "status": "작업승인",
      "work_name": "철망 자재 반입 및 조립"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-11-25",
      "grade": "일상A",
      "location": "3-14법면",
      "status": "작업승인",
      "work_name": "철망 자재 반입 및 조립"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-25",
      "grade": "일상A",
      "location": "현장내  전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-25",
      "grade": "일상A",
      "location": "현장내  전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-25",
      "grade": "일상A",
      "location": "현장내  전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-25",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-25",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-25",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업승인",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-25",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "뿌리쪼개기 및 우드칩 적재 , 임목 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-25",
      "grade": "일상",
      "location": "BL.9,13 중로(집)2-05",
      "status": "작업승인",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-25",
      "grade": "일상",
      "location": "전구간",
      "status": "작업승인",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-25",
      "grade": "일상A",
      "location": "5,6BL 발파, 13BL천공",
      "status": "작업승인",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-25",
      "grade": "일상A",
      "location": "5,6BL 발파, 13BL천공",
      "status": "작업승인",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-25",
      "grade": "일상A",
      "location": "5,6BL 발파, 13BL천공",
      "status": "작업승인",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-25",
      "grade": "일상",
      "location": "5,6 BL,  13BL, 5BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화 및 발파암 소할"
    }
  ],
  "2026-11-26": [
    {
      "company": "토우산업(주)",
      "date": "2026-11-26",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-11-26",
      "grade": "일상A",
      "location": "3-14법면",
      "status": "작업승인",
      "work_name": "철망설치 및 앙카링"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-11-26",
      "grade": "중점",
      "location": "3-14 법면",
      "status": "작업대기",
      "work_name": "이동식 크레인 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-26",
      "grade": "일상A",
      "location": "현장내  전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-26",
      "grade": "일상A",
      "location": "BL.5",
      "status": "작업 취소",
      "work_name": "임목 폐기물 파쇄"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-26",
      "grade": "일상",
      "location": "BL.6",
      "status": "작업승인",
      "work_name": "뿌리쪼개기 및 우드칩 적재 , 임목 운반"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-26",
      "grade": "일상",
      "location": "BL.9,13 중로(집)2-05",
      "status": "작업승인",
      "work_name": "발파암 노출 청소 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-11-26",
      "grade": "일상",
      "location": "전구간",
      "status": "작업 취소",
      "work_name": "현장 내 정리정돈 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-26",
      "grade": "일상A",
      "location": "5,6BL 천공, 13BL발파",
      "status": "작업승인",
      "work_name": "발파 및 천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-11-26",
      "grade": "일상",
      "location": "5,6 BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화 및 발파암 소할"
    }
  ],
  "2026-12-01": [
    {
      "company": "토우산업(주)",
      "date": "2026-12-01",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-01",
      "grade": "일상A",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "식생기반재 및 종자 파종"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-01",
      "grade": "중점",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "이동식 크레인 작업"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-01",
      "grade": "중점",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "이동식 크레인 작업"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-01",
      "grade": "중점",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "이동식 크레인 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-12-01",
      "grade": "일상A",
      "location": "현장내  전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-12-01",
      "grade": "일상",
      "location": "BL.10,11,매립장",
      "status": "작업승인",
      "work_name": "비옥토 보양작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-12-01",
      "grade": "일상A",
      "location": "5,6BL 천공 및 발파",
      "status": "작업승인",
      "work_name": "천공및 발파"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-12-01",
      "grade": "일상",
      "location": "5,6BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화 및 소할"
    }
  ],
  "2026-12-02": [
    {
      "company": "토우산업(주)",
      "date": "2026-12-02",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-02",
      "grade": "중점",
      "location": "3-14법면",
      "status": "작업승인",
      "work_name": "이동식 크레인 작업"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-02",
      "grade": "중점",
      "location": "3-14법면",
      "status": "작업승인",
      "work_name": "이동식 크레인 작업"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-02",
      "grade": "중점",
      "location": "3-14법면",
      "status": "작업승인",
      "work_name": "이동식 크레인 작업"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-02",
      "grade": "일상A",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "철망설치 및 앙카링"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-02",
      "grade": "일상A",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "철망설치 및 앙카링"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-02",
      "grade": "일상A",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "철망설치 및 앙카링"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-12-02",
      "grade": "일상A",
      "location": "현장내  전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-12-02",
      "grade": "일상",
      "location": "BL.10,11,매립장",
      "status": "작업승인",
      "work_name": "비옥토 보양작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-12-02",
      "grade": "일상A",
      "location": "5,6BL 천공 및 발파",
      "status": "작업승인",
      "work_name": "천공및 발파"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-12-02",
      "grade": "일상",
      "location": "5,6BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화 및 소할"
    }
  ],
  "2026-12-03": [
    {
      "company": "토우산업(주)",
      "date": "2026-12-03",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-12-03",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-12-03",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-12-03",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-03",
      "grade": "중점",
      "location": "3-14 법면",
      "status": "작업 취소",
      "work_name": "이동식 크레인 작업"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-03",
      "grade": "일상A",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "섬유망 설치 및 앙카링"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-03",
      "grade": "일상A",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "섬유망 설치 및 앙카링"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-03",
      "grade": "일상A",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "섬유망 설치 및 앙카링"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-03",
      "grade": "일상A",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "섬유망 설치 및 앙카링"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-12-03",
      "grade": "일상A",
      "location": "현장내  전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-12-03",
      "grade": "일상A",
      "location": "현장내  전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-12-03",
      "grade": "일상",
      "location": "BL.10,11,매립장",
      "status": "작업 취소",
      "work_name": "비옥토 보양작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-12-03",
      "grade": "일상A",
      "location": "13BL발파  ,   5,6 BL 천공",
      "status": "작업종료요청",
      "work_name": "천공및 발파"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-12-03",
      "grade": "일상A",
      "location": "13BL발파  ,   5,6 BL 천공",
      "status": "작업종료요청",
      "work_name": "천공및 발파"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-12-03",
      "grade": "일상A",
      "location": "13BL발파  ,   5,6 BL 천공",
      "status": "작업종료요청",
      "work_name": "천공및 발파"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-12-03",
      "grade": "일상A",
      "location": "13BL발파  ,   5,6 BL 천공",
      "status": "작업종료요청",
      "work_name": "천공및 발파"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-12-03",
      "grade": "일상",
      "location": "5,6BL, 13BL",
      "status": "작업종료요청",
      "work_name": "작업면 평탄화 및 소할"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-12-03",
      "grade": "일상",
      "location": "5,6BL, 13BL",
      "status": "작업종료요청",
      "work_name": "작업면 평탄화 및 소할"
    }
  ],
  "2026-12-04": [
    {
      "company": "토우산업(주)",
      "date": "2026-12-04",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-04",
      "grade": "중점",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "이동식 크레인 작업"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-04",
      "grade": "중점",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "이동식 크레인 작업"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-04",
      "grade": "중점",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "이동식 크레인 작업"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-04",
      "grade": "일상A",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "섬유망 설치 및 앙카링"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-04",
      "grade": "일상A",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "섬유망 설치 및 앙카링"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-04",
      "grade": "일상A",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "섬유망 설치 및 앙카링"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-12-04",
      "grade": "일상A",
      "location": "현장내  전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-12-04",
      "grade": "일상",
      "location": "BL.10,11,매립장",
      "status": "작업승인",
      "work_name": "비옥토 보양작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-12-04",
      "grade": "일상A",
      "location": "13BL발파  ,  5,6 BL 천공",
      "status": "작업승인",
      "work_name": "천공및 발파"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-12-04",
      "grade": "일상",
      "location": "5,6BL, 13BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화 및 소할"
    }
  ],
  "2026-12-05": [
    {
      "company": "토우산업(주)",
      "date": "2026-12-05",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "토우산업(주)",
      "date": "2026-12-05",
      "grade": "일상A",
      "location": "중로(보)1-02, 중로(집)3-12, 중로(집)3-16, 소로(집)2-08,BL.1,2,5,6,9,10,12,13,23,BL.주택",
      "status": "작업승인",
      "work_name": "노체성토, 암노출, 법면정리, 흙깎기,암깎기 및 흙쌓기, 운반, 표토제거, 가도개설, 기존구조물깨기(무근콘크리트깨기), 소할"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-05",
      "grade": "중점",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "이동식 크레인 작업"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-05",
      "grade": "중점",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "이동식 크레인 작업"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-05",
      "grade": "중점",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "이동식 크레인 작업"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-05",
      "grade": "일상A",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "섬유망 설치 및 앙카링"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-05",
      "grade": "일상A",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "섬유망 설치 및 앙카링"
    },
    {
      "company": "(주)한솔조경건설",
      "date": "2026-12-05",
      "grade": "일상A",
      "location": "3-14 법면",
      "status": "작업승인",
      "work_name": "섬유망 설치 및 앙카링"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-12-05",
      "grade": "일상A",
      "location": "현장내  전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "토우건설㈜",
      "date": "2026-12-05",
      "grade": "일상A",
      "location": "현장내  전구역",
      "status": "작업승인",
      "work_name": "살수차 작업"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-12-05",
      "grade": "일상A",
      "location": "13BL,  5,6BL 천공",
      "status": "작업승인",
      "work_name": "천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-12-05",
      "grade": "일상A",
      "location": "13BL,  5,6BL 천공",
      "status": "작업승인",
      "work_name": "천공"
    },
    {
      "company": "(주)승원건설 발파 채석",
      "date": "2026-12-05",
      "grade": "일상",
      "location": "5,6BL, 13BL",
      "status": "작업승인",
      "work_name": "작업면 평탄화 및 소할"
    }
  ]
};
