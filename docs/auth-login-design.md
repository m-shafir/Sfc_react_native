# Auth Login Design

## Reference Sources

- Product rules: [AGENTS.md](/C:/Users/HP/Desktop/Luminar%20web%20development/sfc/AGENTS.md)
- Design tokens: [DESIGN.md](/C:/Users/HP/Desktop/Luminar%20web%20development/sfc/DESIGN.md)
- Visual reference: [screen.png](/C:/Users/HP/Desktop/Luminar%20web%20development/sfc/assets/images/designs/auth/screen.png)
- Implemented mockup: [app/(auth)/index.js](/C:/Users/HP/Desktop/Luminar%20web%20development/sfc/app/(auth)/index.js)
- Reusable field component: [components/auth/AuthField.js](/C:/Users/HP/Desktop/Luminar%20web%20development/sfc/components/auth/AuthField.js)

## Screen Purpose

This screen is the admin-only login entry point for the restaurant staff management app. Its structure follows the auth requirement in `AGENTS.md` and keeps the implementation inside `app/` screens with a reusable form element in `components/`.

## Visual Mockup Notes

The implemented screen reproduces the supplied `screen.png` composition:

- Top header with `StaffLink` wordmark on the left and a circular help action on the right.
- Thin divider below the header.
- Centered hospitality icon inside a dark utility tile.
- Primary headline `Welcome Back` with supporting subtitle.
- Elevated white login card containing two stacked labeled fields.
- High-priority dark primary CTA with right-arrow affordance.
- Small centered support copy at the bottom.

## Layout Specification

- Background uses `background: #f7f9fb` from `DESIGN.md`.
- Horizontal margins use the documented `16px` container margin.
- Vertical stack spacing follows the 8px rhythm and 12px default gutter from `DESIGN.md`.
- The login card uses a `16px` radius because `DESIGN.md` reserves larger radii for distinct container sections.
- Inputs and CTA use `8px` radii to match the system standard for controls.
- All pressable elements preserve at least the `44x44px` touch target required by the design rules.

## Typography Mapping

- Brand wordmark uses the bold Inter family already configured in the app shell.
- Main title uses the `display-sm` scale from `DESIGN.md`.
- Labels use uppercase `label-md` styling to match the form guidance in `DESIGN.md`.
- Footer assistance text uses the smaller `body-sm` scale to keep it present but visually secondary.

## Color Mapping

- Surface background: `#f7f9fb`
- Card background: `#ffffff`
- Primary action surface: `#131b2e`
- Accent text for support actions and brand emphasis: `#9d4300`
- Borders: `#e0e3e5` and `#c6c6cd`
- Secondary text: `#45464d` or `#76777d` depending on emphasis

Each color above is taken directly from the tokens defined in `DESIGN.md`; no additional palette values were introduced outside the existing system neutrals and mapped icon tint.

## Component Annotations

- Header:
  Uses a restrained wordmark plus help action to match the reference while preserving a clean admin-entry surface.
- Hero icon:
  Uses a restaurant symbol inside the primary tile to tie the screen to venue operations without adding decorative illustration.
- Form fields:
  Labels are always visible above the field, matching the documented form rule from `DESIGN.md`.
- Password row:
  Includes both `Forgot?` support text and a visibility toggle because both elements are visible in the supplied reference.
- CTA:
  Uses the high-trust dark primary surface defined by the design system and keeps the arrow icon inside the button as shown in the reference.
- Footer copy:
  Reinforces the admin-only access rule from `AGENTS.md` without adding any unsupported onboarding paths.

## Accessibility and Usability

- Interactive controls include button roles and descriptive accessibility labels.
- Contrast stays within the existing dark-on-light token system.
- Labels remain visible outside placeholders, reducing dependence on typed state for comprehension.
- The layout keeps a single clear primary action and avoids competing CTAs.

## Implementation Constraints Followed

- Screen logic remains in `app/`.
- Reusable form UI lives in `components/`.
- Styling uses NativeWind utility classes and existing tokenized colors.
- Asset imports are centralized in [constants/images.js](/C:/Users/HP/Desktop/Luminar%20web%20development/sfc/constants/images.js) per `AGENTS.md`.
