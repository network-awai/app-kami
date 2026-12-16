<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-kami — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-kami-v1`
- **Display Name**: Kami Appview Shell Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kamiAppviewShellToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kamiAppviewShellToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AppviewPackage` (PK: `entityId`) — A Svelte+TypeScript application view package under appview/etzhayyim-wasm-kami-* that delivers a KAMI game or workbench to the browser.
- `WasmRuntimeArtifact` (PK: `entityId`) — A compiled WebAssembly binary (kami_web_bg.wasm) and its TypeScript declaration sidecar that powers the KAMI engine bridge inside an appview.
- `SceneDefinition` (PK: `entityId`) — A JSON-LD scene graph specification (IslandScene family) that describes the spatial layout, entities, and triggers for a KAMI game world.
- `KotobaCatalogEntry` (PK: `entityId`) — A TypeScript reference entry in the @etzhayyim/kami-kotoba catalog that maps a Kotoba S-form concept to its OSDK object-type binding.
- `E2eVerificationSuite` (PK: `entityId`) — A Playwright end-to-end test specification under e2e/tests that validates appview rendering, navigation, and game-loop health.
- `DesignDocument` (PK: `entityId`) — An architecture or design specification under docs/ that governs engine boundaries, workbench UX, or Umu-Godot WASM integration.
