<p align="center">
  <a href="https://atacanymc.github.io/AWS-SAA-C03-Study-Notes/">
    <img src="assets/logo.svg" alt="AWS Solutions Architect Associate (SAA-C03) study notes" width="100%">
  </a>
</p>

# AWS SAA-C03 Study Notes

1,766 practice questions for the AWS Certified Solutions Architect - Associate exam, in English and Turkish. Each one has an answer key and an explanation. Practice in the browser or read everything as Markdown.

**[Open the practice app](https://atacanymc.github.io/AWS-SAA-C03-Study-Notes/)** · [Read the notes](notes/README.md) · [Report a wrong answer](https://github.com/AtaCanYmc/AWS-SAA-C03-Study-Notes/issues/new?template=question_correction.yml)

[![CI](https://github.com/AtaCanYmc/AWS-SAA-C03-Study-Notes/actions/workflows/ci.yml/badge.svg)](https://github.com/AtaCanYmc/AWS-SAA-C03-Study-Notes/actions/workflows/ci.yml)
[![Deploy](https://github.com/AtaCanYmc/AWS-SAA-C03-Study-Notes/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/AtaCanYmc/AWS-SAA-C03-Study-Notes/actions/workflows/deploy-pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/practice-dark.png">
  <img src="assets/screenshots/practice-light.png" alt="Practice view showing an answered question with its explanation and the filter panel" width="100%">
</picture>

## Contents

- [Study modules](#study-modules)
- [Practice app](#practice-app)
- [Reading the notes](#reading-the-notes)
- [Exam domains](#exam-domains)
- [Development](#development)
- [Contributing](#contributing)
- [License and disclaimer](#license-and-disclaimer)

## Study modules

| Module | Questions | Best for | Notes |
| :--- | ---: | :--- | :--- |
| 01 Architectural scenarios | 684 | Learning concepts alongside scenario questions | [English](notes/en/01-aws-certified-solutions-architect-associate-saa-c03/README.md) · [Türkçe](notes/tr/01-aws-certified-solutions-architect-associate-saa-c03/README.md) |
| 02 Question bank | 1,019 | Volume practice once the concepts are familiar | [English](notes/en/02-aws-saa-c03-question-bank-1019/README.md) · [Türkçe](notes/tr/02-aws-saa-c03-question-bank-1019/README.md) |
| 03 Annotated questions | 63 | Longer rationale with AWS documentation links | [English](notes/en/03-caa-exam-questions-explained/README.md) · [Türkçe](notes/tr/03-caa-exam-questions-explained/README.md) |

Module 03 explanations are written in Turkish in both language tracks.

## Practice app

The app runs at [atacanymc.github.io/AWS-SAA-C03-Study-Notes](https://atacanymc.github.io/AWS-SAA-C03-Study-Notes/). It needs no account.

- **Filter** by module, exam domain, AWS service, answer status or keyword.
- **Resume** at your first unanswered question.
- **Review** your mistakes and bookmarks, or export them as PDF or Markdown.
- **Work offline** after the first visit. You can install the app on a phone or desktop.
- **Keep your data.** Answers and bookmarks are stored only in your browser. Clearing site data removes them, so export a backup first.

| Key | Action |
| :--- | :--- |
| <kbd>1</kbd> to <kbd>5</kbd> | Select an option |
| <kbd>Enter</kbd> | Verify the answer |
| <kbd>←</kbd> <kbd>→</kbd> | Previous or next question |
| <kbd>S</kbd> | Bookmark |

## Reading the notes

Each module comes in two formats:

- **`sections/`** splits the questions into short files of 25 to 100. Use these on GitHub and on mobile.
- **`notes.md`** holds the whole module in one file. Use it for full-text search in a local editor. Most of these files are too large for GitHub to render.

To read offline or tick off the section checklists, fork or clone the repository and open it in any Markdown editor:

```bash
git clone https://github.com/AtaCanYmc/AWS-SAA-C03-Study-Notes.git
```

Questions end with an answer callout, for example:

> [!NOTE]
> **Correct Answer:** `A`
>
> **Recommended Solution:** Turn on S3 Transfer Acceleration on the destination S3 bucket. Use multipart uploads to directly upload site data to the destination S3 bucket.
>
> **Exam Concept Summary:** S3 Transfer Acceleration routes uploads through CloudFront edge locations and the AWS network, which reduces latency for distant clients.

## Exam domains

| Domain | Exam weight | Topics to know |
| :--- | ---: | :--- |
| 1. Design Secure Architectures | 30% | IAM, Organizations SCPs, KMS, Secrets Manager, security groups, network ACLs, WAF, Shield |
| 2. Design Resilient Architectures | 26% | Multi-AZ, Auto Scaling, load balancers, SQS, SNS, Route 53 failover, Aurora Global Database |
| 3. Design High-Performing Architectures | 24% | ElastiCache, DynamoDB DAX, CloudFront, EBS volume types, EFS, FSx for Lustre |
| 4. Design Cost-Optimized Architectures | 20% | S3 lifecycle rules, Glacier, Spot Instances, Savings Plans, gateway endpoints |

Weights come from the [AWS exam page and guide](https://aws.amazon.com/certification/certified-solutions-architect-associate/). The app assigns domains and services to questions by keyword, so treat those filters as a study aid rather than an official classification.

## Development

The app is built with React, TypeScript and Vite. You need Node.js 20 or later.

```bash
make install
make dev
```

Run `make help` for all commands. See [web/README.md](web/README.md) for how the app is structured, stored and deployed.

```text
.
├── assets/     Banner and README screenshots
├── notes/      Study content
│   ├── en/     English track, three modules
│   └── tr/     Turkish track, three modules
├── web/        Practice app, deployed to GitHub Pages
└── Makefile    Shortcuts for building and checking
```

## Contributing

Corrections are the most useful contribution. If an answer looks wrong, [open a correction](https://github.com/AtaCanYmc/AWS-SAA-C03-Study-Notes/issues/new?template=question_correction.yml) with a link to the AWS documentation that supports it. For pull requests, read [CONTRIBUTING.md](CONTRIBUTING.md). Report security problems as described in [SECURITY.md](SECURITY.md).

## License and disclaimer

Released under the [MIT License](LICENSE).

This is an independent study project. It is not affiliated with or endorsed by Amazon Web Services. AWS services change, so check answers against the current AWS documentation.
