const MODEL = "gemini-3.5-flash-lite";

export async function onRequestPost({ env, request }) {
  const body = await request.json();
  console.log(body.dish);

  const dish = body.dish;
  const foods = body.things.join(", ");

  let res;
  for (let attempt = 1; attempt <= 3; attempt++) {
    res = await callGemini(env, dish, foods);
    if (res.status !== 503) break;
    await new Promise((r) => setTimeout(r, 1000 * attempt));
  }

  const data = await res.json();
  console.log(JSON.stringify(data));

  if (!res.ok) {
    return new Response(JSON.stringify({ error: data.error?.message }), {
      status: res.status,
      headers: { "Content-Type": "application/json; charset=utf-8" },
    });
  }

  const text = data.candidates[0].content.parts[0].text;

  const steps = text.split("\n").filter((s) => s.trim() !== "");

  return new Response(JSON.stringify({ steps }), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

function callGemini(env, dish, foods) {
  return fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `${dish}の作り方を、${foods}と基本調味料だけで作れる、1行に1つずつ、番号なしで、手順だけで簡単にお願いします。`,
              },
            ],
          },
        ],
      }),
    },
  );
}
