import { lineInfosFromTree, LineNode, treeFromLineInfos } from "./tree"

export enum SortOrder {
  COMPLETED_TOP = "completed-top",
  COMPLETED_BOTTOM = "completed-bottom",
}

export enum TodoStatus {
  INCOMPLETE = 0, // [ ] - highest priority in COMPLETED_BOTTOM
  IN_PROGRESS = 1, // [/], [!], etc. - medium priority
  COMPLETED = 2, // [x] - lower priority in COMPLETED_BOTTOM
  CANCELED = 3, // [-] - lowest priority in COMPLETED_BOTTOM
}

type LineInfo = {
  originalIndex: number
  value: string
  todo: boolean
  status: TodoStatus
  indentation: number
}

type SortResult = {
  output: string
  lineMap: { [key: number]: number }
}

function getStatusFromChar(char: string): TodoStatus {
  if (char === " ") {
    return TodoStatus.INCOMPLETE
  } else if (char === "x") {
    return TodoStatus.COMPLETED
  } else if (char === "-") {
    return TodoStatus.CANCELED
  } else {
    return TodoStatus.IN_PROGRESS
  }
}

export function sortTodos(plainText: string, sortOrder: SortOrder): SortResult {
  const lines = plainText.split("\n")
  const lineInfos = lines.map((value, originalIndex) => {
    const todoMatch = value.match(/^\s*- \[(.)\]/i)
    const todo = !!todoMatch
    const status = todoMatch
      ? getStatusFromChar(todoMatch[1])
      : TodoStatus.INCOMPLETE
    const indentation = value.length - value.trimStart().length
    return { originalIndex, value, todo, status, indentation }
  })
  const sortedLineInfos = sortLineInfos(lineInfos, sortOrder)
  const lineMap: { [key: number]: number } = {}
  for (let i = 0; i < sortedLineInfos.length; i++) {
    const lineInfo = sortedLineInfos[i]
    lineMap[lineInfo.originalIndex] = i
  }
  const output = sortedLineInfos.map((lineInfo) => lineInfo.value).join("\n")
  return { output, lineMap }
}

export function sortLineInfos(
  lineInfos: LineInfo[],
  sortOrder: SortOrder
): LineInfo[] {
  const tree = treeFromLineInfos(lineInfos)
  sortChildTodos(tree, sortOrder)
  return lineInfosFromTree(tree)
}

function sortChildTodos(node: LineNode<LineInfo>, sortOrder: SortOrder) {
  let currentGroup = 0
  const groupMap: { [key: number]: number } = {}
  for (let i in node.children) {
    const child = node.children[i]
    if (!child.lineInfo?.todo) {
      currentGroup += 1
    } else {
      groupMap[child.lineInfo.originalIndex] = currentGroup
    }
  }
  node.children.sort((a, b) => {
    const aGroup = groupMap[a.lineInfo!.originalIndex]
    const bGroup = groupMap[b.lineInfo!.originalIndex]
    if (aGroup !== bGroup) {
      return aGroup - bGroup
    }
    const aStatus = a.lineInfo?.status ?? TodoStatus.INCOMPLETE
    const bStatus = b.lineInfo?.status ?? TodoStatus.INCOMPLETE
    if (aStatus !== bStatus) {
      // COMPLETED_BOTTOM: lower status value = higher priority (shown first)
      // COMPLETED_TOP: higher status value = higher priority (shown first)
      return sortOrder === SortOrder.COMPLETED_TOP
        ? bStatus - aStatus
        : aStatus - bStatus
    }
    return 0
  })
  for (let child of node.children) {
    sortChildTodos(child, sortOrder)
  }
}
