/**
 * 서비스별 개인정보처리방침·이용약관 데이터.
 * 「개인정보 보호법」 제30조·시행령 제31조와 개인정보보호위원회 「개인정보 처리방침 작성지침」의
 * 기재 항목에 맞춰 구성한다. 앱의 실제 동작(권한·SDK·서버 통신)이 바뀌면 여기도 함께 고친다.
 */

export type SdkKey =
  | "admob"
  | "ump"
  | "billing"
  | "firebase"
  | "vercel"
  | "cloudflare"
  | "github"
  | "kakao";

export interface SdkInfo {
  /** 위탁: 운영자를 대신해 처리 / 수집: 외부 사업자가 앱에서 직접 수집해 자체 목적에도 이용 */
  kind: "처리위탁" | "직접 수집";
  name: string;
  recipient: string;
  country: string;
  items: string;
  purpose: string;
  timing: string;
  retention: string;
  contactUrl: string;
  policyUrl: string;
  refuse: string;
}

export interface ProcessingRow {
  items: string;
  purpose: string;
  retention: string;
  required: boolean;
}

export interface PermissionRow {
  name: string;
  purpose: string;
  required: boolean;
}

export interface ServicePolicy {
  id: string;
  name: string;
  packageName: string;
  /** 이 앱의 방침을 처음 시행한 날 */
  effectiveDate: string;
  contactEmail: string;
  /** 목록 페이지에 쓰는 한 줄 설명 */
  summary: string;
  /** 한눈에 보기의 저장 위치 */
  storage: string;
  permissionNote?: string;
  processing: ProcessingRow[];
  permissions: PermissionRow[];
  sdks: SdkKey[];
  /** Android 자동 백업(allowBackup) 사용 여부 */
  backup: boolean;
  /** 회원 계정이 있는 앱만: 계정·서버 데이터 삭제 방법 */
  accountDeletion?: string;
  /** 결과가 참고용인 앱의 면책 문구 */
  disclaimer?: string;
}

const CONTACT = "chanstar623@gmail.com";

export const COMMON = {
  operatorName: "Bread & Butter Studio",
  contactEmail: CONTACT,
  /** 이번 개정 방침의 시행일 */
  revisedDate: "2026-12-18",
  privacyOfficer: {
    name: "김찬민 (Bread & Butter Studio 대표)",
  },
} as const;

export const POLICY_HISTORY = [
  {
    date: "2026-12-18",
    summary:
      "법정 기재 사항 보완(처리 목적, 처리위탁·국외 이전, 정보주체 권리, 안전성 확보 조치, 개인정보 보호책임자, 권익침해 구제 방법) 및 앱 접근 권한·외부 서비스 현황 갱신",
  },
];

const GOOGLE_PRIVACY_CONTACT = "https://support.google.com/policies/contact/general_privacy_form?hl=ko";
const GOOGLE_PRIVACY_POLICY = "https://policies.google.com/privacy?hl=ko";

