import React from "react";
import Layout from "@theme/Layout";
import NoIndex from "./NoIndex";
import {
  COMMON,
  POLICY_HISTORY,
  SDK_INFO,
  SERVICE_POLICIES,
  ServicePolicy,
  TERMS_SECTIONS,
} from "../../data/policies";
import styles from "./ServicePolicyDetail.module.css";

interface Props {
  id: string;
}

interface TocItem {
  id: string;
  title: string;
}

function buildPrivacyToc(service: ServicePolicy): TocItem[] {
  const usesAds = service.sdks.includes("admob");
  const items: TocItem[] = [
    { id: "p-purpose", title: "처리 목적" },
    { id: "p-items", title: "처리 항목 및 보유 기간" },
    { id: "p-third-party", title: "제3자 제공" },
    { id: "p-transfer", title: "처리위탁·외부 수집 및 국외 이전" },
    { id: "p-permissions", title: "앱 접근 권한" },
    { id: "p-destruction", title: "파기 절차 및 방법" },
    { id: "p-rights", title: "정보주체의 권리" },
    { id: "p-security", title: "안전성 확보 조치" },
  ];
  if (usesAds) items.push({ id: "p-ads", title: "광고 식별자 및 맞춤형 광고" });
  items.push(
    { id: "p-children", title: "아동의 개인정보" },
    { id: "p-officer", title: "개인정보 보호책임자" },
    { id: "p-remedy", title: "권익침해 구제 방법" },
    { id: "p-changes", title: "처리방침의 변경" }
  );
  return items;
}

