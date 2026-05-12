import dotenv from 'dotenv';
dotenv.config();

async function test() {
  const apiKey = process.env.GROQ_API_KEY;
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'llama3-70b-8192',
      messages: [ { role: 'system', content: 'hello' }, { role: 'user', content: 'test' } ]
    })
  });
  const data = await res.json();
  console.log(JSON.stringify(data, null, 2));
}
test();
