export default function CreateNote() {
    return (
        <div className="create-note">
            <input type="text" placeholder="Title" className="note-title" />
            <textarea placeholder="Take a note..." className="note-content"></textarea>
            <button className="add-note">
                <i className="fas fa-plus"></i>
            </button>
        </div>
    );
}