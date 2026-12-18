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
| **Claude** (the app, session 2) | Checked the handoff against the live site and my real history, moved the work to the right repo, rewrote the content, redesigned the site |
| **Claude** (the app, session 3) | Reviewed the site, upgraded Next.js, studied ollivere.co, and rebuilt the design in its style |
| **Next.js, Tailwind CSS, @react-pdf/renderer** | The site framework, styling, and PDF generator Claude chose and configured (the PDF generator was removed in session 3) |
| **GSAP and Lenis** | Scroll animation and smooth-scrolling libraries added in session 3 |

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
- The pull request on GitHub, which links to the Claude Code session. It is in the older
  `personal-site` repo, not this one: https://github.com/Jaxson0827/personal-site/pull/1.
  Session 2 moved its commits here.
- Before/after screenshots of the site and the generated PDF.

### Later in session 1

- I uploaded a headshot. Claude Code cropped it, stripped the metadata, and added it.
- I found out that Claude Code had no memory of my other Claude chats. It didn't know my
  job, my projects, or my newer resume, so it drafted my current role from what it could
  find in connected tools and marked it as unconfirmed.
- I changed the goal of the site: position it for venture capital internships.
- I had Claude Code write a handoff document so another session could take over.

## Session 2: check the handoff, fix the facts, and redesign

**Tool:** Claude (the app), which can use my past chats, saved memory, calendar, a web
browser, and GitHub.

**My prompts:**

> i am trying to create a personal website for this IS final. i didnt realize that claude
> code had no memory of who i am or what i do so it was just completely missing context but
> it started working on it. i need you to look at the site and tell me exactly what we need
> to do to make it professional and complete. [...] this is the summary that the lacking
> context claude code session gave me to hand off to you but take its content with a grain
> of salt

> youre right i double checked with the claude code session [...] i want to take the
> recommended option it gave

> make the email [my Gmail] [...] i don't think we need to worry about an AI ask about me
> chat, i think the key is that AI is used to create the project not just be apart of the
> product

### What the AI did, step by step

1. **Checked the handoff instead of trusting it.** It compared every claim with the live
   site, the code, and what it already knew about me. Several were wrong:
   - **The wrong repo.** The rebuild was in `personal-site`, but the live site matched
     `jaxsonrobson.com`. Claude proved it by finding sentences on the live site that exist in
     only one of the two. Merging the first pull request would have changed nothing.
   - **A dead email address.** The site's contact address had no mail records, so any
     message sent to it would have been lost.
   - **The wrong facts about me.** Job title, start date, degree, and city all disagreed with
     my current resume.
   - **An empty project.** One of the suggested "strong candidates" was an empty repo.
2. **Moved the work with its history.** Both repos started from the same first commit, so it
   merged the rebuild and kept every earlier commit.
3. **Rewrote the content** from my current resume, and left out my employer's figures,
   suppliers, and pending deals because the site is public.
4. **Added a projects section.** It opened each live site, checked what it does, and took the
   screenshots itself.
5. **Redesigned the site.** The hero comes from my actual industry: fabricators paint steel
   with blue layout fluid and scribe lines into it before cutting. The background is that
   blue, and my name is scribed, traced, and "cut" when the page loads.
6. **Tested it and fixed its own mistakes.** The resume ran one line onto a second page, and a
   screenshot had a clipped caption. It also found that links shared on LinkedIn would have
   previewed badly, because the site didn't know its own address, and fixed that in code.

### Later in session 2

- **Header link (`c40fd5e`).** The resume link in the top right became a "Connect on LinkedIn"
  button. The resume download stayed where it was, as the main button under the intro.
- **Header on phones (`40d2d4b`).** The first version of that button was hidden on phones. It now
  shows there too, shortened to "LinkedIn", and the four page links sit two by two so they all fit
  beside it.

### What I decided or rejected

- I took the AI's handoff "with a grain of salt" and asked a second AI to check the first.
- I rejected its idea of adding an AI chatbot to the site. AI was essential to making this,
  and that doesn't mean visitors need a chatbot.
- I cut a retired project it wanted to feature.
- I chose which email to publish and which repo to keep.

### Challenges and lessons (good material for the video)

- **Context matters more than the prompt.** The same kind of AI produced generic bullets
  without context and accurate ones with it.
- **A confident summary can still be wrong.** The handoff labeled facts "confirmed" that
  conflicted with my own resume.
- **Tests passing doesn't mean the job is done.** Session 1's build and tests all passed, in a
  repo that wasn't connected to the live site.

## Session 3: outside review, security upgrade, and a redesign modeled on ollivere.co

**Tool:** Claude (the app).

**My prompts, in order:**

> look at jaxsonrobson.com and look at the repo in github. i made it for this assignment.
> what do you think of it objectively?

> how can we make the website itself visually stunning? think https://ollivere.co/

> my past job experience is not correct and shouldnt be on the website. The emphasis is on
> my creativity and entrepreneurship. visually stunning does not mean scribed and blue.
> what css html brand color scheme package does https://ollivere.co/ use? just use that

### What the AI did, step by step

1. **Reviewed the site** against the assignment: the live site, the code, the resume PDF,
   and the sites it links to.
2. **Cleaned up the repo** and **upgraded Next.js from 14 to 16** (and React 18 to 19)
   because the old version had critical security advisories. Old and new versions were
   screenshotted side by side and matched pixel for pixel before it went live.
3. **Studied ollivere.co.** It scrolled the site frame by frame and measured it. It isn't
   built from a package: it's a custom Webflow site. Its look comes from two free Google
   fonts (Lora and Lato), a warm cream (#F7F7EF) and near-black (#252222), very large
   centered statements, and scroll-driven scenes where the page color changes between
   sections.
4. **Rebuilt the site in that system** with its own words, layout code, and images (no
   copying of Ollivere's illustrations, text, or code):
   - A two-line bold headline, "Bold Ideas. Actually Built.", that rises into place on load.
   - The page color shifts between cream and near-black as you scroll from section to section.
   - Intro text that brightens word by word as you scroll, with project screenshots floating
     past at different speeds.
   - Project cards that stack on top of each other on desktop, each sinking back as the next
     one arrives.
   - A full-screen menu, and a three-column footer.
   - Smooth scrolling. People who turn off motion in their settings get a still version.
5. **Removed all job experience** from the page, search data, and link preview, and took
   down the resume PDF, which listed the same jobs. Old resume links now go to the home page.

### What I decided or rejected

- I rejected three ideas from the AI: a 3D railing builder, a laser-cutting intro animation,
  and a "shop drawing" theme. I wanted the site to feel like ollivere.co, not like a steel
  shop.
- I removed my job history. The site is about what I've created and started.
- I rejected the AI's headline ("Bold Ideas. Actually Built.") and its five alternatives as
  cheesy. I had it pull the actual headlines from 17 similar personal sites instead. Almost
  all of them lead with a name or a greeting, not a slogan, so I chose "Hello, my name's
  Jaxson."

## Session template (copy for each new session)

```
## Session N: <goal>
**My prompt:** <paste it>
**What the AI did:** <steps>
**What I changed or rejected:** <your judgment calls>
**Challenges:** <what was hard or surprising>
```
