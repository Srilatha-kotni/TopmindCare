export default function FaqItem({ q, a }) {
  return (
    <details className="bg-white p-4 rounded-lg shadow-md">
      <summary className="font-semibold cursor-pointer">{q}</summary>
      <p className="mt-2 text-gray-600">{a}</p>
    </details>
  );
}
