# GenAI process log: rebuilding jaxsonrobson.com

A running record of how generative AI was used to rebuild this site, kept for the
GenAI course final project (EY Foundation). Add a new session entry each time you work
on the site with AI.

## Tools

| Tool | What it did |
| --- | --- |
| **Claude Code** (Anthropic's AI coding agent, cloud session) | Read the codebase, planned and made the changes, ran builds and browser tests, wrote this log |
| **Google Drive connector** (inside Claude) | Found my most recent real resume so the site uses true information |
| **Notion connector** (inside Claude) | Checked for career notes (nothing relevant found) |
| **Playwright** (headless browser, run by Claude) | Screenshotted the site on desktop and iPhone and tested the download button |
| **Next.js, Tailwind CSS, @react-pdf/renderer** | The site framework, styling, and PDF generator Claude chose and configured |

## Session 1: cut the site down to real content and add a resume download

**My prompt** (with screenshots of the assignment attached):

> This repo for jaxsonrobson.com is outdated. I want to use it for this school project and
> cut it down to real stuff and make it a useful website to have. I want users to be able to
> download my resume off the site, and I want your recommendations on how to completely do
> over the site to make it more professional.

### What the AI did, step by step

1. **Audited the existing site.** It read every file and found that nearly all the content
   was placeholder text: made-up employers ("University Consulting Group", "Prior
   Organization"), made-up metrics ("$8,000 in annual cost savings"), generic essays,
   a reading list, and a certification I don't have.
2. **Checked the live site.** jaxsonrobson.com was serving that placeholder content, and
   its "Download resume" button returned a 404 error.
3. **Found my real resume.** It searched my Google Drive, found my February 2025 resume
   (PDF and Word versions), and used only those facts.
4. **Made privacy decisions.** The GitHub repo is public, so it left my street address and
   phone number out of the code, the site, and the PDF.
5. **Restructured the site.** It deleted 6 pages and ~25 files and replaced them with one
   page: intro, experience, education, skills, and contact. It also set up redirects so
   old links still land somewhere sensible.
6. **Built the resume download.** It put all content in one file
   (`src/content/profile.ts`) that generates both the web page and the PDF, so the two
   can never get out of sync.
7. **Tested and fixed its own mistakes:**
   - The social-sharing image crashed when built. It found and fixed the bug.
   - The PDF spilled one line onto a second page, and the name overlapped the headline.
     It tightened the layout to one clean page.
   - Letter-spaced headings extracted as "E D U C AT I O N", which hiring software
     would misread, so it removed the letter-spacing.
   - It clicked the download button in a real browser to confirm the file downloads as
     `Jaxson-Robson-Resume.pdf`.
   - On iPhone, the location line wrapped awkwardly, so it fixed that.
8. **Rewrote my resume bullets.** It kept the facts but cut buzzwords and sales jargon
   ("customer conversion" for mission work) that recruiters often find off-putting.

### Challenges and decisions (good material for the video)

- **AI can make a site look impressive while saying things that aren't true.** The old
  site looked polished, but the content wasn't real. Grounding the AI in my actual
  resume was the most important step.
- **The AI asked about facts instead of guessing.** It flagged that my resume is from
  February 2025 and asked me to confirm what's current, rather than inventing anything.
- **Privacy matters with public code.** The AI noticed the repo is public and kept
  personal contact details out of it.

### Evidence to show in the video

- This file, plus the git history (`git log`): the "before" commit vs. the rebuild.
- The pull request on GitHub, which links to the full Claude Code session transcript.
- Before/after screenshots of the site and the generated PDF.

## Session template (copy for each new session)

```
## Session N: <goal>
**My prompt:** <paste it>
**What the AI did:** <steps>
**What I changed or rejected:** <your judgment calls>
**Challenges:** <what was hard or surprising>
```
