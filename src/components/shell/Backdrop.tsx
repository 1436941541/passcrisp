export default function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        background:
          "radial-gradient(circle at 15% 0%, rgba(29, 78, 216, 0.06), transparent 40%), radial-gradient(circle at 85% 5%, rgba(234, 88, 12, 0.05), transparent 38%)",
      }}
    />
  );
}
