import { useDispatch, useSelector } from "react-redux"
import { deleteNoteAsync } from "../redux/notesSlice"

function Notes() {
  const dispatch = useDispatch()
  const notes = useSelector((state) => state.notes.notes)
  const status = useSelector((state) => state.notes.status)
  const error = useSelector((state) => state.notes.error)

  return (
    <div>
      <h2>Notițe</h2>

      {status === "loading" && <p>Se șterge...</p>}
      {status === "failed" && <p style={{ color: "red" }}>Eroare: {error}</p>}

      {notes.map((note) => (
        <div key={note.id} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
          <span>{note.text}</span>
          <button onClick={() => dispatch(deleteNoteAsync(note.id))}>
            Șterge
          </button>
        </div>
      ))}
    </div>
  )
}

export default Notes
