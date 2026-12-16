import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteWasmArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactDigest: {
      displayName: 'ArtifactDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    binarySizeBytes: {
      displayName: 'BinarySizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    compilationTimestamp: {
      displayName: 'CompilationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    hasWebGpuSupport: {
      displayName: 'HasWebGpuSupport';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Promotes a compiled kami_web_bg.wasm binary to the approved artifact registry after digest verification and WebGPU capability check.
   */
  export interface Params {
    readonly artifactDigest: ActionParam.PrimitiveType<'string'>;

    readonly binarySizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly compilationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasWebGpuSupport: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promotes a compiled kami_web_bg.wasm binary to the approved artifact registry after digest verification and WebGPU capability check.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteWasmArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteWasmArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promotes a compiled kami_web_bg.wasm binary to the approved artifact registry after digest verification and WebGPU capability check.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactDigest
 * @param {ActionParam.PrimitiveType<"integer">} binarySizeBytes
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [compilationTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hasWebGpuSupport
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteWasmArtifact extends ActionDefinition<promoteWasmArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteWasmArtifact';
    description: 'Promotes a compiled kami_web_bg.wasm binary to the approved artifact registry after digest verification and WebGPU capability check.';
    displayName: 'Promote WASM Artifact';
    modifiedEntities: {
      WasmRuntimeArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteWasmArtifact.ParamsDefinition;
    rid: 'ri.action.promote-wasm-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-wasm-artifact';

    signatures: promoteWasmArtifact.Signatures;
  };
  apiName: 'promoteWasmArtifact';
  type: 'action';
  unsanitizedApiName: 'promote-wasm-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteWasmArtifact: promoteWasmArtifact = {
  apiName: 'promoteWasmArtifact',
  type: 'action',
  unsanitizedApiName: 'promote-wasm-artifact',
  osdkMetadata: $osdkMetadata,
};
