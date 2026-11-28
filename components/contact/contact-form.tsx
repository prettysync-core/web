"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type Status = "idle" | "success" | "error";

const inputClass =
  "bg-background block w-full rounded-md border border-input px-3 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors hover:border-foreground/30 aria-invalid:border-destructive";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const successRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", company: "", email: "", message: "", website: "" },
  });

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const onSubmit = async (values: ContactInput) => {
    setStatus("idle");
    // A filled honeypot means a bot. Act as if it worked and send nothing.
    if (values.website) {
      reset();
      setStatus("success");
      return;
    }
    try {
      const { website: _gotcha, ...fields } = values;
      const response = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...fields, _gotcha, _replyto: fields.email }),
      });
      if (!response.ok) throw new Error(`Request failed with ${response.status}`);
      reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="border px-6 py-10 outline-none md:px-8"
      >
        <h2 className="text-2xl font-medium">Thank you. Your message is with us.</h2>
        <p className="mt-3 text-muted-foreground">
          We reply within two working days. If it is urgent, write to{" "}
          <a href={`mailto:${site.email}`} className="text-accent underline">
            {site.email}
          </a>
          .
        </p>
        <Button variant="secondary" className="mt-8" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      aria-describedby="form-note"
      className="space-y-6"
    >
      <p id="form-note" className="text-sm text-muted-foreground">
        All fields are required except company.
      </p>

      <Field id="name" label="Name" error={errors.name?.message}>
        <input
          id="name"
          type="text"
          autoComplete="name"
          className={cn(inputClass, "h-11")}
          aria-required="true"
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "name-error" : undefined}
          {...register("name")}
        />
      </Field>

      <Field id="company" label="Company" optional error={errors.company?.message}>
        <input
          id="company"
          type="text"
          autoComplete="organization"
          className={cn(inputClass, "h-11")}
          aria-invalid={errors.company ? true : undefined}
          aria-describedby={errors.company ? "company-error" : undefined}
          {...register("company")}
        />
      </Field>

      <Field id="email" label="Email" error={errors.email?.message}>
        <input
          id="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          className={cn(inputClass, "h-11")}
          aria-required="true"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />
      </Field>

      <Field id="message" label="Message" error={errors.message?.message}>
        <textarea
          id="message"
          rows={6}
          className={cn(inputClass, "min-h-40 resize-y py-3")}
          placeholder="What is going wrong on site, and how many cameras do you have?"
          aria-required="true"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
      </Field>

      {/* Honeypot: hidden from people and screen readers, left empty by them. */}
      <div aria-hidden="true" className="absolute left-[-10000px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {status === "error" ? (
        <p
          role="alert"
          className="rounded-md border border-destructive/40 px-4 py-3 text-sm text-foreground"
        >
          Your message did not send. Please try again, or write to{" "}
          <a href={`mailto:${site.email}`} className="text-accent underline">
            {site.email}
          </a>
          .
        </p>
      ) : null}

      <Button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="w-full sm:w-auto"
      >
        {isSubmitting ? "Sending your message" : "Send message"}
      </Button>
    </form>
  );
}

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-sm font-medium">
        {label}
        {optional ? <span className="font-normal text-muted-foreground">Optional</span> : null}
      </label>
      {children}
      {/* Space is always reserved so an error never pushes the layout. */}
      <p id={`${id}-error`} className="mt-2 min-h-5 text-sm text-destructive">
        {error}
      </p>
    </div>
  );
}
