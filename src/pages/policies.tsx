import React, { useEffect, useMemo, useState } from "react";
import Layout from "@theme/Layout";
import { COMMON_TERMS, ReleaseStage, SERVICE_POLICIES } from "../data/policies";
import styles from "./policies.module.css";

type FilterStage = "all" | ReleaseStage;

const STAGE_CLASS: Record<ReleaseStage, string> = {
  production: styles.stageProduction,
  testing: styles.stageTesting,
  draft: styles.stageDraft,
};

export default function PoliciesPage(): JSX.Element {
  const [stage, setStage] = useState<FilterStage>("all");
  const [query, setQuery] = useState("");
  const [activeHash, setActiveHash] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const syncHash = () => setActiveHash(window.location.hash.replace(/^#/, ""));
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICE_POLICIES.filter((item) => {
      if (stage !== "all" && item.stage !== stage) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.englishName.toLowerCase().includes(q) ||
        item.packageName.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q)
      );
    });
  }, [stage, query]);

  const counts = useMemo(
    () => ({
      all: SERVICE_POLICIES.length,
      production: SERVICE_POLICIES.filter((s) => s.stage === "production").length,
      testing: SERVICE_POLICIES.filter((s) => s.stage === "testing").length,
      draft: SERVICE_POLICIES.filter((s) => s.stage === "draft").length,
    }),
    []
  );

  const handleCopyLink = async (id: string) => {
    const url = `${window.location.origin}/policies#${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      window.location.hash = id;
    }
  };

  return (
    <Layout
      title="서비스 이용약관 및 개인정보처리방침"
      description="Bread & Butter Studio (C17AN)에서 운영하는 모든 Android 앱 및 서비스의 통합 이용약관과 개인정보처리방침입니다."
    >
      <div className={styles.page}>
        <header className={styles.topbar}>
          <a className={styles.wordmark} href="/">
            C17AN<span>®</span>
          </a>
          <nav className={styles.nav} aria-label="사이트 메뉴">
            <a href="/">WORK</a>
            <a href="/resume/">RESUME</a>
            <a href="/policies" aria-current="page">
              POLICIES
            </a>
          </nav>
        </header>

        <main className={styles.container}>
          <section className={styles.hero}>
            <span className={styles.eyebrow}>LEGAL &amp; PRIVACY HUB</span>
            <h1>서비스 이용약관 및 개인정보처리방침</h1>
            <p className={styles.heroDesc}>
              {COMMON_TERMS.operator}가 Google Play 등에 출시·테스트 중인 모든 애플리케이션의 공통
              서비스 이용약관과 앱별 개인정보처리방침을 한곳에서 확인할 수 있습니다. 각 앱의{" "}
              <code>#고유링크</code>를 Play Console 개인정보처리방침 URL로 직접 사용할 수 있습니다.
            </p>
            <div className={styles.metaRow}>
              <span>운영자: {COMMON_TERMS.operator}</span>
              <span>최종 업데이트: {COMMON_TERMS.updatedDate}</span>
              <span>
                대표 문의:{" "}
                <a href={`mailto:${COMMON_TERMS.contactEmail}`}>{COMMON_TERMS.contactEmail}</a>
              </span>
            </div>
          </section>

          <section className={styles.termsBox} aria-labelledby="common-terms-heading">
            <h2 id="common-terms-heading" className={styles.sectionTitle}>
              공통 서비스 이용약관
            </h2>
            <p className={styles.sectionSub}>시행일: {COMMON_TERMS.effectiveDate} · 전체 서비스 공통 적용</p>
            <div className={styles.termsGrid}>
              {COMMON_TERMS.sections.map((sec) => (
                <article key={sec.title} className={styles.termItem}>
                  <h3>{sec.title}</h3>
                  <p>{sec.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="app-policies-heading">
            <h2 id="app-policies-heading" className={styles.sectionTitle}>
              앱별 개인정보처리방침 ({SERVICE_POLICIES.length}개 서비스)
            </h2>
            <p className={styles.sectionSub}>
              앱 이름이나 패키지명으로 검색하거나 출시 단계별로 필터링할 수 있습니다.
            </p>

            <div className={styles.controls}>
              <div className={styles.tabs} role="tablist" aria-label="출시 단계 필터">
                {(
                  [
                    ["all", `전체 (${counts.all})`],
                    ["production", `프로덕션 (${counts.production})`],
                    ["testing", `비공개 테스트 (${counts.testing})`],
                    ["draft", `임시 저장 (${counts.draft})`],
                  ] as const
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    role="tab"
                    aria-selected={stage === value}
                    className={stage === value ? styles.tabActive : styles.tab}
                    onClick={() => setStage(value)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <input
                type="search"
                className={styles.searchInput}
                placeholder="앱 이름 또는 패키지명 검색..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="앱 이름 또는 패키지명 검색"
              />
            </div>

            <nav className={styles.quickIndex} aria-label="앱 바로가기">
              {filtered.map((item) => (
                <a key={item.id} href={`#${item.id}`} className={styles.quickChip}>
                  {item.name}
                </a>
              ))}
            </nav>

            <div className={styles.cards}>
              {filtered.map((item) => (
                <article
                  key={item.id}
                  id={item.id}
                  className={`${styles.card} ${activeHash === item.id ? styles.cardTarget : ""}`}
                >
                  <div className={styles.cardHeader}>
                    <div>
                      <h3 className={styles.cardTitle}>{item.name}</h3>
                      <span className={styles.packageName}>{item.packageName}</span>
                    </div>
                    <div className={styles.badges}>
                      <span className={`${styles.stageBadge} ${STAGE_CLASS[item.stage]}`}>
                        {item.stageLabel}
                      </span>
                      <button
                        type="button"
                        className={styles.copyBtn}
                        onClick={() => handleCopyLink(item.id)}
                      >
                        {copiedId === item.id ? "링크 복사됨" : "고유 링크 복사"}
                      </button>
                    </div>
                  </div>

                  <p className={styles.summary}>{item.summary}</p>

                  <div className={styles.detailGrid}>
                    <div className={styles.detailBlock}>
                      <h4>처리하는 정보</h4>
                      <ul>
                        {item.collectedData.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </div>

                    <div className={styles.detailBlock}>
                      <h4>주요 권한 및 제3자 SDK</h4>
                      <ul>
                        {item.permissions.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                        <li>제3자 SDK: {item.thirdPartySdks.join(", ")}</li>
                      </ul>
                    </div>

                    <div className={styles.detailBlock}>
                      <h4>보관 및 삭제</h4>
                      <p>{item.retentionAndDeletion}</p>
                    </div>
                  </div>

                  <div className={styles.cardFooter}>
                    <span>시행일: {item.effectiveDate}</span>
                    <span>
                      문의: <a href={`mailto:${item.contactEmail}`}>{item.contactEmail}</a>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>
      </div>
    </Layout>
  );
}
