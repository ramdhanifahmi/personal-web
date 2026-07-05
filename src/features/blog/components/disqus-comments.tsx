"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

export function DisqusComments({
  identifier,
  title,
  url,
}: Readonly<{
  identifier: string;
  title: string;
  url: string;
}>) {
  const shortname = process.env.NEXT_PUBLIC_DISQUS_SHORTNAME;
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!shortname || !enabled) {
      return;
    }

    window.disqus_config = function disqusConfig(this: DisqusConfig) {
      this.page.url = url;
      this.page.identifier = identifier;
      this.page.title = title;
    };

    const existingScript = document.getElementById("dsq-embed-scr");

    if (existingScript) {
      window.DISQUS?.reset({ reload: true });
      return;
    }

    const script = document.createElement("script");
    script.id = "dsq-embed-scr";
    script.src = `https://${shortname}.disqus.com/embed.js`;
    script.async = true;
    script.setAttribute("data-timestamp", String(Date.now()));
    document.body.appendChild(script);
  }, [enabled, identifier, shortname, title, url]);

  if (!shortname) {
    return null;
  }

  return (
    <section className="mt-10 rounded-3xl border border-neutral-200 p-5 dark:border-neutral-800" aria-labelledby="comments-heading">
      <h2 id="comments-heading" className="text-xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">
        Comments
      </h2>
      {!enabled ? (
        <div className="mt-3 space-y-4">
          <p className="text-sm leading-6 text-neutral-600 dark:text-neutral-400">
            Comments load from Disqus only after you choose to open them.
          </p>
          <Button type="button" variant="secondary" onClick={() => setEnabled(true)}>
            Load comments
          </Button>
        </div>
      ) : (
        <div id="disqus_thread" className="mt-6" />
      )}
    </section>
  );
}

type DisqusConfig = {
  page: {
    url?: string;
    identifier?: string;
    title?: string;
  };
};

declare global {
  interface Window {
    disqus_config?: () => void;
    DISQUS?: {
      reset: (options: { reload: boolean }) => void;
    };
  }
}
