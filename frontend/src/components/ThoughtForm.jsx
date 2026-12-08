import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

// messages shown while the AI + server work, so the wait feels active
const WAIT_STEPS = [
  "Reading your thought",
  "Sensing the emotion",
  "Scoring the confidence",
  "Posting to Sangam",
];

const MAX = 100;
const RING = 2 * Math.PI * 14; // circumference of the counter ring (r = 14)

const ThoughtForm = ({ suggestion, onTextChange }) => {
  const base_url = import.meta.env.VITE_API_BASE;
  const Navigate = useNavigate();
  const ai_url = import.meta.env.VITE_AI_API;
  const [submitting, setsubmitting] = useState(false);
  const [waitStep, setWaitStep] = useState(0);
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm();
  const token = import.meta.env.VITE_TOKEN;

  const text = watch("thought") || "";
  const length = text.length;
  const over = length > MAX;

  const onsubmit = async (data) => {
    setsubmitting(true);
    setWaitStep(0);
    try {
      const aiRes = await fetch(`${ai_url}/predict`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ thought: data.thought }),
      });

      if (aiRes.ok) {
        const aiResult = await aiRes.json();

        // attach AI response to data
        data.emotion = aiResult.emotion;
        data.confidence = aiResult.confidence;
      }
      const res = await fetch(`${base_url}/writeThought`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("could not write your post ");
      } else {
        await Swal.fire({
          title: "Posted!!",
          text: "Your thought has been posted successfully",
          icon: "success",
          timer: 1200,
          showCloseButton: false,
        });

        Navigate("/home");
      }
    } catch (err) {
      console.log(err);

      Swal.fire({
        title: "error",
        text: `${err}`,
        icon: "error",
        showCloseButton: true,
      });
    } finally {
      setsubmitting(false);
    }
  };

  // fill the textarea when a suggestion is clicked
  useEffect(() => {
    if (suggestion?.text) {
      setValue("thought", suggestion.text, { shouldValidate: true });
    }
  }, [suggestion, setValue]);

  // tell the page what the user is typing (for the live preview)
  useEffect(() => {
    if (onTextChange) onTextChange(text);
  }, [text, onTextChange]);

  // rotate the waiting messages while submitting
  useEffect(() => {
    if (!submitting) return;
    const id = setInterval(
      () => setWaitStep((s) => Math.min(s + 1, WAIT_STEPS.length - 1)),
      1100
    );
    return () => clearInterval(id);
  }, [submitting]);

  if (submitting) {
    return (
      <div
        className="py-10 sm:py-14 flex flex-col items-center text-center font-oswald"
        role="status"
        aria-live="polite"
      >
        <div className="w-14 h-14 border-4 border-primary border-t-transparent rounded-full animate-spin mb-5" />
        <p className="text-lg sm:text-xl font-bold">Evaluating the emotion with AI</p>
        <p key={waitStep} className="mt-2 text-sm sm:text-base">
          {WAIT_STEPS[waitStep]}...
        </p>
        <ul className="mt-5 flex gap-2" aria-hidden="true">
          {WAIT_STEPS.map((_, i) => (
            <li
              key={i}
              className={`h-1.5 w-8 sm:w-10 rounded-full transition-colors ${
                i <= waitStep ? "bg-primary" : "bg-border"
              }`}
            />
          ))}
        </ul>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onsubmit)} className="flex flex-col font-oswald" noValidate>
      <label htmlFor="thought" className="text-lg sm:text-xl font-bold mb-2">
        Your thought
      </label>

      <textarea
        id="thought"
        {...register("thought", {
          required: "Thought cannot be empty ",
          maxLength: { value: MAX, message: "maximum length is 100" },
        })}
        aria-describedby="thought-help"
        aria-invalid={errors.thought ? "true" : "false"}
        className="w-full h-40 sm:h-48 md:h-56 border border-border bg-surface px-3 py-3 sm:px-4 sm:py-4 rounded-button text-text placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none text-base"
        placeholder="Share your thought in up to 100 characters"
      ></textarea>

      {errors.thought && (
        <p className="text-error text-sm mt-2" role="alert">
          {errors.thought.message}
        </p>
      )}

      <div className="mt-4 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* character counter ring */}
        <div id="thought-help" className="flex items-center gap-3 justify-center sm:justify-start">
          <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
            <circle cx="18" cy="18" r="14" fill="none" stroke="currentColor" strokeOpacity=".15" strokeWidth="4" />
            <circle
              cx="18"
              cy="18"
              r="14"
              fill="none"
              strokeWidth="4"
              strokeLinecap="round"
              transform="rotate(-90 18 18)"
              strokeDasharray={RING}
              strokeDashoffset={RING * (1 - Math.min(length / MAX, 1))}
              stroke="currentColor"
              className={over ? "text-error" : ""}
            />
          </svg>
          <span className={`text-sm ${over ? "text-error font-bold" : ""}`}>
            {length} / {MAX} characters
          </span>
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto px-8 py-2.5 rounded-button border border-primary bg-primary text-text font-bold text-base hover:bg-primary-hover hover:scale-[1.02] transition"
        >
          Post
        </button>
      </div>

      <p className="text-xs mt-4 text-center sm:text-left">
        🤖 After you post, AI will predict the emotion of your thought and attach a confidence score.
      </p>
    </form>
  );
};

export default ThoughtForm;