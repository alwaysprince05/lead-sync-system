import { runQuery, allQuery } from '../config/db.js';

class NotesModel {
  /**
   * Create a new note for a lead
   */
  static async create(leadEmail, note, summary = null) {
    const sql = `
      INSERT INTO lead_notes (lead_email, note, summary)
      VALUES (?, ?, ?)
    `;
    const result = await runQuery(sql, [leadEmail, note, summary]);
    return result.id;
  }

  /**
   * Get all notes for a specific lead by email
   */
  static async getByEmail(email) {
    const sql = `
      SELECT id, lead_email, note, summary, created_at
      FROM lead_notes
      WHERE lead_email = ?
      ORDER BY created_at DESC
    `;
    const notes = await allQuery(sql, [email]);
    return notes;
  }

  /**
   * Get all notes
   */
  static async getAll() {
    const sql = `
      SELECT id, lead_email, note, summary, created_at
      FROM lead_notes
      ORDER BY created_at DESC
    `;
    const notes = await allQuery(sql);
    return notes;
  }

  /**
   * Update note summary
   */
  static async updateSummary(id, summary) {
    const sql = `
      UPDATE lead_notes
      SET summary = ?
      WHERE id = ?
    `;
    await runQuery(sql, [summary, id]);
  }
}

export default NotesModel;
