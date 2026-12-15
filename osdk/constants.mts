export const REPO_FULL_NAME = "network-awai/app-kami" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-kami-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.kamiappviewshell" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppKami" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kami Application Shell Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the KAMI application shell covering appview packages, scene definitions, Kotoba catalog entries, E2E test suites, and game delivery artifacts." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kami-appview-shell-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AppviewPackage": "entityId",
  "SceneDefinition": "entityId",
  "KotobaCatalogEntry": "entityId",
  "E2EtestSuite": "entityId",
  "GameDeliveryArtifact": "entityId",
  "DesignDocument": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-appview-package": {
    "objectType": "AppviewPackage",
    "primaryKey": "entityId"
  },
  "promote-scene-definition": {
    "objectType": "SceneDefinition",
    "primaryKey": "entityId"
  },
  "approve-design-document": {
    "objectType": "DesignDocument",
    "primaryKey": "entityId"
  },
  "ship-game-artifact": {
    "objectType": "GameDeliveryArtifact",
    "primaryKey": "entityId"
  },
  "run-e2e-suite": {
    "objectType": "E2EtestSuite",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
