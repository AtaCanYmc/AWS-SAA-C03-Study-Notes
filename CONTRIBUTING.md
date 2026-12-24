# Contributing

Corrections, clearer explanations and app improvements are welcome. Keep discussion professional and focused on technical accuracy.

## Report a problem

- **Wrong answer or explanation:** use the [question correction form](https://github.com/AtaCanYmc/AWS-SAA-C03-Study-Notes/issues/new?template=question_correction.yml). Include a link to the AWS documentation that supports your correction.
- **Idea or app feature:** use the [feature request form](https://github.com/AtaCanYmc/AWS-SAA-C03-Study-Notes/issues/new?template=feature_request.yml).
- **Security issue:** follow [SECURITY.md](SECURITY.md). Do not open a public issue.

## Correct a question

Each question appears in four places. Update all of them so the formats stay in sync:

1. `notes/en/<module>/sections/section-XX-....md`
2. `notes/en/<module>/notes.md`
3. `notes/tr/<module>/sections/section-XX-....md`
4. `notes/tr/<module>/notes.md`

If you do not speak one of the languages, say so in the pull request and the maintainer will handle it.

Do not edit `web/src/data/` by hand. The maintainer regenerates it from the notes, so your correction reaches the app after that step.

## Change the app

Setup and structure are described in [web/README.md](web/README.md). Add interface text to both languages in `web/src/i18n.ts`, and check your change in light and dark themes and at phone width.

## Check your work

```bash
make validate
make build
```

`make validate` checks the repository structure and lints the Markdown. `make build` type-checks and builds the app. CI runs the same checks on every pull request.

## Open a pull request

1. Branch from `main` using `feature/<name>`, `fix/<name>` or `docs/<name>`.
2. Keep each pull request to one topic.
3. Write commit messages in the [Conventional Commits](https://www.conventionalcommits.org/) format:

   ```text
   fix(notes): correct the answer key for module 01 question 128
   feat(web): add a filter for exam domains
   docs: clarify how to run the app locally
   ```

Never commit credentials or copyrighted source documents.
