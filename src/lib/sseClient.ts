export interface SSEClientOptions {
  url: string;
  eventTypes: string[];
  onEvent: (type: string, data: string) => void;
  onDisconnect?: () => void;
}

export interface SSEClient {
  connect: () => void;
  disconnect: () => void;
}

export function createSSEClient(options: SSEClientOptions): SSEClient {
  const { url, eventTypes, onEvent, onDisconnect } = options;
  let eventSource: EventSource | null = null;
  let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  let reconnectDelay = 1000;
  let disposed = false;

  const MAX_RECONNECT_DELAY = 30000;

  function createConnection() {
    const es = new EventSource(url, { withCredentials: true });
    eventSource = es;
    console.log("[SSE-Client] Connecting to:", url);

    for (const type of eventTypes) {
      es.addEventListener(type, (e: MessageEvent) => {
        reconnectDelay = 1000;
        console.log("[SSE-Client] Event:", type, e.data);
        onEvent(type, e.data);
      });
    }

    es.addEventListener("connected", () => {
      reconnectDelay = 1000;
      console.log("[SSE-Client] Connected:", url);
    });

    es.addEventListener("open", () => {
      reconnectDelay = 1000;
      console.log("[SSE-Client] Open:", url);
    });

    es.addEventListener("error", () => {
      console.log("[SSE-Client] Error/Close — reconnecting in", reconnectDelay, "ms", url);
      es.close();
      eventSource = null;

      if (disposed) {
        onDisconnect?.();
        return;
      }

      reconnectTimer = setTimeout(() => {
        reconnectTimer = null;
        if (!disposed) {
          reconnectDelay = Math.min(reconnectDelay * 2, MAX_RECONNECT_DELAY);
          createConnection();
        }
      }, reconnectDelay);
    });
  }

  return {
    connect() {
      disposed = false;
      createConnection();
    },
    disconnect() {
      disposed = true;
      if (reconnectTimer) {
        clearTimeout(reconnectTimer);
        reconnectTimer = null;
      }
      if (eventSource) {
        eventSource.close();
        eventSource = null;
      }
      onDisconnect?.();
    },
  };
}
