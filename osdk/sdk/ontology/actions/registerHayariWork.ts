import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerHayariWork {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    domainRollup: {
      displayName: 'DomainRollup';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    genreLabel: {
      displayName: 'GenreLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    kindLabel: {
      displayName: 'KindLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    releaseDecade: {
      displayName: 'ReleaseDecade';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    releaseYear: {
      displayName: 'ReleaseYear';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Register a new work into the observatory with its kind, genre, domain, release year, and origin country.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly domainRollup?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly genreLabel: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kindLabel: ActionParam.PrimitiveType<'string'>;

    readonly releaseDecade?: ActionParam.PrimitiveType<'integer'> | null;

    readonly releaseYear?: ActionParam.PrimitiveType<'integer'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new work into the observatory with its kind, genre, domain, release year, and origin country.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerHayariWork.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerHayariWork.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new work into the observatory with its kind, genre, domain, release year, and origin country.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [domainRollup]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} genreLabel
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} kindLabel
 * @param {ActionParam.PrimitiveType<"integer">} [releaseDecade]
 * @param {ActionParam.PrimitiveType<"integer">} [releaseYear]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerHayariWork extends ActionDefinition<registerHayariWork.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerHayariWork';
    description: 'Register a new work into the observatory with its kind, genre, domain, release year, and origin country.';
    displayName: 'Register Work';
    modifiedEntities: {
      HayariWork: {
        created: true;
        modified: false;
      };
    };
    parameters: registerHayariWork.ParamsDefinition;
    rid: 'ri.action.register-hayari-work';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-hayari-work';

    signatures: registerHayariWork.Signatures;
  };
  apiName: 'registerHayariWork';
  type: 'action';
  unsanitizedApiName: 'register-hayari-work';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerHayariWork: registerHayariWork = {
  apiName: 'registerHayariWork',
  type: 'action',
  unsanitizedApiName: 'register-hayari-work',
  osdkMetadata: $osdkMetadata,
};
