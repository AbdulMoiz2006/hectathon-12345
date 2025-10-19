

export default function AISummary({ summary, questions }) {
  return (
    <div className="bg-gray-100 p-4 rounded shadow mb-4">
      <h3 className="font-semibold text-lg mb-2">AI Summary</h3>
      <p className="mb-3">{summary}</p>

      <h4 className="font-semibold mb-1">Questions to Ask Doctor:</h4>
      <ul className="list-disc list-inside">
        {questions.map((q, i) => (
          <li key={i}>{q}</li>
        ))}
      </ul>
    </div>
  );
}
