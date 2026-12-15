import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateLeakSurvey {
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
   * Create a new survey record in INTAKE state for a given pipe segment, triggering the langgraph StateGraph pipeline.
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
     * Create a new survey record in INTAKE state for a given pipe segment, triggering the langgraph StateGraph pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateLeakSurvey.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateLeakSurvey.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new survey record in INTAKE state for a given pipe segment, triggering the langgraph StateGraph pipeline.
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
export interface initiateLeakSurvey extends ActionDefinition<initiateLeakSurvey.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateLeakSurvey';
    description: 'Create a new survey record in INTAKE state for a given pipe segment, triggering the langgraph StateGraph pipeline.';
    displayName: 'Initiate Leak Survey';
    modifiedEntities: {
      LeakSurveyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateLeakSurvey.ParamsDefinition;
    rid: 'ri.action.initiate-leak-survey';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-leak-survey';

    signatures: initiateLeakSurvey.Signatures;
  };
  apiName: 'initiateLeakSurvey';
  type: 'action';
  unsanitizedApiName: 'initiate-leak-survey';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateLeakSurvey: initiateLeakSurvey = {
  apiName: 'initiateLeakSurvey',
  type: 'action',
  unsanitizedApiName: 'initiate-leak-survey',
  osdkMetadata: $osdkMetadata,
};