export const SDK_INFO: Record<SdkKey, SdkInfo> = {
  admob: {
    kind: "직접 수집",
    name: "Google AdMob (모바일 광고)",
    recipient: "Google LLC",
    country: "미국",
    items: "광고 식별자(Android 광고 ID), IP 주소, 기기 정보(모델·OS·언어), 앱 정보, 광고 조회·클릭 기록",
    purpose: "광고 표시, 맞춤형 광고 제공, 광고 성과 측정, 부정 이용 방지",
    timing: "앱 이용 중 광고를 불러올 때 네트워크로 수시 전송",
    retention: "Google 개인정보처리방침에 따른 기간",
    contactUrl: GOOGLE_PRIVACY_CONTACT,
    policyUrl: GOOGLE_PRIVACY_POLICY,
    refuse:
      "기기 설정에서 광고 ID를 삭제하면 맞춤형 광고용 식별자가 전송되지 않습니다. 광고는 무료 제공에 필요하므로, 광고 관련 전송 전체를 원하지 않으면 앱 이용을 중단(삭제)해 주세요.",
  },
  ump: {
    kind: "직접 수집",
    name: "Google User Messaging Platform (광고 동의 관리)",
    recipient: "Google LLC",
    country: "미국",
    items: "광고 동의 선택 정보, IP 주소(지역 확인용), 기기 정보",
    purpose: "유럽경제지역(EEA)·영국 등 동의가 필요한 지역의 광고 동의 관리",
    timing: "앱 실행 시 네트워크로 전송",
    retention: "Google 개인정보처리방침에 따른 기간",
    contactUrl: GOOGLE_PRIVACY_CONTACT,
    policyUrl: GOOGLE_PRIVACY_POLICY,
    refuse:
      "기기 설정에서 광고 ID를 삭제하면 맞춤형 광고용 식별자가 전송되지 않습니다. 광고는 무료 제공에 필요하므로, 광고 관련 전송 전체를 원하지 않으면 앱 이용을 중단(삭제)해 주세요.",
  },
  billing: {
    kind: "직접 수집",
    name: "Google Play 결제",
    recipient: "Google LLC",
    country: "미국",
    items: "구매 상품 ID, 주문 번호, 구매 토큰 (결제 수단 정보는 Google이 직접 처리하며 운영자에게 제공되지 않음)",
    purpose: "인앱 상품 결제 처리 및 구매 확인",
    timing: "인앱 상품 구매 시 네트워크로 전송",
    retention: "Google Play 정책 및 관계 법령에 따른 기간",
    contactUrl: GOOGLE_PRIVACY_CONTACT,
    policyUrl: GOOGLE_PRIVACY_POLICY,
    refuse: "인앱 상품을 구매하지 않으면 결제 정보가 처리되지 않습니다.",
  },
  firebase: {
    kind: "처리위탁",
    name: "Google Firebase (Authentication, Cloud Firestore)",
    recipient: "Google LLC",
    country: "미국",
    items: "Google 계정 식별자(UID), 이름, 이메일 주소, 이용자가 등록한 책 정보·글귀·메모",
    purpose: "로그인, 데이터 저장 및 기기 간 동기화",
    timing: "로그인하거나 데이터를 저장할 때 네트워크로 전송",
    retention: "계정 삭제 시까지",
    contactUrl: GOOGLE_PRIVACY_CONTACT,
    policyUrl: "https://firebase.google.com/support/privacy?hl=ko",
    refuse: "이전을 원하지 않으면 로그인하지 않거나 계정 삭제를 요청할 수 있습니다. 다만 이 경우 서비스를 이용할 수 없습니다.",
  },
  vercel: {
    kind: "처리위탁",
    name: "Vercel (책 검색 중계 서버)",
    recipient: "Vercel Inc.",
    country: "미국",
    items: "책 검색어, IP 주소",
    purpose: "책 검색 요청 중계(네이버 책 검색 API 이용)",
    timing: "책을 검색할 때 네트워크로 전송",
    retention: "요청 처리 후 저장하지 않음 (서비스 제공자의 접속 기록은 Vercel 정책에 따름)",
    contactUrl: "mailto:privacy@vercel.com",
    policyUrl: "https://vercel.com/legal/privacy-policy",
    refuse: "책 검색 기능을 쓰지 않고 책 정보를 직접 입력하면 이전되지 않습니다.",
  },
  cloudflare: {
    kind: "처리위탁",
    name: "Cloudflare Workers (시세 조회 중계 서버)",
    recipient: "Cloudflare, Inc.",
    country: "미국",
    items: "조회한 종목 코드, IP 주소",
    purpose: "모의투자용 시세 조회 요청 중계",
    timing: "시세를 조회할 때 네트워크로 전송",
    retention: "요청 처리 후 저장하지 않음 (서비스 제공자의 접속 기록은 Cloudflare 정책에 따름)",
    contactUrl: "https://www.cloudflare.com/privacypolicy/",
    policyUrl: "https://www.cloudflare.com/privacypolicy/",
    refuse: "시세 조회는 앱의 핵심 기능이므로, 이전을 원하지 않으면 앱 이용을 중단(삭제)해 주세요.",
  },
  github: {
    kind: "처리위탁",
    name: "GitHub (공개 콘텐츠 제공 서버)",
    recipient: "GitHub, Inc.",
    country: "미국",
    items: "IP 주소, 요청 정보(접속 기록)",
    purpose: "공개 경제 브리핑 콘텐츠 전송",
    timing: "브리핑 콘텐츠를 불러올 때 네트워크로 전송",
    retention: "GitHub 개인정보처리방침에 따른 기간",
    contactUrl: "https://support.github.com/contact/privacy",
    policyUrl: "https://docs.github.com/ko/site-policy/privacy-policies/github-general-privacy-statement",
    refuse: "브리핑 탭을 열지 않으면 콘텐츠 요청이 전송되지 않습니다.",
  },
  kakao: {
    kind: "처리위탁",
    name: "카카오 로컬 API (장소 검색)",
    recipient: "주식회사 카카오",
    country: "대한민국",
    items: "현재 위치 좌표(위도·경도), 카페 검색어",
    purpose: "주변 카페 검색 및 장소 정보 표시",
    timing: "주변 카페를 검색할 때 네트워크로 전송",
    retention: "카카오 개인정보처리방침에 따른 기간",
    contactUrl: "https://cs.kakao.com/",
    policyUrl: "https://www.kakao.com/policy/privacy",
    refuse: "위치 권한을 허용하지 않고 카페 이름을 직접 입력하면 위치 좌표가 전송되지 않습니다.",
  },
};

