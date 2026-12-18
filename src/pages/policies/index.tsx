import React, { useEffect, useMemo, useState } from "react";
import Layout from "@theme/Layout";
import { COMMON_TERMS, ReleaseStage, SERVICE_POLICIES } from "../../data/policies";
import styles from "../policies.module.css";

type FilterStage = "all" | ReleaseStage;

const STAGE_CLASS: Record<ReleaseStage, string> = {
  production: styles.stageProduction,
  testing: styles.stageTesting,
  draft: styles.stageDraft,
};

export default function PoliciesIndexPage(): JSX.Element {
  const [stage, setStage] = useState<FilterStage>("all");
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (hash && SERVICE_POLICIES.some((item) => item.id === hash)) {
      window.location.replace(`/policies/${hash}`);
    }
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
    const url = `${window.location.origin}/policies/${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      window.location.href = `/policies/${id}`;
    }
  };

  return (
    <Layout
      title="서비스 이용약관 및 개인정보처리방침 목록"
      description="Bread & Butter Studio (C17AN)에서 운영하는 모든 Android 앱의 개별 개인정보처리방침 및 이용약관 허브입니다."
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
            <span className={styles.eyebrow}>LEGAL &amp; PRIVACY DIRECTORY</span>
            <h1>서비스별 약관 및 개인정보처리방침</h1>
            <p className={styles.heroDesc}>
              {COMMON_TERMS.operator}에서 운영하는 각 앱의 개인정보처리방침과 서비스 이용약관은
              앱별 독립 경로(<code>/policies/&lt;앱-경로&gt;</code>)로 분리되어 제공됩니다. 아래
              목록에서 해당 서비스를 선택해 문서를 확인하세요.
            </p>
            <div className={styles.metaRow}>
              <span>운영자: {COMMON_TERMS.operator}</span>
              <span>등록 서비스: {SERVICE_POLICIES.length}개</span>
              <span>최종 업데이트: {COMMON_TERMS.updatedDate}</span>
              <span>
                대표 문의:{" "}
                <a href={`mailto:${COMMON_TERMS.contactEmail}`}>{COMMON_TERMS.contactEmail}</a>
              </span>
            </div>
          </section>

          <section aria-labelledby="app-policies-heading">
            <h2 id="app-policies-heading" className={styles.sectionTitle}>
              서비스 목록
            </h2>
            <p className={styles.sectionSub}>
              각 앱 카드를 클릭하면 해당 앱 전용 개인정보처리방침 및 이용약관 페이지로 이동합니다.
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

            <div className={styles.cards}>
              {filtered.map((item) => (
                <article key={item.id} className={styles.card}>
                  <div className={styles.cardHeader}>
                    <div>
                      <h3 className={styles.cardTitle}>
                        <a
                          href={`/policies/${item.id}`}
                          style={{ color: "inherit", textDecoration: "none" }}
                        >
                          {item.name}
                        </a>
                      </h3>
                      <span className={styles.packageName}>
                        {item.packageName} · /policies/{item.id}
                      </span>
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
                        {copiedId === item.id ? "URL 복사됨" : "독립 URL 복사"}
                      </button>
                    </div>
                  </div>

                  <p className={styles.summary}>{item.summary}</p>

                  <div className={styles.cardFooter}>
                    <span>시행일: {item.effectiveDate}</span>
                    <a href={`/policies/${item.id}`}>약관 및 개인정보처리방침 보기 →</a>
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
