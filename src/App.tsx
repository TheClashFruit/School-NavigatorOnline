import { useEffect, useState } from 'react';

function App() {
  const [online, setOnline] = useState(false);

  useEffect(() => {
    setOnline(navigator.onLine);
  }, [])

  return (
    <>
      <p>Online-e? {online ? 'Igen' : 'Nem'}</p>
    </>
  )
}

export default App
