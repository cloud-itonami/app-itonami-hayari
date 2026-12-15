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
  description: "Common governed interface for cloud-itonami/app-itonami-hayari under ADR-2608130100 and ADR-0093.",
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

export const objHayariWork = defineObject({
  apiName: "HayariWork",
  displayName: "Work",
  pluralDisplayName: "Works",
  description: "A creative or notable work (anime, film, manga, game, scientific paper, etc.) tracked by the observatory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    kindLabel: str(),
    genreLabel: str(),
    domainRollup: str(),
    releaseYear: int(),
    releaseDecade: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHayariCountry = defineObject({
  apiName: "HayariCountry",
  displayName: "Country",
  pluralDisplayName: "Countrys",
  description: "A country observed by the observatory, mapped to UN M49 regions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    countryCode: str(),
    countryName: str(),
    m49Region: str(),
    m49SubRegion: str(),
    populationEstimate: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHayariAttentionEvent = defineObject({
  apiName: "HayariAttentionEvent",
  displayName: "Attention Event",
  pluralDisplayName: "Attention Events",
  description: "A measured attention signal for a work in a country at a point in time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pageviewCount: int(),
    observationDate: ts(),
    sourceDataset: str(),
    isTrending: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHayariPersonRole = defineObject({
  apiName: "HayariPersonRole",
  displayName: "Person Role",
  pluralDisplayName: "Person Roles",
  description: "A person's professional role associated with a work (actor, seiyū, tarento, etc.).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    personName: str(),
    occupationLabel: str(),
    primaryLanguage: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHayariKindDefinition = defineObject({
  apiName: "HayariKindDefinition",
  displayName: "Kind Definition",
  pluralDisplayName: "Kind Definitions",
  description: "A classification kind from data/kinds.edn used to categorize works.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    kindLabel: str(),
    domainRollup: str(),
    sortOrder: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHayariRegionDefinition = defineObject({
  apiName: "HayariRegionDefinition",
  displayName: "Region Definition",
  pluralDisplayName: "Region Definitions",
  description: "A UN M49 region or sub-region definition from data/m49-regions.edn.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regionLabel: str(),
    regionLevel: str(),
    parentRegionId: str(),
    sortOrder: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkOriginCountry = defineLink({
  apiName: "workOriginCountry",
  one: {
    object: objHayariWork,
    metadata: {
      apiName: "originCountry",
      displayName: "originCountry",
      pluralDisplayName: "originCountry",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHayariCountry,
    metadata: {
      apiName: "worksFromCountry",
      displayName: "worksFromCountry",
      pluralDisplayName: "worksFromCountry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkAttentionEvent = defineLink({
  apiName: "workAttentionEvent",
  one: {
    object: objHayariWork,
    metadata: {
      apiName: "work",
      displayName: "work",
      pluralDisplayName: "work",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHayariAttentionEvent,
    metadata: {
      apiName: "attentionEvents",
      displayName: "attentionEvents",
      pluralDisplayName: "attentionEvents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkPersonRole = defineLink({
  apiName: "workPersonRole",
  one: {
    object: objHayariWork,
    metadata: {
      apiName: "workViaWorkPersonRole",
      displayName: "workViaWorkPersonRole",
      pluralDisplayName: "workViaWorkPersonRole",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHayariPersonRole,
    metadata: {
      apiName: "personRoles",
      displayName: "personRoles",
      pluralDisplayName: "personRoles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkKindDefinition = defineLink({
  apiName: "workKindDefinition",
  one: {
    object: objHayariWork,
    metadata: {
      apiName: "kindDefinition",
      displayName: "kindDefinition",
      pluralDisplayName: "kindDefinition",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHayariKindDefinition,
    metadata: {
      apiName: "worksOfKind",
      displayName: "worksOfKind",
      pluralDisplayName: "worksOfKind",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCountryRegionDefinition = defineLink({
  apiName: "countryRegionDefinition",
  one: {
    object: objHayariCountry,
    metadata: {
      apiName: "regionDefinition",
      displayName: "regionDefinition",
      pluralDisplayName: "regionDefinition",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHayariRegionDefinition,
    metadata: {
      apiName: "countriesInRegion",
      displayName: "countriesInRegion",
      pluralDisplayName: "countriesInRegion",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterHayariWork = defineCreateObjectAction({
  objectType: objHayariWork,
  apiName: "register-hayari-work",
  displayName: "Register Work",
  description: "Register a new work into the observatory with its kind, genre, domain, release year, and origin country.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    kindLabel: reqStr(),
    genreLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAttentionEvent = defineCreateObjectAction({
  objectType: objHayariAttentionEvent,
  apiName: "record-attention-event",
  displayName: "Record Attention Event",
  description: "Record a pageview-based attention signal for a work in a specific country at a given observation date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pageviewCount: reqInt(),
    observationDate: reqTs(),
    sourceDataset: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateWorkVerification = defineCreateObjectAction({
  objectType: objHayariWork,
  apiName: "update-work-verification",
  displayName: "Update Work Verification",
  description: "Toggle the verification status of a work record after cross-referencing source data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    kindLabel: reqStr(),
    genreLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignPersonRole = defineCreateObjectAction({
  objectType: objHayariPersonRole,
  apiName: "assign-person-role",
  displayName: "Assign Person Role",
  description: "Create or update a person-role association linking a person's occupation to a work.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    personName: reqStr(),
    occupationLabel: reqStr(),
    primaryLanguage: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshKindDefinitions = defineCreateObjectAction({
  objectType: objHayariKindDefinition,
  apiName: "refresh-kind-definitions",
  displayName: "Refresh Kind Definitions",
  description: "Synchronize kind definitions from data/kinds.edn, updating labels and domain roll-ups.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    kindLabel: reqStr(),
    domainRollup: reqStr(),
    sortOrder: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
