import NotesModel from '../models/notes.model.js';
import AIService from './ai.service.js';

class NotesService {
  /**
   * Create a new note for a lead
   */
  static async createNote(leadEmail, note, generateSummary = false, providedSummary = null) {
    if (!leadEmail || !note) {
      throw new Error('Lead email and note are required');
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(leadEmail)) {
      throw new Error('Invalid email format');
    }

    let summary = null;

    // Generate AI summary if requested
    if (providedSummary && typeof providedSummary === 'string' && providedSummary.trim()) {
      summary = providedSummary.trim();
    } else if (generateSummary) {
      summary = await AIService.generateSummary(note);
    }

    // Save to database
    const noteId = await NotesModel.create(leadEmail, note, summary);

    return {
      id: noteId,
      leadEmail,
      note,
      summary
    };
  }

  /**
   * Get all notes for a specific lead
   */
  static async getNotesByEmail(email) {
    if (!email) {
      throw new Error('Email is required');
    }

    const notes = await NotesModel.getByEmail(email);
    return notes;
  }

  /**
   * Generate summary for existing note text
   */
  static async generateNoteSummary(note) {
    if (!note) {
      throw new Error('Note text is required');
    }

    const summary = await AIService.generateSummary(note);
    return { summary };
  }
}

export default NotesService;
