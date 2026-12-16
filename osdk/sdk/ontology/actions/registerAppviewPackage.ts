import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAppviewPackage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bundlesWasm: {
      displayName: 'BundlesWasm';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    hasWorkerDelivery: {
      displayName: 'HasWorkerDelivery';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastBuildTimestamp: {
      displayName: 'LastBuildTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    packageSlug: {
      displayName: 'PackageSlug';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    svelteFrameworkVersion: {
      displayName: 'SvelteFrameworkVersion';
      multiplicity: false;
      nullable: true;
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
   * Registers a new appview/etzhayyim-wasm-kami-* directory as a governed AppviewPackage, validating package.json and tsconfig.json presence.
   */
  export interface Params {
    readonly bundlesWasm: ActionParam.PrimitiveType<'boolean'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasWorkerDelivery: ActionParam.PrimitiveType<'boolean'>;

    readonly lastBuildTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly packageSlug: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly svelteFrameworkVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new appview/etzhayyim-wasm-kami-* directory as a governed AppviewPackage, validating package.json and tsconfig.json presence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAppviewPackage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAppviewPackage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new appview/etzhayyim-wasm-kami-* directory as a governed AppviewPackage, validating package.json and tsconfig.json presence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} bundlesWasm
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hasWorkerDelivery
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastBuildTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} packageSlug
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [svelteFrameworkVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAppviewPackage extends ActionDefinition<registerAppviewPackage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAppviewPackage';
    description: 'Registers a new appview/etzhayyim-wasm-kami-* directory as a governed AppviewPackage, validating package.json and tsconfig.json presence.';
    displayName: 'Register Appview Package';
    modifiedEntities: {
      AppviewPackage: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAppviewPackage.ParamsDefinition;
    rid: 'ri.action.register-appview-package';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-appview-package';

    signatures: registerAppviewPackage.Signatures;
  };
  apiName: 'registerAppviewPackage';
  type: 'action';
  unsanitizedApiName: 'register-appview-package';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAppviewPackage: registerAppviewPackage = {
  apiName: 'registerAppviewPackage',
  type: 'action',
  unsanitizedApiName: 'register-appview-package',
  osdkMetadata: $osdkMetadata,
};
