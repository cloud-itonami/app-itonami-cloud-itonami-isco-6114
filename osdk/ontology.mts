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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-6114 under ADR-2608130100 and ADR-0093.",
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

export const objCropPlot = defineObject({
  apiName: "CropPlot",
  displayName: "Crop Plot",
  pluralDisplayName: "Crop Plots",
  description: "A physical field plot managed by the grower, containing one or more crop varieties with associated soil and yield data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    plotName: str(),
    areaHectares: dbl(),
    soilType: str(),
    lastSoilTestDate: ts(),
    irrigationAvailable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCropVariety = defineObject({
  apiName: "CropVariety",
  displayName: "Crop Variety",
  pluralDisplayName: "Crop Varietys",
  description: "A specific crop variety planted within a plot, carrying agronomic and market attributes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    varietyName: str(),
    growthCycleDays: int(),
    plantingDensityPerHectare: int(),
    expectedYieldTonnesPerHectare: dbl(),
    marketPricePerTonne: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldRobot = defineObject({
  apiName: "FieldRobot",
  displayName: "Field Robot",
  pluralDisplayName: "Field Robots",
  description: "An autonomous or semi-autonomous field robot that performs sowing, weeding and harvest-support tasks across crop plots.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotModel: str(),
    batteryLevelPercent: int(),
    lastMaintenanceDate: ts(),
    operationalStatus: str(),
    telemetryEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy rule within the Mixed Crop Governor that gates robot actions based on risk level, proximity to people, or environmental sensitivity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    riskLevel: str(),
    requiresHumanSignoff: bool(),
    geofenceRadiusMeters: int(),
    lastModifiedDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHarvestRecord = defineObject({
  apiName: "HarvestRecord",
  displayName: "Harvest Record",
  pluralDisplayName: "Harvest Records",
  description: "An immutable ledger entry recording a harvest event, including yield, quality grade, and destination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    harvestDate: ts(),
    yieldTonnes: dbl(),
    qualityGrade: str(),
    destinationMarket: str(),
    auditLedgerHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorSession = defineObject({
  apiName: "OperatorSession",
  displayName: "Operator Session",
  pluralDisplayName: "Operator Sessions",
  description: "A session record for the grower-operator interacting with the system, tracking approvals, overrides, and console activity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    sessionStart: ts(),
    approvalsGranted: int(),
    approvalsDenied: int(),
    sessionActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPlotContainsVariety = defineLink({
  apiName: "plotContainsVariety",
  one: {
    object: objCropPlot,
    metadata: {
      apiName: "varietyRecords",
      displayName: "varietyRecords",
      pluralDisplayName: "varietyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCropVariety,
    metadata: {
      apiName: "parentPlot",
      displayName: "parentPlot",
      pluralDisplayName: "parentPlot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotOperatesOnPlot = defineLink({
  apiName: "robotOperatesOnPlot",
  one: {
    object: objFieldRobot,
    metadata: {
      apiName: "assignedPlots",
      displayName: "assignedPlots",
      pluralDisplayName: "assignedPlots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCropPlot,
    metadata: {
      apiName: "operatingRobot",
      displayName: "operatingRobot",
      pluralDisplayName: "operatingRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyGatesRobot = defineLink({
  apiName: "governorPolicyGatesRobot",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "gatedRobots",
      displayName: "gatedRobots",
      pluralDisplayName: "gatedRobots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldRobot,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHarvestFromPlot = defineLink({
  apiName: "harvestFromPlot",
  one: {
    object: objHarvestRecord,
    metadata: {
      apiName: "harvestRecords",
      displayName: "harvestRecords",
      pluralDisplayName: "harvestRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCropPlot,
    metadata: {
      apiName: "sourcePlot",
      displayName: "sourcePlot",
      pluralDisplayName: "sourcePlot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorSessionApprovesHarvest = defineLink({
  apiName: "operatorSessionApprovesHarvest",
  one: {
    object: objOperatorSession,
    metadata: {
      apiName: "approvedHarvests",
      displayName: "approvedHarvests",
      pluralDisplayName: "approvedHarvests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarvestRecord,
    metadata: {
      apiName: "approvingSession",
      displayName: "approvingSession",
      pluralDisplayName: "approvingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCropPlot = defineCreateObjectAction({
  objectType: objCropPlot,
  apiName: "register-crop-plot",
  displayName: "Register Crop Plot",
  description: "Register a new field plot with soil data, area measurement, and irrigation status into the grower's operating record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    plotName: reqStr(),
    areaHectares: reqDbl(),
    soilType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRobotTask = defineCreateObjectAction({
  objectType: objFieldRobot,
  apiName: "dispatch-robot-task",
  displayName: "Dispatch Robot Task",
  description: "Assign a sowing, weeding, or harvest-support task to a field robot, subject to governor policy gating.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotModel: reqStr(),
    batteryLevelPercent: reqInt(),
    lastMaintenanceDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveHighRiskAction = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "approve-high-risk-action",
  displayName: "Approve High-Risk Action",
  description: "Grant human sign-off for a high or safety-critical robot action gated by the governor policy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    riskLevel: reqStr(),
    requiresHumanSignoff: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogHarvestEvent = defineCreateObjectAction({
  objectType: objHarvestRecord,
  apiName: "log-harvest-event",
  displayName: "Log Harvest Event",
  description: "Record a harvest event with yield, quality grade, and destination, writing to the immutable audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    harvestDate: reqTs(),
    yieldTonnes: reqDbl(),
    qualityGrade: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateOperatorSession = defineCreateObjectAction({
  objectType: objOperatorSession,
  apiName: "initiate-operator-session",
  displayName: "Initiate Operator Session",
  description: "Open a new operator session for the grower to review pending approvals, monitor robot telemetry, and manage plots.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    sessionStart: reqTs(),
    approvalsGranted: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
