# Task Spec (for AI Dev Agent)

title: Implement tenant-aware template upload

context:
  repo: <your repo URL>
  stack: node+ts, react, postgres, prisma, playwright

requirements:
  - Add /api/templates/upload (multipart)
  - Extract {{placeholders}} from .docx/.html
  - Save to DB with tenant_id from JWT

acceptance_criteria:
  - Upload .docx -> API returns { placeholders: [...] }
  - Only tenant’s templates visible to that tenant
  - Unit tests for extractor; e2e upload flow in Playwright

constraints:
  - Code in /apps/api/src/templates
  - TS strict mode; ESLint clean
  - Update README with run/test instructions

deliverables:
  - PR with code, tests, docs
  - Summary of design decisions in PR description
