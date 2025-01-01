export default function Note()
{
    return(
        <div className="note">
          <h3>Sample Title</h3>
          <p>This is a sample note content.</p>
          <div className="note-actions">
            <button className="edit-note">
              <i className="fas fa-edit"></i>
            </button>
            <button className="delete-note">
              <i className="fas fa-trash"></i>
            </button>
          </div>
        </div>
    );
}