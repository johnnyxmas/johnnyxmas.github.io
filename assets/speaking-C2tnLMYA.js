import{A as e,C as t,D as n,E as r,F as i,I as a,L as o,M as s,N as c,O as l,P as u,R as d,S as f,T as p,_ as m,a as ee,b as h,c as te,d as g,g as ne,h as re,i as ie,j as _,k as v,l as ae,m as oe,n as se,o as ce,p as le,r as ue,s as y,t as de,u as fe,v as b,w as x,x as S,y as C,z as pe}from"./chunk-tOCOcpDi.js";import{n as w,r as me,t as he}from"./chunk-BLIH-o8E.js";var ge=`https://sessionize.com/api/speaker/json/ht0gq1yred`,T={166780:[`SIEM`,`detection engineering`,`security operations`],200147:[`security governance`,`risk`,`CISO`],189075:[`OT security`,`ICS`,`SCADA`],182323:[`phishing`,`security awareness`,`social engineering`],171585:[`keynote`,`Q&A`,`adversarial mindset`],166782:[`business travel`,`lifestyle`],166781:[`post-quantum`,`cryptography`,`security architecture`],166779:[`career development`,`individual contributor`],166778:[`security governance`,`risk`,`CISO`],143756:[`privacy`,`security awareness`],143755:[`supply chain`,`incident response`,`malware`],143754:[`community`,`meetups`,`career development`]};function E(e){return e.split(/\r?\n/).map(e=>e.trim()).filter(Boolean).map(e=>({kind:/^#+\s/.test(e)?`heading`:/^[*-]\s/.test(e)?`bullet`:`text`,text:e.replace(/^(#+|[*-])\s+/,``).replace(/\*+([^*]+)\*+/g,`$1`)}))}function D(e){let t=e.findIndex(e=>e.kind===`text`&&(e.text.length>110||/[.!?:”"]$/.test(e.text)));return e.slice(Math.max(t,0)).map(e=>e.text).join(` `)}function _e(e){return typeof e?.speaker?.bio==`string`&&e.speaker.bio.trim()!==``&&Array.isArray(e.sessions)&&e.sessions.length>0&&e.sessions.every(e=>e.id&&typeof e.title==`string`&&typeof e.description==`string`)}function ve({speaker:e,sessions:t}){return{bio:E(e.bio).map(e=>e.text).filter(e=>!/^find out more at johnnyxmas\.net/i.test(e)),tagline:(e.tagline??``).trim().replace(/^["“]|["”]$/g,``),talks:t.map(e=>{let t=E(e.description);return{title:e.title.trim(),blocks:t,summary:D(t),tags:T[e.id]??[]}})}}var ye={speaker:{tagline:`"I don't seek to be well-known, I seek to be worth knowing"`,bio:`Johnny Xmas, CISSP, serves as Global Head of Offensive Security for Kraft Heinz, the Fortune 200 manufacturing and agriculture corporation, leading penetration testing, red teaming, adversarial simulation, and exposure assessment. With more than 15 years in information security and 25 in IT, his work centers on identifying the gap between what should be and *what is.*\r
\r
A fixture of the Chicago security community since 2002, he holds board positions at BurbSec and BSides312. Earlier roles include Director of Cyber Training, Anti-Bot Field Engineering, and Lead Researcher on an industrial cybersecurity platform. He is best known publicly for exposing the TSA master key leaks and the Venmo public-feed privacy failures, research covered by Fox, CBS, NBC, Wired, TechCrunch, ZDNet, Engadget, PCMag, CSO, Vice, The Hill, Entrepreneur, SC Magazine, Infosecurity Magazine, and BleepingComputer, as well as German, Dutch, and Filipino press. \r
\r
Find out more at johnnyxmas.net !`},sessions:[{id:166780,title:`SIEM and the Art of Motorcycle Maintenance`,description:`The Art of Proper SIEM and Motorcycle Ownership\r
Join me, an infamous local SIEM and motorcycle destroyer, as I walk you through the dos and don’ts of SIEM and motorcycle ownership!\r
\r
A Word of Caution\r
NOTE: This talk will contain zero information that you have not heard many, many times before. For some reason, however, I see all of it being violated in the most egregious ways at company after company after company.\r
\r
This has led me to believe that the industry has either:\r
\r
Never received all of the information all at once, or\r
Not been given the information in a manner that didn’t immediately induce a deep and lengthy coma (probably the latter).\r
The Thousand-Foot View\r
As such, I will be attempting to convey the thousand-foot view of how to (or not to) choose, stand up, and manage a SIEM by wrapping it in thinly veiled metaphors derived from my hobby: propelling myself over (and sometimes at) asphalt at extremely high velocities.\r
\r
Get ready for an enlightening journey through the world of SIEMs and motorcycles!`},{id:200147,title:`The 3 Lies CyberSecurity Still Tells Itself`,description:`Nearly 10 years ago, Johnny quit full-time penetration testing out of sheer boredom. The repetitive nature of finding the same systemic problems at company after company made the gigs not only a cure for insomnia, but also exceptionally frustrating to someone who cares deeply about security.Now he’s back, and wow, is he pissed about what he found. Join him as he rants about the biggest (and most actionable) things Large Enterprises are still doing wrong from a cybersecurity perspective, and presents basic frameworks for fixing them!\r
\r
Your security program is built on a foundation of convenient lies. Your risk register holds 2014 acceptances. Your asset inventory doesn't exist. Your identity perimeter is a joke. Your vendor controls are theater. And that expensive shelfware? It's never actually alerted on anything you'd care about.\r
This is not a technical deep-dive. This is a no-bullshit inventory of enterprise security theater — the persistent, systemic failures that breach-tested Fortune 500s keep repeating, slide after slide, hack after hack.\r
\r
In this talk, Johnny Xmas (a Fortune 200 Global Head of Offensive Security) walks through:\r
\r
* Why patching is a massive waste of time\r
\r
* Why you don't actually have an asset inventory\r
\r
* Why your identity perimeter is blurry by design\r
\r
And the kicker: actionable takeaways you can do MONDAY. \r
\r
This talk is for security leaders, architects, and anyone who's tired of the annual "we need better security" deck that solves nothing. Expect irreverence, real examples, and a hard look at why the same breaches keep happening.`},{id:189075,title:` Hacking Robots like its 1979`,description:`You know IT security. You know networks, endpoints, Active Directory, vulnerabilities, phishing, and all the other fun ways computers can ruin your day. Now imagine that instead of taking down a website, your network ping can decapitate a person, and your nmap scan can fill the public drinking water resertve with cholorine.\r
\r
Welcome to Industrial Control Systems!\r
\r
ICS, and the broader world of Operational Technology (OT), runs factories, power plants, water treatment, pipelines, and a whole lot of other things that we'd really prefer to keep running. And while these environments use plenty of familiar technology, they come with their own strange rules, ancient hardware, proprietary protocols, and one particularly important consideration:\r
\r
You can't always just reboot it, and you definitely can't just patch it.\r
\r
This talk is an introduction to the terrifying world of ICS cybersecurity. We'll cover what an industrial control system actually looks like, what PLCs, HMIs, SCADA systems, and industrial networks do, and how they differ from IT environments.\r
\r
We'll also talk about how attackers actually get into these environments, what can go wrong when they do, and what defenders need to think about when what they're protecting isn't just data, it's health and safety.`},{id:182323,title:`Airgap the Airheads: Imprisoning Serial Phish Clickers`,description:`A $53B company. 60,000 users. One Security associate with the age-old, trash, facetious solution to the persistent 20% phishing success rate and a challenge to make it viable. \r
\r
Me: \r
“Just take away their internet access.”\r
\r
CIO with a championship poker face:\r
“OK. Do it...and do NOT interrupt The Business.”\r
\r
Join us for the tale of how a company executed on living out your sick, sadistic dreams of taking away internet access from your most dangerous users, and actually succeeding in tanking the click rate.\r
\r
Description: This is by no means "yet another stupid phishing talk." In this brief session, we'll cover:\r
\r
Our most effective phishing campaign designs\r
Technical aspects of how to actually put users "in jail."\r
The arduous exception process that makes managers responsible for their staff\r
How to maintain business continuity when your users can't surf the web\r
...and most importantly: did it actually reduce clicks long-term?\r
`},{id:171585,title:`Ask a (Real) Hacker!`,description:`Tired of panels loaded with pre-screened, "safe" questions and guarded responses from corporate suits? We've got the cure for insomnia right here. Johnny Xmas, a hacker familiar with both being on the right side of corporate security and the wrong side of the American legal system, will field any queries you may have been to afraid to ask. \r
\r
Adversarial mindsets, motivations and money laundering? Tactics, Techniques, and Procedures? NO QUESTION IS TOO ILLEGAL for this stage! `},{id:166782,title:`Travel Hacks for the Traveling Hacker`,description:`Work Travel Hacks: Comfort in the Skies, Chaos on the Ground\r
Whether you’re a seasoned road warrior or just dipping your toes into corporate and conference jet-setting, this session is your carry-on packed with real-world tips to make travel suck a whole lot less.\r
\r
Join Johnny as he unpacks the art of surviving airports, hotels, and the gastrointestinal distress that all that restaurant food is guaranteed to induce.\r
\r
What You’ll Learn:\r
Flight price hacks — including how to score more legroom for free\r
Status acceleration — because loyalty programs are rigged… until they’re not\r
Comfort in coach — yes, it’s possible\r
Bag pack hacks — master the one-bag life\r
The myths of drugs and hydration — melatonin and electrolyte bro science, debunked\r
Dodging jetlag — without selling your soul to circadian math\r
Lightspeed airport traversal — TSA can’t stop you if they can’t catch you\r
Easily eating healthy — even when trapped between gate C27 and Auntie Anne’s\r
Hotel selection hacks — comfort, cleanliness, and quiet in a single swipe\r
You’ll leave with practical, road-tested strategies for maximizing comfort, productivity, health, and personal space—even at 50,000 feet.\r
\r
Perfect for anyone who wants to make business travel feel less like a chore and more like a first-class hustle (even in seat 48B).\r
\r
Bring your passport, but gate check your stress.`},{id:166781,title:`Superposition, not Superstition`,description:`SUPERPOSITION WITHOUT SUPERSTITION\r
## Why the foreseeable state of quantum computing is not a nightmare for security practitioners\r
\r
In this illuminating talk, we’ll cut through the quantum hype to reveal why security professionals can approach quantum computing with informed confidence rather than panic.\r
\r
While headlines scream about the imminent apocalypse of our cryptographic systems, reality paints a dramatically different picture. This presentation delivers a refreshingly sober analysis of quantum computing’s actual security implications, replacing fear with facts.\r
\r
Key Insights:\r
*Reality Check on Timelines*\r
The horizon for practical cryptographically relevant quantum computers stretches far beyond sensationalist coverage, likely years or even decades before systems capable of breaking RSA or ECC at a meaningful scale materialize. Even then, these systems will initially be massive research facilities accessible primarily to nation-states, not everyday threat actors.\r
\r
“Unless you’re a high-priority target for these select few actors with nation-state resources, should quantum computing really keep you up at night?”\r
\r
*Technical Hurdles That Won’t Disappear Overnight*\r
We’ll dissect the substantial challenges quantum computing still faces, comparable to nuclear fusion energy, where “breakthrough announcements” often represent minimal progress in the greater journey. Error correction requirements, qubit coherence limitations, and scaling challenges aren’t merely engineering problems but fundamental physics puzzles requiring revolutionary solutions.\r
\r
*The Quantum Security Advantage*\r
Discover how quantum technologies themselves offer robust security benefits through innovations like Quantum Key Distribution (QKD). Learn how the security community’s decades of preparation have yielded practical post-quantum cryptographic standards and hybrid approaches that organizations can implement today as part of sensible transition strategies.\r
\r
*Beyond the Hype: Practical Preparation*\r
Walk away with actionable insights on how to approach quantum-resistant security planning without overinvesting or underestimating. Learn which threats are real, which are exaggerated, and how to communicate quantum risks accurately to stakeholders and executives.\r
\r
Join us for a reality-based assessment that replaces quantum superstition with quantum understanding, providing security practitioners with a practical perspective on this fascinating technological frontier.\r
\r
This session is ideal for CISOs, security architects, and security practitioners who need to separate quantum computing fact from fiction.`},{id:166779,title:`IC (What you Did There)`,description:`For many of us in IT, the thought of moving into management feels like abandoning our true passion—our technical skills. Who wants to trade coding for meetings, or problem-solving for paperwork? But how can we advance our careers and command higher salaries without stepping into management? This session will equip you with the mindset, strategies, and negotiation skills to thrive as a technical expert. Learn how to carve out a rewarding career path that honors your talents, keeps you hands-on, and helps you avoid the management track. Let’s ensure you never have to leave Vim behind!\r
\r
`},{id:166778,title:`5 Lies CyberSecurity Still Tells Itself`,description:`Nearly 10 years ago, Johnny quit full-time penetration testing out of sheer boredom. The repetitive nature of finding the same systemic problems at company after company made the gigs not only a cure for insomnia, but also exceptionally frustrating to someone who cares deeply about security.Now he’s back, and wow, is he pissed about what he found. Join him as he rants about the biggest (and most actionable) things Large Enterprises are still doing wrong from a cybersecurity perspective, and presents basic frameworks for fixing them!\r
\r
Your security program is built on a foundation of convenient lies. Your risk register holds 2014 acceptances. Your asset inventory doesn't exist. Your identity perimeter is a joke. Your vendor controls are theater. And that expensive shelfware? It's never actually alerted on anything you'd care about.\r
This is not a technical deep-dive. This is a no-bullshit inventory of enterprise security theater — the persistent, systemic failures that breach-tested Fortune 500s keep repeating, slide after slide, hack after hack.\r
\r
In this talk, Johnny Xmas (a Fortune 200 Global Head of Offensive Security) walks through:\r
\r
* Why patching is a massive waste of time\r
\r
* Why your risk register is a graveyard of zombie acceptances with no expiration date\r
\r
* Why you don't actually have an asset inventory\r
\r
* Why your identity perimeter is blurry by design\r
\r
* Why you bought expensive controls that don't detect anything because you skipped the 80% of the work that matters\r
\r
And the kicker: actionable takeaways you can do MONDAY. \r
\r
This talk is for security leaders, architects, and anyone who's tired of the annual "we need better security" deck that solves nothing. Expect irreverence, real examples, and a hard look at why the same breaches keep happening.`},{id:143756,title:`Saving Ryan's Privates`,description:`The Illusion of Privacy: When Your Intimate Photos End Up Online\r
\r
You did everything right:\r
\r
* A long and hard password\r
* The thing that sends a code to your phone\r
* You even used a VPN even though you don’t know what it does but YouTube said it keeps hackers away\r
* Everything, and yet…\r
\r
There they are: those full frontals you sent to your SO 3 years ago, now splayed across some website with a weird name like “Coomer.party.” \r
\r
How Did This Happen?\r
\r
You don’t know, but Johnny does. Come sit in as he discusses:\r
\r
* The nonexistence of privacy in the digital age \r
* The most common methods of theft of the most private of photos\r
* What you can do to protect yourself \r
\r
Despite strong passwords and MFA use, we'll discover how the world’s most private digital assets are still being stolen and leaked. Join Johnny as he exposes privacy myths, common theft methods, and actionable steps to reclaim control.`},{id:143755,title:`Poisoning Pidgins in the Park`,description:`Discover how a hacker hobbyist—armed only with curiosity and spare time—took on an active supply-chain attack against the popular FOSS communication tool, Pidgin. In this talk, you’ll learn all about the step-by-step incident response process: from spotting red flags in the code to countering advanced social engineering ploys orchestrated by a crafty threat actor across multiple platforms. It’s a real-world example that shows how anyone—even with zero professional security background—can become an effective defender and give back to the community.\r
\r
If you’ve ever found yourself stuck in the frustrating loop of “How can I get a job if I have no experience because I can’t get a job?”, this session is for you.`},{id:143754,title:`Infosecs and the City`,description:`BurbSec Meetup: Exploring the Midwest’s Social InfoSec Scene\r
\r
A current showrunner of BurbSec meetups will delve into the vibrant social InfoSec community developing across the Midwest. Drawing from real-world experiences and notable success stories, they’ll offer insights into the most productive “CitySec” frameworks in the region. You’ll gain an insider’s look at how these grassroots gatherings have fostered networking, professional development, and knowledge sharing among security enthusiasts at all levels.\r
\r
By the end of this session, you’ll walk away equipped with the essential knowledge and practical tools needed to launch your own meetup or to breathe new life into an existing one. Whether you’re a seasoned InfoSec professional or just starting out, you’ll discover clear, achievable steps for building a thriving local security community. Join us to learn how to forge meaningful connections and set your “CitySec” initiative on a solid path to success`}]},be=e=>{var t=O();S(e,t)},xe=e=>{var t=j();m(t,21,()=>w,b,(e,t)=>{var n=A(),i=v(n),a=v(i,!0);d(i);var o=_(i,2),s=e=>{var n=k(),i=v(n,!0);d(n),l(()=>h(i,r(t).year)),S(e,n)};C(o,e=>{r(t).year&&e(s)});var c=_(o,2),u=v(c,!0);d(c),d(n),l(()=>{h(a,r(t).event),h(u,r(t).talk)}),S(e,n)}),d(t),S(e,t)},Se=f(`<meta name="theme-color"/> <link rel="preconnect" href="https://fonts.googleapis.com"/> <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin=""/> <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&amp;family=Silkscreen:wght@400;700&amp;display=swap" rel="stylesheet"/> <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/fontawesome.min.css"/> <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/solid.min.css"/> <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/brands.min.css"/>`,1),Ce=f(`<p> </p>`),we=f(`<div class="talk-full svelte-21mryh"></div>`),Te=f(`<p class="talk-abstract svelte-21mryh"> </p>`),Ee=f(`<p class="talk-tags svelte-21mryh"> </p>`),De=f(`<li class="talk svelte-21mryh"><h3 class="talk-title svelte-21mryh"> </h3> <!> <!></li>`),Oe=f(`<ul class="talk-list svelte-21mryh"></ul>`),O=f(`<p class="win-prose"><strong>Not a complete history</strong> — only the talks there's a recording of.
    Twenty-plus years of conferences leaves a lot of rooms undocumented.</p>`),k=f(`<span class="stage-year svelte-21mryh"> </span>`),A=f(`<li class="stage svelte-21mryh"><span class="stage-event svelte-21mryh"> </span> <!> <span class="stage-talk svelte-21mryh"> </span></li>`),j=f(`<ul class="stage-list svelte-21mryh"></ul>`),ke=f(`<a class="menubar-item"> </a>`),Ae=f(`<li> </li>`),je=f(`<p class="svelte-21mryh"> </p>`),Me=f(`<p class="bio-tagline svelte-21mryh"> </p>`),Ne=f(`<!> <!>`,1),Pe=f(`<div class="win-bar svelte-21mryh"><button type="button" class="win-close svelte-21mryh" aria-label="Close"></button> <h2 id="modal-title" class="win-title"> </h2></div> <div class="modal-body svelte-21mryh" role="region" aria-labelledby="modal-title" tabindex="0"><!></div>`,1),Fe=f(`<nav class="menubar" aria-label="Sections"><a class="menubar-apple" aria-hidden="false" href="/" title="Home"><svg viewBox="0 0 20 24" width="13" height="16" fill="currentColor" role="presentation"><path d="M13.4 6.3c1.4 0 2.9.7 3.9 1.9-3.4 2.1-2.9 7 .8 8.3-.8 2.2-2.7 5.1-4.3 5.1-1.1 0-1.6-.7-2.9-.7s-1.9.7-2.9.7c-1.9 0-4.9-4.4-4.9-8.1 0-4 2.5-6 4.9-6 1.3 0 2.3.8 3.1.8.7 0 1.9-.9 2.3-.9z"></path><path d="M13.1 0c.2 1.8-1.1 3.8-2.9 4C10 2.2 11.5.3 13.1 0z"></path></svg></a> <a class="menubar-item" href="/">&larr; Home</a> <!> <button type="button" class="menubar-theme"><i aria-hidden="true"></i></button> <span class="menubar-clock"> </span></nav> <main class="desktop"><div class="nameplate"><h1 class="profile-title">Speaking</h1> <p class="profile-description">Keynotes, technical sessions and panels on offensive security, OT and
      industrial control systems, and the human side of the whole mess.</p> <p class="nameplate-aside svelte-21mryh">Booking: <a class="svelte-21mryh"></a></p> <p class="nameplate-cta"><a target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-youtube" aria-hidden="true"></i>Recorded Talks on YouTube</a></p></div> <section class="win" aria-label="Conferences spoken at"><div class="win-bar"><span class="win-close" aria-hidden="true"></span> <h2 class="win-title">On Stages since 2002</h2></div> <div class="win-body"><ul class="con-wall"></ul></div></section> <section id="booking" class="win"><div class="win-bar"><span class="win-close" aria-hidden="true"></span> <h2 class="win-title">Book Johnny Xmas</h2></div> <div class="win-body"><div class="prose svelte-21mryh"><p class="svelte-21mryh">I speak to security practitioners, executive audiences and general
          conference crowds alike, in sessions from a 20-minute keynote to a
          full-day workshop, in person or remote. Tell me the room and the
          outcome you want and I'll build the talk around it.</p> <p class="booking-cta svelte-21mryh"><a class="button-link svelte-21mryh"><i class="fa-solid fa-envelope" aria-hidden="true"></i> </a></p></div> <ul class="link-list resource-list svelte-21mryh"><li><a href="https://sessionize.com/johnnyxmas" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-file-lines" aria-hidden="true"></i>Speaker profile and current CFP bio</a></li> <li><a href="https://drive.google.com/drive/folders/1b5VjAcYUbHaZuLsWK5a_RkZiYffqUUOw?usp=sharing" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-chalkboard" aria-hidden="true"></i>Presentation decks</a></li> <li><a target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-youtube" aria-hidden="true"></i>Recorded talks on YouTube</a></li> <li><a href="/media-coverage/"><i class="fa-solid fa-clapperboard" aria-hidden="true"></i>Press and interviews</a></li></ul></div></section> <section id="bio" class="win"><div class="win-bar"><span class="win-close" aria-hidden="true"></span> <h2 class="win-title">Speaker Bio</h2></div> <div class="win-body"><div class="prose svelte-21mryh"><!> <!></div></div></section> <section id="talks" class="win"><div class="win-bar"><span class="win-close" aria-hidden="true"></span> <h2 class="win-title"><button type="button" class="win-bar-link svelte-21mryh" aria-haspopup="dialog">Talks Currently on Offer</button></h2></div> <div class="win-body"><div class="scroll-box svelte-21mryh" role="region" aria-label="Talks, scrollable" tabindex="0"><!></div></div></section> <section id="appearances" class="win"><div class="win-bar"><span class="win-close" aria-hidden="true"></span> <h2 class="win-title"><button type="button" class="win-bar-link svelte-21mryh" aria-haspopup="dialog">Where I've Spoken</button></h2></div> <div class="win-body"><!> <div class="scroll-box svelte-21mryh" role="region" aria-label="Appearances, scrollable" tabindex="0"><!></div></div></section> <footer class="desk-footer"><span class="shutdown">Special &#9654; Shut Down</span> <p><a href="/">&larr; Back to johnnyxmas.net</a></p></footer></main>  <dialog class="win modal svelte-21mryh" aria-labelledby="modal-title"><!></dialog>`,1);function M(t,f){a(f,!0);let y=(e,t=pe)=>{var n=Oe();m(n,21,()=>r(T).talks,b,(e,n)=>{var i=De(),a=v(i),o=v(a,!0);d(a);var s=_(a,2),c=e=>{var t=we();m(t,21,()=>r(n).blocks,b,(e,t)=>{var n=Ce(),i=v(n,!0);d(n),l(()=>{le(n,1,oe(r(t).kind),`svelte-21mryh`),h(i,r(t).text)}),S(e,n)}),d(t),S(e,t)},u=e=>{var t=Te(),i=v(t,!0);d(t),l(()=>h(i,r(n).summary)),S(e,t)};C(s,e=>{t()?e(c):e(u,-1)});var f=_(s,2),p=e=>{var t=Ee(),i=v(t,!0);d(t),l(e=>h(i,e),[()=>r(n).tags.join(` · `)]),S(e,t)};C(f,e=>{r(n).tags.length&&e(p)}),d(i),l(()=>h(o,r(n).title)),S(e,i)}),d(n),S(e,n)},w=`booking@johnnyxmas.net`,T=c(ve(ye));async function E(){try{let e=await fetch(ge,{signal:AbortSignal.timeout(1e4)});if(!e.ok)throw Error(`HTTP ${e.status}`);let t=await e.json();if(!_e(t))throw Error(`unexpected response`);s(T,ve(t))}catch(e){console.warn(`Sessionize refresh failed, showing the saved copy:`,e)}}let D=c(null),O;async function k(e){s(D,e,!0),await n(),O.showModal()}function A(e){let t=[],n=new ResizeObserver(()=>{if(!t.length)return;let n=t.at(-1).getBoundingClientRect().bottom-t[0].getBoundingClientRect().top;e.style.maxHeight=`${n}px`}),r=()=>{n.disconnect(),t=[...e.querySelectorAll(`.talk, .stage`)].slice(0,3),t.forEach(e=>n.observe(e))},i=new MutationObserver(r);return i.observe(e,{childList:!0,subtree:!0}),r(),{destroy(){n.disconnect(),i.disconnect()}}}let j=c(``),M,N=c(`system`),P=c(!1),F,I,Ie=u(()=>ee(r(N))),Le=u(()=>ce(r(N),r(P))),Re=u(()=>r(N)===`dark`||r(N)===`system`&&r(P)?`#23252B`:`#ffffff`);function ze(){s(N,se(r(N)),!0),ie(r(N)),de(r(N))}function Be(){s(j,new Date().toLocaleTimeString([],{hour:`numeric`,minute:`2-digit`}).toLowerCase(),!0)}ae(()=>{E(),Be(),M=setInterval(Be,15e3),s(N,ue(),!0),de(r(N)),F=window.matchMedia(`(prefers-color-scheme: dark)`),s(P,F.matches,!0),I=e=>{s(P,e.matches,!0)},F.addEventListener(`change`,I)}),te(()=>{M&&clearInterval(M),F&&I&&F.removeEventListener(`change`,I)});let Ve=[{href:`#booking`,text:`Booking`},{href:`#bio`,text:`Bio`},{href:`#talks`,text:`Talks`},{href:`#appearances`,text:`Stages`}];var He=Fe();ne(`21mryh`,t=>{var n=Se(),i=e(n);o(12),l(()=>g(i,`content`,r(Re))),S(t,n)});var L=e(He),Ue=_(v(L),4);m(Ue,17,()=>Ve,b,(e,t)=>{var n=ke(),i=v(n,!0);d(n),l(()=>{g(n,`href`,r(t).href),h(i,r(t).text)}),S(e,n)});var R=_(Ue,2),We=v(R);d(R);var Ge=_(R,2),Ke=v(Ge,!0);d(Ge),d(L);var z=_(L,2),B=v(z),V=_(v(B),4),qe=_(v(V));g(qe,`href`,`mailto:${w}`),qe.textContent=`booking@johnnyxmas.net`,d(V);var Je=_(V,2),Ye=v(Je);d(Je),d(B);var H=_(B,2),Xe=_(v(H),2),Ze=v(Xe);m(Ze,21,()=>me,b,(e,t)=>{var n=Ae(),i=v(n,!0);d(n),l(()=>h(i,r(t))),S(e,n)}),d(Ze),d(Xe),d(H);var U=_(H,2),Qe=_(v(U),2),W=v(Qe),$e=_(v(W),2),G=v($e);g(G,`href`,`mailto:${w}?subject=Speaking%20inquiry`);var et=_(v(G),1,!0);et.nodeValue=`booking@johnnyxmas.net`,d(G),d($e),d(W);var tt=_(W,2),nt=_(v(tt),4),rt=v(nt);d(nt),o(2),d(tt),d(Qe),d(U);var K=_(U,2),q=_(v(K),2),it=v(q),at=v(it);m(at,17,()=>r(T).bio,b,(e,t)=>{var n=je(),i=v(n,!0);d(n),l(()=>h(i,r(t))),S(e,n)});var ot=_(at,2),st=e=>{var t=Me(),n=v(t);d(t),l(()=>h(n,`“${r(T).tagline??``}”`)),S(e,t)};C(ot,e=>{r(T).tagline&&e(st)}),d(it),d(q),d(K);var J=_(K,2),Y=v(J),ct=_(v(Y),2),lt=v(ct);d(ct),d(Y);var ut=_(Y,2),X=v(ut);y(v(X),()=>!1),d(X),re(X,e=>A?.(e)),d(ut),d(J);var dt=_(J,2),Z=v(dt),ft=_(v(Z),2),pt=v(ft);d(ft),d(Z);var mt=_(Z,2),ht=v(mt);be(ht);var Q=_(ht,2);xe(v(Q)),d(Q),re(Q,e=>A?.(e)),d(mt),d(dt),o(2),d(z);var $=_(z,2),gt=v($),_t=t=>{var n=Pe(),i=e(n),a=v(i),o=_(a,2),s=v(o,!0);d(o),d(i);var c=_(i,2),u=v(c),f=e=>{y(e,()=>!0)},p=t=>{var n=Ne(),r=e(n);be(r),xe(_(r,2)),S(t,n)};C(u,e=>{r(D)===`talks`?e(f):e(p,-1)}),d(c),l(()=>h(s,r(D)===`talks`?`Talks Currently on Offer`:`Where I've Spoken`)),x(`click`,a,()=>O.close()),S(t,n)};C(gt,e=>{r(D)&&e(_t)}),d($),fe($,e=>O=e,()=>O),l(()=>{g(R,`title`,r(Le)),g(R,`aria-label`,`${r(Le)}. Click to change.`),le(We,1,oe(r(Ie)),`svelte-21mryh`),h(Ke,r(j)),g(Ye,`href`,he),g(rt,`href`,he)}),x(`click`,R,ze),x(`click`,lt,()=>k(`talks`)),x(`click`,pt,()=>k(`appearances`)),p(`close`,$,()=>{s(D,null)}),x(`click`,$,e=>{e.target===O&&O.close()}),S(t,He),i()}t([`click`]),y(M);