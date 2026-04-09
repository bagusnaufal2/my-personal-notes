import React from 'react';

function NoteActionButton({ variant, onClick, children }) {
  return (
    <button
      className={`note-item__${variant}-button`}
      data-testid={`note-item-${variant}-button`}
      type="button"
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default NoteActionButton;
