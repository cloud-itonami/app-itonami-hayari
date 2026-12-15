import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateWorkVerification {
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
   * Toggle the verification status of a work record after cross-referencing source data.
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
     * Toggle the verification status of a work record after cross-referencing source data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateWorkVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateWorkVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Toggle the verification status of a work record after cross-referencing source data.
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
export interface updateWorkVerification extends ActionDefinition<updateWorkVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateWorkVerification';
    description: 'Toggle the verification status of a work record after cross-referencing source data.';
    displayName: 'Update Work Verification';
    modifiedEntities: {
      HayariWork: {
        created: true;
        modified: false;
      };
    };
    parameters: updateWorkVerification.ParamsDefinition;
    rid: 'ri.action.update-work-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-work-verification';

    signatures: updateWorkVerification.Signatures;
  };
  apiName: 'updateWorkVerification';
  type: 'action';
  unsanitizedApiName: 'update-work-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateWorkVerification: updateWorkVerification = {
  apiName: 'updateWorkVerification',
  type: 'action',
  unsanitizedApiName: 'update-work-verification',
  osdkMetadata: $osdkMetadata,
};
