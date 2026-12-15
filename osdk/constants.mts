export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hayari" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hayari-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hayaritrendobservatory" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHayari" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hayari Trend Observatory" as const;
export const ONTOLOGY_SUMMARY = "Ontology for observing which works capture a country's public attention and tracing their origin country, release era, and domain classification." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hayari-trend-observatory-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HayariWork": "entityId",
  "HayariCountry": "entityId",
  "HayariAttentionEvent": "entityId",
  "HayariPersonRole": "entityId",
  "HayariKindDefinition": "entityId",
  "HayariRegionDefinition": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-hayari-work": {
    "objectType": "HayariWork",
    "primaryKey": "entityId"
  },
  "record-attention-event": {
    "objectType": "HayariAttentionEvent",
    "primaryKey": "entityId"
  },
  "update-work-verification": {
    "objectType": "HayariWork",
    "primaryKey": "entityId"
  },
  "assign-person-role": {
    "objectType": "HayariPersonRole",
    "primaryKey": "entityId"
  },
  "refresh-kind-definitions": {
    "objectType": "HayariKindDefinition",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
