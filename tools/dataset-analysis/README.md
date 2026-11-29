# UQNS Dataset Analysis Toolkit

## Overview

This directory contains the official dataset analysis and documentation generation tools for the Universal Quran Navigation System (UQNS).

The purpose of these tools is to:

- Document the structure of all datasets used by UQNS.
- Generate long-term technical references.
- Support contributor onboarding.
- Assist architecture reviews and enhancement planning.
- Preserve institutional knowledge for future maintainers.
- Enable repeatable dataset auditing and verification.

These tools are not part of the runtime application. They are documentation and analysis utilities.

---

# Directory Structure

```text
tools/dataset-analysis/
├── analyze_branding_assets.py
├── analyze_quran_fonts.py
├── analyze_quran_metadata.py
├── analyze_quran_pages.py
├── analyze_quran_text.py
├── analyze_quran_translations.py
└── generate_all_reports.py
```

---

# Dataset Coverage

The toolkit currently analyzes the following UQNS datasets.

| Dataset | Description |
|----------|-------------|
| data/quran-text | Core Quran text datasets in TXT, XML, and SQL formats |
| data/quran-translations | Quran translation datasets |
| data/quran-metadata | Quran metadata definitions |
| data/quran-font | Quranic fonts and typography assets |
| data/quran-pages | Page-based Mushaf assets (AI, PDF, PNG) |
| data/assets | Branding system and design assets |

---

# Application Snapshot Coverage

The toolkit also supports preservation and analysis of historical application structures.

| Snapshot | Description |
|-----------|-------------|
| src/test/uqns-v1 | Historical UQNS V1 implementation preserved for architecture review, migration planning and long-term reference |

---

# Individual Analysis Tools

## analyze_quran_text.py

Generates detailed documentation for:

```text
data/quran-text
```

Outputs include:

- Directory tree
- Dataset structure
- File metadata
- SHA256 hashes
- Sample content
- First lines
- Last lines
- Dataset statistics

---

## analyze_quran_translations.py

Generates documentation for:

```text
data/quran-translations
```

Outputs include:

- Available languages
- Translation structure
- Format comparison
- Sample content
- Dataset statistics

---

## analyze_quran_metadata.py

Generates documentation for:

```text
data/quran-metadata
```

Outputs include:

- Metadata structures
- XML overview
- JavaScript metadata overview
- Structural analysis

---

## analyze_quran_fonts.py

Generates documentation for:

```text
data/quran-font
```

Outputs include:

- Font family names
- Font metadata
- Font formats
- OpenType tables
- SHA256 hashes
- Typography asset inventory

---

## analyze_quran_pages.py

Generates documentation for:

```text
data/quran-pages
```

Outputs include:

- Page asset organization
- Naming convention analysis
- Representative samples
- Consistency verification
- Storage statistics

---

## analyze_branding_assets.py

Generates documentation for:

```text
data/assets
```

Outputs include:

- Branding system inventory
- Brand guidelines
- Manifest files
- Asset generation scripts
- Design asset metadata
- Asset statistics

---

# Master Execution

To generate all reports in a single operation:

```bash
python3 generate_all_reports.py
```

This script executes all analysis tools sequentially.

---

# Output Location

Reports are generated as Markdown documents and stored in the configured output directory.

Example:

```text
~/source/repo/mjportal/markdown/notes/YYYY.MM.DD/
```

The destination may be changed inside each script if required.

---

# Design Principles

These tools follow several core principles:

1. Human-readable documentation.
2. Long-term maintainability.
3. Contributor-friendly dataset discovery.
4. Reproducible analysis.
5. Source-preserving documentation.
6. Architecture-oriented reporting.

The generated reports are intended for both human review and AI-assisted analysis.

---

# Intended Audience

These reports are useful for:

- Project maintainers
- Contributors
- Dataset curators
- Technical writers
- QA reviewers
- Architecture reviewers
- Future migration teams
- AI-assisted development workflows

---

# Long-Term Preservation Goal

This toolkit exists to ensure that future maintainers can understand the complete UQNS dataset ecosystem without requiring direct historical knowledge of the project.

A developer should be able to regenerate current documentation at any time and understand:

- What data exists.
- Why it exists.
- How it is organized.
- How it relates to the broader UQNS architecture.

---

# Documentation Categories

## Dataset Documentation

- Quran Text
- Quran Translations
- Quran Metadata
- Quran Fonts
- Quran Pages
- Branding Assets

Goal:

Explain datasets, formats, structures and relationships.

## Application Preservation Documentation

- Historical UQNS V1

Goal:

Preserve historical architecture and implementation knowledge.


# Project

Universal Quran Navigation System (UQNS)

Dataset Analysis & Documentation Framework

Maintained as part of the UQNS technical documentation ecosystem.

