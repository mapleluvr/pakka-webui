import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent,
} from "react";
import type { UiViewProps as ViewProps } from "@pakka/webui-sdk";
import { useUiLocation } from "@pakka/webui-sdk/react";

type Discovery = { origin: string; unread: boolean };
let discovery: Discovery | undefined;
const listeners = new Set<() => void>();
const publish = (next: Discovery | undefined) => {
  discovery = next;
  for (const listener of listeners) listener();
};
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const useDiscovery = () => useSyncExternalStore(subscribe, () => discovery);
let reportId: string | undefined;

export async function OpenReports({ ui }: ViewProps) {
  if (!reportId)
    reportId = await ui.open({ plugin: ui.pluginId, view: "report" });
}

export function Indicator({ ui }: ViewProps) {
  const location = useUiLocation();
  const item = useDiscovery();
  const [point, setPoint] = useState({
    x: Math.max(8, window.innerWidth - 76),
    y: Math.max(8, window.innerHeight - 150),
  });
  const gesture = useRef<
    | { x: number; y: number; left: number; top: number; moved: boolean }
    | undefined
  >(undefined);
  const clamp = (x: number, y: number) => ({
    x: Math.max(8, Math.min(window.innerWidth - 64, x)),
    y: Math.max(8, Math.min(window.innerHeight - 64, y)),
  });
  useEffect(() => {
    const resize = () => setPoint((p) => clamp(p.x, p.y));
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  useEffect(
    () => () => {
      publish(undefined);
      reportId = undefined;
    },
    [],
  );
  const finish = (event: PointerEvent<HTMLButtonElement>) => {
    if (gesture.current && !gesture.current.moved && event.type === "pointerup")
      void OpenReports({ ui, input: undefined, bindings: undefined });
    gesture.current = undefined;
  };
  return (
    <div
      style={{
        position: "fixed",
        left: point.x,
        top: point.y,
        pointerEvents: "auto",
      }}
    >
      <button
        type="button"
        aria-label={item?.unread ? "发现汇报：有新发现" : "发现汇报"}
        title="拖动图标；点击查看汇报"
        style={{
          width: 52,
          height: 52,
          borderRadius: "50%",
          background: "var(--app-bg)",
          color: "var(--app-text)",
          border: "1px solid var(--app-line)",
          boxShadow: "0 3px 18px #0002",
          touchAction: "none",
          cursor: "grab",
        }}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          gesture.current = {
            x: event.clientX,
            y: event.clientY,
            left: point.x,
            top: point.y,
            moved: false,
          };
        }}
        onPointerMove={(event) => {
          const g = gesture.current;
          if (!g) return;
          if (Math.hypot(event.clientX - g.x, event.clientY - g.y) > 5)
            g.moved = true;
          if (g.moved)
            setPoint(
              clamp(g.left + event.clientX - g.x, g.top + event.clientY - g.y),
            );
        }}
        onKeyDown={(event) => {
          const delta: Record<string, [number, number]> = {
            ArrowLeft: [-12, 0],
            ArrowRight: [12, 0],
            ArrowUp: [0, -12],
            ArrowDown: [0, 12],
          };
          const step = delta[event.key];
          if (step) {
            event.preventDefault();
            setPoint((p) => clamp(p.x + step[0], p.y + step[1]));
          }
        }}
        onPointerUp={finish}
        onPointerCancel={finish}
        onClick={(event) => {
          if (event.detail === 0)
            void OpenReports({ ui, input: undefined, bindings: undefined });
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M5 4h14v14H9l-4 3V4Z" />
          <path d="M8 8h8M8 12h6" />
        </svg>
        {item?.unread && (
          <span
            style={{
              position: "absolute",
              right: 2,
              top: 2,
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#ca4343",
            }}
          />
        )}
      </button>
      <button
        type="button"
        style={{
          position: "absolute",
          right: 0,
          top: -30,
          whiteSpace: "nowrap",
          fontSize: 11,
        }}
        onClick={() =>
          publish({
            origin: location?.resource?.id ?? "全局页面",
            unread: true,
          })
        }
      >
        接收示例发现
      </button>
    </div>
  );
}

export function Report({ ui }: ViewProps) {
  const item = useDiscovery();
  useEffect(() => {
    reportId = ui.instanceId;
    return () => {
      reportId = undefined;
    };
  }, [ui.instanceId]);
  return (
    <section
      role="region"
      aria-label="插件自定义汇报"
      style={{
        position: "fixed",
        right: 12,
        bottom: 88,
        width: "min(380px, calc(100vw - 24px))",
        maxHeight: "calc(100dvh - 116px)",
        overflow: "auto",
        boxSizing: "border-box",
        padding: 20,
        background: "var(--app-bg)",
        color: "var(--app-text)",
        border: "1px solid var(--app-line)",
        borderRadius: 16,
        boxShadow: "0 8px 40px #0002",
        pointerEvents: "auto",
      }}
    >
      <h2 style={{ fontSize: 18, marginTop: 0 }}>发现汇报</h2>
      <p>{item ? "发现来自：" + item.origin : "还没有示例发现。"}</p>
      <p>此面板由示例插件自行绘制。提示的清除时机与内容也由插件决定。</p>
      {item?.unread && (
        <button
          type="button"
          onClick={() => publish({ ...item, unread: false })}
        >
          标记已读
        </button>
      )}
      <button type="button" onClick={() => ui.close()}>
        收起汇报
      </button>
    </section>
  );
}
