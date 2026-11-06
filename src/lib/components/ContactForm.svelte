<script lang="ts">
  import { Button } from "#lib/components/ui/button/index.ts";
  import { Input } from "#lib/components/ui/input/index.ts";
  import { Label } from "#lib/components/ui/label/index.ts";
  import * as Select from "#lib/components/ui/select/index.ts";
  import { Textarea } from "#lib/components/ui/textarea/index.ts";
  import { EMAIL } from "#lib/config.ts";
  import { contactIsConnected, sendContactMessage } from "#lib/contact.ts";

  const REASONS = ["Meeting & Evenementen", "Huwelijk", "Film & Fotografie", "Vrijwilligerswerk", "Anders"];

  const fieldClass =
    "h-10 rounded-[10px] border-none bg-cream px-3 font-ui tracking-normal text-forest placeholder:text-[#999] focus-visible:ring-white/60";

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
    <p id={`${field}-error`} class="font-ui text-xs tracking-normal text-[#ffc9c0]">{errors[field]}</p>
  {/if}
{/snippet}

{#if status === "sent"}
  <div role="status" class="rounded-[10px] bg-cream p-6 text-forest">
    <p class="font-display text-2xl tracking-normal">Bedankt voor uw bericht</p>
    <p class="mt-2 text-base/6">Wij nemen zo snel mogelijk contact met u op.</p>
  </div>
{:else}
  <form novalidate class="flex flex-col gap-5" onsubmit={submit}>
    <div class="flex flex-col gap-2.5">
      <Label for="name" class="font-ui text-xs font-medium tracking-normal text-cream">Naam</Label>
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

    <div class="flex flex-col gap-2.5">
      <Label for="email" class="font-ui text-xs font-medium tracking-normal text-cream">Email</Label>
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

    <div class="flex flex-col gap-2.5">
      <Label for="reason" class="font-ui text-xs font-medium tracking-normal text-cream">Reden</Label>
      <Select.Root type="single" bind:value={reason}>
        <Select.Trigger
          id="reason"
          aria-invalid={!!errors.reason}
          aria-describedby={errors.reason ? "reason-error" : undefined}
          class={`${fieldClass} w-full data-[size=default]:h-10 ${reason ? "" : "text-[#999]"}`}
        >
          {reason || "Selecteer"}
        </Select.Trigger>
        <Select.Content class="font-ui tracking-normal">
          {#each REASONS as option (option)}
            <Select.Item value={option} label={option}>{option}</Select.Item>
          {/each}
        </Select.Content>
      </Select.Root>
      {@render error("reason")}
    </div>

    <div class="flex flex-col gap-2.5">
      <Label for="message" class="font-ui text-xs font-medium tracking-normal text-cream">Bericht</Label>
      <Textarea
        id="message"
        bind:value={message}
        placeholder="Wat heeft u in gedachten?"
        aria-invalid={!!errors.message}
        aria-describedby={errors.message ? "message-error" : undefined}
        class={`${fieldClass} min-h-25 py-3`}
      />
      {@render error("message")}
    </div>

    <input bind:value={honeypot} name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="absolute -left-[9999px] size-px" />

    <Button
      type="submit"
      disabled={status === "sending"}
      class="h-10 w-full rounded-[10px] bg-charcoal font-ui text-sm font-semibold tracking-normal text-white hover:bg-charcoal/85"
    >
      {status === "sending" ? "Versturen..." : "Verstuur"}
    </Button>

    {#if status === "failed" || status === "unconnected"}
      <p role="alert" class="rounded-[10px] bg-cream p-4 text-base/6 text-forest">
        {status === "failed" ? "Het versturen is niet gelukt." : "Dit formulier verstuurt nog geen berichten."} Mail ons
        gerust op <a href={`mailto:${EMAIL}`} class="underline underline-offset-2">{EMAIL}</a>.
      </p>
    {/if}
  </form>
{/if}
