<script lang="ts">
  import { Button } from "#lib/components/ui/button/index.ts";
  import { Input } from "#lib/components/ui/input/index.ts";
  import { Label } from "#lib/components/ui/label/index.ts";
  import { NativeSelect, NativeSelectOption } from "#lib/components/ui/native-select/index.ts";
  import { Textarea } from "#lib/components/ui/textarea/index.ts";
  import { EMAIL } from "#lib/config.ts";
  import { contactIsConnected, sendContactMessage } from "#lib/contact.ts";

  const REASONS = ["Meeting & Evenementen", "Huwelijk", "Film & Fotografie", "Vrijwilligerswerk", "Anders"];

  const fieldClass =
    "h-11 rounded-image border-input bg-white/70 px-f13 font-ui tracking-normal text-ink placeholder:text-[#66726b] focus-visible:border-brass focus-visible:ring-brass/25";
  const labelClass = "font-ui text-fine font-medium tracking-normal text-ink";

  let name = $state("");
  let email = $state("");
  let reason = $state("");
  let message = $state("");
  let honeypot = $state("");

  let errors = $state<Partial<Record<"name" | "email" | "reason" | "message", string>>>({});
  let status = $state<"idle" | "sending" | "sent" | "failed" | "unconnected">("idle");

  function validate() {
    const found: typeof errors = {};
    if (!name.trim()) found.name = "Vul uw naam in.";
    if (!/^\S+@\S+\.\S+$/.test(email)) found.email = "Vul een geldig e-mailadres in.";
    if (!reason) found.reason = "Kies een reden.";
    if (!message.trim()) found.message = "Schrijf een kort bericht.";
    return found;
  }

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    errors = validate();

    const firstError = Object.keys(errors)[0];
    if (firstError) {
      document.getElementById(firstError)?.focus();
      return;
    }

    // Bots fill in the hidden field. They get the normal thank-you and nothing is sent.
    if (honeypot) {
      status = "sent";
      return;
    }

    if (!contactIsConnected) {
      status = "unconnected";
      return;
    }

    status = "sending";
    try {
      await sendContactMessage({ name, email, reason, message });
      status = "sent";
    } catch {
      status = "failed";
    }
  }
</script>

{#snippet error(field: keyof typeof errors)}
  {#if errors[field]}
    <p id={`${field}-error`} class="font-ui text-fine tracking-normal text-destructive">{errors[field]}</p>
  {/if}
{/snippet}

{#if status === "sent"}
  <div role="status" class="py-f34 text-center">
    <p class="font-display text-subhead text-forest">Bedankt voor uw bericht</p>
    <p class="mt-f8 text-ink-soft">Wij nemen zo snel mogelijk contact met u op.</p>
  </div>
{:else}
  <form novalidate class="flex flex-col gap-f21" onsubmit={submit}>
    <div class="flex flex-col gap-f8">
      <Label for="name" class={labelClass}>Naam</Label>
      <Input
        id="name"
        bind:value={name}
        autocomplete="name"
        placeholder="Jane Smith"
        aria-invalid={!!errors.name}
        aria-describedby={errors.name ? "name-error" : undefined}
        class={fieldClass}
      />
      {@render error("name")}
    </div>

    <div class="flex flex-col gap-f8">
      <Label for="email" class={labelClass}>Email</Label>
      <Input
        id="email"
        type="email"
        bind:value={email}
        autocomplete="email"
        placeholder="Naam@gmail.com"
        aria-invalid={!!errors.email}
        aria-describedby={errors.email ? "email-error" : undefined}
        class={fieldClass}
      />
      {@render error("email")}
    </div>

    <div class="flex flex-col gap-f8">
      <Label for="reason" class={labelClass}>Reden</Label>
      <!-- The phone's own picker: instant, and the best fit for five choices. -->
      <NativeSelect
        id="reason"
        bind:value={reason}
        aria-invalid={!!errors.reason}
        aria-describedby={errors.reason ? "reason-error" : undefined}
        class="w-full"
        selectClass={`${fieldClass} pr-10 text-base md:text-sm ${reason ? "" : "text-[#66726b]"}`}
      >
        <NativeSelectOption value="" disabled>Selecteer</NativeSelectOption>
        {#each REASONS as option (option)}
          <NativeSelectOption value={option}>{option}</NativeSelectOption>
        {/each}
      </NativeSelect>
      {@render error("reason")}
    </div>

    <div class="flex flex-col gap-f8">
      <Label for="message" class={labelClass}>Bericht</Label>
      <Textarea
        id="message"
        bind:value={message}
        placeholder="Wat heeft u in gedachten?"
        aria-invalid={!!errors.message}
        aria-describedby={errors.message ? "message-error" : undefined}
        class={`${fieldClass} min-h-34 py-f13`}
      />
      {@render error("message")}
    </div>

    <input bind:value={honeypot} name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="absolute -left-[9999px] size-px" />

    <Button
      type="submit"
      disabled={status === "sending"}
      class="h-11 w-full rounded-image font-ui text-fine font-semibold tracking-[0.02em]"
    >
      {status === "sending" ? "Versturen..." : "Verstuur"}
    </Button>

    {#if status === "failed" || status === "unconnected"}
      <p role="alert" class="rounded-image bg-accent p-f13 text-forest">
        {status === "failed" ? "Het versturen is niet gelukt." : "Dit formulier verstuurt nog geen berichten."} Mail ons
        gerust op <a href={`mailto:${EMAIL}`} class="underline underline-offset-2">{EMAIL}</a>.
      </p>
    {/if}
  </form>
{/if}
