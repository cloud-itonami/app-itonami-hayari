import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objHayariWork = defineObject({
  apiName: "HayariWork",
  displayName: "Work",
  pluralDisplayName: "Works",
  description: "A creative or scholarly work (anime, film, manga, game, scientific paper, etc.) observed in public attention.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    wikidataQid: str(),
    title: str(),
    releaseYear: int(),
    dateSourceField: str(),
    genreLabel: str(),
    domainRollup: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHayariCountry = defineObject({
  apiName: "HayariCountry",
  displayName: "Country",
  pluralDisplayName: "Countrys",
  description: "A country observed in the observatory, identified by ISO 3166-1 alpha-2 code.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isoAlpha2: str(),
    isoAlpha3: str(),
    countryName: str(),
    m49Region: str(),
    m49Subregion: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHayariKindDefinition = defineObject({
  apiName: "HayariKindDefinition",
  displayName: "Kind Definition",
  pluralDisplayName: "Kind Definitions",
  description: "A classification of work types derived from Wikidata P31, used to categorize observed works.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    wikidataQid: str(),
    kindLabel: str(),
    domainRollup: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHayariPersonRole = defineObject({
  apiName: "HayariPersonRole",
  displayName: "Person Role",
  pluralDisplayName: "Person Roles",
  description: "A professional role of a person associated with a work, derived from Wikidata P106.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roleLabel: str(),
    domainRollup: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHayariAttentionEvent = defineObject({
  apiName: "HayariAttentionEvent",
  displayName: "Attention Event",
  pluralDisplayName: "Attention Events",
  description: "An observed attention signal — a country's public attention directed at a specific work at a point in time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observedAt: ts(),
    pageviewCount: int(),
    attentionScore: dbl(),
    isFlagged: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHayariRegionDefinition = defineObject({
  apiName: "HayariRegionDefinition",
  displayName: "Region Definition",
  pluralDisplayName: "Region Definitions",
  description: "A UN M49 region or sub-region definition used to group countries geographically.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regionCode: str(),
    regionName: str(),
    parentRegionCode: str(),
    isSubregion: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkWorkKindClassification = defineLink({
  apiName: "workKindClassification",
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
      apiName: "classifiedWorks",
      displayName: "classifiedWorks",
      pluralDisplayName: "classifiedWorks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCountryRegionMembership = defineLink({
  apiName: "countryRegionMembership",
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

export const linkAttentionEventForWork = defineLink({
  apiName: "attentionEventForWork",
  one: {
    object: objHayariAttentionEvent,
    metadata: {
      apiName: "targetWork",
      displayName: "targetWork",
      pluralDisplayName: "targetWork",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHayariWork,
    metadata: {
      apiName: "attentionEvents",
      displayName: "attentionEvents",
      pluralDisplayName: "attentionEvents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAttentionEventFromCountry = defineLink({
  apiName: "attentionEventFromCountry",
  one: {
    object: objHayariAttentionEvent,
    metadata: {
      apiName: "sourceCountry",
      displayName: "sourceCountry",
      pluralDisplayName: "sourceCountry",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHayariCountry,
    metadata: {
      apiName: "attentionEventsFromCountry",
      displayName: "attentionEventsFromCountry",
      pluralDisplayName: "attentionEventsFromCountry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "hayariTrendObservatoryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hayariTrendObservatoryGovernedRecords",
      displayName: "hayariTrendObservatoryGovernedRecords",
      pluralDisplayName: "hayariTrendObservatoryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHayariWork,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "hayariTrendObservatoryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hayariTrendObservatoryDomainItems",
      displayName: "hayariTrendObservatoryDomainItems",
      pluralDisplayName: "hayariTrendObservatoryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHayariWork,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterHayariWork = defineCreateObjectAction({
  objectType: objHayariWork,
  apiName: "register-hayari-work",
  displayName: "Register Work",
  description: "Register a new work into the observatory with its Wikidata metadata, release year, genre, and domain roll-up.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    wikidataQid: reqStr(),
    title: reqStr(),
    releaseYear: reqInt(),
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
  description: "Record an observed attention signal linking a country's public attention to a specific work at a point in time.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observedAt: reqTs(),
    pageviewCount: reqInt(),
    attentionScore: reqDbl(),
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
  description: "Toggle the verification status of a work record after manual or automated review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    wikidataQid: reqStr(),
    title: reqStr(),
    releaseYear: reqInt(),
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
  description: "Synchronize kind definitions from Wikidata P31, updating labels and domain roll-ups.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    wikidataQid: reqStr(),
    kindLabel: reqStr(),
    domainRollup: reqStr(),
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
  description: "Create or update a person role definition derived from Wikidata P106 with its domain roll-up.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roleLabel: reqStr(),
    domainRollup: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
