// src/theme/Root.js
import React from 'react';
import Head from '@docusaurus/Head';
import { useLocation } from '@docusaurus/router';

// Thin pages kept out of Google (added 2026-12-05): blog tag pages, author pages, blog pagination
// (/blog/page/N, /blog/tags/x/page/N, /blog/authors/x/authors/N) and /search. The search plugin
// marks /search with property="robots", which Google ignores, so it gets a real name="robots" here too.
// Docusaurus drops noindex pages from sitemap.xml; docusaurus.config.js lists the same routes in
// sitemap.ignorePatterns. Keep the two in sync.
const NOINDEX_PATH = /^\/(blog\/(tags|authors|page)(\/.*)?|search)\/?$/;

export default function Root({ children }) {
  const { pathname } = useLocation();
  return (
    <>
      {NOINDEX_PATH.test(pathname) && (
        <Head>
          <meta name="robots" content="noindex, follow" />
        </Head>
      )}
      {children}
    </>
  );
}
