export function SimpleViewToggle({ simpleView, setSimpleView }) {
  return (
    <button
      className="simple-toggle"
      onClick={() => setSimpleView((prev) => !prev)}
      aria-pressed={simpleView}
    >
      {simpleView ? 'Cinematic View' : 'Simple View'}
    </button>
  );
}
