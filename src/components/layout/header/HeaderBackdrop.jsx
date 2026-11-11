export default function HeaderBackdrop({ isOpen, closeLabel, onClose }) {
  return (
    <button
      type="button"
      aria-label={closeLabel}
      aria-hidden={!isOpen}
      tabIndex={isOpen ? 0 : -1}
      onClick={onClose}
      className={`fixed inset-0 z-[-1] bg-black/50 backdrop-blur-[3px] transition-all duration-500 ${
        isOpen
          ? "pointer-events-auto visible opacity-100"
          : "pointer-events-none invisible opacity-0"
      }`}
    />
  );
}
