export type Side = "a" | "b";

// "a" is the left (order, detail) answer, "b" the right (whole picture, people) one.
export const questions = [
  {
    text: "How do you learn something new",
    a: "Step by step, in order",
    b: "The whole picture first, details later",
  },
  {
    text: "When a problem comes up",
    a: "Find the cause, then pick the fix",
    b: "Many ideas come, and one of them grows",
  },
  {
    text: "Your desk or your room",
    a: "Everything has its place",
    b: "If I can see it, I am fine",
  },
  {
    text: "Numbers and equations",
    a: "I enjoy them, the answer clicking is fun",
    b: "Boring, unless it is shown as a picture",
  },
  {
    text: "After a story or a film",
    a: "I remember exactly what happened",
    b: "I think about how it felt and what it meant",
  },
  {
    text: "Doing a project",
    a: "A list, ticked off one by one",
    b: "Start with an idea, then keep improving it",
  },
  {
    text: "Talking with friends",
    a: "Mostly facts and information",
    b: "Mostly feelings and stories",
  },
  {
    text: "Making a decision",
    a: "Write down the pros and cons",
    b: "Trust what I feel inside",
  },
  {
    text: "In a new place",
    a: "Follow the map exactly",
    b: "Walk, look around, find my way",
  },
  {
    text: "What gives the most satisfaction",
    a: "Ticking a thing off as done",
    b: "A new idea landing in my head",
  },
];

const results = {
  left: {
    name: "Left-learning",
    line: "You study best when the work has an order.",
    paras: [
      "You learn by breaking a chapter into steps and finishing them one at a time. Notes rewritten in order, worked examples, and a short plan before you start all work well for you.",
      'One thing to watch: you can wait until you feel fully ready before starting, or before an exam. Sometimes the person who has to say "this is enough for today" is you.',
      "What helps: a fixed time, a written list, one subject at a time. Keep the phone in another room, not on the table.",
    ],
  },
  right: {
    name: "Right-learning",
    line: "You study best when you can see the whole thing first.",
    paras: [
      "You learn by seeing how the pieces connect. Diagrams, colours, mind maps, explaining it to someone else, and turning it into a story work better for you than re-reading.",
      "One thing to watch: details and deadlines slip, and chapters you start can stay unfinished. A small system helps, and so does one person who checks on you.",
      "What helps: a short list of what to finish today, and one fixed time for the boring parts.",
    ],
  },
  balanced: {
    name: "Balanced",
    line: "You study best when you can switch between both.",
    paras: [
      "You can handle a step-by-step subject and a big-picture subject on the same day. Explaining a topic to a friend who thinks differently is where you are strongest.",
      "One thing to watch: seeing both sides can slow you down, and study time can slide while you are still deciding how to study. A deadline helps.",
      "What helps: a timetable you actually follow, and mixing a reading subject with a practice subject in the same sitting.",
    ],
  },
};

export const classes = ["Class 10", "+1", "+2", "Degree", "Parent"];

export function stepCount(answers: Side[]) {
  return answers.filter((a) => a === "a").length;
}

export function resultFor(answers: Side[]) {
  const steps = stepCount(answers);
  if (steps >= 7) return results.left;
  return steps >= 4 ? results.balanced : results.right;
}

// Accepts spaces, dashes and a leading 0 or +91; returns null unless 10 digits remain.
export function tenDigitPhone(input: string) {
  const digits = input.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  return digits.length === 10 ? digits : null;
}
