export const dynamic = "force-dynamic"

// Newsletter sign-up via Loops.
// Set LOOPS_API_KEY (Loops → Settings → API) in Vercel. LOOPS_FORM_ID works as an alternative.
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { email?: string; company?: string } | null
  const email = body?.email?.trim().toLowerCase() ?? ""

  // "company" is a hidden field only bots fill in
  if (body?.company) return Response.json({ ok: true })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return Response.json({ error: "Please enter a valid email." }, { status: 400 })
  }

  const key = process.env.LOOPS_API_KEY
  const formId = process.env.LOOPS_FORM_ID

  let res: Response
  if (key) {
    res = await fetch("https://app.loops.so/api/v1/contacts/create", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ email, source: "blanke.lol", subscribed: true }),
    })
    // 409 = already on the list, which is fine
    if (res.status === 409) return Response.json({ ok: true })
  } else if (formId) {
    res = await fetch(`https://app.loops.so/api/newsletter-form/${formId}`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ email, source: "blanke.lol" }),
    })
  } else {
    return Response.json({ error: "Newsletter is not configured." }, { status: 503 })
  }

  if (!res.ok) return Response.json({ error: "Something went wrong. Try again." }, { status: 502 })
  return Response.json({ ok: true })
}
