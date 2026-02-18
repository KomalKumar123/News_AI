import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { text } = await req.json();

  if (!text) {
    return NextResponse.json({ error: "No text provided" }, { status: 400 });
  }

  try {
    const response = await fetch(
      "https://router.huggingface.co/hf-inference/models/facebook/bart-large-cnn",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.HF_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: text.slice(0, 1000),
        }),
      }
    );

    const data = await response.json();

    console.log("HF Response:", data);

    if (Array.isArray(data)) {
      return NextResponse.json({
        summary: data[0]?.summary_text || "No summary generated",
      });
    }

    if (data.error) {
      return NextResponse.json({
        summary: "Model is loading, try again...",
      });
    }

    return NextResponse.json({
      summary: "Unexpected response",
    });

  } catch (error) {
    return NextResponse.json(
      { summary: "Error generating summary" },
      { status: 500 }
    );
  }
}
