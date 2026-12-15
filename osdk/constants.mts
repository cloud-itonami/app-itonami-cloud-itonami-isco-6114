export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-6114" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-611-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mixedcropgrowingoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco6114" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mixed Crop Growing Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for independent smallholder mixed-crop growing operations where a field robot performs sowing, weeding and harvest-support under a governor-gated actor, with the grower retaining their own op" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mixed-crop-growing-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CropPlot": "entityId",
  "CropVariety": "entityId",
  "FieldRobot": "entityId",
  "GovernorPolicy": "entityId",
  "HarvestRecord": "entityId",
  "OperatorSession": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-crop-plot": {
    "objectType": "CropPlot",
    "primaryKey": "entityId"
  },
  "dispatch-robot-task": {
    "objectType": "FieldRobot",
    "primaryKey": "entityId"
  },
  "approve-high-risk-action": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "log-harvest-event": {
    "objectType": "HarvestRecord",
    "primaryKey": "entityId"
  },
  "initiate-operator-session": {
    "objectType": "OperatorSession",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
