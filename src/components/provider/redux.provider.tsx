"use client";

import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "@/store";
// import { LanguageProvider } from "../contexts/LanguageContext";

export default function ReduxProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {/* <LanguageProvider>  */}
        {children}
        {/* </LanguageProvider> */}
      </PersistGate>
    </Provider>
  );
}
