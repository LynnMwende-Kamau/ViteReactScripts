export default function Color({ hex }) {
    return (
      <div className="color-box" style={{ backgroundColor: hex }}>
        {hex}
      </div>
    );
  }
  