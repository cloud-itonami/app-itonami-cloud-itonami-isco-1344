export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1344" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-134-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.welfareadminisco1344" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1344" as const;
export const ONTOLOGY_DISPLAY_NAME = "Social Welfare Manager Administration Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for administrative operations of ISCO-08 1344 Social Welfare Managers, covering staffing rosters, program delivery logs, correspondence, and safety concern flagging without enc" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/welfare-admin-isco-1344-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StaffingRoster": "rosterId",
  "ProgramDeliveryLog": "logId",
  "CorrespondenceDraft": "draftId",
  "SafetyConcernFlag": "flagId",
  "GovernorApprovalRecord": "approvalId",
  "WelfareActorSession": "sessionId"
} as const;
export const ACTION_BINDINGS = {
  "publish-staffing-roster": {
    "objectType": "StaffingRoster",
    "primaryKey": "rosterId"
  },
  "log-program-delivery": {
    "objectType": "ProgramDeliveryLog",
    "primaryKey": "logId"
  },
  "draft-correspondence": {
    "objectType": "CorrespondenceDraft",
    "primaryKey": "draftId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "flagId"
  },
  "acknowledge-concern-flag": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "flagId"
  },
  "close-actor-session": {
    "objectType": "WelfareActorSession",
    "primaryKey": "sessionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