function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ServicePolicyDetail({ id }: Props): JSX.Element {
  const service = SERVICE_POLICIES.find((item) => item.id === id);

  if (!service) {
    return (
      <Layout title="문서를 찾을 수 없습니다">
      <NoIndex />
        <main className={`${styles.page} ${styles.notFound}`}>
          <h1>문서를 찾을 수 없습니다.</h1>
          <a href="/policies">서비스 목록으로 이동</a>
        </main>
      </Layout>
    );
  }

  const toc = buildPrivacyToc(service);
  const sdks = service.sdks.map((key) => SDK_INFO[key]);
  const usesAds = service.sdks.includes("admob");
  const hasAccount = Boolean(service.accountDeletion);
  const officer = COMMON.privacyOfficer;
  const sectionNo = (sectionId: string) => toc.findIndex((t) => t.id === sectionId) + 1;
  const H = ({ sid }: { sid: string }) => (
    <h3>
      제{sectionNo(sid)}조 ({toc.find((t) => t.id === sid)?.title})
    </h3>
  );
  const terms = TERMS_SECTIONS.filter((sec) => !sec.onlyIf || sec.onlyIf(service));

  return (
    <Layout
      title={`${service.name} 개인정보처리방침`}
      description={`${service.name}(${service.packageName})의 개인정보처리방침 및 서비스 이용약관`}
    >
      <NoIndex />
      <div className={styles.page}>
        <header className={styles.docHeader}>
          <div className={styles.docHeaderInner}>
            <a className={styles.docHeaderTitle} href="/policies">
              {COMMON.operatorName} 개인정보처리방침
            </a>
            <a className={styles.docHeaderLink} href="/policies">
              전체 서비스 목록
            </a>
          </div>
        </header>

        <div className={styles.layout}>
          <nav className={styles.toc} aria-label="목차">
            <p className={styles.tocTitle}>개인정보처리방침</p>
            <ol>
              {toc.map((t, i) => (
                <li key={t.id}>
                  <a href={`#${t.id}`}>
                    {i + 1}. {t.title}
                  </a>
                </li>
              ))}
            </ol>
            <p className={styles.tocTitle}>서비스 이용약관</p>
            <ol>
              {terms.map((sec, i) => (
                <li key={sec.title}>
                  <a href={`#t-${i + 1}`}>
                    {i + 1}. {sec.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <main className={styles.doc}>
            <p className={styles.breadcrumb}>
              <a href="/policies">전체 서비스</a> / {service.name}
            </p>
            <h1>{service.name} 개인정보처리방침</h1>
            <dl className={styles.meta}>
              <dt>적용 대상</dt>
              <dd>
                {service.name} Android 앱 ({service.packageName})
              </dd>
              <dt>운영자</dt>
              <dd>{COMMON.operatorName}</dd>
              <dt>시행일</dt>
              <dd>{COMMON.revisedDate}</dd>
              <dt>최초 시행일</dt>
              <dd>{service.effectiveDate}</dd>
            </dl>

            <p className={styles.intro}>
              {COMMON.operatorName}(이하 &lsquo;운영자&rsquo;)는 「개인정보 보호법」 등 관련 법령을
              지키며, {service.name}(이하 &lsquo;앱&rsquo;) 이용자의 개인정보를 보호하고 관련 고충을
              신속하게 처리하기 위해 다음과 같이 개인정보처리방침을 수립·공개합니다.
            </p>

            <section className={styles.summaryBox} aria-labelledby="summary-heading">
              <h2 id="summary-heading">한눈에 보기</h2>
              <dl>
                <dt>저장 위치</dt>
                <dd>{service.storage}</dd>
                <dt>회원가입</dt>
                <dd>{hasAccount ? "Google 계정 로그인 필요" : "없음"}</dd>
                <dt>제3자 제공</dt>
                <dd>없음</dd>
                <dt>외부 서비스</dt>
                <dd>
                  {sdks.length > 0
                    ? `있음 (${Array.from(new Set(sdks.map((s) => s.recipient))).join(", ")})`
                    : "없음"}
                </dd>
                <dt>광고</dt>
                <dd>{usesAds ? "Google AdMob 광고 표시" : "없음"}</dd>
              </dl>
            </section>

            <h2 className={styles.partTitle} id="privacy">
              개인정보처리방침
            </h2>

            <section className={styles.section} id="p-purpose">
              <H sid="p-purpose" />
              <p>운영자는 다음 목적에 필요한 범위에서만 개인정보를 처리하며, 목적이 바뀌면 「개인정보 보호법」 제18조에 따라 별도 동의를 받는 등 필요한 조치를 합니다.</p>
              <ul>
                {Array.from(new Set(service.processing.map((p) => p.purpose))).map((purpose) => (
                  <li key={purpose}>{purpose}</li>
                ))}
              </ul>
            </section>

            <section className={styles.section} id="p-items">
              <H sid="p-items" />
              <Table
                head={["구분", "처리 항목", "처리 목적", "보유 기간"]}
                rows={service.processing.map((p) => [
                  p.required ? "필수" : "선택",
                  p.items,
                  p.purpose,
                  p.retention,
                ])}
              />
              {service.backup && (
                <p className={styles.note}>
                  Android 기기의 자동 백업 기능을 켜 두었다면, 앱 데이터가 이용자 본인의 Google
                  계정(Google 드라이브)에 백업될 수 있습니다. 이 백업은 이용자의 Google 계정에 저장되며
                  운영자는 백업 데이터에 접근할 수 없습니다. 기기 설정에서 백업을 끌 수 있습니다.
                </p>
              )}
            </section>

            <section className={styles.section} id="p-third-party">
              <H sid="p-third-party" />
              <p>
                운영자는 이용자의 개인정보를 제1조의 목적 범위에서만 처리하며, 이용자의 동의나 법률의
                특별한 규정 등 「개인정보 보호법」 제17조·제18조에 해당하는 경우를 제외하고는 제3자에게
                제공하지 않습니다.{sdks.some((s) => s.kind === "직접 수집") &&
                  " 다만 앱에 포함된 외부 사업자의 SDK가 정보를 직접 수집하는 경우는 제4조에 따로 밝힙니다."}
              </p>
            </section>

            <section className={styles.section} id="p-transfer">
              <H sid="p-transfer" />
              {sdks.length === 0 ? (
                <p>운영자는 개인정보 처리 업무를 외부에 위탁하지 않으며, 개인정보를 국외로 이전하지 않습니다.</p>
              ) : (
                <>
                  <p>
                    앱은 기능 제공을 위해 아래 외부 서비스를 이용합니다. &lsquo;처리위탁&rsquo;은 운영자를 대신해
                    개인정보를 처리하는 경우이고, &lsquo;직접 수집&rsquo;은 외부 사업자가 앱에 포함된 SDK로 정보를
                    직접 수집해 자신의 개인정보처리방침에 따라 이용하는 경우입니다. 이전 국가가 대한민국 밖인
                    경우 「개인정보 보호법」 제28조의8 제1항 제3호에 따라 아래 사항을 공개하고 국외로
                    이전합니다.
                  </p>
                  <Table
                    head={["이전받는 자", "이전 항목", "이전 목적", "이전 시기·방법", "보유 기간"]}
                    rows={sdks.map((s) => [
                      <>
                        <strong>{s.recipient}</strong>
                        <br />
                        <span className={styles.note}>
                          {s.name}
                          <br />
                          {s.kind} · {s.country}
                        </span>
                        <br />
                        <a href={s.contactUrl} target="_blank" rel="noopener noreferrer">
                          개인정보 문의
                        </a>
                      </>,
                      s.items,
                      s.purpose,
                      s.timing,
                      <>
                        {s.retention}{" "}
                        <a href={s.policyUrl} target="_blank" rel="noopener noreferrer">
                          (정책 보기)
                        </a>
                      </>,
                    ])}
                  />
                  <p>
                    <strong>이전을 거부하는 방법:</strong>{" "}
                    {sdks.map((s) => s.refuse).filter((v, i, a) => a.indexOf(v) === i).join(" ")}
                  </p>
                </>
              )}
            </section>

            <section className={styles.section} id="p-permissions">
              <H sid="p-permissions" />
              {service.permissions.length === 0 ? (
                <p>
                  앱은 이용자에게 허용을 요청하는 접근 권한을 사용하지 않습니다.
                  {service.permissionNote &&
                    " 인터넷 연결, 네트워크 상태 확인, 광고 ID 등 설치 시 자동으로 허용되는 일반 권한만 사용합니다."}
                </p>
              ) : (
                <>
                  <Table
                    head={["권한", "용도", "구분"]}
                    rows={service.permissions.map((p) => [p.name, p.purpose, p.required ? "필수" : "선택"])}
                  />
                  <p>
                    선택 권한은 허용하지 않아도 앱의 기본 기능을 이용할 수 있습니다. 허용한 권한은 기기의
                    설정 &gt; 애플리케이션 &gt; {service.name} &gt; 권한에서 언제든 철회할 수 있습니다.
                  </p>
                  {service.permissionNote && <p className={styles.note}>{service.permissionNote}</p>}
                </>
              )}
            </section>

            <section className={styles.section} id="p-destruction">
              <H sid="p-destruction" />
              <ul>
                <li>운영자는 보유 기간이 끝나거나 처리 목적을 달성한 개인정보를 지체 없이 파기합니다.</li>
                <li>
                  기기에 저장된 데이터는 이용자가 앱을 삭제하거나 기기 설정에서 앱 데이터를 삭제하면 즉시
                  삭제되며, 복구할 수 없습니다.
                </li>
                {hasAccount && (
                  <li>
                    서버에 저장된 데이터는 계정 삭제를 요청하면 복구할 수 없는 방법으로 지체 없이
                    삭제합니다.
                  </li>
                )}
                <li>전자적 파일은 복원할 수 없는 기술적 방법으로 파기하며, 종이 문서로는 개인정보를 보관하지 않습니다.</li>
              </ul>
            </section>

            <section className={styles.section} id="p-rights">
              <H sid="p-rights" />
              <p>
                이용자는 운영자에 대해 언제든지 개인정보 열람, 정정·삭제, 처리정지 및 동의 철회를 요구할
                수 있습니다(「개인정보 보호법」 제35조~제37조).
              </p>
              <ul>
                <li>
                  기기에만 저장된 데이터는 운영자가 보관하지 않으므로, 이용자가 앱 안에서 직접 확인·수정하거나
                  앱 삭제로 지울 수 있습니다.
                </li>
                {hasAccount && <li>계정 및 서버 데이터 삭제: {service.accountDeletion}</li>}
                <li>
                  권리 행사는 이메일(<a href={`mailto:${service.contactEmail}`}>{service.contactEmail}</a>)로
                  요청할 수 있으며, 운영자는 요청을 받은 날부터 10일 이내에 조치하고 결과를 알려 드립니다.
                </li>
                <li>법정대리인이나 위임을 받은 사람을 통해서도 권리를 행사할 수 있습니다.</li>
              </ul>
            </section>

            <section className={styles.section} id="p-security">
              <H sid="p-security" />
              <ul>
                <li>개인정보를 처리하는 사람을 운영자 본인으로 한정합니다.</li>
                <li>기기에 저장된 앱 데이터는 Android의 앱 격리(샌드박스)로 보호되어 다른 앱이 읽을 수 없습니다.</li>
                {sdks.length > 0 && <li>외부 서비스로 보내는 데이터는 암호화된 통신(HTTPS)으로 전송합니다.</li>}
                {hasAccount ? (
                  <li>서버의 개인 데이터는 접근 통제 규칙을 적용해 로그인한 본인만 읽고 쓸 수 있습니다.</li>
                ) : (
                  <li>운영자는 별도의 서버에 이용자의 개인정보를 보관하지 않습니다.</li>
                )}
              </ul>
            </section>

            {usesAds && (
              <section className={styles.section} id="p-ads">
                <H sid="p-ads" />
                <p>
                  앱은 무료 제공을 위해 Google AdMob 광고를 표시합니다. Google 등 제3자 광고 사업자는 기기의
                  광고 식별자(Android 광고 ID)와 앱 이용 기록(광고 조회·클릭 등 행태정보)을 이용해 광고를
                  제공하고 성과를 측정할 수 있습니다. Google의 데이터 이용 방식은{" "}
                  <a
                    href="https://policies.google.com/technologies/partner-sites?hl=ko"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Google 파트너 사이트 및 앱 데이터 사용 정책
                  </a>
                  에서 확인할 수 있습니다.
                </p>
                <Table
                  head={["수집 항목", "수집 방법", "목적", "보유 기간"]}
                  rows={[
                    [
                      "광고 식별자, 광고 조회·클릭 기록, 기기·앱 정보, IP 주소",
                      "앱 실행 및 광고 표시 시 Google Mobile Ads SDK가 자동 수집",
                      "광고 표시, 맞춤형 광고 제공, 광고 성과 측정, 부정 클릭 방지",
                      "Google 정책에 따름",
                    ],
                  ]}
                />
                <p>
                  <strong>맞춤형 광고 거부 방법:</strong> 기기의 설정 &gt; 개인정보 보호(또는 Google) &gt;
                  광고에서 &lsquo;광고 ID 삭제&rsquo; 또는 &lsquo;광고 ID 재설정&rsquo;을 선택하면 맞춤형 광고를
                  받지 않을 수 있습니다. 거부해도 광고는 표시되지만 관심사 기반 광고가 아닌 일반 광고가
                  표시됩니다.
                  {service.sdks.includes("ump") &&
                    " 유럽경제지역(EEA)·영국 등 동의가 필요한 지역에서는 앱 실행 시 광고 동의 화면이 표시됩니다. 선택을 바꾸려면 기기 설정에서 앱 데이터를 삭제한 뒤 앱을 다시 실행하면 동의 화면이 다시 표시됩니다."}
                </p>
              </section>
            )}

            <section className={styles.section} id="p-children">
              <H sid="p-children" />
              <p>
                앱은 만 14세 미만 아동을 대상으로 하지 않으며, 만 14세 미만 아동의 개인정보를 알면서
                수집하지 않습니다. 만 14세 미만 아동의 개인정보가 처리된 사실을 알게 되면 법정대리인의
                요청에 따라 지체 없이 삭제합니다.
              </p>
            </section>

            <section className={styles.section} id="p-officer">
              <H sid="p-officer" />
              <p>
                운영자는 개인정보 처리에 관한 업무를 총괄하고, 이용자의 불만 처리와 피해 구제를 위해 아래와
                같이 개인정보 보호책임자를 지정합니다.
              </p>
              <Table
                head={["구분", "내용"]}
                rows={[
                  ["개인정보 보호책임자", officer.name],
                  ["연락처", <a href={`mailto:${service.contactEmail}`}>{service.contactEmail}</a>],
                ]}
              />
            </section>

            <section className={styles.section} id="p-remedy">
              <H sid="p-remedy" />
              <p>
                개인정보 침해에 대한 신고나 상담이 필요하면 아래 기관에 문의할 수 있습니다. 운영자의 자율적인
                개인정보 불만 처리나 피해 구제 결과에 만족하지 못한 경우에도 도움을 받을 수 있습니다.
              </p>
              <Table
                head={["기관", "연락처"]}
                rows={[
                  [
                    "개인정보분쟁조정위원회",
                    <>
                      (국번 없이) 1833-6972 ·{" "}
                      <a href="https://www.kopico.go.kr" target="_blank" rel="noopener noreferrer">
                        www.kopico.go.kr
                      </a>
                    </>,
                  ],
                  [
                    "개인정보침해신고센터 (한국인터넷진흥원)",
                    <>
                      (국번 없이) 118 ·{" "}
                      <a href="https://privacy.kisa.or.kr" target="_blank" rel="noopener noreferrer">
                        privacy.kisa.or.kr
                      </a>
                    </>,
                  ],
                  [
                    "대검찰청",
                    <>
                      (국번 없이) 1301 ·{" "}
                      <a href="https://www.spo.go.kr" target="_blank" rel="noopener noreferrer">
                        www.spo.go.kr
                      </a>
                    </>,
                  ],
                  [
                    "경찰청",
                    <>
                      (국번 없이) 182 ·{" "}
                      <a href="https://ecrm.police.go.kr" target="_blank" rel="noopener noreferrer">
                        ecrm.police.go.kr
                      </a>
                    </>,
                  ],
                ]}
              />
            </section>

            <section className={styles.section} id="p-changes">
              <H sid="p-changes" />
              <p>
                이 개인정보처리방침은 {COMMON.revisedDate}부터 적용됩니다. 내용을 추가·삭제·수정하면 시행
                7일 전부터 이 페이지를 통해 알리며, 이용자 권리에 중요한 변경은 30일 전부터 알립니다.
              </p>
            </section>

            <div className={styles.history}>
              <h3>변경 이력</h3>
              <Table
                head={["시행일", "내용"]}
                rows={[
                  ...POLICY_HISTORY.map((h) => [h.date, h.summary]),
                  [service.effectiveDate, "최초 시행"],
                ]}
              />
              <p className={styles.note}>
                이전 버전의 방침은 <a href={`mailto:${service.contactEmail}`}>{service.contactEmail}</a>로
                요청하면 보내 드립니다.
              </p>
            </div>

            <h2 className={styles.partTitle} id="terms">
              서비스 이용약관
            </h2>
            {terms.map((sec, i) => (
              <section key={sec.title} className={styles.section} id={`t-${i + 1}`}>
                <h3>
                  제{i + 1}조 ({sec.title})
                </h3>
                {sec.body(service).map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </section>
            ))}
            <section className={styles.section}>
              <h3>부칙</h3>
              <p>이 약관은 {COMMON.revisedDate}부터 시행합니다.</p>
            </section>

            <footer className={styles.docFooter}>
              <span>
                {COMMON.operatorName} · 문의 <a href={`mailto:${service.contactEmail}`}>{service.contactEmail}</a>
              </span>
              <a href="/policies">전체 서비스 목록</a>
            </footer>
          </main>
        </div>
      </div>
    </Layout>
  );
}
