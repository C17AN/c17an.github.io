import React, { useEffect } from "react";
import Layout from "@theme/Layout";
import NoIndex from "../../components/PolicyDetail/NoIndex";
import { COMMON, SERVICE_POLICIES } from "../../data/policies";
import styles from "../policies.module.css";

export default function PoliciesIndexPage(): JSX.Element {
  // 예전 링크(/policies#앱-id)로 들어오면 앱별 페이지로 보낸다.
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (hash && SERVICE_POLICIES.some((item) => item.id === hash)) {
      window.location.replace(`/policies/${hash}`);
    }
  }, []);

  const services = [...SERVICE_POLICIES].sort((a, b) => a.name.localeCompare(b.name, "ko"));

  return (
    <Layout
      title="개인정보처리방침 및 이용약관"
      description={`${COMMON.operatorName}가 운영하는 앱의 개인정보처리방침과 서비스 이용약관`}
    >
      <NoIndex />
      <div className={styles.page}>
        <header className={styles.docHeader}>
          <div className={styles.docHeaderInner}>
            <span className={styles.docHeaderTitle}>{COMMON.operatorName} 개인정보처리방침</span>
          </div>
        </header>

        <main className={styles.container}>
          <h1>개인정보처리방침 및 이용약관</h1>
          <p className={styles.lead}>
            {COMMON.operatorName}가 운영하는 앱의 개인정보처리방침과 서비스 이용약관입니다. 방침은 앱마다
            따로 적용되며, 아래 목록에서 앱을 선택하면 해당 문서를 볼 수 있습니다.
          </p>
          <dl className={styles.meta}>
            <dt>운영자</dt>
            <dd>{COMMON.operatorName}</dd>
            <dt>문의</dt>
            <dd>
              <a href={`mailto:${COMMON.contactEmail}`}>{COMMON.contactEmail}</a>
            </dd>
            <dt>시행일</dt>
            <dd>{COMMON.revisedDate}</dd>
          </dl>

          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">앱</th>
                  <th scope="col">패키지 이름</th>
                  <th scope="col">문서</th>
                </tr>
              </thead>
              <tbody>
                {services.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <span className={styles.appName}>{item.name}</span>
                      <span className={styles.appSummary}>{item.summary}</span>
                    </td>
                    <td className={styles.pkg}>{item.packageName}</td>
                    <td className={styles.links}>
                      <a href={`/policies/${item.id}`}>개인정보처리방침</a>
                      <a href={`/policies/${item.id}#terms`}>이용약관</a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </Layout>
  );
}
