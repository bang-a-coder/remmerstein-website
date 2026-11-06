<script lang="ts">
  import MailIcon from "@lucide/svelte/icons/mail";
  import PhoneIcon from "@lucide/svelte/icons/phone";
  import facebook from "#lib/assets/brand/facebook.svg";
  import instagram from "#lib/assets/brand/instagram.svg";
  import { EMAIL, NAV_LINKS, PHONE, SOCIALS } from "#lib/config.ts";
</script>

<footer class="bg-forest-deep px-gutter pt-f89 pb-f34 text-cream">
  <div class="mx-auto grid max-w-page items-center gap-f55 text-center lg:grid-cols-3 lg:text-left">
    <p class="font-display text-subhead text-balance">Een huis vol warmte, een tuin om in te dwalen</p>

    <enhanced:img
      loading="lazy"
      src="#lib/assets/brand/logo.png?w=240"
      alt="Logo van Landgoed Remmerstein: de klokkentoren van het huis"
      class="mx-auto h-44 w-auto opacity-95 invert"
    />

    <div class="flex flex-col items-center gap-f13 lg:items-end">
      <a href={PHONE.href} class="flex items-center gap-f13 font-display text-lead tracking-[0.02em] transition-colors duration-233 hover:text-brass-light pointer-coarse:min-h-11">
        <PhoneIcon size={18} class="text-brass-light" />
        {PHONE.label}
      </a>
      <a href={`mailto:${EMAIL}`} class="flex items-center gap-f13 transition-colors duration-233 hover:text-brass-light pointer-coarse:min-h-11">
        <MailIcon size={18} class="shrink-0 text-brass-light" />
        {EMAIL}
      </a>
      <div class="mt-f8 flex gap-f13">
        <a href={SOCIALS.instagram} aria-label="Instagram" class="flex size-11 items-center justify-center rounded-full border border-cream/21 transition-colors duration-233 hover:border-brass-light">
          <img src={instagram} alt="" width="21" height="21" class="invert" />
        </a>
        <a href={SOCIALS.facebook} aria-label="Facebook" class="flex size-11 items-center justify-center rounded-full border border-cream/21 transition-colors duration-233 hover:border-brass-light">
          <img src={facebook} alt="" width="21" height="21" class="invert" />
        </a>
      </div>
    </div>
  </div>

  <div class="mx-auto mt-f55 flex max-w-page flex-col items-center justify-between gap-f21 border-t border-cream/13 pt-f21 text-center text-fine text-cream/60 lg:flex-row lg:items-start lg:text-left">
    <p class="max-w-3xl">
      © {new Date().getFullYear()} Landgoed Remmerstein B.V. | Oude Veensegrindweg 15, 3911 TA Rhenen | {EMAIL} | KvK 06072155 |
      IBAN NL88ABNA0443728968
    </p>
    <nav aria-label="Footer" class="flex flex-wrap justify-center gap-x-f21 gap-y-f5">
      {#each NAV_LINKS as link (link.href)}
        <a href={link.href} class="whitespace-nowrap transition-colors duration-233 hover:text-cream pointer-coarse:min-h-11">{link.label}</a>
      {/each}
    </nav>
  </div>
</footer>
