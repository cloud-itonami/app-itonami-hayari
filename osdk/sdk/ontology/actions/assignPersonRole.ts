import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignPersonRole {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    occupationLabel: {
      displayName: 'OccupationLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    personName: {
      displayName: 'PersonName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    primaryLanguage: {
      displayName: 'PrimaryLanguage';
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
   * Create or update a person-role association linking a person's occupation to a work.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly occupationLabel: ActionParam.PrimitiveType<'string'>;

    readonly personName: ActionParam.PrimitiveType<'string'>;

    readonly primaryLanguage: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a person-role association linking a person's occupation to a work.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignPersonRole.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignPersonRole.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a person-role association linking a person's occupation to a work.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} occupationLabel
 * @param {ActionParam.PrimitiveType<"string">} personName
 * @param {ActionParam.PrimitiveType<"string">} primaryLanguage
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignPersonRole extends ActionDefinition<assignPersonRole.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignPersonRole';
    description: "Create or update a person-role association linking a person's occupation to a work.";
    displayName: 'Assign Person Role';
    modifiedEntities: {
      HayariPersonRole: {
        created: true;
        modified: false;
      };
    };
    parameters: assignPersonRole.ParamsDefinition;
    rid: 'ri.action.assign-person-role';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-person-role';

    signatures: assignPersonRole.Signatures;
  };
  apiName: 'assignPersonRole';
  type: 'action';
  unsanitizedApiName: 'assign-person-role';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignPersonRole: assignPersonRole = {
  apiName: 'assignPersonRole',
  type: 'action',
  unsanitizedApiName: 'assign-person-role',
  osdkMetadata: $osdkMetadata,
};
