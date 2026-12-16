import { delay } from "../../../engines/orbit";
import { read } from "../../orbit/read";
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const key = params.get("resource"),
    ms = delay(params.get("ms"), -1);
  if (ms < 0 || (key !== "products" && key !== "stock"))
    return Response.json({ error: "Unsupported read" }, { status: 400 });
  return Response.json(
    { value: await read(key, ms) },
    { headers: { "Cache-Control": "no-store" } },
  );
}
