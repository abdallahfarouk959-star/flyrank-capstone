# Workflow Analysis: Lazy vs. Precise AI Engineering (FE-03)

I built a core account settings and password modification layout using two fundamentally different AI direction styles. The concrete results from diffing `Settings-lazy` and `Settings-precise` prove that engineering the prompt ahead of time yields drastically higher code quality and drops manual debugging time to zero.

---

## 1. Structural & Logical Code Diff

| Metric / Evaluation | Round One (Lazy Branch) | Round Two (Precise Branch) |
| :--- | :--- | :--- |
| **Validation Architecture** | Dynamic controlled inputs using primitive state hooks (`useState`). Absolutely no client-side schema checking. | Declarative state orchestration built with `react-hook-form` and fully typed `zod` schemas. |
| **Feature Completeness** | Crucial sections like "Security" and "Billing" left as un-interactive UI string placeholders. | Fully functional multi-form logic implementing independent forms for profile shifts and dynamic cryptographic constraints. |
| **Accessibility (a11y)** | Blind HTML output. Missing `htmlFor` / `id` matching links. Buttons used for navigation without declaring custom semantic screen roles. | Semantically explicit components incorporating precise `aria-invalid`, `aria-describedby` fields, and clean `role="tablist"` architectures. |
| **Race Conditions** | Click handlers allowed continuous concurrent requests upon click flooding (Double-Submit Vulnerability). | Asynchronous state handling tracking toggled `isSubmitting` markers to block button re-triggers and dynamically swap UI loaders. |

---

## 2. AI Fault Assessment & Review Overhead
In the lazy iteration, the model introduced massive logic gaps: it left out input validation entirely and failed to write the password update screen requested in the base specifications, substituting an empty static div instead. While the lazy execution took only **30 seconds** to generate, it required over **20 minutes** of structural planning and manual fixes to compile to production standards.

Conversely, the precise prompt loop required **5 minutes** of structured architectural writing but produced an instantly compilable, production-ready system on the first run. The end-to-end engineering velocity was **3x faster** when handling the prompt with professional criteria.

---

## 3. Strict Project Guardrails (.cursorrules / CLAUDE.md)
The following production rules have been codified directly within the project specifications file:

1. **Form Paradigm Selection:** Every interactive multi-field layout containing input fields MUST utilize `react-hook-form` combined with a deterministic `zodResolver`. Inline custom state bindings for intricate forms are explicitly banned.
2. **Interactive Elements and Loaders:** Any component performing asynchronous side effects or network requests MUST capture local promise states to disable action button fields, preventing duplicate form submissions.
3. **Semantic Access Standards:** Input structures must bundle an interactive `id` coupled with its string-literal `<label htmlFor={id}>` pair. Error elements must explicitly use the custom matching `id` mapped by the parent input's `aria-describedby`.
