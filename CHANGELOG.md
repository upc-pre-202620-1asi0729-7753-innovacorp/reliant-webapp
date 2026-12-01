# Changelog

All notable changes to the Reliant Web Application are documented in this file. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project adheres to [Semantic Versioning](https://semver.org/).

## [3.0.1] - 2026-11-30

### Fixed
- English translations not loading: the `Accept-Language` interceptor injected the `TranslateService` while the service was loading its fallback language (`en.json`), so that request failed and every English text showed its key. The interceptor now reads the selected language from local storage.
- Spanish translation of the *Home* menu option: the sidebar showed the `option.home` key because `es.json` used `option.Dashboard`.

## [3.0.0] - 2026-11-29

### Added
- `Accept-Language` interceptor: the language selected in the UI is sent on every request, so the platform returns its problem details (validation guards, conflicts, not-found) localized in English or Spanish.
- Diagnosis rules: "Restore FESA defaults" action for administrators and an empty state explaining that no fault case opens without rules.
- Customers: "Asset owner" column showing whether the customer is linked to the mining company's organization, and a RUC hint explaining the automatic link.
- Subscription banner for administrators on every page (plan, monthly price, days left, end date), account menu links to *Subscription* and *Plans*, change-plan action and a 30-day trial notice at sign-up.
- Alerts: bell in the toolbar with the pending count (refreshed every minute), alerts view with status and severity filters, links to the fault case, session or system, e-mail delivery status and "Mark as attended" (platform 2.1.0 Notifications context).
- Preferences: measurement units (temperature, pressure, flow), in-app and e-mail alert channels and the minimum severity that triggers an e-mail (`/iam/preferences`).
- Controller tags: import the catalog exported from the controller (CSV or JSON), review the proposed roles and confirm the mapping of each tag to a subsystem, process parameter and unit from the HVOF system detail.
- HVOF system status change (Active / Maintenance / Out of service) from the status chip, with the telemetry hint.
- Derived parameters of a draft recipe (name, two measured operands and operator) from the recipes tab.
- Sessions opened by telemetry: "Unassigned" status, banner with the pending count, assignment dialog (open order + active recipe), controller recipe verification and recipe-applicability chips, live "spraying since" indicator and a "Sessions" tab per HVOF system with a date range.
- Component detail with the full history (recuperations with their sessions, field returns) and registration of field returns with the PCR outcome computed by the platform; "PCR compliance" report grouped by supplier, machine model or component type.
- Asset owners: consolidated component list across suppliers (supplier name and last delivery), component history, PCR compliance and the certificates registered for each component.
- Fault frequency report (cases per system, parameter and band in a date range, with chart) and recurring patterns with configurable period and threshold; recurring cases are flagged in the fault case list.
- Report template sharing (private, organization or specific users) from the templates view; templates owned by someone else are read-only.

### Changed
- Problem details parsing also surfaces `invalidParams` and `details` emitted by the platform.
- Billing (plans and subscription) now runs against the platform's Billing bounded context; subscriptions are listed for the signed-in organization without a query parameter.
- Traceability routes are available to asset owners for components, history and PCR compliance; customers, recuperations and the component form stay supplier-only.
- Session polling also refreshes the session itself, so verification, passes and status follow the telemetry while the detail is open.

### Removed
- The `json-server` fake API (`server/`) and its dependency: every endpoint is served by the Reliant Platform 2.1.0.

## [2.0.2] - 2026-11-13

### Changed
- Production environment now points to the Reliant Platform deployed in Azure App Service (`reliant-platform-fubjgrh4hvakahgk.westus3-01.azurewebsites.net`).

## [2.0.1] - 2026-11-13

### Fixed
- Missing "Recommended action" column label in the fault cases table of generated PDF reports (EN/ES).

## [2.0.0] - 2026-11-13
### Added
- Connection to the Reliant Platform REST API (JWT sign-in and sign-up, roles, nested equipment resources, components per customer, recuperation completion, reading ingestion, session completion and abortion); problem details from the platform are shown to the user.
- Reliant brand theme and grouped side navigation.
- Quick start: plant checklist and one-click, idempotent provisioning of the FESA demo plant (HVOF system, subsystems, controller, recipe, customer, component, recuperation order) that starts a spray session.
- Operations dashboard with live KPIs, recent sessions, sessions by status and fault cases by parameter.
- Process Monitoring: Live/Trends tabs, reading and burst simulation, session analysis with statistics per parameter, normalized deviation chart, deviations, fault cases, CSV export.
- Fault Diagnosis: fault case list and detail with acknowledgement and resolution, diagnosis rules administration.
- Reporting: report template builder with live preview, PDF generation (jsPDF) from the session, generated report registry.
- Sign-up preselects the organization type requested by the landing page call-to-actions.

### Changed
- Dashboard chart preferences are kept in the browser instead of the mock API.
- Footer flows below the page content.

### Removed
- Mock API (json-server) endpoints for IAM, equipment parts, process readings and user preferences; Billing is hidden until the platform supports it.

## [1.0.1] - 2026-10-04
### Added
- Azure Static Web Apps SPA fallback rule.

### Changed
- Production environment now points to the deployed mock API.

## [1.0.0] - 2026-10-04
### Added
- Navigation shell, language switcher (EN/ES) and footer.
- Traceability: customers, components and recuperation orders.
- Equipment: HVOF systems, controllers, subsystems, parts and recipes with threshold bands.
- Process Monitoring: spray session start, live readings by band, complete/abort, session history with filters.
- IAM: organization sign-up, sign-in, session, role management and segment-based access.
- Billing: plan selection and subscription status.
