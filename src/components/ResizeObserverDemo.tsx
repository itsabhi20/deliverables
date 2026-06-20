import { useLayoutEffect, useRef, useState } from "react";

export function ResizeObserverDemo() {
  const boxRef = useRef<HTMLDivElement>(null);

  const [size, setSize] = useState({
    width: 0,
    height: 0,
  });

  useLayoutEffect(() => {
    const element = boxRef.current;

    if (!element) return;

    const updateSize = () => {
      setSize({
        width: element.offsetWidth,
        height: element.offsetHeight,
      });
    };

    updateSize();

    const observer = new ResizeObserver(() => {
      updateSize();
    });

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div>
      <h2>Resize Observer Demo</h2>

      <div
        ref={boxRef}
        style={{
          resize: "both",
          overflow: "auto",
          width: "300px",
          height: "150px",
          border: "2px solid black",
          padding: "10px",
        }}
      >
        Drag the bottom-right corner to resize me.
      </div>

      <p>
        Width: {size.width}px | Height: {size.height}px
      </p>
    </div>
  );
}