import {Injectable} from '@angular/core';
import {GoogleGenerativeAI} from "@google/generative-ai";
import {env} from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AiChatService {
  private genAI = new GoogleGenerativeAI(env.apiKey);
  private model = this.genAI.getGenerativeModel({model: "gemini-2.5-flash"});

  async sendMessage(message: string): Promise<string> {
    const result = await this.model.generateContentStream(message);

    const finalResponse = await result.response;

    const text = finalResponse.text();

    return text;
  }
}
