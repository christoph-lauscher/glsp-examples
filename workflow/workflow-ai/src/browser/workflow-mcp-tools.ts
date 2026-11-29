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
For create-nodes, pass nodes with elementTypeId, position: { x, y }, and optional text and args fields.
Use text for the editable name of a named node; use args.dimension for dimensions and args.level for a UN SDG target.
When a concept is explicitly about sustainability, prefer Hard_Sustainability_Goal or
Soft_Sustainability_Goal over Hard_Goal or Soft_Goal, and use Sustainability_Capability for a
sustainability-specific capability. Use UNSustainable_Development_Goal and its target type when
the request specifically refers to the UN Sustainable Development Goals. Keep generic node types
for concepts that are not sustainability-related.
For create-edges, pass edges with elementTypeId, sourceElementId, and targetElementId.
Use the exact relationship ID compatible with the ordered source and target types: Hard_Sustainability_Goal
to Soft_Sustainability_Goal uses contributes_to_soft_sustainability_goal. so_that_task connects a
Capability or Task to a Task, including a Task to itself. Do not substitute a relation because its label sounds similar.
Use element-types to confirm type IDs and endpoint compatibility. Use the IDs returned by create-nodes
when creating edges; do not substitute labels or invent IDs. Check each tool result for errors before continuing,
and validate significant changes.
${workflowMcpToolNames.map(name => `- ~{${WORKFLOW_MCP_TOOL_PREFIX}${name}}`).join('\n')}`;
