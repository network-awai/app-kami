import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncKotobaCatalog {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boundObjectTypeName: {
      displayName: 'BoundObjectTypeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    conceptName: {
      displayName: 'ConceptName';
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
    isDeprecated: {
      displayName: 'IsDeprecated';
      multiplicity: false;
      nullable: true;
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
    sdkDependencyVersion: {
      displayName: 'SdkDependencyVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testCoverageRatio: {
      displayName: 'TestCoverageRatio';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Synchronizes the @etzhayyim/kami-kotoba TypeScript catalog against the current OSDK ontology bindings, flagging stale or deprecated entries.
   */
  export interface Params {
    readonly boundObjectTypeName: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly conceptName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeprecated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sdkDependencyVersion: ActionParam.PrimitiveType<'string'>;

    readonly testCoverageRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Synchronizes the @etzhayyim/kami-kotoba TypeScript catalog against the current OSDK ontology bindings, flagging stale or deprecated entries.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncKotobaCatalog.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncKotobaCatalog.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Synchronizes the @etzhayyim/kami-kotoba TypeScript catalog against the current OSDK ontology bindings, flagging stale or deprecated entries.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} boundObjectTypeName
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} conceptName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeprecated]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sdkDependencyVersion
 * @param {ActionParam.PrimitiveType<"double">} [testCoverageRatio]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncKotobaCatalog extends ActionDefinition<syncKotobaCatalog.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncKotobaCatalog';
    description: 'Synchronizes the @etzhayyim/kami-kotoba TypeScript catalog against the current OSDK ontology bindings, flagging stale or deprecated entries.';
    displayName: 'Sync Kotoba Catalog';
    modifiedEntities: {
      KotobaCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: syncKotobaCatalog.ParamsDefinition;
    rid: 'ri.action.sync-kotoba-catalog';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-kotoba-catalog';

    signatures: syncKotobaCatalog.Signatures;
  };
  apiName: 'syncKotobaCatalog';
  type: 'action';
  unsanitizedApiName: 'sync-kotoba-catalog';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncKotobaCatalog: syncKotobaCatalog = {
  apiName: 'syncKotobaCatalog',
  type: 'action',
  unsanitizedApiName: 'sync-kotoba-catalog',
  osdkMetadata: $osdkMetadata,
};
