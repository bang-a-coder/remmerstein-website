<script lang="ts">
  const moments = [
    { year: "1462", text: "Voor het eerst genoemd als Remmerstein. Een versterkte woontoren." },
    {
      year: "1823",
      text: "Het landgoed kwam in handen van de familie Beelaerts. Zij brachten aandacht aan het buiten (bouw- en weiland en bossen).",
    },
    {
      year: "1907",
      text: "Martinus Cornelis Philipse komt in het bezit wiens nazaten nog steeds in eigendom zijn van het landgoed,",
    },
    {
      year: "1912",
      text: "Het huidige huis wordt ontworpen door architect S. de Clerq en de tuinen zijn aangelegd naar ontwerp van tuinarchitect Dirk Frederik Tersteeg.",
    },
    {
      year: "1937",
      text: "Anna Philipse trouwt Samuel Pieter baron Bentinck wiens kleinkinderen nu het landgoed beheren.",
    },
  ];
</script>

<ol class="mx-auto flex max-w-[50rem] flex-col gap-f21 text-cream">
  {#each moments as moment (moment.year)}
    <li class="moment grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-f21 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-x-f55">
      <div class="flex flex-col items-center gap-f13">
        <span class="year font-display text-display font-medium text-brass-light">{moment.year}</span>
        <span class="line relative w-px grow overflow-hidden bg-cream/13"></span>
      </div>
      <p class="text pt-f5 pb-f89 text-lead md:pt-f13 md:text-title">{moment.text}</p>
    </li>
  {/each}
</ol>

<style>
  .line::after {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--color-brass-light);
  }

  /* Without scroll-driven animation support, everything simply shows in its finished state. */
  @supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
      .moment {
        view-timeline: --moment block;
        view-timeline-inset: 0 45%;
      }

      .year {
        animation: brighten linear both;
        animation-timeline: --moment;
        animation-range: entry 0 entry 7rem;
      }

      .text {
        animation: rise linear both;
        animation-timeline: --moment;
        animation-range: entry 0 entry 7rem;
      }

      .line {
        view-timeline: --line block;
        view-timeline-inset: 0 35%;
      }

      .line::after {
        transform-origin: top;
        animation: fill linear both;
        animation-timeline: --line;
        animation-range: entry 0% entry 100%;
      }
    }
  }

  @keyframes brighten {
    from {
      opacity: 0.15;
    }
  }

  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(2rem);
    }
  }

  @keyframes fill {
    from {
      transform: scaleY(0);
    }
  }
</style>
