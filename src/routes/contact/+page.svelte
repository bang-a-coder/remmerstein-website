<script lang="ts">
  import MapPinIcon from "@lucide/svelte/icons/map-pin";
  import ContactForm from "#lib/components/ContactForm.svelte";
  import Seo from "#lib/components/Seo.svelte";

  // Google Maps only loads when someone opens it, so the page stays fast and free of its cookies.
  const MAPS = "https://www.google.com/maps/search/?api=1&query=Landgoed+Remmerstein+Rhenen";
  let mapOpen = $state(false);
</script>

<Seo
  title="Contact"
  description="Neem contact op met Landgoed Remmerstein voor boekingen, vrijwilligerswerk en meer."
/>

<section class="min-h-svh bg-forest px-gutter pt-[calc(4rem+var(--spacing-f55))] pb-section text-cream lg:pt-[calc(4rem+var(--spacing-f89))]">
  <div class="mx-auto grid max-w-gallery gap-f55 lg:grid-golden-reverse lg:gap-f89">
    <div>
      <h1 class="text-heading">Neem contact met ons op</h1>
      <p class="mt-f13 text-lead text-cream/85">Voor boekingen, vrijwilligerswerk en meer</p>
      <div class="relative mt-f34 aspect-[1.272] overflow-hidden rounded-card bg-cream">
        {#if mapOpen}
          <iframe
            src="https://maps.google.com/maps?q=remmerstein&z=15&output=embed"
            title="Kaart met de ligging van Landgoed Remmerstein"
            referrerpolicy="no-referrer-when-downgrade"
            class="size-full border-0"
          ></iframe>
        {:else}
          <a
            href={MAPS}
            class="group block size-full"
            onclick={(event) => {
              event.preventDefault();
              // Let the tap show first, then build the map in the next frame.
              requestAnimationFrame(() => setTimeout(() => (mapOpen = true)));
            }}
          >
            <enhanced:img
              src="#lib/assets/home/location-map.png"
              alt="Kaart van de omgeving van Rhenen met de ligging van het landgoed"
              sizes="(min-width: 64rem) 30vw, 90vw"
              loading="eager"
              fetchpriority="high"
              class="size-full object-cover"
            />
            <span class="absolute bottom-f13 left-f13 flex items-center gap-f8 rounded-image bg-white px-f13 py-f8 font-ui text-fine font-medium text-ink shadow-card transition-colors duration-233 group-hover:text-forest">
              <MapPinIcon size={16} class="text-forest" />
              Kaart openen
            </span>
          </a>
        {/if}
      </div>
    </div>

    <div class="rounded-card bg-cream p-f21 text-ink shadow-card md:p-f34">
      <ContactForm />
    </div>
  </div>
</section>
