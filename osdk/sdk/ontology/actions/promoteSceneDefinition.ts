import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteSceneDefinition {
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
    nodeCount: {
      displayName: 'NodeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sceneFamily: {
      displayName: 'SceneFamily';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sceneName: {
      displayName: 'SceneName';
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
   * Promotes a scene definition from draft to active status, making it available for appview rendering.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly nodeCount: ActionParam.PrimitiveType<'integer'>;

    readonly sceneFamily: ActionParam.PrimitiveType<'string'>;

    readonly sceneName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promotes a scene definition from draft to active status, making it available for appview rendering.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteSceneDefinition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteSceneDefinition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promotes a scene definition from draft to active status, making it available for appview rendering.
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
 * @param {ActionParam.PrimitiveType<"integer">} nodeCount
 * @param {ActionParam.PrimitiveType<"string">} sceneFamily
 * @param {ActionParam.PrimitiveType<"string">} sceneName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteSceneDefinition extends ActionDefinition<promoteSceneDefinition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteSceneDefinition';
    description: 'Promotes a scene definition from draft to active status, making it available for appview rendering.';
    displayName: 'Promote Scene Definition';
    modifiedEntities: {
      SceneDefinition: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteSceneDefinition.ParamsDefinition;
    rid: 'ri.action.promote-scene-definition';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-scene-definition';

    signatures: promoteSceneDefinition.Signatures;
  };
  apiName: 'promoteSceneDefinition';
  type: 'action';
  unsanitizedApiName: 'promote-scene-definition';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteSceneDefinition: promoteSceneDefinition = {
  apiName: 'promoteSceneDefinition',
  type: 'action',
  unsanitizedApiName: 'promote-scene-definition',
  osdkMetadata: $osdkMetadata,
};
