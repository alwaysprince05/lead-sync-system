import NotesService from '../services/notes.service.js';

class NotesController {
  /**
   * Create a new note
   * POST /api/notes
   */
  static async createNote(req, res, next) {
    try {
      const { leadEmail, note, generateSummary, summary } = req.body;

      const result = await NotesService.createNote(
        leadEmail,
        note,
        generateSummary,
        summary
      );

      res.status(201).json({
        success: true,
        message: 'Note created successfully',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get notes for a specific lead
   * GET /api/notes/:email
   */
  static async getNotesByEmail(req, res, next) {
    try {
      const { email } = req.params;
      const notes = await NotesService.getNotesByEmail(email);

      res.status(200).json({
        success: true,
        data: notes
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Generate AI summary for note text
   * POST /api/notes/summary
   */
  static async generateSummary(req, res, next) {
    try {
      const { note } = req.body;
      const result = await NotesService.generateNoteSummary(note);

      res.status(200).json({
        success: true,
        data: result
      });
    } catch (error) {
      next(error);
    }
  }
}

export default NotesController;
