import React, { useState } from 'react';
import NoteModal from './NoteModal';
import Button from './ui/Button';
import styles from './LeadTable.module.css';
import { useToast } from './ui/ToastProvider';

const LeadTable = ({ leads, onNoteAdded }) => {
  const [selectedLead, setSelectedLead] = useState(null);
  const { addToast } = useToast();

  const copy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      addToast('success', `Copied ${label}`);
    } catch (e) {
      addToast('error', `Unable to copy ${label}`);
    }
  };

  const handleAddNotes = (lead) => {
    setSelectedLead(lead);
  };

  const handleCloseModal = () => {
    setSelectedLead(null);
  };

  const handleNoteSaved = () => {
    onNoteAdded();
  };

  return (
    <>
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr className={styles.headerRow}>
              <th className={styles.th}>Name</th>
              <th className={styles.th}>Email</th>
              <th className={styles.th}>Phone</th>
              <th className={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.length === 0 ? (
              <tr>
                <td colSpan="4" className={styles.noData}>
                  No leads found
                </td>
              </tr>
            ) : (
              leads.map((lead, index) => (
                <tr key={index} className={styles.row}>
                  <td className={styles.td}>{lead.name}</td>
                  <td className={styles.td}>
                    <span className={styles.copyText} onClick={() => copy(lead.email, 'email')}>
                      {lead.email}
                    </span>
                  </td>
                  <td className={styles.td}>
                    <span className={styles.copyText} onClick={() => copy(lead.phone, 'phone')}>
                      {lead.phone}
                    </span>
                  </td>
                  <td className={styles.td}>
                    <Button variant="primary" onClick={() => handleAddNotes(lead)}>
                      Add Notes
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selectedLead && (
        <NoteModal
          lead={selectedLead}
          onClose={handleCloseModal}
          onSave={handleNoteSaved}
        />
      )}
    </>
  );
};

export default LeadTable;
