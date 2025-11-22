import clsx from "clsx";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { useState } from "react";

function SocialLink({
  className,
  href,
  children,
  icon: Icon,
}: {
  className?: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <li className={clsx(className, "flex")}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex text-sm font-medium transition"
      >
        <Icon className="h-6 w-6 flex-none transition" />
        <span className="ml-4">{children}</span>
      </a>
    </li>
  );
}

function MailIcon(props: React.ComponentPropsWithoutRef<"svg">) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  );
}

function DownloadIcon(props: React.ComponentPropsWithoutRef<"svg">) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M12 2.25a.75.75 0 0 1 .75.75v11.69l3.22-3.22a.75.75 0 1 1 1.06 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 1 1 1.06-1.06l3.22 3.22V3a.75.75 0 0 1 .75-.75ZM3 15.75a.75.75 0 0 1 .75.75v2.25a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5V16.5a.75.75 0 0 1 1.5 0v2.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V16.5a.75.75 0 0 1 .75-.75Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function Hero() {
  const [showPasswordPrompt, setShowPasswordPrompt] = useState(false);
  const [password, setPassword] = useState("");

  const handlePassportDownload = () => {
    setShowPasswordPrompt(true);
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Simple hardcoded password check
    if (password === "bob") {
      try {
        // Create download link for the obscurely named passport file
        const link = document.createElement("a");
        link.href = "/doc_3d933649e608fb63.pdf";
        link.download = "Anandhu_Satheesh_Passport.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setShowPasswordPrompt(false);
        setPassword("");
      } catch {
        alert("Error downloading passport. Please try again.");
      }
    } else {
      alert("Incorrect password. Please try again.");
      setPassword("");
    }
  };

  return (
    <>
      <ul role="list">
        <SocialLink href="https://github.com/anandhu-here" icon={GitHubIcon}>
          Follow on GitHub
        </SocialLink>
        <SocialLink
          href="https://linkedin.com/in/anandhu-satheesh"
          icon={LinkedInIcon}
          className="mt-4"
        >
          Follow on LinkedIn
        </SocialLink>
        <SocialLink
          href="mailto:anandhusathe@gmail.com"
          icon={MailIcon}
          className="mt-8 border-t border-zinc-100 pt-8 dark:border-zinc-700/40"
        >
          anandhusathe@gmail.com
        </SocialLink>
        <li className="mt-4 flex">
          <a
            href="/CV.pdf"
            download="Anandhu_Satheesh_Resume.pdf"
            className="group flex text-sm font-medium transition"
          >
            <DownloadIcon
              className="h-6 w-6 flex-none transition"
              style={{ fill: "var(--dubai-gold)" }}
            />
            <span className="ml-4">Download Resume</span>
          </a>
        </li>
        <li className="mt-4 flex">
          <button
            onClick={handlePassportDownload}
            className="group flex text-sm font-medium transition"
          >
            <DownloadIcon
              className="h-6 w-6 flex-none transition"
              style={{ fill: "var(--dubai-gold)" }}
            />
            <span className="ml-4">Download Passport</span>
          </button>
        </li>
      </ul>

      {showPasswordPrompt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-zinc-800 p-6 rounded-lg shadow-lg max-w-sm w-full mx-4">
            <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100 mb-4">
              Password Required
            </h3>
            <form onSubmit={handlePasswordSubmit}>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-md bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 mb-4"
                autoFocus
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 rounded-md transition hover:opacity-90"
                  style={{
                    backgroundColor: "var(--dubai-gold)",
                    color: "var(--dubai-obsidian)",
                  }}
                >
                  Download
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowPasswordPrompt(false);
                    setPassword("");
                  }}
                  className="flex-1 bg-zinc-300 dark:bg-zinc-600 text-zinc-700 dark:text-zinc-300 px-4 py-2 rounded-md hover:bg-zinc-400 dark:hover:bg-zinc-500 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
