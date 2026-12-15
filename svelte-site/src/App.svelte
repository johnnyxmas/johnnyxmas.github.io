<script>
  import { onMount, onDestroy } from 'svelte';
  import './app.css';
  import { readStoredTheme, applyTheme, storeTheme, nextTheme, themeIconFor, themeLabelFor } from './lib/theme.js';
  import { conWall, TALKS_PLAYLIST } from './lib/stages.js';

  let video;
  let isMuted = $state(true);
  let clock = $state('');
  let clockTimer;
  let litMenuIndex = $state(-1);
  let menuHighlightTimer;

  // 'system' follows the OS; 'light'/'dark' are explicit overrides.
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
    if (video) {
      video.muted = true;
    }
    tick();
    clockTimer = setInterval(tick, 15000);

    themePreference = readStoredTheme();
    applyTheme(themePreference);

    darkMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    systemPrefersDark = darkMediaQuery.matches;
    handleDarkMediaChange = (e) => { systemPrefersDark = e.matches; };
    darkMediaQuery.addEventListener('change', handleDarkMediaChange);

    // Attract-mode for the nav: step an inverted highlight across the
    // menu items so the bar doesn't just sit there unnoticed. Skipped
    // for anyone who's asked for less motion.
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      litMenuIndex = 0;
      menuHighlightTimer = setInterval(() => {
        litMenuIndex = (litMenuIndex + 1) % menus.length;
      }, 2000);
    }
  });

  onDestroy(() => {
    if (clockTimer) clearInterval(clockTimer);
    if (menuHighlightTimer) clearInterval(menuHighlightTimer);
    if (darkMediaQuery && handleDarkMediaChange) {
      darkMediaQuery.removeEventListener('change', handleDarkMediaChange);
    }
  });

  function toggleMute(e) {
    e.preventDefault();
    e.stopPropagation();

    if (video) {
      video.muted = !video.muted;
      isMuted = video.muted;

      if (!video.muted) {
        video.volume = 1.0;
      }

      if (video.paused) {
        video.play().catch(e => console.error('Error playing video:', e));
      }
    }
  }

  const contactLinks = [
    // Booking first and by email: conference organizers write from a work
    // address, and won't install Signal to reach a speaker.
    { href: "mailto:booking@johnnyxmas.net?subject=Speaking%20inquiry", icon: "fa-solid fa-envelope", text: "booking@johnnyxmas.net" },
    { href: "https://signal.group/#CjQKIGgT30VMU-FHAPM2TOqRKheN0mmwdQVSCC223V_aBM7xEhBWua03Mj5NxlAoG7AhYGxO", icon: "fa-solid fa-comment", text: "Signal" },
    { href: "https://t.me/j0hnnyxm4s", icon: "fa-solid fa-paper-plane", text: "Telegram" },
    { href: "https://keybase.io/j0hnnyxm4s", icon: "fa-solid fa-lock", text: "PGP Key" }
  ];

  const socialLinks = [
    { href: "https://twitter.com/J0hnnyXm4s", icon: "fa-brands fa-x-twitter", text: "Twitter" },
    { href: "https://www.youtube.com/johnnyxmas", icon: "fa-brands fa-youtube", text: "YouTube" },
    { href: "https://www.instagram.com/j0hnnyxm4s/", icon: "fa-brands fa-instagram", text: "Instagram" },
    { href: "https://www.linkedin.com/in/johnnyxmas/", icon: "fa-brands fa-linkedin", text: "LinkedIn" },
    { href: "https://infosec.exchange/@j0hnnyxm4s", icon: "fa-brands fa-mastodon", text: "Mastodon" },
    { href: "https://bsky.app/profile/j0hnnyxm4s.bsky.social", icon: "fa-brands fa-bluesky", text: "Bluesky" },
    { href: "https://twitch.tv/j0hnnyxm4s", icon: "fa-brands fa-twitch", text: "Twitch" }
  ];

  const mediaLinks = [
    { href: "https://drive.google.com/drive/folders/1b5VjAcYUbHaZuLsWK5a_RkZiYffqUUOw?usp=sharing", icon: "fa-solid fa-chalkboard", text: "Presentation Decks" },
    { href: "/media-coverage/", icon: "fa-solid fa-clapperboard", text: "Media Coverage" }
  ];

  const podcastLinks = [
    { href: "https://igot.one", icon: "fa-solid fa-headphones", text: '"I Got One" Improv Entrepreneur Podcast' }
  ];

  const menus = [
    { href: "/speaking/", text: "Speaking" },
    { href: "#media-presentations", text: "Media" },
    { href: "#contact-me", text: "Contact" },
    { href: "#social-media", text: "Social" },
    { href: "#podcasts", text: "Podcasts" }
  ];
