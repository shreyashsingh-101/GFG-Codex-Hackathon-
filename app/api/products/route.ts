export function GET(req: Request) {
  const prefix = new URL(req.url).searchParams.get("prefix");
  if (!prefix || !["o", "or", "orb", "orbi", "orbit"].includes(prefix))
    return Response.json({ error: "Use an Orbit prefix" }, { status: 400 });
  return Response.json(
    {
      products: ["Orbit hat", "Orb lamp", "Orange mug"].filter((p) =>
        p.toLowerCase().startsWith(prefix),
      ),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
