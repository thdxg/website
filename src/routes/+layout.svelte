<script lang="ts">
  import "$lib/styles/tokens.css";
  import "$lib/styles/bundle.css";
  import "$lib/styles/site.css";
  import { resolve } from "$app/paths";

  let { children } = $props();

  const links = [
    { name: "GitHub", href: "https://github.com/thdxg" },
    { name: "LinkedIn", href: "https://linkedin.com/in/ethantlee" },
    { name: "Resume", href: "/resume" },
  ];
</script>

<svelte:head>
  <title>Ethan Lee</title>
</svelte:head>

<div class="frame">
  <header class="topbar caps">
    <a href={resolve("/")}>Ethan Lee</a>
    {#each links as link (link.href)}
      <a href={link.href} target="_blank" rel="external">{link.name}</a>
    {/each}
  </header>

  <div class="ec-page" style:--width-page="640px">
    {@render children()}
  </div>

  <footer class="bottombar caps">
    <span>© {new Date().getFullYear()} Ethan Lee</span>
  </footer>
</div>

<style>
  /* Top bar, page, bottom bar: the page grows so the bottom bar sits at the
     window's bottom edge when there is little to scroll. */
  .frame {
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
  }
  .frame > :global(.ec-page) {
    flex: 1;
  }

  /* A slim bar across the full width of the window: name, then the links,
     spread evenly. It sits outside the page column on purpose. */
  .topbar {
    display: flex;
    justify-content: space-between;
    padding: var(--space-4) var(--space-5);
  }
  /* Gray until pointed at, then white. */
  .topbar a {
    color: var(--ink-muted);
    text-decoration: none;
    transition: color 0.15s;
  }
  .topbar a:hover {
    color: var(--ink-bright);
  }

  /* The top bar's twin along the bottom, full width, for the copyright. */
  .bottombar {
    display: flex;
    justify-content: flex-end;
    margin-top: var(--space-16);
    padding: var(--space-4) var(--space-5);
    color: var(--ink-faint);
  }
</style>
