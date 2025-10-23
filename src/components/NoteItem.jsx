function NoteItem({ text, onDelete }) {
  return (
    <div className="flex justify-between items-start bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-200">
      <p className="text-gray-800 whitespace-pre-wrap">{text}</p>
      <button
        onClick={onDelete}
        className="ml-3 bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition-colors"
      >
        Delete
      </button>
    </div>
  );
}

export default NoteItem;

