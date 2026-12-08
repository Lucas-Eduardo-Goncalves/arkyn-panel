import { DrawerProvider } from "@arkyn/components/drawerProvider";
import { ModalProvider } from "@arkyn/components/modalProvider";
import { ToastProvider } from "@arkyn/components/toastProvider";
import type { ReactNode } from "react";

type RootProviderArgs = {
  children: ReactNode;
};

function RootProviders({ children }: RootProviderArgs) {
  return (
    <ToastProvider>
      <DrawerProvider>
        <ModalProvider>{children}</ModalProvider>
      </DrawerProvider>
    </ToastProvider>
  );
}

export { RootProviders };
