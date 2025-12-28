function generate() {
  const prompt = document.getElementById("prompt").value;
  const output = document.getElementById("output");

  output.textContent = "⏳ Generating...";

  const autopilotPrompt = `
You are an AI video director.
Create:
- Video title
- Short story
- Scene-by-scene prompts
Topic:
${prompt}
`;

  // SIMULASI (ganti API Gemini nanti)
  setTimeout(() => {
    output.textContent = `
🎬 TITLE:
AI Cinematic Story

📖 STORY:
Generated automatically from your idea.

🎥 SCENES:
Scene 1: Establishing cinematic shot
Scene 2: Emotional close-up
Scene 3: Epic ending
`;
  }, 1500);
}