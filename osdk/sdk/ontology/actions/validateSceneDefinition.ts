import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateSceneDefinition {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityCount: {
      displayName: 'EntityCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isPlayable: {
      displayName: 'IsPlayable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModifiedTimestamp: {
      displayName: 'LastModifiedTimestamp';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sceneSlug: {
      displayName: 'SceneSlug';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sceneType: {
      displayName: 'SceneType';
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
   * Runs JSON-LD schema validation and entity-reference integrity checks on a scene definition file before marking it as playable.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityCount: ActionParam.PrimitiveType<'integer'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPlayable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModifiedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sceneSlug: ActionParam.PrimitiveType<'string'>;

    readonly sceneType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs JSON-LD schema validation and entity-reference integrity checks on a scene definition file before marking it as playable.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateSceneDefinition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateSceneDefinition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs JSON-LD schema validation and entity-reference integrity checks on a scene definition file before marking it as playable.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} entityCount
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPlayable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sceneSlug
 * @param {ActionParam.PrimitiveType<"string">} sceneType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateSceneDefinition extends ActionDefinition<validateSceneDefinition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateSceneDefinition';
    description: 'Runs JSON-LD schema validation and entity-reference integrity checks on a scene definition file before marking it as playable.';
    displayName: 'Validate Scene Definition';
    modifiedEntities: {
      SceneDefinition: {
        created: true;
        modified: false;
      };
    };
    parameters: validateSceneDefinition.ParamsDefinition;
    rid: 'ri.action.validate-scene-definition';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-scene-definition';

    signatures: validateSceneDefinition.Signatures;
  };
  apiName: 'validateSceneDefinition';
  type: 'action';
  unsanitizedApiName: 'validate-scene-definition';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateSceneDefinition: validateSceneDefinition = {
  apiName: 'validateSceneDefinition',
  type: 'action',
  unsanitizedApiName: 'validate-scene-definition',
  osdkMetadata: $osdkMetadata,
};
