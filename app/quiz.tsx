"use client";

import { useState, useTransition } from "react";
import { submitAnswers } from "./actions";
import {
  classes,
  questions,
  resultFor,
  tenDigitPhone,
  type Side,
} from "./content";

const focusOnMount = (el: HTMLElement | null) => el?.focus();

const button =
  "min-h-12 cursor-pointer rounded-md bg-ink px-6 py-3 font-medium text-white hover:bg-violet disabled:cursor-wait disabled:opacity-60";
const link = "min-h-12 cursor-pointer underline underline-offset-4";
const field =
  "mt-2 block min-h-12 w-full rounded-md border border-violet bg-white px-4 font-normal placeholder:text-violet";
const page = "p-6 pr-20 sm:p-10 md:px-14";

function Ribbon({ step, className }: { step: number; className: string }) {
  return (
    <div
      aria-hidden
      className={`ribbon pointer-events-none absolute top-0 flex w-9 items-end justify-center bg-ribbon pb-5 text-xl font-bold text-white transition-[height] duration-500 motion-reduce:transition-none sm:w-12 sm:text-2xl ${className}`}
      style={{ height: `${10 + step * 9}%`, minHeight: "4rem" }}
    >
      {step || ""}
    </div>
  );
}

export default function Quiz() {
  const [stage, setStage] = useState<"start" | "quiz" | "details" | "result">(
    "start",
  );
  const [name, setName] = useState("");
  const [klass, setKlass] = useState("");
  const [phone, setPhone] = useState("");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Side[]>([]);
  const [advancing, setAdvancing] = useState(false);
  const [failed, setFailed] = useState(false);
  const [saving, startSaving] = useTransition();

  function pick(side: Side) {
    if (advancing) return;
    setAnswers(answers.map((a, i) => (i === index ? side : a)));
    // Show the choice briefly; also stops a double click answering the next question.
    setAdvancing(true);
    setTimeout(() => {
      if (index === questions.length - 1) setStage("details");
      else setIndex(index + 1);
      setAdvancing(false);
    }, 350);
  }

  function submit() {
    setFailed(false);
    startSaving(async () => {
      try {
        await submitAnswers({ name, klass, phone }, answers);
        setStage("result");
        window.scrollTo(0, 0);
      } catch {
        setFailed(true);
      }
    });
  }

  if (stage === "start") {
    return (
      <div className="relative grid bg-white md:grid-cols-2">
        <div className={`${page} md:bg-wash`}>
          <h1 className="text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl">
            Mind Compass
          </h1>
          <p className="mt-4 text-xl leading-snug">Know your thinking style</p>
          <p className="mt-2 text-violet">10 questions, 2 minutes</p>
        </div>
        <div className={`${page} space-y-5 leading-relaxed`}>
          <p>
            Here <strong>left</strong> means order, analysis and detail.{" "}
            <strong>Right</strong> means the whole picture, ideas and people.
          </p>
          <p>
            For each question pick the answer that sounds more like you. Do not
            think too long, the first one is usually right.
          </p>
          <button
            type="button"
            className={button}
            onClick={() => {
              setAnswers(Array(questions.length).fill(undefined));
              setIndex(0);
              setStage("quiz");
            }}
          >
            Start
          </button>
        </div>
        <Ribbon step={0} className="right-5 md:right-1/2 md:translate-x-1/2" />
      </div>
    );
  }

  if (stage === "details") {
    return (
      <div className="relative grid bg-white md:grid-cols-2">
        <div className={`${page} md:bg-wash`}>
          <h1
            ref={focusOnMount}
            tabIndex={-1}
            className="text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl"
          >
            Your details
          </h1>
          <p className="mt-4 text-xl leading-snug">
            To know more, book your career guidance session.
          </p>
          <button
            type="button"
            className={`${link} mt-6`}
            disabled={saving}
            onClick={() => setStage("quiz")}
          >
            Previous question
          </button>
        </div>
        <form
          className={`${page} space-y-6`}
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <label className="block font-medium">
            Name
            <input
              className={field}
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              required
              pattern=".*\S.*"
              title="Enter your name"
              maxLength={100}
            />
          </label>
          <fieldset>
            <legend className="font-medium">Class (optional)</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {classes.map((c) => (
                <label
                  key={c}
                  className="flex min-h-12 cursor-pointer items-center rounded-md border border-violet px-4 hover:bg-violet/15 has-checked:bg-violet has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-violet"
                >
                  <input
                    type="radio"
                    name="class"
                    className="sr-only"
                    checked={klass === c}
                    onChange={() => setKlass(c)}
                  />
                  {c}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="block font-medium">
            Phone
            <input
              className={field}
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              ref={(el) =>
                el?.setCustomValidity(
                  tenDigitPhone(phone) ? "" : "Enter a 10 digit phone number",
                )
              }
              autoComplete="tel"
              placeholder="10 digits"
              required
            />
          </label>
          <p className="leading-relaxed">
            Your details go only to Chapter 1, to call you about the next step.
          </p>
          <button className={button} disabled={saving}>
            {saving ? "Submitting…" : "Submit answers"}
          </button>
          {failed && (
            <p role="alert" className="font-medium">
              Your answers were not saved. Check your connection, then press
              Submit answers again.
            </p>
          )}
        </form>
        <Ribbon step={10} className="right-5 md:right-1/2 md:translate-x-1/2" />
      </div>
    );
  }

  if (stage === "result") {
    const result = resultFor(answers);
    return (
      <>
        <div className="relative grid bg-white md:grid-cols-2">
          <div className={`${page} md:bg-wash`}>
            <p role="status" className="text-violet">
              Thank you, {name.trim()}. Your answers are saved.
            </p>
            <h1
              ref={focusOnMount}
              tabIndex={-1}
              className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl"
            >
              {result.name}
            </h1>
            <p className="mt-4 text-xl leading-snug">{result.line}</p>
            <h2 className="mt-10 font-semibold">This is not a verdict</h2>
            <p className="mt-1 leading-relaxed">
              It is a small picture of how you study, not a decision about your
              marks or your ability.
            </p>
          </div>
          <div className={`${page} space-y-5 leading-relaxed`}>
            {result.paras.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p>
              Your thinking style is not the whole story. Marks, interest, and
              the stream or course you choose matter too, and that is what a
              Chapter 1 session looks at.
            </p>
            <p className="font-semibold">
              To know more, book your career guidance session.
            </p>
            <a href="tel:+919747922228" className={`${button} inline-block`}>
              Call 97479 22228
            </a>
            <address className="not-italic">
              <strong>Chapter 1 Ed Tec</strong>
              <br />
              2nd floor
              <br />
              Arikupuram building
              <br />
              Ayurveda college jn
              <br />
              Trivandrum
            </address>
          </div>
          <Ribbon
            step={10}
            className="right-5 md:right-1/2 md:translate-x-1/2"
          />
        </div>
        <button
          type="button"
          className={`${link} mt-5 self-start`}
          onClick={() => {
            setName("");
            setKlass("");
            setPhone("");
            setStage("start");
          }}
        >
          Take the quiz again
        </button>
      </>
    );
  }

  const question = questions[index];
  const complete = answers.every(Boolean);

  return (
    <div>
      <div key={index} ref={focusOnMount} tabIndex={-1}>
        <p className="text-violet">
          Question {index + 1} of {questions.length}
        </p>
        <h1
          id="question"
          className="mt-2 text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl"
        >
          {question.text}
        </h1>
      </div>

      <div
        role="group"
        aria-labelledby="question"
        className="relative mt-6 grid min-h-80 grid-cols-2 bg-white sm:min-h-96"
      >
        {(["a", "b"] as const).map((side) => (
          <button
            key={side}
            type="button"
            aria-pressed={answers[index] === side}
            onClick={() => pick(side)}
            className={`cursor-pointer py-6 text-left text-lg leading-snug sm:py-10 sm:text-2xl ${
              side === "a"
                ? "pr-7 pl-4 sm:pr-14 sm:pl-10"
                : "pr-4 pl-7 sm:pr-10 sm:pl-14"
            } ${
              answers[index] === side
                ? "bg-violet text-white"
                : `hover:bg-violet/15 ${side === "a" ? "bg-wash" : ""}`
            }`}
          >
            {question[side]}
          </button>
        ))}
        <Ribbon step={index + 1} className="left-1/2 -translate-x-1/2" />
      </div>

      <div className="mt-5 flex min-h-12 items-center justify-between gap-4">
        {index > 0 ? (
          <button
            type="button"
            className={link}
            disabled={advancing}
            onClick={() => setIndex(index - 1)}
          >
            Previous question
          </button>
        ) : (
          <span />
        )}
        {complete && (
          <button
            type="button"
            className={button}
            disabled={advancing}
            onClick={() => setStage("details")}
          >
            Continue
          </button>
        )}
      </div>
    </div>
  );
}
