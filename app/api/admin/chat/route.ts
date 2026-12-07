/**
 * This is where the admin chat API route will live.
 *
 * During the workshop you'll wire this up to the workflow in
 * `lib/workflows/admin-chat-flow.ts` using `start()` from `workflow/api` and
 * `createUIMessageStreamResponse` from `ai`. The chat panel in
 * `components/admin-agent-chat.tsx` posts here once you wire it up with `useChat`.
 *
 * Workshop docs: https://ship-sf-agent-foundations-docs.vercel.app/docs/admin-setup
 */

export const POST = async () =>
  new Response(
    "Not implemented yet — finish the Admin Agent Setup workshop step to enable this route.",
    { status: 501 },
  );
