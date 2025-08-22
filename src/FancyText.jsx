export default function FancyText({ title, text, children }) {
    return (
      <div className={title ? "fancy-title" : "fancy-text"}>
        {text}
        {children}
      </div>
    );
  }