import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernorVerdict {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decision: {
      displayName: 'Decision';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionTimestamp: {
      displayName: 'DecisionTimestamp';
      multiplicity: false;
      nullable: true;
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
    evidenceMetricsMet: {
      displayName: 'EvidenceMetricsMet';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    humanApprovalRequired: {
      displayName: 'HumanApprovalRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    invariantsChecked: {
      displayName: 'InvariantsChecked';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Record human operator approval of a governor verdict, enabling the COMMIT state transition.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decision: ActionParam.PrimitiveType<'string'>;

    readonly decisionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceMetricsMet: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly humanApprovalRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly invariantsChecked: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record human operator approval of a governor verdict, enabling the COMMIT state transition.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernorVerdict.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernorVerdict.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record human operator approval of a governor verdict, enabling the COMMIT state transition.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decision
 * @param {ActionParam.PrimitiveType<"timestamp">} [decisionTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} evidenceMetricsMet
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [humanApprovalRequired]
 * @param {ActionParam.PrimitiveType<"integer">} invariantsChecked
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernorVerdict extends ActionDefinition<approveGovernorVerdict.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernorVerdict';
    description: 'Record human operator approval of a governor verdict, enabling the COMMIT state transition.';
    displayName: 'Approve Governor Verdict';
    modifiedEntities: {
      GovernorVerdict: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernorVerdict.ParamsDefinition;
    rid: 'ri.action.approve-governor-verdict';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governor-verdict';

    signatures: approveGovernorVerdict.Signatures;
  };
  apiName: 'approveGovernorVerdict';
  type: 'action';
  unsanitizedApiName: 'approve-governor-verdict';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernorVerdict: approveGovernorVerdict = {
  apiName: 'approveGovernorVerdict',
  type: 'action',
  unsanitizedApiName: 'approve-governor-verdict',
  osdkMetadata: $osdkMetadata,
};
