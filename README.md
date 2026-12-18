# Creators.app

A React and Vite prototype of creator registration, scheduling and paid call requests. The interface uses Geist, Lucide icons and local image assets from the supplied design.

## Run locally

Use Node 24.12 or newer. Run `npm ci`, then `npm run dev` and open the address Vite prints. On Windows, double-click Start-Preview.cmd instead. Run `npm test` for the component rendering checks and `npm run build` to generate dist.

## Review the flows

- Choose Sign In or Join as a Creator. For a returning creator, use demo@example.com and Creator1! 
- Use a fictional new email and a disposable password with at least eight characters including a letter, a number and a symbol. For mobile sign-in enter a fictional ten-digit number and use 123456 to continue. No SMS is sent.
- Choose a profile image in PNG or JPG format up to 5 MB. Drag and zoom to crop. Enter a username of 3–24 letters, digits, dots or underscores. Use aanya to see the unavailable username suggestions. The website customization step uses the design’s Maya Chen sample content.
- New creators start with the booking introduction. To revisit it, click the website address at the top of the sidebar. Home returns to the creator’s starting screen. After saving availability, Home shows the bookings dashboard. Bookings shows requests and upcoming calls.
- Select Manage availability & Pricing to edit the schedule. Select a time to change or remove it. Copy applies a day’s hours to other days. Choose October 20–22, 2026 in the unavailable-days calendar to see example booking conflicts.
- Use the following optional URL fragments for the sample call states. Add the fragment to the local root URL before signing in. The dashboard also responds to fragment changes while open.

| Fragment | State |
| --- | --- |
| #login | Opens the email dialog |
| #waiting | Call outside the join window |
| #conflict | Overlapping requests for a slot |
| #live | Live call and matching Home notification |
| No fragment | Join window open |

## Demo scope

This is a frontend prototype. It uses simulated email authentication, recovery, social sign-in, call reminders, payments and a lobby. No emails, calls, bookings or refunds are sent externally. Use fictional information. Passwords are never saved. All returning email users use the demo password. Local browser storage holds the most recent saved profile and photo, a shared schedule and booking decisions for each username. Reloading returns to the entry page. Clear this site's data to reset all examples. Statistics, calendar dates and times are sample values. Other sidebar destinations are illustrative.

## Where to edit

- `main.jsx` loads the fonts and styles and mounts React.
- `src/app/App.jsx` controls navigation and the signed-in profile. Edit `Sidebar.jsx` for menu items.
- `src/auth/Auth.jsx` coordinates sign-in and onboarding. The forms, photo cropper, and website preview are separate components. The demo code lives in `VerificationCode.jsx`.
- `src/bookings/Dashboard.jsx` owns booking decisions. Edit the request list, upcoming calls, and dialogs in their respective components. Sample calls live in `calls.js`.
- `src/availability/Availability.jsx` coordinates schedule edits and saving. The calendar, time picker, pricing and weekly hours have their own components. See `schedule.js` for defaults and date helpers.
- `style.css` imports the stylesheets in `src/styles/`. Keep the import order to preserve responsive overrides.
