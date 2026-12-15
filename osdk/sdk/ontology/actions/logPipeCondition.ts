import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logPipeCondition {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetTag: {
      displayName: 'AssetTag';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    installYear: {
      displayName: 'InstallYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    lastSurveyDate: {
      displayName: 'LastSurveyDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    materialType: {
      displayName: 'MaterialType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pipeDiameterMm: {
      displayName: 'PipeDiameterMm';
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
   * Record a new pipe condition observation on a network segment, updating lastSurveyDate and material assessment fields.
   */
  export interface Params {
    readonly assetTag: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly installYear: ActionParam.PrimitiveType<'integer'>;

    readonly lastSurveyDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly materialType?: ActionParam.PrimitiveType<'string'> | null;

    readonly pipeDiameterMm: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new pipe condition observation on a network segment, updating lastSurveyDate and material assessment fields.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logPipeCondition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logPipeCondition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new pipe condition observation on a network segment, updating lastSurveyDate and material assessment fields.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetTag
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} installYear
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSurveyDate]
 * @param {ActionParam.PrimitiveType<"string">} [materialType]
 * @param {ActionParam.PrimitiveType<"integer">} pipeDiameterMm
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logPipeCondition extends ActionDefinition<logPipeCondition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logPipeCondition';
    description: 'Record a new pipe condition observation on a network segment, updating lastSurveyDate and material assessment fields.';
    displayName: 'Log Pipe Condition';
    modifiedEntities: {
      PipeNetworkSegment: {
        created: true;
        modified: false;
      };
    };
    parameters: logPipeCondition.ParamsDefinition;
    rid: 'ri.action.log-pipe-condition';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-pipe-condition';

    signatures: logPipeCondition.Signatures;
  };
  apiName: 'logPipeCondition';
  type: 'action';
  unsanitizedApiName: 'log-pipe-condition';
  osdkMetadata: typeof $osdkMetadata;
}

export const logPipeCondition: logPipeCondition = {
  apiName: 'logPipeCondition',
  type: 'action',
  unsanitizedApiName: 'log-pipe-condition',
  osdkMetadata: $osdkMetadata,
};