</script>

<!-- Title, description, canonical, OG/Twitter, favicons and JSON-LD live in
     index.html so they're in the served HTML — this app renders client-side,
     and social scrapers don't run JS. Anything static belongs there, not
     here; only genuinely dynamic tags stay in <svelte:head>. -->
<svelte:head>
  <link rel="icon" type="image/png" sizes="192x192" href="/android-chrome-192x192.png">
  <link rel="icon" type="image/png" sizes="512x512" href="/android-chrome-512x512.png">
  <meta name="theme-color" content={themeColor}>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=Silkscreen:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/fontawesome.min.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/solid.min.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/brands.min.css">
</svelte:head>

<nav class="menubar" aria-label="Sections">
  <span class="menubar-apple" aria-hidden="true">
    <svg viewBox="0 0 20 24" width="13" height="16" fill="currentColor" role="presentation">
      <path d="M13.4 6.3c1.4 0 2.9.7 3.9 1.9-3.4 2.1-2.9 7 .8 8.3-.8 2.2-2.7 5.1-4.3 5.1-1.1 0-1.6-.7-2.9-.7s-1.9.7-2.9.7c-1.9 0-4.9-4.4-4.9-8.1 0-4 2.5-6 4.9-6 1.3 0 2.3.8 3.1.8.7 0 1.9-.9 2.3-.9z"/>
      <path d="M13.1 0c.2 1.8-1.1 3.8-2.9 4C10 2.2 11.5.3 13.1 0z"/>
    </svg>
  </span>
  {#each menus as menu, i}
    <a class="menubar-item" class:is-lit={i === litMenuIndex} href={menu.href}>{menu.text}</a>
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

  <!-- Nameplate first in source order so the name and the pitch lead on
       narrow screens; the movie window sits beside it once there is room. -->
  <div class="hero">
    <div class="nameplate">
      <h1 class="profile-title">@johnnyxmas</h1>
      <p class="profile-description">My other computer is your computer.</p>
      <!-- The joke is the personality; this line is what an event organizer
           and a crawler are both actually looking for. -->
      <p class="profile-role">
        Johnny Xmas &middot; Hacker &middot; Global Head of Offensive Security
        &middot; International keynote speaker
      </p>
      <p class="nameplate-cta">
        <a href="/speaking/"><i class="fa-solid fa-microphone-lines" aria-hidden="true"></i>Speaking &amp; booking</a>
      </p>
    </div>

    <!-- The video, presented as a movie window on the desktop. The title
         link is stretched over the whole window in app.css; only the sound
         control sits above it. -->
    <section class="win movie">
      <div class="win-bar">
        <span class="win-close" aria-hidden="true"></span>
        <a class="win-bar-link" href={TALKS_PLAYLIST} target="_blank" rel="noopener noreferrer" aria-label="Click for More: recorded talks on YouTube">
          <h2 class="win-title">Click for More</h2>
        </a>
      </div>
      <div class="win-body">
        <div class="movie-screen">
          <!-- muted is a static attribute, not only the property set in
               onMount: the page is prerendered, so the browser evaluates its
               autoplay policy against this markup during parse, before the
               bundle runs. An autoplay <video> with no muted attribute in the
               served HTML gets blocked. -->
          <video
            bind:this={video}
            id="main-video"
            autoplay
            muted
            loop
            playsinline
            preload="auto"
            aria-label="Johnny Xmas showreel"
          >
            <source src="/assets/vid/jtv.mp4" type="video/mp4">
            <p>Your browser doesn't support HTML5 video. <a href="/assets/vid/jtv.mp4">Download the video</a> instead.</p>
          </video>
        </div>
        <div class="movie-controls">
          <button
            id="mute-toggle"
            class="mute-button"
            title={isMuted ? 'Turn sound on' : 'Turn sound off'}
            aria-label={isMuted ? 'Turn sound on' : 'Turn sound off'}
            aria-pressed={!isMuted}
            onclick={toggleMute}
          >
            <i class={isMuted ? 'fa-solid fa-volume-xmark' : 'fa-solid fa-volume-high'}></i>
          </button>
          <label class="sound-hint" for="mute-toggle">{isMuted ? 'Click for sound' : 'Sound on'}</label>
        </div>
      </div>
    </section>
  </div>

  <section class="win" aria-label="Conferences spoken at">
    <div class="win-bar">
      <span class="win-close" aria-hidden="true"></span>
      <a class="win-bar-link" href="/speaking/#appearances">
        <h2 class="win-title">On Stages since 2002</h2>
      </a>
    </div>
    <div class="win-body">
      <ul class="con-wall">
        {#each conWall as con}
          <li>{con}</li>
        {/each}
      </ul>
    </div>
  </section>

  <div class="win-grid">

  <!-- First in the grid on purpose: this is the page's conversion surface.
       The prose is here rather than only on /speaking/ so the homepage
       itself carries the speaker keywords a crawler reads. -->
  <section id="speaking" class="win">
    <div class="win-bar">
      <span class="win-close" aria-hidden="true"></span>
      <a class="win-bar-link" href="/speaking/">
        <h2 class="win-title">Speaking</h2>
      </a>
    </div>
    <div class="win-body">
      <p class="win-prose">
        I'm Johnny Xmas. I keynote at security conferences worldwide on
        offensive security, penetration testing, OT and industrial control
        systems, and the human failures underneath all of it.
      </p>
      <ul class="link-list">
        <li>
          <a href="/speaking/">
            <i class="fa-solid fa-microphone-lines" aria-hidden="true"></i>Talks, stages and booking
          </a>
        </li>
      </ul>
    </div>
  </section>

  <section id="media-presentations" class="win">
    <div class="win-bar">
      <span class="win-close" aria-hidden="true"></span>
      <a class="win-bar-link" href="/media-coverage/">
        <h2 class="win-title">Media and Presentations</h2>
      </a>
    </div>
    <div class="win-body">
      <ul class="link-list">
        {#each mediaLinks as link}
          <li>
            <a href={link.href} target={link.href.startsWith('/') ? undefined : '_blank'} rel={link.href.startsWith('/') ? undefined : 'noopener noreferrer'}>
              <i class={link.icon} aria-hidden="true"></i>{link.text}
            </a>
          </li>
        {/each}
      </ul>
    </div>
  </section>

  <section id="contact-me" class="win">
    <div class="win-bar">
      <span class="win-close" aria-hidden="true"></span>
      <h2 class="win-title">Contact Me</h2>
    </div>
    <div class="win-body">
      <ul class="link-list">
        {#each contactLinks as link}
          <li>
            <a href={link.href} target={link.href.startsWith('mailto:') ? undefined : '_blank'} rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}>
              <i class={link.icon} aria-hidden="true"></i>{link.text}
            </a>
          </li>
        {/each}
      </ul>
    </div>
  </section>

  <section id="social-media" class="win">
    <div class="win-bar">
      <span class="win-close" aria-hidden="true"></span>
      <h2 class="win-title">Social Media</h2>
    </div>
    <div class="win-body">
      <ul class="link-grid">
        {#each socialLinks as link}
          <li>
            <a href={link.href} target="_blank" rel="noopener noreferrer">
              <i class={link.icon} aria-hidden="true"></i>{link.text}
            </a>
          </li>
        {/each}
      </ul>
    </div>
  </section>

  <section id="podcasts" class="win">
    <div class="win-bar">
      <span class="win-close" aria-hidden="true"></span>
      <a class="win-bar-link" href="https://igot.one" target="_blank" rel="noopener noreferrer">
        <h2 class="win-title">Podcasts</h2>
      </a>
    </div>
    <div class="win-body">
      <ul class="link-list">
        {#each podcastLinks as link}
          <li>
            <a href={link.href} target="_blank" rel="noopener noreferrer">
              <i class={link.icon} aria-hidden="true"></i>{link.text}
            </a>
          </li>
        {/each}
      </ul>
    </div>
  </section>

  </div>

  <footer class="desk-footer">
    <span class="shutdown">Special &#9654; Shut Down</span>
    <p>&copy; {new Date().getFullYear()} Johnny Xmas</p>
    <p>Built with <a href="https://svelte.dev" target="_blank" rel="noopener noreferrer">Svelte</a>.</p>
  </footer>

</main>
