export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-bih" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bihmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Bih" as const;
export const ONTOLOGY_DISPLAY_NAME = "BIH Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Bosnia and Herzegovina public-sector market-entry, procurement compliance, statute governance, and regional-culture catalog management." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/bih-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryProcedure": "procedureId",
  "ProcurementRegulation": "regulationId",
  "StatuteProvision": "provisionId",
  "RegionalCultureItem": "cultureItemId",
  "ComplianceGovernor": "governorId",
  "MarketEntryPhase": "phaseId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-procedure": {
    "objectType": "MarketEntryProcedure",
    "primaryKey": "procedureId"
  },
  "complete-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  },
  "validate-procurement-regulation": {
    "objectType": "ProcurementRegulation",
    "primaryKey": "regulationId"
  },
  "catalog-regional-culture-item": {
    "objectType": "RegionalCultureItem",
    "primaryKey": "cultureItemId"
  },
  "activate-compliance-governor": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "governorId"
  },
  "archive-statute-provision": {
    "objectType": "StatuteProvision",
    "primaryKey": "provisionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
