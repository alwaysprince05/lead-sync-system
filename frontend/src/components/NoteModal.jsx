import React, { useState } from 'react';
import { createNote, generateSummary, getNotesByEmail } from '../services/api';
import Modal from './ui/Modal';
import Button from './ui/Button';
import styles from './NoteModal.module.css';
import useSWR from 'swr';
import { useToast } from './ui/ToastProvider';

const NoteModal = ({ lead, onClose, onSave }) => {
  const [note, setNote] = useState('');
  const [summary, setSummary] = useState('');
  const [generateOnSave, setGenerateOnSave] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const { data: existingNotes = [], isLoading: loadingNotes, mutate } = useSWR(
    ['notes', lead.email],
    async () => {
      const res = await getNotesByEmail(lead.email);
      return res.data || [];
    }
  );
  const { addToast } = useToast();
  const MAX_NOTE_CHARS = 500;

  const handleGenerateSummary = async () => {
    if (!note.trim()) {
      setError('Please enter a note first');
      return;
    }

    setError('');
    setIsGenerating(true);

    try {
      const response = await generateSummary(note);
      setSummary(response.summary);
      addToast('success', 'AI summary generated');
    } catch (err) {
      setError('Failed to generate summary. Please try again.');
      addToast('error', 'Failed to generate summary');
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = async () => {
    if (!note.trim()) {
      setError('Please enter a note');
      return;
    }

    setError('');
    setIsSaving(true);

    try {
      if (generateOnSave) {
        await createNote(lead.email, note, true, null);
      } else {
        await createNote(lead.email, note, false, summary);
      }
      await mutate();
      addToast('success', 'Note saved');
      setNote('');
      setSummary('');
      setGenerateOnSave(false);
      setError('');
      onSave();
      onClose();
    } catch (err) {
      setError('Failed to save note. Please try again.');
      addToast('error', 'Failed to save note');
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal
      title={`Add Note for ${lead.name}`}
      onClose={onClose}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={isSaving}>Cancel</Button>
          <Button variant="success" onClick={handleSave} disabled={isSaving || isGenerating}>
            {isSaving ? 'Saving...' : 'Save Note'}
          </Button>
        </>
      }
    >
      <div>
        <div className={styles.field}>
          <label className={styles.label}>Existing Notes:</label>
          <div className={styles.notesBox}>
            {loadingNotes ? (
              <p className={styles.info}>Loading notes...</p>
            ) : existingNotes.length === 0 ? (
              <p className={styles.info}>No notes yet for this lead.</p>
            ) : (
              existingNotes.map(n => (
                <div key={n.id} className={styles.noteItem}>
                  <div className={styles.noteMeta}>
                    <span>{new Date(n.created_at).toLocaleString()}</span>
                  </div>
                  <div className={styles.noteText}>{n.note}</div>
                  {n.summary ? (
                    <div className={styles.noteSummary}>Summary: {n.summary}</div>
                  ) : null}
                </div>
              ))
            )}
          </div>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Email:</label>
          <p className={styles.info}>{lead.email}</p>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Note:</label>
          <textarea
            className={styles.textarea}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Enter your note here..."
            rows="4"
            disabled={isSaving}
            maxLength={MAX_NOTE_CHARS}
          />
          <div className={styles.noteMeta}>
            {note.length}/{MAX_NOTE_CHARS} characters
          </div>
        </div>

        <Button variant="primary" onClick={handleGenerateSummary} disabled={isGenerating || isSaving} fullWidth>
          {isGenerating ? 'Generating...' : 'Generate AI Summary'}
        </Button>
        <div className={styles.inlineRow}>
          <input
            id="generateOnSave"
            type="checkbox"
            checked={generateOnSave}
            disabled={isSaving}
            onChange={(e) => setGenerateOnSave(e.target.checked)}
          />
          <label htmlFor="generateOnSave">Generate summary on save</label>
        </div>

        {summary && (
          <div className={styles.field}>
            <label className={styles.label}>AI Summary:</label>
            <p className={styles.summary}>{summary}</p>
          </div>
        )}

        {error && <p className={styles.error}>{error}</p>}
      </div>
    </Modal>
  );
};

export default NoteModal;
