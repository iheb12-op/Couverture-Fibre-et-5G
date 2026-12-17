# Fibre & 5G Coverage Eligibility

<div align="center">

**A dual-implementation project for exploring Fibre and 5G coverage eligibility**

[![React](https://img.shields.io/badge/Web-React-61DAFB?style=for-the-badge&logo=react&logoColor=20232A)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Build-Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Java](https://img.shields.io/badge/Console-Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)](https://openjdk.org/)
[![Leaflet](https://img.shields.io/badge/Maps-Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white)](https://leafletjs.com/)

[Overview](#-overview) · [Project Structure](#-project-structure) · [Web Application](#-web-application) · [Java Console](#-java-console-version) · [UML Documentation](#-uml-documentation)

</div>

---

## 🌐 Overview

**Fibre & 5G Coverage Eligibility** is an academic project exploring how a user can check Fibre and 5G service availability for a given address.

The repository contains two implementations of the project:

- **Web application:** a React-based interface built with Vite, including an interactive coverage-map experience.
- **Java console application:** a command-line implementation that demonstrates the domain model and object-oriented programming concepts.

The repository also includes UML diagrams and a project presentation.

> **Important:** this is an academic demonstration. Coverage results should not be interpreted as live operator availability unless connected to a verified, up-to-date coverage data source.

## ✨ Project Components

| Component | Description |
|---|---|
| Address-based eligibility concept | Represents the user flow for checking connectivity availability |
| Fibre and 5G options | Separates the two access technologies in the project domain |
| Interactive map interface | Web-app map/coverage visualization |
| Java console edition | Demonstrates the domain model using Java classes |
| UML documentation | Class and sequence diagrams describing the design |

## 🗂️ Project Structure

```text
Couverture-Fibre-et-5G/
├── web-app/                       # React + Vite application
│   ├── src/                       # Application source
│   ├── public/                    # Static assets (if present)
│   ├── package.json
│   └── README.md
│
├── java-console/                  # Java OOP console application
│   ├── Main.java
│   ├── Utilisateur.java
│   ├── Administrateur.java
│   ├── Carte.java
│   ├── ZoneCouverture.java
│   └── Historique.java
│
└── docs/
    ├── diagramme_de_classe.png
    ├── diagramme_de_sequence.png
    └── Presentation_Eligibilite_5G.pptx
```

## 💻 Web Application

### Technology

- React
- Vite
- TypeScript/JavaScript tooling
- Material UI and Radix UI component packages
- Leaflet and React Leaflet for map-related functionality
- Lucide React icons

### Requirements

- Node.js (LTS recommended)
- npm

### Run locally

```bash
git clone https://github.com/iheb12-op/Couverture-Fibre-et-5G.git
cd Couverture-Fibre-et-5G/web-app
npm install
npm run dev
```

Vite prints the local development URL in the terminal (commonly `http://localhost:5173`).

### Production build

```bash
npm run build
```

The generated production bundle is written to `dist/`.

## ☕ Java Console Version

The Java edition illustrates the project domain through separate classes for users, administrators, maps, coverage zones, and history.

### Requirements

- JDK 17 or newer (or a compatible JDK).

### Compile and run

```bash
git clone https://github.com/iheb12-op/Couverture-Fibre-et-5G.git
cd Couverture-Fibre-et-5G/java-console
javac *.java
java Main
```

## 📐 UML Documentation

### Class diagram

The class diagram documents the main entities and their relationships.

![UML class diagram](docs/diagramme_de_classe.png)

### Sequence diagram

The sequence diagram illustrates the interaction flow between the project components.

![UML sequence diagram](docs/diagramme_de_sequence.png)

## 📊 Project Presentation

The repository includes the academic presentation:

[**Presentation — Fibre & 5G Eligibility (PPTX)**](docs/Presentation_Eligibilite_5G.pptx)

## 🧭 Possible Improvements

- Connect the eligibility flow to an authoritative operator or coverage-data API.
- Clearly distinguish simulated/sample coverage from verified availability.
- Add input validation and address normalization.
- Add automated tests for eligibility rules and domain classes.
- Document data sources, geographic coverage, and update frequency.
- Provide application screenshots and a short demo once the UI is ready for public presentation.

## 📄 License

No license is specified in this repository at the time of this README update. Contact the repository owner before reusing or redistributing the code.
