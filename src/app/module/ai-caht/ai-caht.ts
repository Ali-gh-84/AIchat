import {Component, ElementRef, Renderer2, ViewChild} from '@angular/core';
import {AiChatService} from './ai-chat-service';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {NewLinePipe} from '../../share/pipe/new-line-pipe';

@Component({
  selector: 'app-ai-chat',
  standalone: true,
  imports: [
    FormsModule, MatFormFieldModule, MatInputModule, CommonModule, NewLinePipe
  ],
  templateUrl: './ai-caht.html',
  styleUrls: ['./ai-caht.css'],
})
export class AiCahtComponent {

  question: string = '';
  chatMessages: { text: string; isUser: boolean }[] = [];
  isLoading: boolean = false;

  @ViewChild('chatHistory') private chatHistory!: ElementRef;

  constructor(private aiChatService: AiChatService, private renderer:Renderer2, private el: ElementRef,) {
    this.renderer.setStyle(this.el.nativeElement.ownerDocument.body, 'backgroundColor', 'black');
  }

  async sendMessage() {
    const userText = this.question.trim();
    if (!userText || this.isLoading) return;

    this.chatMessages.push({text: userText, isUser: true});
    this.question = '';
    this.isLoading = true;

    try {
      const aiResponse = await this.aiChatService.sendMessage(userText);
      this.chatMessages.push({text: aiResponse, isUser: false});
    } catch (error) {
      this.chatMessages.push({
        text: 'Sorry! we have a problem.',
        isUser: false
      });
      console.error('AI Chat Error:', error);
    } finally {
      this.isLoading = false;
    }
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  private scrollToBottom(): void {
    try {
      this.chatHistory.nativeElement.scrollTop = this.chatHistory.nativeElement.scrollHeight;
    } catch (err) {
    }
  }
}
