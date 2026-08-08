"use client";
import { Provider } from "react-redux";
import { store } from "./store"; // adjust the path if needed
import { ReactNode } from "react";

type ProvidersProps = {
  children: ReactNode;
};

export default function Providers({ children }: ProvidersProps) {
  return <Provider store={store}>{children}</Provider>;
}