import React from 'react';
import './Resume.css';

// A faithful HTML copy of the LaTeX resume (main.tex): same layout, wording and order.
// public/Ibadullah_Resume.pdf is printed from this page. Update both when the LaTeX changes.
export const RESUME_PDF = '/Ibadullah_Resume.pdf';

const ext = { target: '_blank', rel: 'noopener noreferrer' };

const Link = ({ href, children }) => <a className="tex-link" href={href} {...ext}>{children}</a>;

function Subheading({ title, right, sub, subRight }) {
  return (
    <div className="tex-subheading">
      <div className="tex-row"><strong className="tex-accent">{title}</strong><span className="tex-muted tex-small">{right}</span></div>
      <div className="tex-row"><em className="tex-small">{sub}</em><em className="tex-muted tex-small">{subRight}</em></div>
    </div>
  );
}

function Project({ title, stack, url, children }) {
  return (
    <div className="tex-subheading">
      <div className="tex-row">
        <span><strong className="tex-accent">{title}</strong> <span className="tex-small">|</span> <em className="tex-small">{stack}</em></span>
        <span className="tex-small"><i className="fa-solid fa-up-right-from-square" /> <Link href={url}>Live Demo</Link></span>
      </div>
      <Items>{children}</Items>
    </div>
  );
}

const Items = ({ children }) => <ul className="tex-items">{children}</ul>;

function Table({ rows }) {
  return <div className="tex-table">{rows.map(([k, v]) => <React.Fragment key={k}><strong className="tex-accent">{k}</strong><span>{v}</span></React.Fragment>)}</div>;
}

