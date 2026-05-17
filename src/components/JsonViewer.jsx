export default function JsonViewer({ layout }) {
  return (
    <pre className="text-xs whitespace-pre-wrap text-green-300">
      {JSON.stringify(layout, null, 2)}
    </pre>
  );
}