const AD_ROW: ProcessingRow = {
  items: "광고 식별자, IP 주소, 기기·앱 정보, 광고 조회·클릭 기록 (Google AdMob SDK가 자동 수집)",
  purpose: "광고 표시 및 광고 성과 측정",
  retention: "Google 정책에 따름 (제4조 참고)",
  required: true,
};

const NETWORK_NOTE =
  "인터넷 연결, 네트워크 상태 확인, 광고 ID 등 설치 시 자동으로 허용되는 일반 권한은 표에서 제외했습니다.";

export const SERVICE_POLICIES: ServicePolicy[] = [
  {
    id: "gif-studio",
    name: "GIF Studio - Convert Gif-Video",
    packageName: "com.c17an.gifstudio",
    effectiveDate: "2026-05-25",
    contactEmail: CONTACT,
    summary: "이미지·GIF·동영상을 기기 안에서 변환하며 파일을 외부로 업로드하지 않습니다.",
    storage: "이용자 기기 (운영자 서버 없음)",
    processing: [
      {
        items: "이용자가 선택한 이미지·GIF·동영상 파일",
        purpose: "파일 변환·편집 기능 제공",
        retention: "변환 처리 중에만 사용하며, 결과물은 이용자가 삭제할 때까지 기기에 저장",
        required: true,
      },
      AD_ROW,
    ],
    permissions: [
      { name: "사진 및 동영상(미디어) 접근", purpose: "변환할 파일 선택", required: true },
      { name: "저장소 쓰기 (Android 9 이하)", purpose: "변환 결과물 저장", required: true },
    ],
    permissionNote: NETWORK_NOTE,
    sdks: ["admob", "ump"],
    backup: false,
  },
  {
    id: "bulk-rename",
    name: "Bulk rename - Filename changer",
    packageName: "bright_labs.bulk_rename",
    effectiveDate: "2026-05-22",
    contactEmail: CONTACT,
    summary: "선택한 폴더의 파일 이름을 기기 안에서 일괄 변경하며 파일 내용을 외부로 보내지 않습니다.",
    storage: "이용자 기기 (운영자 서버 없음)",
    processing: [
      {
        items: "이용자가 선택한 폴더 경로와 파일 이름",
        purpose: "파일 이름 일괄 변경 기능 제공",
        retention: "이름 변경 처리 중에만 사용 (저장하지 않음)",
        required: true,
      },
      {
        items: "이름 변경 규칙 등 앱 설정",
        purpose: "이용자 설정 유지",
        retention: "앱 삭제 시까지",
        required: false,
      },
      AD_ROW,
    ],
    permissions: [
      { name: "폴더 접근 (저장소 접근 프레임워크)", purpose: "이용자가 고른 폴더의 파일 이름 변경", required: true },
    ],
    permissionNote: NETWORK_NOTE,
    sdks: ["admob", "ump"],
    backup: true,
  },
  {
    id: "coffeelog",
    name: "커피로그: 커피 기록 다이어리",
    packageName: "com.c17an.coffeelog",
    effectiveDate: "2026-05-31",
    contactEmail: CONTACT,
    summary: "커피 기록과 사진을 기기에 저장하고, 주변 카페 검색에 위치 정보를 사용합니다.",
    storage: "이용자 기기 (운영자 서버 없음)",
    processing: [
      {
        items: "커피 섭취 기록, 메모, 평점, 즐겨찾는 카페",
        purpose: "커피 기록 및 통계 기능 제공",
        retention: "앱 삭제 또는 이용자가 기록을 삭제할 때까지",
        required: true,
      },
      {
        items: "커피 사진 (카메라 촬영, 기기 안에서 배경 제거 처리)",
        purpose: "기록에 사진 첨부",
        retention: "앱 삭제 또는 이용자가 사진을 삭제할 때까지",
        required: false,
      },
      {
        items: "현재 위치 좌표(위도·경도), 카페 검색어",
        purpose: "주변 카페 검색",
        retention: "검색에만 사용하며 기기에 따로 저장하지 않음",
        required: false,
      },
      AD_ROW,
    ],
    permissions: [
      { name: "카메라", purpose: "커피 사진 촬영", required: false },
      { name: "위치 (정확한 위치·대략적인 위치)", purpose: "주변 카페 검색", required: false },
    ],
    permissionNote: NETWORK_NOTE,
    sdks: ["kakao", "admob", "ump"],
    backup: true,
  },
  {
    id: "asset-simulator",
    name: "생애 자산 시뮬레이터 - 은퇴, 자산 저축 계산기",
    packageName: "com.c17an.assetsimulator",
    effectiveDate: "2026-07-14",
    contactEmail: CONTACT,
    summary: "자산·연봉·대출 입력값을 기기에만 저장하며, 브리핑 콘텐츠를 받을 때도 입력값을 보내지 않습니다.",
    storage: "이용자 기기 (운영자 서버 없음)",
    processing: [
      {
        items: "자산, 연봉, 대출, 예적금, 생애 이벤트 시나리오 입력값",
        purpose: "자산 시뮬레이션 계산 및 결과 표시",
        retention: "앱 삭제 또는 이용자가 데이터를 삭제할 때까지",
        required: true,
      },
      AD_ROW,
    ],
    permissions: [],
    permissionNote: NETWORK_NOTE,
    sdks: ["github", "admob", "ump"],
    backup: true,
    disclaimer: "시뮬레이션 결과는 입력값과 가정에 따른 참고용 추정치이며, 투자·세무·재무 자문을 대신하지 않습니다.",
  },
  {
    id: "webquest",
    name: "WebQuest - 개발자 퀴즈",
    packageName: "com.webquest.learn",
    effectiveDate: "2026-08-07",
    contactEmail: CONTACT,
    summary: "퀴즈 풀이 기록과 오답 노트를 기기에만 저장하며 이름·이메일 등을 수집하지 않습니다.",
    storage: "이용자 기기 (운영자 서버 없음)",
    processing: [
      {
        items: "퀴즈 풀이 기록, 점수, 북마크, 학습 설정",
        purpose: "학습 진도 관리 및 오답 노트 기능 제공",
        retention: "앱 삭제 또는 앱 데이터 삭제 시까지",
        required: true,
      },
      AD_ROW,
    ],
    permissions: [],
    permissionNote: NETWORK_NOTE,
    sdks: ["admob"],
    backup: true,
  },
  {
    id: "digital-garden",
    name: "디지털 정원",
    packageName: "com.c17an.digitalgarden",
    effectiveDate: "2026-06-04",
    contactEmail: CONTACT,
    summary: "정원 육성 기록을 기기에 저장하며 이름·이메일 등을 요구하지 않습니다. 인앱 결제가 있습니다.",
    storage: "이용자 기기 (운영자 서버 없음)",
    processing: [
      {
        items: "정원·식물 성장 기록, 게임 진행 데이터",
        purpose: "게임 기능 제공",
        retention: "앱 삭제 시까지",
        required: true,
      },
      {
        items: "구매 상품 ID, 주문 번호, 구매 토큰",
        purpose: "인앱 상품 구매 확인 및 지급",
        retention: "앱 삭제 시까지 (결제 기록은 Google Play가 관계 법령에 따라 보관)",
        required: false,
      },
      AD_ROW,
    ],
    permissions: [{ name: "알림", purpose: "식물 돌보기 알림", required: false }],
    permissionNote: NETWORK_NOTE,
    sdks: ["billing", "admob", "ump"],
    backup: false,
  },
  {
    id: "cloud-design-lab",
    name: "Cloud Design Lab",
    packageName: "com.clouddesignlab.mobile",
    effectiveDate: "2026-08-09",
    contactEmail: CONTACT,
    summary: "클라우드 설계 학습 기록을 기기에 저장하며 계정 가입을 요구하지 않습니다.",
    storage: "이용자 기기 (운영자 서버 없음)",
    processing: [
      {
        items: "학습 진도, 퀴즈·설계 연습 기록",
        purpose: "학습 기능 제공",
        retention: "앱 삭제 또는 앱 데이터 삭제 시까지",
        required: true,
      },
    ],
    permissions: [],
    sdks: [],
    backup: true,
  },
  {
    id: "tomato-diary",
    name: "토마토 다이어리 - 방울토마토 키우기",
    packageName: "com.c17an.tomatogrow",
    effectiveDate: "2026-06-20",
    contactEmail: CONTACT,
    summary: "재배 기록과 성장 일지를 기기에만 저장하며 인터넷을 사용하지 않습니다.",
    storage: "이용자 기기 (운영자 서버 없음, 인터넷 미사용)",
    processing: [
      {
        items: "물주기·비료·관찰 일지, 앱 설정",
        purpose: "재배 기록 및 알림 기능 제공",
        retention: "앱 삭제 또는 이용자가 기록을 삭제할 때까지",
        required: true,
      },
    ],
    permissions: [{ name: "알림", purpose: "물주기 등 재배 리마인더", required: false }],
    sdks: [],
    backup: true,
  },
  {
    id: "mock-invest",
    name: "모의투자",
    packageName: "com.c17an.mockinvest",
    effectiveDate: "2026-08-07",
    contactEmail: CONTACT,
    summary: "가상 포트폴리오와 거래 기록을 기기에 저장하며, 시세 조회 때는 종목 코드만 보냅니다.",
    storage: "이용자 기기 (시세 조회용 중계 서버만 사용)",
    processing: [
      {
        items: "가상 매수·매도 내역, 보유 포트폴리오, 관심 종목",
        purpose: "모의투자 기능 제공",
        retention: "앱 삭제 또는 이용자가 기록을 삭제할 때까지",
        required: true,
      },
      {
        items: "조회한 종목 코드, IP 주소",
        purpose: "시세 조회",
        retention: "요청 처리 후 저장하지 않음",
        required: true,
      },
      AD_ROW,
    ],
    permissions: [],
    permissionNote: NETWORK_NOTE,
    sdks: ["cloudflare", "admob"],
    backup: true,
    disclaimer:
      "앱의 시세와 수익률은 가상 거래용 참고 정보로 실제 시세와 다를 수 있으며, 투자 권유나 투자 자문이 아닙니다.",
  },
  {
    id: "aws-certification-lab",
    name: "AWS Certification Lab",
    packageName: "com.aws.certificationlab",
    effectiveDate: "2026-08-07",
    contactEmail: CONTACT,
    summary: "AWS 자격증 학습 기록을 기기에 저장하며 이름·이메일 등을 수집하지 않습니다.",
    storage: "이용자 기기 (운영자 서버 없음)",
    processing: [
      {
        items: "모의고사 풀이 기록, 북마크, 오답 노트",
        purpose: "학습 기능 제공",
        retention: "앱 삭제 또는 앱 데이터 삭제 시까지",
        required: true,
      },
    ],
    permissions: [],
    sdks: [],
    backup: true,
    disclaimer: "이 앱은 Amazon Web Services와 관련이 없는 독립 학습 앱이며, 문제는 공식 시험 문제가 아닙니다.",
  },
  {
    id: "reverse-mirror",
    name: "Reverse Mirror - Selfie View",
    packageName: "com.c17an.reverseMirror",
    effectiveDate: "2026-06-20",
    contactEmail: CONTACT,
    summary: "전면 카메라 화면을 기기에서만 좌우 반전해 보여 주며 영상을 업로드하지 않습니다.",
    storage: "이용자 기기 (운영자 서버 없음)",
    processing: [
      {
        items: "전면 카메라 영상",
        purpose: "실시간 거울 화면 표시",
        retention: "화면 표시에만 사용하며 저장하지 않음",
        required: true,
      },
      {
        items: "이용자가 저장을 선택한 사진",
        purpose: "사진 저장",
        retention: "이용자가 기기 갤러리에서 삭제할 때까지",
        required: false,
      },
      AD_ROW,
    ],
    permissions: [
      { name: "카메라", purpose: "전면 카메라 거울 화면 표시", required: true },
      { name: "저장소 쓰기 (Android 9 이하)", purpose: "사진 저장", required: false },
    ],
    permissionNote: NETWORK_NOTE,
    sdks: ["admob"],
    backup: true,
  },
  {
    id: "book-quote",
    name: "책 글귀 일기",
    packageName: "com.c17an.bookquote",
    effectiveDate: "2026-06-05",
    contactEmail: CONTACT,
    summary: "Google 로그인으로 책과 글귀를 클라우드에 저장하며, 공개로 설정한 글귀만 피드에 보입니다.",
    storage: "Google Cloud Firestore (계정별 저장)",
    processing: [
      {
        items: "Google 계정 식별자(UID), 이름, 이메일 주소",
        purpose: "회원 식별 및 로그인",
        retention: "계정 삭제 시까지",
        required: true,
      },
      {
        items: "등록한 책 정보, 글귀, 페이지, 메모",
        purpose: "글귀 기록 저장 및 기기 간 동기화",
        retention: "이용자가 삭제하거나 계정을 삭제할 때까지",
        required: true,
      },
      {
        items: "공개로 설정한 글귀와 책 정보 (이름·이메일·계정 식별자는 공개되지 않음)",
        purpose: "공개 피드 표시",
        retention: "비공개로 바꾸거나 삭제할 때까지",
        required: false,
      },
      {
        items: "책 검색어, IP 주소",
        purpose: "책 검색",
        retention: "요청 처리 후 저장하지 않음",
        required: false,
      },
    ],
    permissions: [],
    permissionNote: NETWORK_NOTE,
    sdks: ["firebase", "vercel"],
    backup: true,
    accountDeletion: `가입한 Google 계정 이메일로 ${CONTACT}에 계정 삭제를 요청하면, 계정과 저장된 모든 책·글귀 데이터(공개 피드 글귀 포함)를 10일 이내에 삭제하고 결과를 알려 드립니다.`,
  },
  {
    id: "habit-mirror",
    name: "스마트폰 습관 체크",
    packageName: "kr.co.chanmin.habitmirror",
    effectiveDate: "2026-05-31",
    contactEmail: CONTACT,
    summary: "화면 사용 기록과 습관 통계를 기기에만 저장하며 운영자 서버로 보내지 않습니다.",
    storage: "이용자 기기 (운영자 서버 없음)",
    processing: [
      {
        items: "화면 켜짐·꺼짐 시각, 일별 화면 사용 횟수 및 사용 통계",
        purpose: "스마트폰 사용 습관 통계 제공",
        retention: "앱 삭제 또는 이용자가 데이터를 삭제할 때까지",
        required: true,
      },
      AD_ROW,
    ],
    permissions: [
      { name: "알림", purpose: "사용 습관 알림 및 기록 중 상태 표시", required: false },
      { name: "백그라운드 실행 (포그라운드 서비스·부팅 시 실행)", purpose: "화면 켜짐·꺼짐 기록", required: true },
    ],
    permissionNote: NETWORK_NOTE,
    sdks: ["admob", "ump"],
    backup: false,
  },
];

