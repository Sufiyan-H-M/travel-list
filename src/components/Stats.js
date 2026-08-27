export default function Stats({ items }) {
  if (!items.length) {
    return (
      <em>
        <footer className="stats">
          Start adding items to your packing list 🚀
        </footer>
      </em>
    );
  }
  const numItems = items.length;
  const numPacked = items.filter((item) => item.packed).length;
  const percentage = Math.round((numPacked / numItems) * 100);

  return (
    <em>
      <footer className="stats">
        {percentage === 100
          ? "You got everything ready to go ✈️"
          : `🧳 You have ${numItems} items and you already packed ${numPacked} (${percentage}%)`}
      </footer>
    </em>
  );
}
