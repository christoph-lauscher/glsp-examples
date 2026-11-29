/********************************************************************************
 * Copyright (c) 2024 EclipseSource and others.
 *
 * This program and the accompanying materials are made available under the
 * terms of the Eclipse Public License v. 2.0 which is available at
 * http://www.eclipse.org/legal/epl-2.0.
 *
 * This Source Code may also be made available under the following Secondary
 * Licenses when the conditions for such availability set forth in the Eclipse
 * Public License v. 2.0 are satisfied: GNU General Public License, version 2
 * with the GNU Classpath Exception which is available at
 * https://www.gnu.org/software/classpath/license.html.
 *
 * SPDX-License-Identifier: EPL-2.0 OR GPL-2.0 WITH Classpath-exception-2.0
 ********************************************************************************/

export const WORKFLOW_MCP_TOOL_PREFIX = 'mcp_glsp-workflow_';

const workflowMcpToolNames = [
    'session-info',
    'diagram-model',
    'query-elements',
    'count-elements',
    'element-types',
    'create-nodes',
    'create-edges',
    'delete-elements',
    'modify-nodes',
    'modify-edges',
    'validate-diagram',
    'save-model',
    'undo',
    'redo',
    'get-selection',
    'set-selection',
    'set-view',
    'layout'
];

export const WORKFLOW_MCP_TOOL_REFERENCES = `## GLSP MCP tools
Use these tools to inspect and modify the open workflow diagram. Inspect the current model before editing,
and use only these MCP tools for diagram changes (do not use legacy diagram functions or emit commands as text).
Before editing, inspect the diagram and run validate-diagram. Compare the requested outcome with the model
to identify missing nodes and relationships, and add the missing elements needed to fulfill the request.
Ensure every node is connected to the rest of the diagram through meaningful, valid relationships; do not
leave isolated nodes or add arbitrary links just to connect them. After editing, run validate-diagram,
review its validation messages, and fix relevant errors or warnings before finishing. If the metamodel
prevents a meaningful connection or a validation issue cannot be resolved, explain that limitation.
Treat validation errors as issues to resolve, not just report: inspect the affected nodes and edges,
check their types, directions, and multiplicities, then correct the model yourself. When an existing
node type makes the intended relationship invalid, choose a different node type only if it better
matches the element's meaning, then recreate the valid relationships. Re-run validation after each
set of corrections and continue until the relevant errors are resolved or no semantically valid fix
exists.
Choose node types by meaning: Role is the stakeholder/actor (WHO); Task is a concrete action or activity;
Capability is a system ability or function (WHAT); Goal is an intended outcome. For sustainability outcomes,
use Hard_Sustainability_Goal for a specific, measurable environmental condition with quantifiable success
criteria, and Soft_Sustainability_Goal for a qualitative environmental aspiration without precise metrics.
Use Sustainability_Capability for an additional sustainability-specific system function that refines
a sustainability goal; it is distinct from, and not a substitute for, Capability. Use Hard_Goal and Soft_Goal for
non-sustainability outcomes. Use UN goal and target nodes only for alignment to official UN SDGs and targets.
Infer UN alignment from the requested outcome or context: when it meaningfully aligns with an official
SDG, add the relevant UN Sustainable Development Goal and, when a specific official target applies,
its UN target node, then connect them with the valid containment and support relationships. Do not
invent an SDG or target when the alignment is unclear. Likewise, infer and add a Sustainability_Capability
when the model describes an additional sustainability-specific system function that refines a
sustainability goal; connect it using valid relationships and only when supported by the model's meaning.
For create-nodes, pass nodes with elementTypeId, position: { x, y }, and optional text and args fields.
Use text for the editable name of a named node; use args.dimension for dimensions and args.level for a UN SDG target.
For create-edges, pass edges with elementTypeId, sourceElementId, and targetElementId.
Edges are directed: preserve the relationship's source-to-target direction exactly as defined by
element-types, and never reverse an edge just to make the endpoints acceptable. If the requested
connection cannot be made directly between the existing nodes, determine whether a meaningful
intermediary node is needed to represent it. Create that node first, then connect it using valid,
correctly directed relationships. Do not add arbitrary intermediary nodes or links; if no
semantically valid connection can represent the request, explain the limitation.
Role-to-Goal links use wants_goal. Use the exact relationship ID compatible with the ordered source
and target types: Hard_Sustainability_Goal
to Soft_Sustainability_Goal uses contributes_to_soft_sustainability_goal. so_that_task connects a
Capability or Task to a Task, including a Task to itself. Do not substitute a relation because its label sounds similar.
Use element-types to confirm type IDs and endpoint compatibility. Use the IDs returned by create-nodes
when creating edges; do not substitute labels or invent IDs. Check each tool result for errors before continuing,
and validate significant changes.
${workflowMcpToolNames.map(name => `- ~{${WORKFLOW_MCP_TOOL_PREFIX}${name}}`).join('\n')}`;
