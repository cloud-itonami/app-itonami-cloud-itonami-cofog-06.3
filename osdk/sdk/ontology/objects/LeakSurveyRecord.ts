import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PipeNetworkSegment } from './PipeNetworkSegment.js';
import type { RepairRecommendation } from './RepairRecommendation.js';
import type { AcousticTelemetryReading } from './AcousticTelemetryReading.js';
import type { GovernorVerdict } from './GovernorVerdict.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace LeakSurveyRecord {
  export type PropertyKeys =
    | 'acousticDb'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'flowRateLpm'
    | 'governanceStatus'
    | 'governorApproved'
    | 'surveyStatus'
    | 'surveyTimestamp'
    | 'updatedAt'
    | 'validationDigest'
    | 'verdict';

  export interface Links {
    readonly governorVerdicts: GovernorVerdict.ObjectSet;
    readonly ledgerEntries: AuditLedgerEntry.ObjectSet;
    readonly pipeSegment: $SingleLinkAccessor<PipeNetworkSegment>;
    readonly repairRecommendations: RepairRecommendation.ObjectSet;
    readonly telemetryReadings: AcousticTelemetryReading.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AcousticDb'
     */
    readonly acousticDb: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlowRateLpm'
     */
    readonly flowRateLpm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorApproved'
     */
    readonly governorApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurveyStatus'
     */
    readonly surveyStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurveyTimestamp'
     */
    readonly surveyTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Verdict'
     */
    readonly verdict: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LeakSurveyRecord, LeakSurveyRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LeakSurveyRecord.Props = keyof LeakSurveyRecord.Props,
  > = $Osdk.Instance<LeakSurveyRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LeakSurveyRecord.Props = keyof LeakSurveyRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LeakSurveyRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LeakSurveyRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LeakSurveyRecord.ObjectSet;
    props: LeakSurveyRecord.Props;
    linksType: LeakSurveyRecord.Links;
    strictProps: LeakSurveyRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'LeakSurveyRecord';
    description: 'An append-only record of a single pipe-crawler acoustic leak-detection survey run, carrying measured readings and a governor-gated verdict.';
    displayName: 'Leak Survey Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      governorVerdicts: $ObjectMetadata.Link<GovernorVerdict, true>;
      ledgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      pipeSegment: $ObjectMetadata.Link<PipeNetworkSegment, false>;
      repairRecommendations: $ObjectMetadata.Link<RepairRecommendation, true>;
      telemetryReadings: $ObjectMetadata.Link<AcousticTelemetryReading, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AcousticDb'
       */
      acousticDb: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlowRateLpm'
       */
      flowRateLpm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorApproved'
       */
      governorApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurveyStatus'
       */
      surveyStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurveyTimestamp'
       */
      surveyTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Verdict'
       */
      verdict: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.LeakSurveyRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const LeakSurveyRecord = {
  type: 'object',
  apiName: 'LeakSurveyRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LeakSurveyRecord',
  },
} satisfies LeakSurveyRecord & { internalDoNotUseMetadata: { rid: string } } as LeakSurveyRecord;
