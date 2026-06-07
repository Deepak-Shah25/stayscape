export default function Spinner({ fullScreen }) {
  return fullScreen ? (
    <div className="spinner-overlay">
      <div className="ss-spinner" />
    </div>
  ) : (
    <div className="d-flex justify-content-center align-items-center p-5">
      <div className="ss-spinner" />
    </div>
  );
}
