export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-cofog-06.3" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-cofog-06-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.waterinfrastructureleakdetection" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiCofog063" as const;
export const ONTOLOGY_DISPLAY_NAME = "Water Infrastructure Leak-Detection Survey Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for COFOG 06.3 water-supply leak-detection surveys, modeling pipe-crawler robotics operations, acoustic telemetry, governor-gated verdicts, and repair recommendations under an append" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/water-infrastructure-leak-detection-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PipeNetworkSegment": "entityId",
  "LeakSurveyRecord": "entityId",
  "RepairRecommendation": "entityId",
  "AcousticTelemetryReading": "entityId",
  "GovernorVerdict": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-pipe-condition": {
    "objectType": "PipeNetworkSegment",
    "primaryKey": "entityId"
  },
  "initiate-leak-survey": {
    "objectType": "LeakSurveyRecord",
    "primaryKey": "entityId"
  },
  "schedule-repair-recommendation": {
    "objectType": "RepairRecommendation",
    "primaryKey": "entityId"
  },
  "escalate-critical-leak": {
    "objectType": "LeakSurveyRecord",
    "primaryKey": "entityId"
  },
  "approve-governor-verdict": {
    "objectType": "GovernorVerdict",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
