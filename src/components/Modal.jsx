function Modal({ title, children, onClose }) {
    return (
        <div className="modal-overlay">
            <div className="modal-box" role="dialog" aria-modal="true" aria-label={title}>
                <div className="flex justify-between items-center mb-5">
                    <h2 className="text-xl font-semibold">{title}</h2>
                    <button type="button" className="bg-slate-600 text-white rounded" onClick={onClose} aria-label="Close">
                        ✕
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
}
export default Modal;