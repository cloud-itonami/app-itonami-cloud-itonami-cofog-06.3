import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateCriticalLeak {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acousticDb: {
      displayName: 'AcousticDb';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    flowRateLpm: {
      displayName: 'FlowRateLpm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    surveyStatus: {
      displayName: 'SurveyStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surveyTimestamp: {
      displayName: 'SurveyTimestamp';
      multiplicity: false;
      nullable: true;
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
    verdict: {
      displayName: 'Verdict';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Flag a survey record for immediate escalation when acoustic and flow readings both exceed critical thresholds.
   */
  export interface Params {
    readonly acousticDb: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flowRateLpm?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly surveyStatus: ActionParam.PrimitiveType<'string'>;

    readonly surveyTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verdict: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flag a survey record for immediate escalation when acoustic and flow readings both exceed critical thresholds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateCriticalLeak.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateCriticalLeak.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flag a survey record for immediate escalation when acoustic and flow readings both exceed critical thresholds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} acousticDb
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [flowRateLpm]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"string">} surveyStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [surveyTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verdict
 */
export interface escalateCriticalLeak extends ActionDefinition<escalateCriticalLeak.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateCriticalLeak';
    description: 'Flag a survey record for immediate escalation when acoustic and flow readings both exceed critical thresholds.';
    displayName: 'Escalate Critical Leak';
    modifiedEntities: {
      LeakSurveyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateCriticalLeak.ParamsDefinition;
    rid: 'ri.action.escalate-critical-leak';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-critical-leak';

    signatures: escalateCriticalLeak.Signatures;
  };
  apiName: 'escalateCriticalLeak';
  type: 'action';
  unsanitizedApiName: 'escalate-critical-leak';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateCriticalLeak: escalateCriticalLeak = {
  apiName: 'escalateCriticalLeak',
  type: 'action',
  unsanitizedApiName: 'escalate-critical-leak',
  osdkMetadata: $osdkMetadata,
};
