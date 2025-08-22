import FancyText from './FancyText';
import Color from './Color';
import { inspirations } from './inspirations';

export default function InspirationGenerator({ children }) {
    const inspiration = inspirations[Math.floor(Math.random() * inspirations.length)];
    return (
      <>
        <p>Your inspiration for the day:</p>
        {inspiration.type === 'quote' ? (
          <FancyText text={inspiration.value} />
        ) : (
          <Color hex={inspiration.value} />
        )}
        {children}
      </>
    );
  }