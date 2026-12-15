import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runE2eSuite {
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
    hasVisualCheck: {
      displayName: 'HasVisualCheck';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastRunAt: {
      displayName: 'LastRunAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    specFileName: {
      displayName: 'SpecFileName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetAppview: {
      displayName: 'TargetAppview';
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
   * Triggers execution of a Playwright E2E test suite against the target appview and records the run timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasVisualCheck: ActionParam.PrimitiveType<'boolean'>;

    readonly lastRunAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly specFileName: ActionParam.PrimitiveType<'string'>;

    readonly targetAppview: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers execution of a Playwright E2E test suite against the target appview and records the run timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runE2eSuite.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runE2eSuite.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers execution of a Playwright E2E test suite against the target appview and records the run timestamp.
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
 * @param {ActionParam.PrimitiveType<"boolean">} hasVisualCheck
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRunAt]
 * @param {ActionParam.PrimitiveType<"string">} specFileName
 * @param {ActionParam.PrimitiveType<"string">} targetAppview
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runE2eSuite extends ActionDefinition<runE2eSuite.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runE2eSuite';
    description: 'Triggers execution of a Playwright E2E test suite against the target appview and records the run timestamp.';
    displayName: 'Run E2E Suite';
    modifiedEntities: {
      E2EtestSuite: {
        created: true;
        modified: false;
      };
    };
    parameters: runE2eSuite.ParamsDefinition;
    rid: 'ri.action.run-e2e-suite';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-e2e-suite';

    signatures: runE2eSuite.Signatures;
  };
  apiName: 'runE2eSuite';
  type: 'action';
  unsanitizedApiName: 'run-e2e-suite';
  osdkMetadata: typeof $osdkMetadata;
}

export const runE2eSuite: runE2eSuite = {
  apiName: 'runE2eSuite',
  type: 'action',
  unsanitizedApiName: 'run-e2e-suite',
  osdkMetadata: $osdkMetadata,
};
