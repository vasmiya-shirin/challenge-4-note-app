import NoteItem from "./NoteItem";

function NoteList({ notes, deleteNote }) {
  return (
    <div
      className="space-y-4 max-h-80 overflow-y-auto pr-2"
      style={{ scrollbarWidth: "thin" }}
    >
      {notes.length === 0 ? (
        <p className="text-gray-500 text-center italic">No notes yet. Start writing something!</p>
      ) : (
        notes.map((note, index) => (
          <NoteItem
            key={index}
            text={note}
            onDelete={() => deleteNote(index)}
          />
        ))
      )}
    </div>
  );
}

export default NoteList;
