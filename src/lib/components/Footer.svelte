<script lang="ts">
  import MailIcon from "@lucide/svelte/icons/mail";
  import PhoneIcon from "@lucide/svelte/icons/phone";
  import facebook from "#lib/assets/brand/facebook.svg";
  import instagram from "#lib/assets/brand/instagram.svg";
  import { EMAIL, PHONE, SOCIALS } from "#lib/config.ts";
</script>

<footer class="bg-cream px-5 pt-12.5 pb-12.5">
  <div class="mx-auto grid max-w-275 items-center gap-8 pb-10 lg:grid-cols-3 lg:gap-4">
    <div class="flex flex-col items-center gap-5 lg:gap-9">
      <a href={PHONE.href} class="flex items-center gap-3.75 font-display text-xl font-medium tracking-normal">
        <PhoneIcon size={22} />
        {PHONE.label}
      </a>
      <a href={`mailto:${EMAIL}`} class="flex items-center gap-3.75 text-base/normal lg:text-xl/7.5">
        <MailIcon size={22} class="shrink-0" />
        {EMAIL}
      </a>
      <div class="flex gap-4">
        <a href={SOCIALS.instagram} aria-label="Instagram" class="transition-opacity hover:opacity-70">
          <img src={instagram} alt="" width="40" height="40" />
        </a>
        <a href={SOCIALS.facebook} aria-label="Facebook" class="transition-opacity hover:opacity-70">
          <img src={facebook} alt="" width="40" height="40" />
        </a>
      </div>
    </div>

    <enhanced:img
      src="#lib/assets/brand/logo.png?w=240"
      alt="Logo van Landgoed Remmerstein: de klokkentoren van het huis"
      class="mx-auto h-50 w-auto"
    />

    <p class="text-center font-display text-4xl/[1.2] tracking-normal text-balance">
      Een huis vol warmte, een tuin om in te dwalen
    </p>
  </div>

  <p class="mx-auto max-w-275 border-t border-black/20 pt-10 text-center text-[0.88rem]/normal text-ink">
    © {new Date().getFullYear()} Landgoed Remmerstein B.V. | Oude Veensegrindweg 15, 3911 TA Rhenen | {EMAIL} | KvK 06072155
    | IBAN NL88ABNA0443728968
  </p>
</footer>
