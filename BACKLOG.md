# robertus.xyz — Agent Backlog

## Loop Protocol
Philosophy YouTube + website. Each task: implement change → build verify → commit to v5 → push → mark [x].

## Queue

- [x] Audit the site for any broken links or missing meta tags — fix all found issues and commit
- [ ] Add an RSS feed for the blog/essay section if not present
- [ ] Improve mobile responsiveness: check all pages at 375px width, fix overflow or layout issues
- [ ] Add structured data (JSON-LD schema) for VideoObject to any YouTube-linked content pages
- [ ] Set up a `content/queue/` folder structure with a template for new essays/videos — document it in README

## Notes
- Git: commit and push directly to v5 (the branch Netlify deploys), no feature branches
- After each change, verify the build passes before marking [x]
