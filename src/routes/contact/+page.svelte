<script lang="ts">
  import ContactForm from "#lib/components/ContactForm.svelte";
  import Seo from "#lib/components/Seo.svelte";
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
      <iframe
        src="https://maps.google.com/maps?q=remmerstein&z=15&output=embed"
        title="Kaart met de ligging van Landgoed Remmerstein"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        class="mt-f34 aspect-[1.272] w-full rounded-card border-0"
      ></iframe>
    </div>

    <div class="rounded-card bg-cream p-f21 text-ink shadow-card md:p-f34">
      <ContactForm />
    </div>
  </div>
</section>
