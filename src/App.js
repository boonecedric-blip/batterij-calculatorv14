import { Analytics } from '@vercel/analytics/react';
import BatterijCalculator from './batterij-calculator';

function App() {
  return (
    <>
      <BatterijCalculator />
      <Analytics />
    </>
  );
}

export default App;
