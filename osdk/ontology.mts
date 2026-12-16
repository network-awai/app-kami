import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAppviewPackage = defineObject({
  apiName: "AppviewPackage",
  displayName: "Appview Package",
  pluralDisplayName: "Appview Packages",
  description: "A Svelte+TypeScript application view package under appview/etzhayyim-wasm-kami-* that delivers a KAMI game or workbench to the browser.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    packageSlug: str(),
    hasWorkerDelivery: bool(),
    bundlesWasm: bool(),
    svelteFrameworkVersion: str(),
    lastBuildTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmRuntimeArtifact = defineObject({
  apiName: "WasmRuntimeArtifact",
  displayName: "WASM Runtime Artifact",
  pluralDisplayName: "WASM Runtime Artifacts",
  description: "A compiled WebAssembly binary (kami_web_bg.wasm) and its TypeScript declaration sidecar that powers the KAMI engine bridge inside an appview.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactDigest: str(),
    binarySizeBytes: int(),
    hasWebGpuSupport: bool(),
    compilationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSceneDefinition = defineObject({
  apiName: "SceneDefinition",
  displayName: "Scene Definition",
  pluralDisplayName: "Scene Definitions",
  description: "A JSON-LD scene graph specification (IslandScene family) that describes the spatial layout, entities, and triggers for a KAMI game world.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sceneSlug: str(),
    sceneType: str(),
    entityCount: int(),
    isPlayable: bool(),
    lastModifiedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaCatalogEntry = defineObject({
  apiName: "KotobaCatalogEntry",
  displayName: "Kotoba Catalog Entry",
  pluralDisplayName: "Kotoba Catalog Entrys",
  description: "A TypeScript reference entry in the @etzhayyim/kami-kotoba catalog that maps a Kotoba S-form concept to its OSDK object-type binding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conceptName: str(),
    boundObjectTypeName: str(),
    sdkDependencyVersion: str(),
    testCoverageRatio: dbl(),
    isDeprecated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objE2eVerificationSuite = defineObject({
  apiName: "E2eVerificationSuite",
  displayName: "E2E Verification Suite",
  pluralDisplayName: "E2E Verification Suites",
  description: "A Playwright end-to-end test specification under e2e/tests that validates appview rendering, navigation, and game-loop health.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specFileName: str(),
    testCount: int(),
    hasVisualRegression: bool(),
    averageDurationMs: dbl(),
    lastRunTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDesignDocument = defineObject({
  apiName: "DesignDocument",
  displayName: "Design Document",
  pluralDisplayName: "Design Documents",
  description: "An architecture or design specification under docs/ that governs engine boundaries, workbench UX, or Umu-Godot WASM integration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentSlug: str(),
    wordCount: int(),
    hasAdrs: bool(),
    reviewStatus: str(),
    lastUpdatedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAppviewDeliversWasmArtifact = defineLink({
  apiName: "appviewDeliversWasmArtifact",
  one: {
    object: objAppviewPackage,
    metadata: {
      apiName: "wasmArtifacts",
      displayName: "wasmArtifacts",
      pluralDisplayName: "wasmArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmRuntimeArtifact,
    metadata: {
      apiName: "deliveringAppview",
      displayName: "deliveringAppview",
      pluralDisplayName: "deliveringAppview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppviewHostsSceneDefinition = defineLink({
  apiName: "appviewHostsSceneDefinition",
  one: {
    object: objAppviewPackage,
    metadata: {
      apiName: "sceneDefinitions",
      displayName: "sceneDefinitions",
      pluralDisplayName: "sceneDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSceneDefinition,
    metadata: {
      apiName: "hostingAppview",
      displayName: "hostingAppview",
      pluralDisplayName: "hostingAppview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotobaEntryBindsToSceneType = defineLink({
  apiName: "kotobaEntryBindsToSceneType",
  one: {
    object: objKotobaCatalogEntry,
    metadata: {
      apiName: "boundScenes",
      displayName: "boundScenes",
      pluralDisplayName: "boundScenes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSceneDefinition,
    metadata: {
      apiName: "bindingEntry",
      displayName: "bindingEntry",
      pluralDisplayName: "bindingEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkE2eSuiteVerifiesAppview = defineLink({
  apiName: "e2eSuiteVerifiesAppview",
  one: {
    object: objE2eVerificationSuite,
    metadata: {
      apiName: "verifiedAppviews",
      displayName: "verifiedAppviews",
      pluralDisplayName: "verifiedAppviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewPackage,
    metadata: {
      apiName: "verifyingSuite",
      displayName: "verifyingSuite",
      pluralDisplayName: "verifyingSuite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDesignDocGovernsAppviewArchitecture = defineLink({
  apiName: "designDocGovernsAppviewArchitecture",
  one: {
    object: objDesignDocument,
    metadata: {
      apiName: "governedAppviews",
      displayName: "governedAppviews",
      pluralDisplayName: "governedAppviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewPackage,
    metadata: {
      apiName: "governingDocument",
      displayName: "governingDocument",
      pluralDisplayName: "governingDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kamiAppviewShellToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kamiAppviewShellGovernedRecords",
      displayName: "kamiAppviewShellGovernedRecords",
      pluralDisplayName: "kamiAppviewShellGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewPackage,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kamiAppviewShellToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kamiAppviewShellDomainItems",
      displayName: "kamiAppviewShellDomainItems",
      pluralDisplayName: "kamiAppviewShellDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewPackage,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterAppviewPackage = defineCreateObjectAction({
  objectType: objAppviewPackage,
  apiName: "register-appview-package",
  displayName: "Register Appview Package",
  description: "Registers a new appview/etzhayyim-wasm-kami-* directory as a governed AppviewPackage, validating package.json and tsconfig.json presence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    packageSlug: reqStr(),
    hasWorkerDelivery: reqBool(),
    bundlesWasm: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteWasmArtifact = defineCreateObjectAction({
  objectType: objWasmRuntimeArtifact,
  apiName: "promote-wasm-artifact",
  displayName: "Promote WASM Artifact",
  description: "Promotes a compiled kami_web_bg.wasm binary to the approved artifact registry after digest verification and WebGPU capability check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactDigest: reqStr(),
    binarySizeBytes: reqInt(),
    hasWebGpuSupport: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateSceneDefinition = defineCreateObjectAction({
  objectType: objSceneDefinition,
  apiName: "validate-scene-definition",
  displayName: "Validate Scene Definition",
  description: "Runs JSON-LD schema validation and entity-reference integrity checks on a scene definition file before marking it as playable.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sceneSlug: reqStr(),
    sceneType: reqStr(),
    entityCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncKotobaCatalog = defineCreateObjectAction({
  objectType: objKotobaCatalogEntry,
  apiName: "sync-kotoba-catalog",
  displayName: "Sync Kotoba Catalog",
  description: "Synchronizes the @etzhayyim/kami-kotoba TypeScript catalog against the current OSDK ontology bindings, flagging stale or deprecated entries.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    conceptName: reqStr(),
    boundObjectTypeName: reqStr(),
    sdkDependencyVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveDesignDocument = defineCreateObjectAction({
  objectType: objDesignDocument,
  apiName: "approve-design-document",
  displayName: "Approve Design Document",
  description: "Transitions a design document from in-review to approved status, recording the approver and linking it to governed appview packages.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentSlug: reqStr(),
    wordCount: reqInt(),
    hasAdrs: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveE2eSuite = defineCreateObjectAction({
  objectType: objE2eVerificationSuite,
  apiName: "archive-e2e-suite",
  displayName: "Archive E2E Suite",
  description: "Archives an E2E verification suite when its target appview has been decommissioned, preserving screenshots and test history.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specFileName: reqStr(),
    testCount: reqInt(),
    hasVisualRegression: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
