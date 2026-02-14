import axios from 'axios';

class AIService {
  /**
   * Generate AI summary using Anthropic Claude API
   */
  static async generateSummary(note) {
    const apiKey = process.env.ANTHROPIC_API_KEY;

    // Fallback if no API key is provided (Mock Mode)
    if (!apiKey) {
      console.log('No API key found, using mock summary.');
      let text = String(note || '').replace(/\s+/g, ' ').trim();
      const words = text.split(/\s+/);
      return words.slice(0, 20).join(' ') + (words.length > 20 ? '...' : '');
    }

    const prompt = `You are a professional CRM assistant.
Summarize the following note in strictly no more than 20 words.
Make it concise, clear, and business-friendly.

Note:
${note}`;

    try {
      const response = await axios.post(
        'https://api.anthropic.com/v1/messages',
        {
          model: 'claude-3-haiku-20240307',
          max_tokens: 50,
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ]
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01'
          }
        }
      );

      let summary = response.data.content[0].text.trim();
      // Enforce 20 word limit on the client side just in case
      const words = summary.split(/\s+/);
      if (words.length > 20) {
        summary = words.slice(0, 20).join(' ') + '...';
      }
      return summary;
    } catch (error) {
      console.error('AI Service Error:', error.response?.data || error.message);
      throw new Error('Failed to generate AI summary');
    }
  }
}

export default AIService;
