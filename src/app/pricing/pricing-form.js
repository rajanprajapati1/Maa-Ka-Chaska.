"use client";

import { Note01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

const questions = [
  {
    name: "firstName",
    label: "What’s your first name?",
    type: "text",
    autoComplete: "given-name",
  },
  {
    name: "email",
    label: "What’s your email address?",
    type: "email",
    autoComplete: "email",
  },
  {
    name: "city",
    label: "Which Indian city are you looking for a kitchen in?",
    type: "text",
    autoComplete: "address-level2",
  },
];

export default function PricingForm({ initialCity, goal }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    firstName: "",
    email: "",
    city: initialCity,
  });
  const field = useRef(null);
  const summary = useRef(null);
  const question = questions[step];

  useEffect(() => {
    if (step === 0) return;
    (field.current ?? summary.current)?.focus();
  }, [step]);

  function submit(event) {
    event.preventDefault();
    if (!answers[question.name].trim()) {
      field.current.setCustomValidity("Please enter an answer.");
      field.current.reportValidity();
      return;
    }
    setStep(step + 1);
  }

  return (
    <>
      <Progress
        className="pricing-progress"
        aria-label="Inquiry progress"
        value={question ? 10 + step * 30 : 100}
      />
      <main className="typeform">
        {question ? (
          <form key={question.name} onSubmit={submit}>
            {step === 0 && (
              <p className="form-section">
                <HugeiconsIcon
                  icon={Note01Icon}
                  size={16}
                  className="inline-icon"
                  aria-hidden="true"
                />{" "}
                Let’s begin.
              </p>
            )}
            <Field>
              <FieldLabel htmlFor="pricing-answer">
                {question.label}*
              </FieldLabel>
              <Input
                ref={field}
                id="pricing-answer"
                name={question.name}
                type={question.type}
                autoComplete={question.autoComplete}
                value={answers[question.name]}
                required
                onChange={(event) => {
                  event.target.setCustomValidity("");
                  setAnswers({
                    ...answers,
                    [question.name]: event.target.value,
                  });
                }}
              />
            </Field>
            <div className="form-actions">
              <Button type="submit">OK</Button>
              {step > 0 && (
                <Button variant="outline" onClick={() => setStep(step - 1)}>
                  Back
                </Button>
              )}
            </div>
          </form>
        ) : (
          <Card
            render={<section />}
            className="pricing-summary"
            aria-labelledby="summary-heading"
          >
            <h1 ref={summary} id="summary-heading" tabIndex={-1}>
              Your inquiry preview
            </h1>
            <dl>
              <div>
                <dt>First name</dt>
                <dd>{answers.firstName}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{answers.email}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{answers.city}</dd>
              </div>
              {goal && (
                <div>
                  <dt>Goal</dt>
                  <dd>{goal}</dd>
                </div>
              )}
            </dl>
            <p>This preview stays in your browser.</p>
            <div className="form-actions">
              <Button render={<Link href="/" />}>Done</Button>
              <Button variant="outline" onClick={() => setStep(step - 1)}>
                Back
              </Button>
            </div>
          </Card>
        )}
      </main>
    </>
  );
}
