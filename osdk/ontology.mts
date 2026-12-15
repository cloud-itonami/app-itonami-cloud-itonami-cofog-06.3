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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-cofog-06.3 under ADR-2608130100 and ADR-0093.",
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

export const objPipeNetworkSegment = defineObject({
  apiName: "PipeNetworkSegment",
  displayName: "Pipe Network Segment",
  pluralDisplayName: "Pipe Network Segments",
  description: "A discrete segment of municipal water distribution infrastructure under survey scope, identified by asset tag and geographic coordinates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetTag: str(),
    pipeDiameterMm: int(),
    installYear: int(),
    materialType: str(),
    lastSurveyDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLeakSurveyRecord = defineObject({
  apiName: "LeakSurveyRecord",
  displayName: "Leak Survey Record",
  pluralDisplayName: "Leak Survey Records",
  description: "An append-only record of a single pipe-crawler acoustic leak-detection survey run, carrying measured readings and a governor-gated verdict.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surveyStatus: str(),
    verdict: str(),
    acousticDb: dbl(),
    flowRateLpm: dbl(),
    surveyTimestamp: ts(),
    governorApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairRecommendation = defineObject({
  apiName: "RepairRecommendation",
  displayName: "Repair Recommendation",
  pluralDisplayName: "Repair Recommendations",
  description: "A propose-only recommendation for pipe repair or replacement generated after a confirmed leak verdict, requiring human approval before execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    severityLevel: str(),
    estimatedCostUsd: dbl(),
    recommendedMethod: str(),
    approvalStatus: str(),
    createdTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAcousticTelemetryReading = defineObject({
  apiName: "AcousticTelemetryReading",
  displayName: "Acoustic Telemetry Reading",
  pluralDisplayName: "Acoustic Telemetry Readings",
  description: "A single sensor-grounded acoustic measurement captured by the pipe-crawler robot during a survey run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sensorId: str(),
    readingDb: dbl(),
    frequencyHz: int(),
    readingTimestamp: ts(),
    sensorCalibrated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorVerdict = defineObject({
  apiName: "GovernorVerdict",
  displayName: "Governor Verdict",
  pluralDisplayName: "Governor Verdicts",
  description: "The Water Infrastructure Governor's gated decision on a survey verdict, enforcing propose-only effects and dual-metric evidence requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decision: str(),
    evidenceMetricsMet: bool(),
    invariantsChecked: int(),
    decisionTimestamp: ts(),
    humanApprovalRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only entry in the survey audit trail, recording state transitions and operator actions for full traceability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    previousState: str(),
    newState: str(),
    entryTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSegmentHasSurvey = defineLink({
  apiName: "segmentHasSurvey",
  one: {
    object: objPipeNetworkSegment,
    metadata: {
      apiName: "surveyRecords",
      displayName: "surveyRecords",
      pluralDisplayName: "surveyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLeakSurveyRecord,
    metadata: {
      apiName: "pipeSegment",
      displayName: "pipeSegment",
      pluralDisplayName: "pipeSegment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSurveyProducedRecommendation = defineLink({
  apiName: "surveyProducedRecommendation",
  one: {
    object: objLeakSurveyRecord,
    metadata: {
      apiName: "repairRecommendations",
      displayName: "repairRecommendations",
      pluralDisplayName: "repairRecommendations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairRecommendation,
    metadata: {
      apiName: "sourceSurvey",
      displayName: "sourceSurvey",
      pluralDisplayName: "sourceSurvey",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSurveyCapturedReading = defineLink({
  apiName: "surveyCapturedReading",
  one: {
    object: objLeakSurveyRecord,
    metadata: {
      apiName: "telemetryReadings",
      displayName: "telemetryReadings",
      pluralDisplayName: "telemetryReadings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAcousticTelemetryReading,
    metadata: {
      apiName: "sourceSurvey",
      displayName: "sourceSurvey",
      pluralDisplayName: "sourceSurvey",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSurveyReceivedVerdict = defineLink({
  apiName: "surveyReceivedVerdict",
  one: {
    object: objLeakSurveyRecord,
    metadata: {
      apiName: "governorVerdicts",
      displayName: "governorVerdicts",
      pluralDisplayName: "governorVerdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorVerdict,
    metadata: {
      apiName: "sourceSurvey",
      displayName: "sourceSurvey",
      pluralDisplayName: "sourceSurvey",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActionRecordedInLedger = defineLink({
  apiName: "actionRecordedInLedger",
  one: {
    object: objLeakSurveyRecord,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceSurvey",
      displayName: "sourceSurvey",
      pluralDisplayName: "sourceSurvey",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogPipeCondition = defineCreateObjectAction({
  objectType: objPipeNetworkSegment,
  apiName: "log-pipe-condition",
  displayName: "Log Pipe Condition",
  description: "Record a new pipe condition observation on a network segment, updating lastSurveyDate and material assessment fields.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetTag: reqStr(),
    pipeDiameterMm: reqInt(),
    installYear: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateLeakSurvey = defineCreateObjectAction({
  objectType: objLeakSurveyRecord,
  apiName: "initiate-leak-survey",
  displayName: "Initiate Leak Survey",
  description: "Create a new survey record in INTAKE state for a given pipe segment, triggering the langgraph StateGraph pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surveyStatus: reqStr(),
    verdict: reqStr(),
    acousticDb: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleRepairRecommendation = defineCreateObjectAction({
  objectType: objRepairRecommendation,
  apiName: "schedule-repair-recommendation",
  displayName: "Schedule Repair Recommendation",
  description: "Generate a propose-only repair recommendation linked to a confirmed leak survey, pending human approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    severityLevel: reqStr(),
    estimatedCostUsd: reqDbl(),
    recommendedMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateCriticalLeak = defineCreateObjectAction({
  objectType: objLeakSurveyRecord,
  apiName: "escalate-critical-leak",
  displayName: "Escalate Critical Leak",
  description: "Flag a survey record for immediate escalation when acoustic and flow readings both exceed critical thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surveyStatus: reqStr(),
    verdict: reqStr(),
    acousticDb: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorVerdict = defineCreateObjectAction({
  objectType: objGovernorVerdict,
  apiName: "approve-governor-verdict",
  displayName: "Approve Governor Verdict",
  description: "Record human operator approval of a governor verdict, enabling the COMMIT state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decision: reqStr(),
    evidenceMetricsMet: reqBool(),
    invariantsChecked: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Append an immutable entry to the audit ledger capturing a state transition or operator action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    previousState: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
