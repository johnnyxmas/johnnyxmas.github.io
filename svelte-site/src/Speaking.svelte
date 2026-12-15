<script>
  import { onMount, onDestroy, tick as domUpdate } from 'svelte';
  import './app.css';
  import { readStoredTheme, applyTheme, storeTheme, nextTheme, themeIconFor, themeLabelFor } from './lib/theme.js';
  import { appearances, conWall, TALKS_PLAYLIST } from './lib/stages.js';
  import { SESSIONIZE_API, isUsable, toProfile } from './lib/sessionize.js';
  import savedProfile from './lib/sessionize.json';

  const BOOKING_EMAIL = 'booking@johnnyxmas.net';
  const VISIBLE_ITEMS = 3;

  // Bio and talks: starts as the copy saved at build time (and prerendered),
  // then switches to whatever Sessionize has now.
  let profile = $state.raw(toProfile(savedProfile));

  async function refreshProfile() {
    try {
      const response = await fetch(SESSIONIZE_API, { signal: AbortSignal.timeout(10000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (!isUsable(data)) throw new Error('unexpected response');
      profile = toProfile(data);
    } catch (e) {
      console.warn('Sessionize refresh failed, showing the saved copy:', e);
    }
  }

  // Which list the full-height modal is showing: 'talks', 'appearances' or
  // null. Its contents only render while open, so the prerendered HTML
  // doesn't carry every abstract twice.
  let openList = $state(null);
  let modal;

  async function openModal(list) {
    openList = list;
    await domUpdate();
    modal.showModal();
  }

  // Caps a scroll box at exactly VISIBLE_ITEMS rows. Rows vary in height and
  // rewrap with the viewport and font load, so it is measured, not guessed;
  // the CSS max-height only covers the moment before hydration. The rows are
  // looked up again whenever the list changes, since the Sessionize refresh
  // can add, drop or reorder them.
  function capRows(box) {
    let rows = [];
    const fit = () => {
      if (!rows.length) return;
      const height = rows.at(-1).getBoundingClientRect().bottom - rows[0].getBoundingClientRect().top;
      box.style.maxHeight = `${height}px`;
    };
    const resizes = new ResizeObserver(fit);
    const track = () => {
      resizes.disconnect();
      rows = [...box.querySelectorAll('.talk, .stage')].slice(0, VISIBLE_ITEMS);
      rows.forEach((row) => resizes.observe(row));
    };
    const changes = new MutationObserver(track);
    changes.observe(box, { childList: true, subtree: true });
    track();
    return {
      destroy() {
        resizes.disconnect();
        changes.disconnect();
      }
    };
  }

  let clock = $state('');
  let clockTimer;

  let themePreference = $state('system');
  let systemPrefersDark = $state(false);
  let darkMediaQuery;
  let handleDarkMediaChange;

  let themeIcon = $derived(themeIconFor(themePreference));
  let themeLabel = $derived(themeLabelFor(themePreference, systemPrefersDark));
  let themeColor = $derived(
    (themePreference === 'dark' || (themePreference === 'system' && systemPrefersDark))
      ? '#23252B'
      : '#ffffff'
  );

  function cycleTheme() {
    themePreference = nextTheme(themePreference);
    storeTheme(themePreference);
    applyTheme(themePreference);
  }

  function tick() {
    clock = new Date()
      .toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
      .toLowerCase();
  }

  onMount(() => {
    refreshProfile();
    tick();
    clockTimer = setInterval(tick, 15000);

    themePreference = readStoredTheme();
    applyTheme(themePreference);

    darkMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    systemPrefersDark = darkMediaQuery.matches;
    handleDarkMediaChange = (e) => { systemPrefersDark = e.matches; };
    darkMediaQuery.addEventListener('change', handleDarkMediaChange);
  });

  onDestroy(() => {
    if (clockTimer) clearInterval(clockTimer);
    if (darkMediaQuery && handleDarkMediaChange) {
      darkMediaQuery.removeEventListener('change', handleDarkMediaChange);
    }
  });

  const menus = [
    { href: '#booking', text: 'Booking' },
    { href: '#bio', text: 'Bio' },
    { href: '#talks', text: 'Talks' },
    { href: '#appearances', text: 'Stages' }
  ];
</script>

<!-- Crawler-facing metadata (title, description, canonical, OG/Twitter,
     favicons, JSON-LD) lives in speaking/index.html so it is present in the
     served HTML — this page renders client-side, and search crawlers and
     social scrapers don't reliably run JS. Only dynamic tags belong here. -->
<svelte:head>
  <meta name="theme-color" content={themeColor}>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=Silkscreen:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/fontawesome.min.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/solid.min.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/brands.min.css">
</svelte:head>

<!-- Shared by the on-page windows and the full-height modal. Talks show a
     clamped summary on the page and the full abstract in the modal. -->
{#snippet talkList(full)}
  <ul class="talk-list">
    {#each profile.talks as talk}
      <li class="talk">
        <h3 class="talk-title">{talk.title}</h3>
        {#if full}
          <div class="talk-full">
            {#each talk.blocks as block}
              <p class={block.kind}>{block.text}</p>
            {/each}
          </div>
        {:else}
          <p class="talk-abstract">{talk.summary}</p>
        {/if}
        {#if talk.tags.length}<p class="talk-tags">{talk.tags.join(' · ')}</p>{/if}
      </li>
    {/each}
  </ul>
{/snippet}

{#snippet stageNote()}
  <p class="win-prose">
    <strong>Not a complete history</strong> — only the talks there's a recording of.
    Twenty-plus years of conferences leaves a lot of rooms undocumented.
  </p>
{/snippet}

{#snippet stageList()}
  <ul class="stage-list">
    {#each appearances as a}
      <li class="stage">
        <span class="stage-event">{a.event}</span>
        {#if a.year}<span class="stage-year">{a.year}</span>{/if}
        <span class="stage-talk">{a.talk}</span>
      </li>
    {/each}
  </ul>
{/snippet}

<nav class="menubar" aria-label="Sections">
  <a class="menubar-apple" aria-hidden="false" href="/" title="Home">
    <svg viewBox="0 0 20 24" width="13" height="16" fill="currentColor" role="presentation">
      <path d="M13.4 6.3c1.4 0 2.9.7 3.9 1.9-3.4 2.1-2.9 7 .8 8.3-.8 2.2-2.7 5.1-4.3 5.1-1.1 0-1.6-.7-2.9-.7s-1.9.7-2.9.7c-1.9 0-4.9-4.4-4.9-8.1 0-4 2.5-6 4.9-6 1.3 0 2.3.8 3.1.8.7 0 1.9-.9 2.3-.9z"/>
      <path d="M13.1 0c.2 1.8-1.1 3.8-2.9 4C10 2.2 11.5.3 13.1 0z"/>
    </svg>
  </a>
  <a class="menubar-item" href="/">&larr; Home</a>
  {#each menus as menu}
    <a class="menubar-item" href={menu.href}>{menu.text}</a>
  {/each}
  <button
    type="button"
    class="menubar-theme"
    title={themeLabel}
    aria-label={`${themeLabel}. Click to change.`}
    onclick={cycleTheme}
  >
    <i class={themeIcon} aria-hidden="true"></i>
  </button>
  <span class="menubar-clock">{clock}</span>
</nav>

<main class="desktop">

  <div class="nameplate">
    <h1 class="profile-title">Speaking</h1>
    <p class="profile-description">
      Keynotes, technical sessions and panels on offensive security, OT and
      industrial control systems, and the human side of the whole mess.
    </p>
    <p class="nameplate-aside">
      Booking: <a href={`mailto:${BOOKING_EMAIL}`}>{BOOKING_EMAIL}</a>
    </p>
    <p class="nameplate-cta">
      <a href={TALKS_PLAYLIST} target="_blank" rel="noopener noreferrer">
        <i class="fa-brands fa-youtube" aria-hidden="true"></i>Recorded Talks on YouTube
      </a>
    </p>
  </div>

  <section class="win" aria-label="Conferences spoken at">
    <div class="win-bar">
      <span class="win-close" aria-hidden="true"></span>
      <h2 class="win-title">On Stages since 2002</h2>
    </div>
    <div class="win-body">
      <ul class="con-wall">
        {#each conWall as con}
          <li>{con}</li>
        {/each}
      </ul>
    </div>
  </section>

  <section id="booking" class="win">
    <div class="win-bar">
      <span class="win-close" aria-hidden="true"></span>
      <h2 class="win-title">Book Johnny Xmas</h2>
    </div>
    <div class="win-body">
      <div class="prose">
        <p>
          I speak to security practitioners, executive audiences and general
          conference crowds alike, in sessions from a 20-minute keynote to a
          full-day workshop, in person or remote. Tell me the room and the
          outcome you want and I'll build the talk around it.
        </p>
        <p class="booking-cta">
          <a class="button-link" href={`mailto:${BOOKING_EMAIL}?subject=Speaking%20inquiry`}>
            <i class="fa-solid fa-envelope" aria-hidden="true"></i>{BOOKING_EMAIL}
          </a>
        </p>
      </div>
      <ul class="link-list resource-list">
        <li>
          <a href="https://sessionize.com/johnnyxmas" target="_blank" rel="noopener noreferrer">
            <i class="fa-solid fa-file-lines" aria-hidden="true"></i>Speaker profile and current CFP bio
          </a>
        </li>
        <li>
          <a href="https://drive.google.com/drive/folders/1b5VjAcYUbHaZuLsWK5a_RkZiYffqUUOw?usp=sharing" target="_blank" rel="noopener noreferrer">
            <i class="fa-solid fa-chalkboard" aria-hidden="true"></i>Presentation decks
          </a>
        </li>
        <li>
          <a href={TALKS_PLAYLIST} target="_blank" rel="noopener noreferrer">
            <i class="fa-brands fa-youtube" aria-hidden="true"></i>Recorded talks on YouTube
          </a>
        </li>
        <li>
          <a href="/media-coverage/">
            <i class="fa-solid fa-clapperboard" aria-hidden="true"></i>Press and interviews
          </a>
        </li>
      </ul>
    </div>
  </section>

  <section id="bio" class="win">
    <div class="win-bar">
      <span class="win-close" aria-hidden="true"></span>
      <h2 class="win-title">Speaker Bio</h2>
    </div>
    <div class="win-body">
      <div class="prose">
        {#each profile.bio as paragraph}
          <p>{paragraph}</p>
        {/each}
        {#if profile.tagline}
          <p class="bio-tagline">&ldquo;{profile.tagline}&rdquo;</p>
        {/if}
      </div>
    </div>
  </section>

  <section id="talks" class="win">
    <div class="win-bar">
      <span class="win-close" aria-hidden="true"></span>
      <h2 class="win-title">
        <button type="button" class="win-bar-link" aria-haspopup="dialog" onclick={() => openModal('talks')}>Talks Currently on Offer</button>
      </h2>
    </div>
    <div class="win-body">
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <div class="scroll-box" role="region" aria-label="Talks, scrollable" tabindex="0" use:capRows>
        {@render talkList(false)}
      </div>
    </div>
  </section>

  <section id="appearances" class="win">
    <div class="win-bar">
      <span class="win-close" aria-hidden="true"></span>
      <h2 class="win-title">
        <button type="button" class="win-bar-link" aria-haspopup="dialog" onclick={() => openModal('appearances')}>Where I've Spoken</button>
      </h2>
    </div>
    <div class="win-body">
      {@render stageNote()}
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <div class="scroll-box" role="region" aria-label="Appearances, scrollable" tabindex="0" use:capRows>
        {@render stageList()}
      </div>
    </div>
  </section>

  <footer class="desk-footer">
    <span class="shutdown">Special &#9654; Shut Down</span>
    <p><a href="/">&larr; Back to johnnyxmas.net</a></p>
  </footer>

</main>

<!-- Escape closes a <dialog> natively; the click handler only adds
     click-outside, since a backdrop click targets the dialog itself. -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
  bind:this={modal}
  class="win modal"
  aria-labelledby="modal-title"
  onclose={() => { openList = null; }}
  onclick={(e) => { if (e.target === modal) modal.close(); }}
>
  {#if openList}
    <div class="win-bar">
      <button type="button" class="win-close" aria-label="Close" onclick={() => modal.close()}></button>
      <h2 id="modal-title" class="win-title">{openList === 'talks' ? 'Talks Currently on Offer' : "Where I've Spoken"}</h2>
    </div>
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <div class="modal-body" role="region" aria-labelledby="modal-title" tabindex="0">
      {#if openList === 'talks'}
        {@render talkList(true)}
      {:else}
        {@render stageNote()}
        {@render stageList()}
      {/if}
    </div>
  {/if}
</dialog>

<style>
  /* Scoped here: this is the only page with running body copy and a
     three-column appearance list. Every value comes from a global token. */
  /* Capped measure: the window itself runs to 1100px on a wide desktop,
     and body copy at that line length is unreadable. */
  .prose {
    padding: 16px 18px;
    max-width: 74ch;
    font-size: 15px;
    color: var(--ink-soft);
  }
  .prose p { margin: 0 0 14px; }
  .prose p:last-child { margin-bottom: 0; }

  .booking-cta { margin: 18px 0 4px; }

  /* Full-bleed rows below the prose, matching the other windows' lists. */
  .resource-list { border-top: 1px solid var(--rule-soft); }

  /* A System 6 push button — the one call to action on the page. */
  .button-link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    font-family: var(--pixel);
    font-size: 11px;
    letter-spacing: 0.02em;
    color: var(--ink);
    text-decoration: none;
    background: var(--paper);
    border: var(--chrome) solid var(--ink);
    box-shadow: 2px 2px 0 var(--ink);
  }
  .button-link:hover,
  .button-link:focus-visible {
    background: var(--ink);
    color: var(--paper);
    outline: none;
  }
  .button-link:active { transform: translate(2px, 2px); box-shadow: none; }

  .scroll-box {
    max-height: 400px;
    overflow-y: auto;
  }
  .scroll-box:focus-visible,
  .modal-body:focus-visible { outline-offset: -4px; }

  /* The title-bar link treatment, on a button. */
  button.win-bar-link {
    padding: 0;
    font: inherit;
    letter-spacing: inherit;
    text-transform: inherit;
    background: none;
    border: 0;
    cursor: pointer;
  }

  .modal {
    width: min(900px, 100%);
    max-width: none;
    height: 100vh;
    height: 100dvh;
    max-height: none;
    margin: 0 auto;
    padding: 0;
    color: var(--ink);
    overflow: hidden;
  }
  /* Only while open: an unconditional display would defeat the browser's
     own hiding of a closed dialog. */
  .modal[open] { display: flex; flex-direction: column; }
  .modal::backdrop { background: var(--shadow); }
  .modal .win-bar { flex: none; }
  .modal-body {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
  }
  .modal .win-close {
    position: relative;
    padding: 0;
    cursor: pointer;
  }
  /* A 13px box is a poor touch target; widen the hit area only. */
  .modal .win-close::after { content: ""; position: absolute; inset: -10px; }
  .modal .win-close:hover { background: var(--ink); }

  :global(html:has(dialog[open])) { overflow: hidden; }

  .talk-list, .stage-list {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .talk {
    padding: 14px 18px;
    border-top: 1px solid var(--rule-soft);
  }
  .talk:first-child { border-top: 0; }

  .talk-title {
    margin: 0 0 6px;
    font-family: var(--pixel);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.02em;
    color: var(--ink);
    line-height: 1.5;
  }

  .talk-abstract, .talk-full {
    margin: 0 0 6px;
    max-width: 78ch;
    font-size: 14px;
    color: var(--ink-soft);
  }
  .talk-abstract {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 4;
    line-clamp: 4;
    overflow: hidden;
  }
  .talk-full p { margin: 0 0 10px; }
  .talk-full .heading { font-weight: 600; color: var(--ink); }
  .talk-full .bullet {
    display: list-item;
    margin: 0 0 4px 20px;
    list-style: square;
  }
  .talk-full .bullet + :not(.bullet) { margin-top: 10px; }

  .talk-tags {
    margin: 0;
    font-family: var(--pixel);
    font-size: 9px;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--ink-faint);
  }

  .stage {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 2px 12px;
    padding: 10px 18px;
    border-top: 1px solid var(--rule-soft);
  }
  .stage:first-child { border-top: 0; }

  .stage-event {
    font-family: var(--pixel);
    font-size: 11px;
    color: var(--ink);
  }
  .stage-year {
    font-family: var(--pixel);
    font-size: 9px;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--ink-faint);
    text-align: right;
  }
  .stage-talk {
    grid-column: 1 / -1;
    font-size: 14px;
    color: var(--ink-soft);
  }

  .bio-tagline {
    font-style: italic;
    color: var(--ink-faint);
  }

  .nameplate-aside {
    margin: 10px 0 0;
    font-size: 13px;
    color: var(--ink-faint);
  }
  .nameplate-aside a {
    color: var(--ink-soft);
    text-decoration: underline;
    text-underline-offset: 2px;
  }
  .nameplate-aside a:hover,
  .nameplate-aside a:focus-visible { color: var(--ink); outline: none; }
</style>
