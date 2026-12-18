import React from "react";
import Head from "@docusaurus/Head";

/**
 * 개인정보처리방침에는 보호책임자 실명이 있어 검색엔진 색인·캐시를 막는다.
 * robots.txt로 막으면 크롤러가 이 태그를 읽지 못해 외부 링크된 URL이 오히려 색인될 수 있으므로 쓰지 않는다.
 */
export default function NoIndex(): JSX.Element {
  return (
    <Head>
      <meta name="robots" content="noindex, nofollow, noarchive" />
    </Head>
  );
}