export interface TermsSection {
  title: string;
  body: (service: ServicePolicy) => string[];
  onlyIf?: (service: ServicePolicy) => boolean;
}

export const TERMS_SECTIONS: TermsSection[] = [
  {
    title: "목적",
    body: (s) => [
      `이 약관은 ${COMMON.operatorName}(이하 '운영자')가 제공하는 ${s.name} 앱(이하 '서비스')의 이용 조건과 절차, 운영자와 이용자의 권리·의무 및 책임 사항을 정합니다.`,
    ],
  },
  {
    title: "약관의 게시와 변경",
    body: () => [
      "운영자는 이 약관을 이용자가 쉽게 볼 수 있도록 이 페이지에 게시합니다.",
      "운영자는 「약관의 규제에 관한 법률」 등 관계 법령을 위반하지 않는 범위에서 약관을 바꿀 수 있으며, 바꿀 때는 시행일과 변경 사유를 정해 시행 7일 전부터(이용자에게 불리한 변경은 30일 전부터) 이 페이지에 알립니다.",
      "이용자가 바뀐 약관에 동의하지 않으면 서비스 이용을 중단하고 앱을 삭제할 수 있습니다.",
    ],
  },
  {
    title: "서비스의 제공과 변경",
    body: () => [
      "운영자는 서비스를 안정적으로 제공하기 위해 노력합니다. 다만 기능 개선, 운영체제나 스토어 정책 변경, 기술상 필요에 따라 서비스의 일부 또는 전부를 바꾸거나 중단할 수 있으며, 이용자에게 중요한 변경은 앱 업데이트 안내나 이 페이지로 미리 알립니다.",
    ],
  },
  {
    title: "이용자의 의무",
    body: () => [
      "이용자는 관계 법령과 이 약관을 지켜야 하며, 서비스 운영을 방해하거나 앱을 무단으로 복제·배포·변경하는 등 운영자나 제3자의 권리를 침해하는 행위를 해서는 안 됩니다.",
    ],
  },
  {
    title: "게시물의 관리",
    onlyIf: (s) => Boolean(s.accountDeletion),
    body: () => [
      "이용자가 공개로 설정한 글귀의 권리와 책임은 이용자에게 있습니다. 타인의 권리를 침해하거나 법령에 위반되는 게시물은 운영자가 공개 피드에서 숨기거나 삭제할 수 있습니다.",
      "책 속 문장을 인용할 때는 저작권법이 허용하는 범위에서 출처를 밝혀 인용해야 합니다.",
    ],
  },
  {
    title: "유료 서비스와 청약철회",
    onlyIf: (s) => s.sdks.includes("billing"),
    body: () => [
      "인앱 상품은 Google Play 결제로 구매하며, 가격과 내용은 구매 화면에 표시됩니다.",
      "이용자는 「전자상거래 등에서의 소비자보호에 관한 법률」에 따라 구매일부터 7일 이내에 청약을 철회할 수 있습니다. 다만 구매 즉시 사용되거나 지급되는 디지털 상품처럼 법령상 청약철회가 제한되는 상품은 구매 전에 그 사실을 알립니다.",
      "환불은 Google Play 환불 정책에 따라 Google Play를 통해 처리되며, 운영자에게 이메일로 요청할 수도 있습니다.",
    ],
  },
  {
    title: "광고",
    onlyIf: (s) => s.sdks.includes("admob"),
    body: () => [
      "서비스에는 무료 제공을 위해 Google AdMob 광고가 표시됩니다. 광고와 관련한 개인정보 처리는 위 개인정보처리방침을 따릅니다.",
    ],
  },
  {
    title: "지식재산권",
    body: () => [
      "서비스의 디자인, 소스 코드, 상표, 자체 제작 콘텐츠의 지식재산권은 운영자에게 있습니다. 이용자가 앱에 직접 입력·저장한 기록과 사진의 권리는 이용자에게 있습니다.",
    ],
  },
  {
    title: "책임의 제한",
    body: (s) => [
      "운영자는 천재지변이나 이에 준하는 불가항력, 이용자의 귀책 사유(기기 분실·초기화 등)로 생긴 손해에 대해서는 책임을 지지 않습니다. 다만 운영자의 고의 또는 중대한 과실로 생긴 손해는 그렇지 않습니다.",
      "서비스는 무료로 제공되며, 기기에 저장된 데이터는 이용자가 직접 관리합니다. 운영자는 중요한 데이터의 백업을 권장합니다.",
      ...(s.disclaimer ? [s.disclaimer] : []),
    ],
  },
  {
    title: "분쟁 해결과 준거법",
    body: () => [
      `서비스와 관련한 문의나 불만은 ${CONTACT}로 접수하며, 운영자는 성실하게 답변합니다.`,
      "이 약관은 대한민국 법령을 따르며, 서비스 이용과 관련한 분쟁은 「민사소송법」에 따른 관할 법원에서 해결합니다.",
    ],
  },
];