export function ResumeSheet() {
  return (
    <article className="tex-sheet">
      <header className="tex-heading">
        <h1>Ibadullah</h1>
        <p>
          <span><i className="fa-solid fa-location-dot" /> Karachi, Pakistan</span>
          <span><i className="fa-solid fa-phone" /> <a href="tel:+923239224929">+92 323 9224929</a></span>
          <span><i className="fa-solid fa-envelope" /> <a href="mailto:ibadullahibad27@gmail.com">ibadullahibad27@gmail.com</a></span>
        </p>
        <p>
          <span><i className="fa-brands fa-linkedin" /> <Link href="https://www.linkedin.com/in/ibadullah-">Ibadullah Zakir</Link></span>
          <span><i className="fa-brands fa-github" /> <Link href="https://github.com/Ibadullah27">Ibadullah27</Link></span>
        </p>
      </header>

      <h2>Profile Summary</h2>
      <p className="tex-small">Computer Science student at GU Tech (BSCS) and aspiring Full Stack Developer based in Karachi, Pakistan. Built and deployed GuDesk, a full-stack classroom management system, and Bazzar Hub, a multi-shop online ordering platform. Strong foundation in C, C++, Python and JavaScript, with a deep interest in object-oriented design, clean code and scalable software architecture. A dedicated team player and recognized leader, and a quick learner focused on growing into a complete solution architect.</p>

      <h2>Education</h2>
      <Subheading title="GU Tech" right="Jan 2026 – Dec 2030 (Expected)" sub="Bachelor of Science in Computer Science (BSCS)" subRight="Karachi, Pakistan" />

      <h2>Projects</h2>
      <Project title="GuDesk – Classroom Management System" stack="React, Node.js, Express, Supabase, PostgreSQL" url="https://gudesk-api.vercel.app/">
        <li>Built a full-stack web app for one institution with separate admin, teacher and student dashboards covering courses, enrollment, assignments, timed quizzes, grading, announcements, classroom chat and complaints.</li>
        <li>Designed a layered Express REST API (routes, controllers, services, repositories) with Zod validation, Helmet, strict CORS, rate limiting and structured logging.</li>
        <li>Modeled the data in Supabase PostgreSQL with ordered SQL migrations, row-level security policies and private file storage, so each role only sees its own data.</li>
        <li>Added real-time chat and notifications, password recovery, CSV account import and deadline reminders. Deployed on Vercel with automatic deploys from GitHub.</li>
      </Project>
      <Project title="Bazzar Hub – Multi-Shop Online Ordering Platform" stack="Next.js, React, Vercel" url="https://storefront-phi-ten.vercel.app/">
        <li>Online storefront that brings several local shops (barbecue, burgers and groceries) under one easy checkout.</li>
        <li>Customers browse a shop&apos;s menu, choose options such as portion size, pick pickup or delivery and track their order by order number. Opening hours, delivery fees and offers update live.</li>
        <li>Each shop owner gets a private dashboard to manage menu, prices, orders, coupons, staff and brand colours, with each shop&apos;s data kept separate from the others.</li>
      </Project>
      <Project title="WayMed – Patient Guidance Network" stack="Web App, Design Thinking" url="https://waymed-nvfl.vercel.app">
        <li>Four-person design thinking team project to help first-time patients at Civil Hospital Karachi reach the right department.</li>
        <li>Patients scan a QR code, choose Urdu, Sindhi or English, get a token slip and follow step-by-step directions with turn alerts and an Emergency button. No camera, account or personal data needed.</li>
        <li>Researched through hospital interviews with 6 people, 34 sticky notes and 5 problem themes, leading to one focused “How Might We” question and a final concept.</li>
      </Project>
      <Project title="MindPulse CS – Student Wellbeing App" stack="Web App, Design Thinking" url="https://mind-pulse-production.up.railway.app/">
        <li>Private wellbeing companion for GUTECH CS students, built for a Design Thinking midterm project.</li>
        <li>Includes Focus Guard (Pomodoro timer with break rewards), an Anonymous Vent Space and one-tap access to campus counseling.</li>
        <li>Designed for safety: no personal data collected, no faculty or parent dashboards, and no lockouts or public leaderboards.</li>
      </Project>

      <h2>Experience</h2>
      <Subheading title="BSCS Student / Tech Lead (Academic Projects)" right="Jan 2026 – Present" sub="GU Tech" subRight="Karachi, Pakistan" />
      <Items>
        <li>Lead academic group projects, planning tasks, coordinating teammates and applying software engineering principles.</li>
        <li>Collaborated on system design for local community projects such as WayMed for Civil Hospital Karachi.</li>
      </Items>
      <Subheading title="Junior Developer" right="Jul 2024 – Dec 2025" sub="Freelance" subRight="Remote" />
      <Items>
        <li>Developed automated data entry tools in Python to reduce manual work for clients.</li>
        <li>Designed responsive landing pages and layouts for local business clients.</li>
      </Items>

      <h2>Skills</h2>
      <Table rows={[
        ['Languages', 'C, C++, Python, JavaScript, SQL, HTML5, CSS3'],
        ['Frameworks & Tools', 'React, Next.js, Vite, Tailwind CSS, Node.js, Express.js, Zod, REST APIs, Git, GitHub, VS Code, Postman, npm, Vercel, Linux/Windows CLI'],
        ['Databases', 'PostgreSQL, Supabase (Auth, Row-Level Security, Storage, Realtime), MySQL, MongoDB'],
        ['Technical Knowledge', 'Object-Oriented Programming, Data Structures, Algorithms, Database Systems, responsive web design, client-server architecture, version control'],
        ['Project Management', 'Agile/Scrum basics, task planning and prioritization, sprint tracking, requirement analysis, team coordination, documentation'],
        ['Soft Skills', 'Leadership, team collaboration, problem solving, communication, time management, adaptability, quick learning'],
      ]} />

      <h2>Certificates &amp; Languages</h2>
      <Table rows={[
        ['Certificates', 'IELTS (British Council); Continental Chef (Pakistan Institute of Tourism & Hotel Management)'],
        ['Languages', 'English (Fluent), Urdu (Native)'],
      ]} />
    </article>
  );
}

export default function Resume() {
  return (
    <main className="app-page tex-page">
      <header className="app-top tex-no-print">
        <a href="/" className="brand-badge">IBA</a>
        <nav><a href="/">Portfolio</a><a href="/#projects">Projects</a><a href="/blog">Blog</a></nav>
      </header>
      <div className="tex-toolbar tex-no-print">
        <a className="btn btn-secondary" href="/#projects"><i className="fa-solid fa-arrow-left" /><span>Back to projects</span></a>
        <a className="btn btn-primary" href={RESUME_PDF} download="Ibadullah_Resume.pdf"><span>Download PDF</span><i className="fa-solid fa-download" /></a>
      </div>
      <ResumeSheet />
    </main>
  );
}
