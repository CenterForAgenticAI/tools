/** Test-only integration seams. Production hosts should use the runtime client. */
export { runDirectWorker, type DirectRequest, type DirectContext } from "./direct-runner.js";
export { runFork, type ForkRequest, type ForkContext, type RunResult } from "./fork-runner.js";
export type { AgentConfig, CollapseMode } from "./agents.js";
export { resolveEscalationPolicy } from "./escalation-policy.js";
export {
	raiseEscalation,
	listEscalationRequests,
	resolveEscalation,
	type EscalationRequest,
	type EscalationOutcome,
	type RaiseEscalationArgs,
	type ListEscalationArgs,
	type ResolveEscalationArgs,
} from "./escalation-store.js";
export { writeRouteRecord, type RouteRecord, type WriteRouteResult } from "./control-route.js";
export { renderRaiseOutcome, type EscalationToolResult } from "./escalation-tools.js";
export { prepareWorkerToolScope, type PreparedWorkerToolScope } from "./worker-tool-scope.js";
export { resolveWorkerToolSurface, type ResolvedToolSurface } from "./tool-surface.js";
export {
	createWriteConfinementExtension,
	resolveWriteConfinementPolicy,
	type WriteConfinementPolicy,
} from "./write-confinement.js";
export {
	prepareWorkerArtifactWorkspace,
	prepareWorkerArtifactAttempt,
	finishWorkerArtifactAttempt,
	type WorkerArtifactWorkspace,
	type WorkerArtifactAttempt,
} from "./artifact-workspace.js";
export {
	registerRun,
	getRunSnapshot,
	listRuns,
	setEventEmitter,
	configureRuntimePersistence,
	flushRuntimePersistence,
	resolveRuntimeStatePath,
	__resetRuntimeForTests,
	type DelegateDispatchState,
	type DelegateDispatchSnapshot,
} from "./runtime.js";
export { bindWakeSinkToCurrentContext, deliverWakeMessage, setWakeDeliveryObserver } from "./pending-wakes.js";
export { withEnvOverrides } from "./env-overrides.js";
