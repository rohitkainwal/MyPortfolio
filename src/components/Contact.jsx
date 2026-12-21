import { useState } from "react";
import toast from "react-hot-toast";
import {
  Copy,
  Check,
  Loader2,
  ArrowUpRight,
  Mail,
  Phone,
  User,
  MessageSquare,
  Send,
  AlertCircle,
  Linkedin,
  Dribbble,
} from "lucide-react";
import Reveal from "./Reveal";
import Surface from "./Surface";
import Magnetic from "./Magnetic";
import MaskLines from "./MaskLines";
import FigmaLogo from "./FigmaLogo";
import { site } from "../data/site";

// The profile links under the address. Each carries its own mark and hue —
// Figma gets the real five-colour logo, the other two are lucide glyphs tinted
// to the brand. Figma's --brand is the #A259FF purple for the same reason
// data/tech.js gives it that one: a wash needs a single hue, and its orange
// would sit too close to nothing else here to read as Figma.
const CHANNELS = [
  { key: "linkedin", label: "LinkedIn", color: "#0A66C2" },
  { key: "figma", label: "Figma", color: "#A259FF" },
  { key: "dribbble", label: "Dribbble", color: "#EA4C89" },
];

const EMPTY = { topic: "New project", name: "", email: "", message: "" };
// What the message is about: one tap instead of a sentence of preamble. It
// goes in the subject line, and changes the prompt in the message field.
const TOPICS = {
  "New project": "Tell me about your project…",
  "Full-time role": "Tell me about the role and the team…",
  "Freelance help": "What do you need a hand with?",
  "Just saying hi": "Go ahead…",
};
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Named so the counter under the message field and the rule that rejects it
// can never disagree about what "long enough" means.
const MIN_MESSAGE = 10;

