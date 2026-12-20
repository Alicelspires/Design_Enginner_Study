import type { ReactNode } from "react";

export type CitationItem = {
  label: string;
  href: string;
  source?: string;
};

export type ContentProps = {
  id: number;
  title: ReactNode;
  eyebrow: string;
  subtitle: string;
  description: ReactNode;
  citations?: CitationItem[];
};

export const content: ContentProps[] = [
  {
    id: 0,
    title: (
      <>
        The <span className="lab_title_accent">Derived</span> State
      </>
    ),
    eyebrow: "Render Cycle & State Flow",
    subtitle: "Using unecessary useEffect makes the component render on duplicity, generating flash/loading visual effect for each letter typed. ",
    description: ( <>
      According to the Design Engineer interviewed, Karl Koch <a href="#footer_citations" className="lab_link_text">(see the linked video down below)</a>, AI loves to use <code>useEffect</code> for everything, even when it is not necessary. This is a common mistake that can lead to performance issues, especially in scenarios where requests for images, videos, or other heavy data come from an API call, which can overload the frontend. <br/><br/> Updating state directly eliminates the flash reaction and the duplicated work. 
    </>),
    citations: [
      {
        label: "Karl Koch — Tips for New Design Engineers (Dive Club)",
        href: "https://www.youtube.com/watch?v=7_VEb9iDW2c",
        source: "YouTube",
      },
      {
        label: "React - You Might Not Need An Effect",
        href: "https://react.dev/learn/you-might-not-need-an-effect",
        source: "Website React documentation",
      },
    ], 
  },
  {
    id: 1,
    title: (
      <>
        The <span className="lab_title_accent">Key</span> Resolution
      </>
    ),
    eyebrow: "Component Identity & State Reset",
    subtitle: "Using array indexes as keys binds local component state to list positions rather than the items themselves.",
    description: ( <>
      The React relies on the key prop to match components instances across renders. When its used an array index as the key and add or discard items, React reuses the component at each position, leaving local states (such as notes) stuck on the worng item. <br /> <br /> Assigning a unique id value, React lets track each item identity and move both, DOM node and its internal state, together.
    </>),
    citations: [
      {
        label: "Karl Koch — Tips for New Design Engineers (Dive Club)",
        href: "https://www.youtube.com/watch?v=7_VEb9iDW2c",
        source: "YouTube",
      },
      {
        label: "Why does React need Keys",
        href: "https://react.dev/learn/rendering-lists#why-does-react-need-keys",
        source: "Website React documentation",
      },
      {
        label: "Preserving and Resetting State",
        href: "https://react.dev/learn/preserving-and-resetting-state#option-2-resetting-state-with-a-key",
        source: "Website React documentation",
      },
    ], 
  },
  {
    id: 2,
    title: (
      <>
        Render <span className="lab_title_accent">Performance</span>
      </>
    ),
    eyebrow: "Architecture & Runtime",
    subtitle: "Rendering strategies, React memoization, code splitting, and performance telemetry.",
    description: (
      <>
        To measure and optimize the rendering performance of our website, we can use built-in
        features, extensions, and online tools to prevent, or at least, reduce the time users spend
        waiting while content loads or requests complete. Tools like <strong><code>React.memo</code></strong>,{" "}
        <strong><code>useMemo</code></strong>, and <strong><code>useCallback</code></strong> help when you have real re-render
        pressure or unstable dependencies
        <br />
        <br />
        For heavier views, <strong><code>lazy</code></strong> with <strong><code>Suspense</code></strong> defers non-critical bundles
        until the user asks for them, and its always a good ideia to visual performance/load feedback for the user, 
        keeping initial load lean using skeleton previews or other ways to show that the content is being loaded.
      </>
    ),
    citations: [
      {
        label: "14 Front End System Design Concepts | Explained in 10 Minutes",
        href: "https://youtu.be/YO7R0rYWDl8?si=rPpEyU_gr_8sQB6I",
        source: "Youtube"
      },
      {
        label: "Memo function",
        href: "https://react.dev/reference/react/memo",
        source: "Website React documentation"
      },
      {
        label: "useMemo",
        href: "https://react.dev/reference/react/useMemo",
        source: "Website React documentation"
      },
      {
        label: "useCallback",
        href: "https://react.dev/reference/react/useCallback",
        source: "Website React documentation"
      },
      {
        label: "Lazy load",
        href: "https://react.dev/reference/react/lazy",
        source: "Website React documentation"
      },
    ],
  },
];