import React, { createContext, useContext, useState } from 'react';

// Tracks whether the intro preloader has finished, so hero animations can wait for it.
const IntroContext = createContext({ ready: true, setReady: () => {} });

export const IntroProvider = ({ children }) => {
  const [ready, setReady] = useState(false);
  return <IntroContext.Provider value={{ ready, setReady }}>{children}</IntroContext.Provider>;
};

export const useIntro = () => useContext(IntroContext);
