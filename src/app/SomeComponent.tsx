"use client";

export const SomeComponent = () => {
  console.log("window.next", (window as any).next);

  return <div>hello</div>
}
