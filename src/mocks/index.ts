let isMockingStarted = false;

export async function initMocks() {
  if (typeof window === "undefined") {
    return;
  }

  if (isMockingStarted) {
    return;
  }

  const { worker } = await import("./browser");

  await worker.start({ onUnhandledRequest: "bypass" });
  isMockingStarted = true;
}
