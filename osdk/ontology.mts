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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-bih under ADR-2608130100 and ADR-0093.",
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

export const objMarketEntryProcedure = defineObject({
  apiName: "MarketEntryProcedure",
  displayName: "Market Entry Procedure",
  pluralDisplayName: "Market Entry Procedures",
  description: "A formal procedure for entering the BiH market, covering registration, licensing, and tax obligations.",
  primaryKeyPropertyApiName: "procedureId",
  titlePropertyApiName: "procedureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    procedureId: str(),
    procedureName: str(),
    phaseCount: int(),
    estimatedDurationDays: int(),
    isActive: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegulation = defineObject({
  apiName: "ProcurementRegulation",
  displayName: "Procurement Regulation",
  pluralDisplayName: "Procurement Regulations",
  description: "A regulation governing public procurement under the Public Procurement Agency of BiH e-procurement portal.",
  primaryKeyPropertyApiName: "regulationId",
  titlePropertyApiName: "regulationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    regulationId: str(),
    regulationTitle: str(),
    thresholdValue: dbl(),
    isMandatory: bool(),
    effectiveDate: ts(),
    sourceUrl: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A specific legal provision from BiH statute catalogs governing market-entry or compliance obligations.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    provisionText: str(),
    chapterNumber: int(),
    articleNumber: int(),
    isBinding: bool(),
    retrievedAt: ts(),
    regulationId: str(),
    procedureId: str(),
    cultureItemId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegionalCultureItem = defineObject({
  apiName: "RegionalCultureItem",
  displayName: "Regional Culture Item",
  pluralDisplayName: "Regional Culture Items",
  description: "An entry in the country-level regional-culture catalog for Bosnia and Herzegovina (dishes, crafts, festivals, heritage sites).",
  primaryKeyPropertyApiName: "cultureItemId",
  titlePropertyApiName: "cultureItemId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cultureItemId: str(),
    itemName: str(),
    category: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    hasSpecBasis: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "The governor actor responsible for enforcing market-entry compliance rules and phase transitions.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorName: str(),
    enforcedPhaseCount: int(),
    isOperational: bool(),
    lastHeartbeat: ts(),
    contractVersion: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market Entry Phase",
  pluralDisplayName: "Market Entry Phases",
  description: "A discrete phase within a market-entry procedure, tracked through the phase state machine.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isCompleted: bool(),
    completedAt: ts(),
    requiredDocuments: str(),
    procedureId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProcedureContainsPhase = defineLink({
  apiName: "procedureContainsPhase",
  one: {
    object: objMarketEntryProcedure,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "parentProcedure",
      displayName: "parentProcedure",
      pluralDisplayName: "parentProcedure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "procedureId",
});

export const linkPhaseGovernedBy = defineLink({
  apiName: "phaseGovernedBy",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "governors",
      displayName: "governors",
      pluralDisplayName: "governors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "governedPhases",
      displayName: "governedPhases",
      pluralDisplayName: "governedPhases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkRegulationEnforcesProvision = defineLink({
  apiName: "regulationEnforcesProvision",
  one: {
    object: objProcurementRegulation,
    metadata: {
      apiName: "enforcedProvisions",
      displayName: "enforcedProvisions",
      pluralDisplayName: "enforcedProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "enforcingRegulation",
      displayName: "enforcingRegulation",
      pluralDisplayName: "enforcingRegulation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "regulationId",
});

export const linkProcedureReferencesProvision = defineLink({
  apiName: "procedureReferencesProvision",
  one: {
    object: objMarketEntryProcedure,
    metadata: {
      apiName: "referencedProvisions",
      displayName: "referencedProvisions",
      pluralDisplayName: "referencedProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "referencingProcedures",
      displayName: "referencingProcedures",
      pluralDisplayName: "referencingProcedures",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "procedureId",
});

export const linkCultureItemCitesProvision = defineLink({
  apiName: "cultureItemCitesProvision",
  one: {
    object: objRegionalCultureItem,
    metadata: {
      apiName: "citedProvisions",
      displayName: "citedProvisions",
      pluralDisplayName: "citedProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "citingCultureItems",
      displayName: "citingCultureItems",
      pluralDisplayName: "citingCultureItems",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cultureItemId",
});

export const actionRegisterMarketEntryProcedure = defineCreateObjectAction({
  objectType: objMarketEntryProcedure,
  apiName: "register-market-entry-procedure",
  displayName: "Register Market Entry Procedure",
  description: "Create a new market-entry procedure record with initial phase definitions.",
  status: "active",
  parameterConfiguration: {
    procedureId: reqStr(),
    procedureName: reqStr(),
    phaseCount: reqInt(),
    estimatedDurationDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "complete-market-entry-phase",
  displayName: "Complete Market Entry Phase",
  description: "Mark a phase as completed and advance the procedure to the next phase.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateProcurementRegulation = defineCreateObjectAction({
  objectType: objProcurementRegulation,
  apiName: "validate-procurement-regulation",
  displayName: "Validate Procurement Regulation",
  description: "Validate a procurement regulation against its cited source and threshold values.",
  status: "active",
  parameterConfiguration: {
    regulationId: reqStr(),
    regulationTitle: reqStr(),
    thresholdValue: reqDbl(),
    isMandatory: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCatalogRegionalCultureItem = defineCreateObjectAction({
  objectType: objRegionalCultureItem,
  apiName: "catalog-regional-culture-item",
  displayName: "Catalog Regional Culture Item",
  description: "Add a new regional-culture catalog entry with provenance citation.",
  status: "active",
  parameterConfiguration: {
    cultureItemId: reqStr(),
    itemName: reqStr(),
    category: reqStr(),
    sourceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateComplianceGovernor = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "activate-compliance-governor",
  displayName: "Activate Compliance Governor",
  description: "Activate or re-activate a compliance governor actor for phase enforcement.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governorName: reqStr(),
    enforcedPhaseCount: reqInt(),
    isOperational: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveStatuteProvision = defineCreateObjectAction({
  objectType: objStatuteProvision,
  apiName: "archive-statute-provision",
  displayName: "Archive Statute Provision",
  description: "Mark a statute provision as no longer binding or superseded.",
  status: "active",
  parameterConfiguration: {
    provisionId: reqStr(),
    provisionText: reqStr(),
    chapterNumber: reqInt(),
    articleNumber: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
