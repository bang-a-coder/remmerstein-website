<script lang="ts">
  import ContactForm from "#lib/components/ContactForm.svelte";
  import Seo from "#lib/components/Seo.svelte";
</script>

<Seo
  title="Contact"
  description="Neem contact op met Landgoed Remmerstein voor boekingen, vrijwilligerswerk en meer."
/>

<section class="grid min-h-svh items-center gap-10 bg-forest px-5 pt-32 pb-38 md:grid-cols-2 md:py-24 md:gap-15">
  <div class="text-center">
    <h1 class="text-contact tracking-[-0.04em] text-white">Neem contact met ons op</h1>
    <p class="mt-6 font-display text-contact tracking-[-0.04em] text-balance text-cream">
      Voor boekingen, vrijwilligerswerk en meer
    </p>
    <iframe
      src="https://maps.google.com/maps?q=remmerstein&z=15&output=embed"
      title="Kaart met de ligging van Landgoed Remmerstein"
      loading="lazy"
      referrerpolicy="no-referrer-when-downgrade"
      class="mt-6 h-100 w-full rounded-[15px] border-0"
    ></iframe>
  </div>

  <div class="max-md:px-5">
    <ContactForm />
  </div>
</section>
