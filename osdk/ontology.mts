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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1344 under ADR-2608130100 and ADR-0093.",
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

export const objStaffingRoster = defineObject({
  apiName: "StaffingRoster",
  displayName: "Staffing Roster",
  pluralDisplayName: "Staffing Rosters",
  description: "A scheduling roster for welfare agency staff, managed by the administrative actor under governor approval.",
  primaryKeyPropertyApiName: "rosterId",
  titlePropertyApiName: "rosterId",
  implementsInterfaces: interfaceMapping,
  properties: {
    rosterId: str(),
    agencyName: str(),
    coveragePeriodStart: ts(),
    coveragePeriodEnd: ts(),
    totalShifts: int(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProgramDeliveryLog = defineObject({
  apiName: "ProgramDeliveryLog",
  displayName: "Program Delivery Log",
  pluralDisplayName: "Program Delivery Logs",
  description: "A record of service delivery data for welfare programs, logged by the administrative actor.",
  primaryKeyPropertyApiName: "logId",
  titlePropertyApiName: "logId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logId: str(),
    programCode: str(),
    serviceDate: ts(),
    participantCount: int(),
    deliveryNotes: str(),
    isVerified: bool(),
    rosterId: str(),
    draftId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorrespondenceDraft = defineObject({
  apiName: "CorrespondenceDraft",
  displayName: "Correspondence Draft",
  pluralDisplayName: "Correspondence Drafts",
  description: "An internal or inter-agency communication draft produced by the administrative actor for human review.",
  primaryKeyPropertyApiName: "draftId",
  titlePropertyApiName: "draftId",
  implementsInterfaces: interfaceMapping,
  properties: {
    draftId: str(),
    subjectLine: str(),
    recipientAgency: str(),
    draftBody: str(),
    isSent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcernFlag = defineObject({
  apiName: "SafetyConcernFlag",
  displayName: "Safety Concern Flag",
  pluralDisplayName: "Safety Concern Flags",
  description: "A flag raised by the administrative actor to surface a potential safety concern for caseworker review. Does not constitute a case decision.",
  primaryKeyPropertyApiName: "flagId",
  titlePropertyApiName: "flagId",
  implementsInterfaces: interfaceMapping,
  properties: {
    flagId: str(),
    concernType: str(),
    severityLevel: int(),
    flaggedAt: ts(),
    flaggingActorId: str(),
    isAcknowledged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorApprovalRecord = defineObject({
  apiName: "GovernorApprovalRecord",
  displayName: "Governor Approval Record",
  pluralDisplayName: "Governor Approval Records",
  description: "An immutable audit record of governor decisions on administrative actions within the welfare system.",
  primaryKeyPropertyApiName: "approvalId",
  titlePropertyApiName: "approvalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    approvalId: str(),
    actionType: str(),
    decision: str(),
    decidedAt: ts(),
    rationale: str(),
    governorId: str(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWelfareActorSession = defineObject({
  apiName: "WelfareActorSession",
  displayName: "Welfare Actor Session",
  pluralDisplayName: "Welfare Actor Sessions",
  description: "A session record for the administrative welfare actor, tracking its operational state and governance compliance.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    actorIdentity: str(),
    startedAt: ts(),
    endedAt: ts(),
    governanceCompliant: bool(),
    actionCount: int(),
    flagId: str(),
    approvalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRosterContainsShift = defineLink({
  apiName: "rosterContainsShift",
  one: {
    object: objStaffingRoster,
    metadata: {
      apiName: "shiftLogs",
      displayName: "shiftLogs",
      pluralDisplayName: "shiftLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProgramDeliveryLog,
    metadata: {
      apiName: "roster",
      displayName: "roster",
      pluralDisplayName: "roster",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "rosterId",
});

export const linkConcernFlaggedBySession = defineLink({
  apiName: "concernFlaggedBySession",
  one: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "sessionFlags",
      displayName: "sessionFlags",
      pluralDisplayName: "sessionFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWelfareActorSession,
    metadata: {
      apiName: "flaggingSession",
      displayName: "flaggingSession",
      pluralDisplayName: "flaggingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "flagId",
});

export const linkApprovalGatesAction = defineLink({
  apiName: "approvalGatesAction",
  one: {
    object: objGovernorApprovalRecord,
    metadata: {
      apiName: "gatedSessions",
      displayName: "gatedSessions",
      pluralDisplayName: "gatedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWelfareActorSession,
    metadata: {
      apiName: "approvalRecord",
      displayName: "approvalRecord",
      pluralDisplayName: "approvalRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "approvalId",
});

export const linkDraftReferencesProgram = defineLink({
  apiName: "draftReferencesProgram",
  one: {
    object: objCorrespondenceDraft,
    metadata: {
      apiName: "referencedLogs",
      displayName: "referencedLogs",
      pluralDisplayName: "referencedLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProgramDeliveryLog,
    metadata: {
      apiName: "draft",
      displayName: "draft",
      pluralDisplayName: "draft",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "draftId",
});

export const linkSessionExecutedApproval = defineLink({
  apiName: "sessionExecutedApproval",
  one: {
    object: objWelfareActorSession,
    metadata: {
      apiName: "approvalRecords",
      displayName: "approvalRecords",
      pluralDisplayName: "approvalRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorApprovalRecord,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const actionPublishStaffingRoster = defineCreateObjectAction({
  objectType: objStaffingRoster,
  apiName: "publish-staffing-roster",
  displayName: "Publish Staffing Roster",
  description: "Publishes a staffing roster for a given coverage period, requiring governor approval before activation.",
  status: "active",
  parameterConfiguration: {
    rosterId: reqStr(),
    agencyName: reqStr(),
    coveragePeriodStart: reqTs(),
    coveragePeriodEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogProgramDelivery = defineCreateObjectAction({
  objectType: objProgramDeliveryLog,
  apiName: "log-program-delivery",
  displayName: "Log Program Delivery",
  description: "Records a service delivery event with participant count and delivery notes for audit trail purposes.",
  status: "active",
  parameterConfiguration: {
    logId: reqStr(),
    programCode: reqStr(),
    serviceDate: reqTs(),
    participantCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftCorrespondence = defineCreateObjectAction({
  objectType: objCorrespondenceDraft,
  apiName: "draft-correspondence",
  displayName: "Draft Correspondence",
  description: "Creates an internal or inter-agency correspondence draft for human review before sending.",
  status: "active",
  parameterConfiguration: {
    draftId: reqStr(),
    subjectLine: reqStr(),
    recipientAgency: reqStr(),
    draftBody: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Raises a safety concern flag with severity rating for caseworker review. Does not make any case decision.",
  status: "active",
  parameterConfiguration: {
    flagId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    flaggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcknowledgeConcernFlag = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "acknowledge-concern-flag",
  displayName: "Acknowledge Concern Flag",
  description: "Marks a safety concern flag as acknowledged by a human caseworker, closing the administrative loop.",
  status: "active",
  parameterConfiguration: {
    flagId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    flaggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseActorSession = defineCreateObjectAction({
  objectType: objWelfareActorSession,
  apiName: "close-actor-session",
  displayName: "Close Actor Session",
  description: "Terminates an active welfare actor session and records the governance compliance summary.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    actorIdentity: reqStr(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
