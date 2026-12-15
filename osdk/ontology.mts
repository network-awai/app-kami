import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-kami under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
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
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSceneDefinition = defineObject({
  apiName: "SceneDefinition",
  displayName: "Scene Definition",
  pluralDisplayName: "Scene Definitions",
  description: "A JSON-LD scene graph definition (IslandScene family) that describes the visual layout and content of a KAMI game world.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sceneName: str(),
    sceneFamily: str(),
    nodeCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaCatalogEntry = defineObject({
  apiName: "KotobaCatalogEntry",
  displayName: "Kotoba Catalog Entry",
  pluralDisplayName: "Kotoba Catalog Entrys",
  description: "A TypeScript reference implementation entry in the @etzhayyim/kami-kotoba catalog that maps KAMI domain concepts to typed definitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conceptName: str(),
    sourceFile: str(),
    isTestCovered: bool(),
    reviewedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objE2EtestSuite = defineObject({
  apiName: "E2EtestSuite",
  displayName: "E2E Test Suite",
  pluralDisplayName: "E2E Test Suites",
  description: "A Playwright end-to-end test specification under e2e/tests that validates a KAMI appview or game flow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specFileName: str(),
    targetAppview: str(),
    hasVisualCheck: bool(),
    lastRunAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGameDeliveryArtifact = defineObject({
  apiName: "GameDeliveryArtifact",
  displayName: "Game Delivery Artifact",
  pluralDisplayName: "Game Delivery Artifacts",
  description: "A Godot Web Export artifact placed under games/ following the delivery convention documented in games/README.md.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gameName: str(),
    deliveryStatus: str(),
    artifactSizeBytes: int(),
    shippedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDesignDocument = defineObject({
  apiName: "DesignDocument",
  displayName: "Design Document",
  pluralDisplayName: "Design Documents",
  description: "A Markdown design document under docs/ that captures architectural or delivery design for the KAMI shell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    docTitle: str(),
    docPath: str(),
    isApproved: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAppviewContainsScene = defineLink({
  apiName: "appviewContainsScene",
  one: {
    object: objAppviewPackage,
    metadata: {
      apiName: "containedScenes",
      displayName: "containedScenes",
      pluralDisplayName: "containedScenes",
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

export const linkE2eSuiteTargetsAppview = defineLink({
  apiName: "e2eSuiteTargetsAppview",
  one: {
    object: objE2EtestSuite,
    metadata: {
      apiName: "targetedAppviews",
      displayName: "targetedAppviews",
      pluralDisplayName: "targetedAppviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewPackage,
    metadata: {
      apiName: "coveringSuites",
      displayName: "coveringSuites",
      pluralDisplayName: "coveringSuites",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotobaEntryDescribesConcept = defineLink({
  apiName: "kotobaEntryDescribesConcept",
  one: {
    object: objKotobaCatalogEntry,
    metadata: {
      apiName: "describedScenes",
      displayName: "describedScenes",
      pluralDisplayName: "describedScenes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSceneDefinition,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDesignDocGovernsAppview = defineLink({
  apiName: "designDocGovernsAppview",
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
      apiName: "governingDocs",
      displayName: "governingDocs",
      pluralDisplayName: "governingDocs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGameArtifactDeliveredViaAppview = defineLink({
  apiName: "gameArtifactDeliveredViaAppview",
  one: {
    object: objGameDeliveryArtifact,
    metadata: {
      apiName: "deliveryAppviews",
      displayName: "deliveryAppviews",
      pluralDisplayName: "deliveryAppviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewPackage,
    metadata: {
      apiName: "deliveredArtifacts",
      displayName: "deliveredArtifacts",
      pluralDisplayName: "deliveredArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterAppviewPackage = defineCreateObjectAction({
  objectType: objAppviewPackage,
  apiName: "register-appview-package",
  displayName: "Register Appview Package",
  description: "Registers a new appview package directory under appview/ into the ontology with its delivery and WASM bundling metadata.",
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

export const actionPromoteSceneDefinition = defineCreateObjectAction({
  objectType: objSceneDefinition,
  apiName: "promote-scene-definition",
  displayName: "Promote Scene Definition",
  description: "Promotes a scene definition from draft to active status, making it available for appview rendering.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sceneName: reqStr(),
    sceneFamily: reqStr(),
    nodeCount: reqInt(),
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
  description: "Marks a design document as approved after review, unblocking dependent appview work.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    docTitle: reqStr(),
    docPath: reqStr(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionShipGameArtifact = defineCreateObjectAction({
  objectType: objGameDeliveryArtifact,
  apiName: "ship-game-artifact",
  displayName: "Ship Game Artifact",
  description: "Transitions a game delivery artifact to shipped status and records the delivery timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gameName: reqStr(),
    deliveryStatus: reqStr(),
    artifactSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunE2eSuite = defineCreateObjectAction({
  objectType: objE2EtestSuite,
  apiName: "run-e2e-suite",
  displayName: "Run E2E Suite",
  description: "Triggers execution of a Playwright E2E test suite against the target appview and records the run timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specFileName: reqStr(),
    targetAppview: reqStr(),
    hasVisualCheck: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
