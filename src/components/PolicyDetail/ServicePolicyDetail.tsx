import React from "react";
import Layout from "@theme/Layout";
import { COMMON_TERMS, ReleaseStage, SERVICE_POLICIES } from "../../data/policies";
import styles from "./ServicePolicyDetail.module.css";

const STAGE_CLASS: Record<ReleaseStage, string> = {
  production: styles.stageProduction,
  testing: styles.stageTesting,
  draft: styles.stageDraft,
};

interface Props {
  id: string;
}

export default function ServicePolicyDetail({ id }: Props): JSX.Element {
  const service = SERVICE_POLICIES.find((item) => item.id === id);

  if (!service) {
    return (
      <Layout title="정책 문서를 찾을 수 없습니다">
        <main className={styles.container}>
          <h1>정책 문서를 찾을 수 없습니다.</h1>
          <a href="/policies">전체 서비스 약관 목록으로 이동</a>
        </main>
      </Layout>
    );
  }

  return (
    <Layout
      title={`${service.name} 개인정보처리방침 및 이용약관`}
      description={`${service.name} (${service.packageName})의 개인정보처리방침 및 서비스 이용약관입니다.`}
    >
      <div className={styles.page}>
        <header className={styles.topbar}>
          <a className={styles.wordmark} href="/">
            C17AN<span>®</span>
          </a>
          <nav className={styles.nav} aria-label="사이트 메뉴">
            <a href="/">WORK</a>
            <a href="/resume/">RESUME</a>
            <a href="/policies">POLICIES</a>
          </nav>
        </header>

        <main className={styles.container}>
          <a href="/policies" className={styles.breadcrumb}>
            ← 전체 서비스 약관 목록
          </a>

          <section className={styles.header}>
            <div className={styles.headerTop}>
              <span className={`${styles.badge} ${STAGE_CLASS[service.stage]}`}>
                {service.stageLabel}
              </span>
              <span className={styles.packageName}>{service.packageName}</span>
            </div>
            <h1>{service.name}</h1>
            <p className={styles.summary}>{service.summary}</p>
            <div className={styles.metaRow}>
              <span>운영자: {COMMON_TERMS.operator}</span>
              <span>시행일: {service.effectiveDate}</span>
              <span>최종 업데이트: {COMMON_TERMS.updatedDate}</span>
              <span>
                문의: <a href={`mailto:${service.contactEmail}`}>{service.contactEmail}</a>
              </span>
            </div>
          </section>

          <section className={styles.docSection} aria-labelledby="privacy-heading">
            <h2 id="privacy-heading">개인정보처리방침 (Privacy Policy)</h2>
            <p className={styles.sectionLead}>
              본 방침은 {service.name}({service.packageName})에만 적용됩니다.
            </p>

            <article className={styles.article}>
              <h3>1. 수집 및 처리하는 정보</h3>
              <ul>
                {service.collectedData.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className={styles.article}>
              <h3>2. 앱 권한 및 제3자 SDK</h3>
              <ul>
                {service.permissions.map((perm) => (
                  <li key={perm}>권한: {perm}</li>
                ))}
                <li>연동 제3자 SDK: {service.thirdPartySdks.join(", ")}</li>
              </ul>
            </article>

            <article className={styles.article}>
              <h3>3. 정보의 보관 기간 및 파기</h3>
              <p>{service.retentionAndDeletion}</p>
            </article>

            <article className={styles.article}>
              <h3>4. 아동의 개인정보 보호</h3>
              <p>
                본 앱은 만 13세(또는 거주 국가 법령상 최소 연령) 미만 아동을 대상으로 하지 않으며,
                아동의 개인정보를 고의로 수집하지 않습니다.
              </p>
            </article>

            <article className={styles.article}>
              <h3>5. 개인정보 보호 문의</h3>
              <p>
                개인정보 처리와 관련한 문의 및 삭제 요청은{" "}
                <a href={`mailto:${service.contactEmail}`}>{service.contactEmail}</a>로 연락해 주시기
                바랍니다.
              </p>
            </article>
          </section>

          <section className={styles.docSection} aria-labelledby="terms-heading">
            <h2 id="terms-heading">서비스 이용약관 (Terms of Service)</h2>
            <p className={styles.sectionLead}>
              시행일: {COMMON_TERMS.effectiveDate} · {service.name} 서비스 이용 기준
            </p>

            {COMMON_TERMS.sections.map((sec) => (
              <article key={sec.title} className={styles.article}>
                <h3>{sec.title}</h3>
                <p>{sec.body}</p>
              </article>
            ))}
          </section>

          <footer className={styles.footerNav}>
            <a href="/policies">← 다른 서비스 약관 보기</a>
            <span>{COMMON_TERMS.operator}</span>
          </footer>
        </main>
      </div>
    </Layout>
  );
}