function validate({ name, email, message }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(email.trim())) errors.email = "Enter a valid email.";
  if (message.trim().length < MIN_MESSAGE) errors.message = "Tell me a bit more.";
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  // Check a field when it is left, rather than saving every complaint for the
  // submit. Runs the same validate() over the whole form but only surfaces the
  // field being left, so the other two stay quiet until they are filled in.
  const handleBlur = (e) => {
    const { name } = e.target;
    const found = validate(form);
    setErrors((prev) => ({ ...prev, [name]: found[name] || "" }));
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      toast.success("Email copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy — select it manually.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const found = validate(form);
    if (Object.keys(found).length) {
      setErrors(found);
      return;
    }

    // Without an endpoint configured, hand off to the visitor's mail app so
    // the form still does something.
    if (!site.contactEndpoint) {
      const subject = encodeURIComponent(`${form.topic} — from ${form.name}`);
      const body = encodeURIComponent(
        `${form.message}\n\n— ${form.name} (${form.email})`
      );
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      toast.success("Opening your mail app…");
      return;
    }

    setSending(true);
    try {
      const res = await fetch(site.contactEndpoint, {
        method: "POST",
        headers: {"Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");

      toast.success("Message sent — I'll reply soon!");
      setForm({ ...EMPTY, topic: form.topic });
      setErrors({});
      // Confirms in place as well as in the toast, which is gone in seconds
      // and easy to miss if the pointer is still on the button.
      setSent(true);
      setTimeout(() => setSent(false), 2600);
    } catch {
      toast.error("Something went wrong. Email me directly instead.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="section-glow section-glow--contact px-4"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-4 md:grid-cols-2">
          {/* Left */}
          <Reveal>
            <Surface className="bloom-corner card flex h-full flex-col justify-between gap-10 p-8 md:p-11">
              {/* Slow drifting wash behind the card's content (index.css). */}
              <span aria-hidden="true" className="contact-aura" />
              <div>
                <span className="chip">
                  <span className="chip-dot" />
                  Contact
                </span>
                <h2 className="display mt-5 text-2xl sm:text-3xl">
                  <MaskLines lines={["Let’s talk", "about the work."]} />
                </h2>
                <p className="mt-6 max-w-md text-[13px] leading-relaxed text-ink-2">
                  A project, a role, or a question about something on this page
                  — send it over and I&apos;ll come back to you.
                </p>
              </div>

              <div className="space-y-3">
                {/* Inter, not .display — a condensed face mangles an address. */}
                <p className="flex items-center gap-2.5 text-base font-semibold tracking-tight break-all sm:text-lg">
                  <Mail size={17} className="shrink-0 text-accent" />
                  {site.email}
                </p>

                {/* A link, not text: on a phone this is one tap to a call, and
                    on a desktop it still hands the number to whatever handles
                    calls there. */}
                <p className="text-base font-semibold tracking-tight sm:text-lg">
                  <a
                    href={site.phoneHref}
                    className="foot-link inline-flex items-center gap-2.5 transition-colors hover:text-accent"
                  >
                    <Phone size={17} className="shrink-0 text-accent" />
                    {site.phone}
                  </a>
                </p>

                <div className="flex flex-wrap gap-2">
                  <Magnetic strength={0.35}>
                    <a href={site.phoneHref} className="btn btn-sm">
                      <Phone size={15} />
                      Call me
                    </a>
                  </Magnetic>

                  <Magnetic strength={0.35}>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="btn btn-ghost btn-brand btn-sm"
                    >
                      {copied ? (
                        <Check size={15} className="text-accent" />
                      ) : (
                        <Copy size={15} />
                      )}
                      {copied ? "Copied" : "Copy email"}
                    </button>
                  </Magnetic>

                  {CHANNELS.map(({ key, label, color }) => (
                    <Magnetic key={key} strength={0.35}>
                      <a
                        href={site[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ "--brand": color }}
                        className="btn btn-ghost btn-brand btn-sm"
                      >
                        {key === "figma" ? (
                          <FigmaLogo size={15} />
                        ) : key === "linkedin" ? (
                          <Linkedin size={15} style={{ color }} />
                        ) : (
                          <Dribbble size={15} style={{ color }} />
                        )}
                        {label}
                        <ArrowUpRight size={14} className="text-ink-3" />
                      </a>
                    </Magnetic>
                  ))}
                </div>
              </div>
            </Surface>
          </Reveal>

          {/* Form */}
          <Reveal index={1}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bloom-corner card h-full p-8"
            >
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-[15px] font-semibold">Send a message</h3>
                {/* Accurate, not filler: validate() rejects all three empty. */}
                <span className="mono text-[11px] text-ink-3">
                  All fields required
                </span>
              </div>

              <fieldset className="mb-6">
                <legend className="mb-2.5 text-[12px] text-ink-2">
                  What&apos;s it about?
                </legend>
                <div className="flex flex-wrap gap-2">
                  {Object.keys(TOPICS).map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      aria-pressed={form.topic === topic}
                      onClick={() => setForm({ ...form, topic })}
                      className="topic"
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="space-y-5">
                <Field
                  label="Your name"
                  name="name"
                  icon={<User size={15} />}
                  value={form.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.name}
                  placeholder="Jane Doe"
                />
                <Field
                  label="Your email"
                  name="email"
                  icon={<Mail size={15} />}
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.email}
                  placeholder="jane@example.com"
                />
                <Field
                  label="Work description"
                  name="message"
                  icon={<MessageSquare size={15} />}
                  textarea
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.message}
                  placeholder={TOPICS[form.topic]}
                  hint={`${form.message.trim().length}/${MIN_MESSAGE}`}
                  hintDone={form.message.trim().length >= MIN_MESSAGE}
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="btn mt-7 w-full disabled:opacity-60"
              >
                {sending ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending…
                  </>
                ) : sent ? (
                  <>
                    <Check size={16} />
                    Sent
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send message
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, textarea, error, icon, hint, hintDone, ...props }) {
  const Tag = textarea ? "textarea" : "input";

  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-[12px] text-ink-2">
        {label}
      </label>
      {/* focus-within on the wrapper is what lets the icon light up with the
          border — it cannot watch a sibling's :focus on its own. */}
      <div className={`field-wrap relative ${error ? "field-wrap--error" : ""}`}>
        <span
          aria-hidden="true"
          className={`field-icon pointer-events-none absolute left-4 ${
            textarea ? "top-3.5" : "top-1/2 -translate-y-1/2"
          }`}
        >
          {icon}
        </span>
        <Tag
          id={name}
          name={name}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? `${name}-error` : undefined}
          className={`field w-full rounded-2xl border bg-card-2 py-3 pl-11 pr-4 text-[13px] text-ink outline-none placeholder:text-ink-3 ${
            error ? "border-red-400" : "border-line"
          } ${textarea ? "resize-none" : ""}`}
          {...props}
        />
      </div>
      {/* One row so the counter and the error share a line instead of the
          message jumping down when one appears. */}
      {(error || hint) && (
        <div className="mt-1.5 flex items-start justify-between gap-3">
          {error ? (
            <p
              id={`${name}-error`}
              role="alert"
              className="flex items-center gap-1.5 text-[12px] text-red-500"
            >
              <AlertCircle size={13} className="shrink-0" />
              {error}
            </p>
          ) : (
            <span />
          )}
          {hint && (
            <span
              className={`mono shrink-0 text-[11px] ${
                hintDone ? "text-tint-ink" : "text-ink-3"
              }`}
            >
              {hint}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
