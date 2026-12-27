"use client";

import { useEffect, useState } from "react";
import { readChatProducts } from "@/app/lib/chat-products";
import { APP_FACTS } from "@/content/app-facts";

const serif = { fontFamily: "'Iowan Old Style', 'Baskerville', Georgia, serif" };

/**
 * Takes a chat's product list to the app. The names are copied, and the link
 * that opens the app has none of them.
 */
export default function AddProductsPage() {
  const [names, setNames] = useState<string[] | null>(null);
  const [state, setState] = useState<"ready" | "copied" | "failed">("ready");

  useEffect(() => {
    const read = () => {
      setNames(readChatProducts(window.location.hash));
      setState("ready");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  async function copyAndOpen() {
    try {
      await navigator.clipboard.writeText((names ?? []).join("\n"));
    } catch {
      setState("failed");
      return;
    }
    setState("copied");
    window.location.href = "visageai://routine";
  }

  return (
    <main className="min-h-screen bg-[#fbfaf7] px-5 py-12 font-sans text-[#292723] sm:py-20">
      <div className="mx-auto max-w-[560px]">
        <p className="text-[22px] tracking-[-0.025em]" style={serif}>Visage AI</p>
        <h1 className="mt-8 text-[clamp(2.1rem,8vw,3rem)] font-normal leading-[1.08] tracking-[-0.035em]" style={serif}>
          Take this list to My Routine
        </h1>
        {names !== null && names.length === 0 && (
          <p className="mt-5 text-[16px] leading-[1.6] text-[#5d5850]">
            This link has no product names. Copy the list in your chat, then open My Routine in the app and choose Add from a chat.
          </p>
        )}
        {names !== null && names.length > 0 && (
          <>
            <p className="mt-5 text-[16px] leading-[1.6] text-[#5d5850]">
              A chat can get names wrong. In the app you compare each one with your pack, and only what you choose is added.
            </p>
            <ul className="mt-6 divide-y divide-[#e9e5df] border-y border-[#e9e5df]">
              {names.map((name) => (
                <li key={name} className="break-words py-3 text-[16px] leading-[1.4]">{name}</li>
              ))}
            </ul>
            <p className="mt-6 text-[14px] leading-[1.6] text-[#5d5850]">
              No Visage AI on this iPhone yet? <a href={APP_FACTS.storeUrl} rel="noreferrer" className="underline underline-offset-4">Get it first</a>, then come back to this page. On a computer, open this same link on your iPhone.
            </p>
            <button
              type="button"
              onClick={copyAndOpen}
              className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#292b28] px-6 text-[16px] font-medium text-[#f6f1e9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#574f45]"
            >
              Copy and open Visage AI
            </button>
            <p role="status" className="mt-4 text-[14px] leading-[1.6] text-[#5d5850]">
              {state === "copied" && "Copied. In the app, choose Paste the list. If the app did not open, install it, then open My Routine and choose Add from a chat."}
              {state === "failed" && "Your browser did not allow copying. Select the names above and copy them, then choose Add from a chat in My Routine."}
              {state === "ready" && "Works on an iPhone with the latest Visage AI."}
            </p>
          </>
        )}
        <p className="mt-8 text-[14px] leading-[1.6] text-[#5d5850]">
          The names stay in your browser. They are not sent to us, and this page uses no analytics.
        </p>
        <p className="mt-3 text-[14px] text-[#5d5850]">
          <a href={APP_FACTS.storeUrl} rel="noreferrer" className="underline underline-offset-4">Get Visage AI</a>
          {" · "}
          <a href="/en/privacy" rel="noreferrer" className="underline underline-offset-4">Privacy Policy</a>
        </p>
      </div>
    </main>
  );
}
