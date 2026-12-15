import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateOperatorSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalsDenied: {
      displayName: 'ApprovalsDenied';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    approvalsGranted: {
      displayName: 'ApprovalsGranted';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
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
    operatorName: {
      displayName: 'OperatorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionActive: {
      displayName: 'SessionActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sessionStart: {
      displayName: 'SessionStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Open a new operator session for the grower to review pending approvals, monitor robot telemetry, and manage plots.
   */
  export interface Params {
    readonly approvalsDenied?: ActionParam.PrimitiveType<'integer'> | null;

    readonly approvalsGranted: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operatorName: ActionParam.PrimitiveType<'string'>;

    readonly sessionActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sessionStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Open a new operator session for the grower to review pending approvals, monitor robot telemetry, and manage plots.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateOperatorSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateOperatorSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Open a new operator session for the grower to review pending approvals, monitor robot telemetry, and manage plots.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [approvalsDenied]
 * @param {ActionParam.PrimitiveType<"integer">} approvalsGranted
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operatorName
 * @param {ActionParam.PrimitiveType<"boolean">} [sessionActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} sessionStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateOperatorSession extends ActionDefinition<initiateOperatorSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateOperatorSession';
    description: 'Open a new operator session for the grower to review pending approvals, monitor robot telemetry, and manage plots.';
    displayName: 'Initiate Operator Session';
    modifiedEntities: {
      OperatorSession: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateOperatorSession.ParamsDefinition;
    rid: 'ri.action.initiate-operator-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-operator-session';

    signatures: initiateOperatorSession.Signatures;
  };
  apiName: 'initiateOperatorSession';
  type: 'action';
  unsanitizedApiName: 'initiate-operator-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateOperatorSession: initiateOperatorSession = {
  apiName: 'initiateOperatorSession',
  type: 'action',
  unsanitizedApiName: 'initiate-operator-session',
  osdkMetadata: $osdkMetadata,
};
