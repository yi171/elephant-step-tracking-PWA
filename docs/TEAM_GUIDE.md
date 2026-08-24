# Elephant IEx Platform — Team Guide

## Project Purpose

This website is a public-facing IEx project platform about elephant welfare in Thailand.

The main project is a specific practical action. The website supports the action by documenting fieldwork, organizing research, and making the project continuable for future students and collaborators.

## Folder Guide

### src/app

This folder contains website pages.

Examples:

- `src/app/page.tsx` = homepage
- `src/app/issue/page.tsx` = issue page
- `src/app/fieldwork/page.tsx` = fieldwork page
- `src/app/action/page.tsx` = action page

### src/components

Reusable design parts go here.

Examples:

- Navbar
- Footer
- Cards
- Section layouts

### src/data

Short structured content goes here.

Examples:

- navigation links
- issue cards
- partner list
- project brief summaries

### src/content

Longer written content goes here.

Examples:

- research summaries
- field notes
- interview notes
- project briefs

### public/images

All website images go here.

Use clear file names.

Good:

- `chiang-mai-fieldwork-01.jpg`
- `elephant-care-diagram.png`
- `stakeholder-map-v1.png`

Bad:

- `IMG_3344.jpg`
- `finalfinalnew.png`

## How to Run the Website

Open Git Bash inside the project folder.

Run:

```bash
npm install
npm run dev