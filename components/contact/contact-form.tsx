"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { businessTypes, contactSchema, type ContactInput } from "@/lib/contact-schema";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type Status = "idle" | "success" | "error";

const inputClass =
  "bg-background block w-full rounded-md border border-input px-3 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors hover:border-foreground/30 aria-invalid:border-destructive";

/** Books the free process audit. Short on purpose: four required fields. */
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
    defaultValues: {
      name: "",
      business: "",
      phone: "",
      town: "",
      email: "",
      message: "",
      website: "",
    },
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
        body: JSON.stringify({ ...fields, _gotcha, _replyto: fields.email || undefined }),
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
        <h2 className="text-2xl font-medium">Thank you. We will call you to fix a day.</h2>
        <p className="mt-3 text-muted-foreground">
          We call back within two working days. If it is urgent, write to{" "}
          <a href={`mailto:${site.email}`} className="text-accent underline">
            {site.email}
          </a>
          .
        </p>
        <Button variant="secondary" className="mt-8" onClick={() => setStatus("idle")}>
          Book another audit
        </Button>
      </div>
    );
  }

  const describedBy = (field: keyof ContactInput) => (errors[field] ? `${field}-error` : undefined);

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      aria-describedby="form-note"
      className="space-y-4"
    >
      <p id="form-note" className="text-sm text-muted-foreground">
        Four fields are required. The rest are optional.
      </p>

      <div className="grid gap-x-6 sm:grid-cols-2">
        <Field id="name" label="Your name" error={errors.name?.message}>
          <input
            id="name"
            type="text"
            autoComplete="name"
            className={cn(inputClass, "h-11")}
            aria-required="true"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
            {...register("name")}
          />
        </Field>

        <Field id="phone" label="Phone" error={errors.phone?.message}>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            className={cn(inputClass, "h-11")}
            aria-required="true"
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy("phone")}
            {...register("phone")}
          />
        </Field>

        <Field id="business" label="Business name" error={errors.business?.message}>
          <input
            id="business"
            type="text"
            autoComplete="organization"
            className={cn(inputClass, "h-11")}
            aria-required="true"
            aria-invalid={errors.business ? true : undefined}
            aria-describedby={describedBy("business")}
            {...register("business")}
          />
        </Field>

        <Field id="businessType" label="Type of business" error={errors.businessType?.message}>
          <select
            id="businessType"
            defaultValue=""
            className={cn(inputClass, "h-11")}
            aria-required="true"
            aria-invalid={errors.businessType ? true : undefined}
            aria-describedby={describedBy("businessType")}
            {...register("businessType")}
          >
            <option value="" disabled>
              Choose one
            </option>
            {businessTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>

        <Field id="town" label="Town" optional error={errors.town?.message}>
          <input
            id="town"
            type="text"
            autoComplete="address-level2"
            className={cn(inputClass, "h-11")}
            aria-invalid={errors.town ? true : undefined}
            aria-describedby={describedBy("town")}
            {...register("town")}
          />
        </Field>

        <Field id="email" label="Email" optional error={errors.email?.message}>
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            className={cn(inputClass, "h-11")}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
            {...register("email")}
          />
        </Field>
      </div>

      <Field
        id="message"
        label="What costs you the most time or money?"
        optional
        error={errors.message?.message}
      >
        <textarea
          id="message"
          rows={4}
          className={cn(inputClass, "min-h-28 resize-y py-3")}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy("message")}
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
          Your request did not send. Please try again, or write to{" "}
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
        {isSubmitting ? "Sending your request" : "Book my free audit"}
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
      <label
        htmlFor={id}
        className="mb-2 flex items-baseline justify-between gap-4 text-sm font-medium"
      >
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
