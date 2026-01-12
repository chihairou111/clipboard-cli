1. AGENTS.md for clipboard-cli (root scope)
2. Scope: applies to entire repository; no nested overrides exist.
3. No existing AGENTS.md detected.
4. No Cursor rules present.
5. No Copilot instruction file present.
6. Stack: Node.js >=16, TypeScript, ESM, Ink/React CLI.
7. Package type is `module` (ESM imports required).
8. Build output resides in `dist/`; do not hand-edit artifacts.
9. Source lives in `source/`; tests at repo root (`test.tsx`).
10. Binary entry configured at `dist/cli.js`.
11. Install dependencies with `npm install`.
12. Prefer `npm` scripts over raw binaries to keep parity.
13. Build command: `npm run build` (runs `tsc`).
14. Dev watch: `npm run dev` (tsc watch).
15. Full test suite: `npm test` (prettier --check, xo, ava).
16. Lint only: `npx xo`.
17. Format check: `npx prettier --check .`.
18. Format write: `npx prettier --write .`.
19. Type check without emit: `npx tsc --noEmit`.
20. Run ava on all tests: `npx ava`.
21. Run ava on specific file: `npx ava test.tsx`.
22. Filter a single test name: `npx ava test.tsx --match="greet unknown user"`.
23. Watch tests: `npx ava --watch test.tsx`.
24. Snapshot tests unused; avoid introducing unless necessary.
25. Testing uses `ts-node/esm` loader (see package.json `ava.nodeArguments`).
26. Ensure imports keep `.js` extension in TypeScript because of ESM output.
27. Keep shebang on `source/cli.tsx` entrypoint.
28. Use `npm pack` for verifying publishable package if needed.
29. Do not commit `node_modules` or `dist`.
30. Keep `package-lock.json` in sync with dependency changes.
31. Preferred editorconfig: follow Prettier defaults from `@vdemedes/prettier-config`.
32. Prettier defaults imply tabs, semicolons, single quotes.
33. Trailing commas where allowed by Prettier config.
34. Line width defaults to Prettier (typically 80).
35. Use LF line endings.
36. End files with a newline.
37. Do not disable Prettier or XO rules without justification.
38. XO extends `xo-react`; respect React lint rules.
39. `react/prop-types` is off; rely on TypeScript types.
40. Prefer `const` for bindings; use `let` only when reassigned.
41. Avoid `var`.
42. Use camelCase for variables and functions.
43. Use PascalCase for React components and Types.
44. Keep filenames lowercase with hyphens or consistent existing pattern.
45. Keep TypeScript `type` aliases for object shapes (mirrors existing `Props`).
46. Avoid `interface` unless extending existing interfaces is needed.
47. Enable strict typing; do not use `any` or `unknown` unchecked.
48. Narrow external inputs before use.
49. Prefer explicit return types on exported functions/components.
50. Use `boolean` flags instead of truthy strings.
51. Avoid default exports unless matching existing pattern; App currently default.
52. Avoid re-export barrels unless beneficial; keep local imports simple.
53. Imports: Node built-ins first, external packages second, internal relative last.
54. Separate import groups with blank lines only if necessary; Prettier handles spacing.
55. Use named imports when possible; default imports only for modules exporting default.
56. Relative imports must include `.js` suffix due to ESM/ts-node.
57. Avoid deep relative paths; consider small helpers in `source/` root.
58. Keep CLI options in `meow` flags map with explicit types.
59. Provide `importMeta` to `meow` (already set); preserve.
60. CLI usage description should stay in the template block; keep indentation tidy.
61. Use Ink components for terminal output; avoid `console.log` in render.
62. Compose Ink with minimal nesting; prefer `<Text>` for strings.
63. Avoid side effects inside Ink components; keep pure render.
64. Keep props typed and defaulted (see `App` props defaulting to 'Stranger').
65. Avoid global state; prefer props/state contained in components.
66. Hooks: follow React hooks rules; import from React, not from Ink.
67. Do not use class components; stick to functional components.
68. Keep render output deterministic; avoid random/time-based text in tests.
69. Color output via Ink `<Text color="...">` rather than chalk inside components.
70. Chalk is used in tests for comparison; avoid mixing with render.
71. Tests use `ink-testing-library` to capture frames; prefer this for new tests.
72. When asserting text, use `lastFrame()` and exact string matches.
73. For dynamic content, consider regex with `t.regex` if stable.
74. Keep tests isolated; no shared mutable state across tests.
75. Use AVA's default concurrency wisely; disable via `test.serial` only when required.
76. Name tests descriptively (`greet unknown user`, `greet user with a name`).
77. Place new tests in existing `test.tsx` or create nearby `*.test.tsx`.
78. Avoid snapshot tests unless output is large and stable.
79. Ensure tests pass with `npm test` before push.
80. Prefer failing fast with clear assertion messages.
81. Error handling: throw explicit errors with messages; avoid silent failures.
82. For CLI argument validation, rely on `meow` flag typings and manual checks.
83. Surface user-friendly errors; avoid stack traces for expected usage mistakes.
84. Do not swallow errors; bubble up to process exit or render error state.
85. Avoid `process.exit` in components; let CLI entry manage exit when needed.
86. When adding async code, handle rejections with `try/catch`.
87. Logging: use minimal logging; Ink output is primary UI.
88. Avoid introducing global loggers; prefer local debug utilities if required.
89. Keep performance secondary; clarity preferred in small CLI.
90. Ensure code remains platform-agnostic; avoid OS-specific paths.
91. Maintain compatibility with Node 16+ features only.
92. Keep dependencies minimal; prefer stdlib.
93. Before adding dependencies, check if built-in or existing lib suffices.
94. If adding dependencies, update package.json and lockfile together.
95. Tree-shake unused imports; XO will flag.
96. Avoid eslint-disable comments; fix the root issue.
97. If a rule must be disabled, comment why and scope narrowly.
98. Keep code commented sparingly; rely on clear naming.
99. Document complex logic with short comments above the block.
100. Avoid inline comments inside JSX unless necessary.
101. Keep functions small and single-purpose.
102. Extract helper functions to separate modules within `source/`.
103. Prefer pure functions; avoid hidden mutations.
104. For configuration, prefer constants near the top of files.
105. Use template literals for string composition when variables involved.
106. Keep user-facing strings in plain English.
107. Use `await` with async functions; avoid promise chaining for readability.
108. Do not block event loop with sync I/O in render paths.
109. Keep CLI start quick; avoid heavy setup before render.
110. Ensure CLI usage text stays updated with flags.
111. Add examples when introducing new options.
112. Validate inputs early; default to safe behavior.
113. Return early on invalid state rather than nested conditionals.
114. Keep exports minimal; expose only what consumers need.
115. Avoid circular dependencies.
116. React keys: when rendering lists, supply stable keys.
117. Avoid React legacy lifecycles; hooks only.
118. Keep Ink `render` call in CLI entry; do not move into components.
119. Do not render React.StrictMode; not typical for Ink CLI.
120. Maintain shebang line as first line in built CLI output via tsc config.
121. tsconfig extends `@sindresorhus/tsconfig`; keep `outDir` as `dist`.
122. Respect strict mode defaults from base config (strictNullChecks, noImplicitAny, etc.).
123. Use `esModuleInterop` assumptions from base config; avoid commonjs patterns.
124. Resolve modules via ESM; avoid `require`.
125. Keep `include` to `source`; place generated files elsewhere.
126. When adding new source files, ensure paths use `.js` extension for imports.
127. Keep test files under ESM too; use `.js` extension imports.
128. Avoid default exports for helpers; prefer named to ease testing.
129. When adding hooks, prefix with `use`.
130. When adding context/providers, colocate in `source/`.
131. Prefer lightweight state (`useState`) over reducers unless necessary.
132. Memoization (`useMemo`, `useCallback`) only when profiling proves benefit.
133. Accessibility: keep text readable; avoid unstyled ASCII art.
134. Internationalization not in scope; keep strings simple.
135. Binary size not critical; readability wins.
136. Keep repository tidy; delete unused files rather than commenting out code.
137. When modifying scripts, ensure `npm test` remains comprehensive.
138. Add README updates when CLI behavior changes.
139. Do not edit lockfile by hand; let npm manage.
140. Avoid git commits in automation unless requested.
141. Remember this AGENTS file governs entire repo.
142. Future nested AGENTS may override for subdirs if added.
143. Maintain this file in root once created.
144. Keep length ~150 lines; adjust if sections expand.
145. Be explicit when deviating from these norms.
146. Seek reviewer alignment on new patterns before large refactors.
147. Run `npm test` before submitting changes.
148. Verify built CLI by running `node dist/cli.js --name=Test` after build.
149. For quick local check, run `npm run dev` while editing.
150. Keep instructions up to date as tools/config change.
151. Follow instructions precisely and do not take any action beyond explicit requests.
