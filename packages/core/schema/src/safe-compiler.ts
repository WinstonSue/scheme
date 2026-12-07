import { parse } from 'acorn'

const UNSAFE_IDENTIFIERS = new Set([
  'eval',
  'Function',
  'globalThis',
  'global',
  'window',
  'document',
  'self',
  'process',
  'constructor',
  'require',
  'module',
  'exports',
  'XMLHttpRequest',
  'fetch',
  'importScripts',
  'Reflect',
  'Proxy',
  'import',
])

const UNSAFE_KEYS = new Set([
  '__proto__',
  'prototype',
  'constructor',
  'caller',
  'callee',
  'arguments',
  '__defineGetter__',
  '__defineSetter__',
  '__lookupGetter__',
  '__lookupSetter__',
])

const UNSAFE_CALL_KEYS = new Set(['call', 'apply', 'bind'])

const INTRINSICS: Record<string, any> = Object.create(null)
INTRINSICS.undefined = undefined
INTRINSICS.NaN = NaN
INTRINSICS.Infinity = Infinity

export class CompileError extends Error {
  expression: string
  constructor(message: string, expression = '') {
    super(message)
    this.name = 'CompileError'
    this.expression = expression
  }
}

const isUnsafeKey = (key: any) => {
  if (typeof key === 'symbol') return true
  return UNSAFE_KEYS.has(String(key))
}

const unwrapChain = (node: any) => {
  if (node?.type === 'ChainExpression') return node.expression
  return node
}

const hasBinding = (scope: any, name: string) => {
  if (scope == null) return false
  try {
    return name in scope
  } catch {
    return false
  }
}

const createChildScope = (parent: any, bindings: Record<string, any>) => {
  return new Proxy(bindings, {
    has(_, key) {
      const name = String(key)
      if (isUnsafeKey(name)) return false
      return name in bindings || hasBinding(parent, name)
    },
    get(_, key) {
      const name = String(key)
      if (name in bindings) return bindings[name]
      if (hasBinding(parent, name)) return parent[name]
      return undefined
    },
    set(_, key, value) {
      const name = String(key)
      if (isUnsafeKey(name) || UNSAFE_IDENTIFIERS.has(name)) {
        throw new CompileError(`Assigning "${name}" is not allowed`)
      }
      if (!(name in bindings) && hasBinding(parent, name)) {
        parent[name] = value
        return true
      }
      bindings[name] = value
      return true
    },
  })
}

const evalLiteral = (node: any) => {
  if (node.regex) {
    throw new CompileError('Regular expression literals are not allowed')
  }
  return node.value
}

const resolveIdentifier = (name: string, scope: any) => {
  if (UNSAFE_IDENTIFIERS.has(name)) {
    throw new CompileError(`Identifier "${name}" is not allowed`)
  }
  if (hasBinding(scope, name)) {
    return scope[name]
  }
  if (name in INTRINSICS) return INTRINSICS[name]
  throw new CompileError(`"${name}" is not defined`)
}

const getProperty = (object: any, key: any, optional = false) => {
  if (object == null) {
    if (optional) return undefined
    throw new CompileError('Cannot read properties of null or undefined')
  }
  if (isUnsafeKey(key) || UNSAFE_CALL_KEYS.has(String(key))) {
    throw new CompileError(`Accessing "${String(key)}" is not allowed`)
  }
  return object[key]
}

const setProperty = (object: any, key: any, value: any) => {
  if (object == null) {
    throw new CompileError('Cannot assign properties of null or undefined')
  }
  if (isUnsafeKey(key)) {
    throw new CompileError(`Assigning "${String(key)}" is not allowed`)
  }
  object[key] = value
  return value
}

const assertCallable = (fn: any) => {
  if (typeof fn !== 'function') {
    throw new CompileError('Expression tried to call a non-function')
  }
  if (fn === Function || fn === eval) {
    throw new CompileError('Dynamic code evaluation is not allowed')
  }
}

const applyAssign = (operator: string, current: any, next: any) => {
  switch (operator) {
    case '=':
      return next
    case '+=':
      return current + next
    case '-=':
      return current - next
    case '*=':
      return current * next
    case '/=':
      return current / next
    case '%=':
      return current % next
    default:
      throw new CompileError(`Assignment operator "${operator}" is not allowed`)
  }
}

const evalBinary = (operator: string, left: any, right: any) => {
  switch (operator) {
    case '==':
      return left == right
    case '!=':
      return left != right
    case '===':
      return left === right
    case '!==':
      return left !== right
    case '<':
      return left < right
    case '<=':
      return left <= right
    case '>':
      return left > right
    case '>=':
      return left >= right
    case '+':
      return left + right
    case '-':
      return left - right
    case '*':
      return left * right
    case '/':
      return left / right
    case '%':
      return left % right
    case '**':
      return left ** right
    case 'in':
      return left in right
    case '&':
      return left & right
    case '|':
      return left | right
    case '^':
      return left ^ right
    case '<<':
      return left << right
    case '>>':
      return left >> right
    case '>>>':
      return left >>> right
    default:
      throw new CompileError(`Operator "${operator}" is not allowed`)
  }
}

const evalUnary = (operator: string, argument: any) => {
  switch (operator) {
    case '!':
      return !argument
    case '+':
      return +argument
    case '-':
      return -argument
    case '~':
      return ~argument
    case 'void':
      return void argument
    case 'typeof':
      return typeof argument
    default:
      throw new CompileError(`Unary operator "${operator}" is not allowed`)
  }
}

const collectParams = (params: any[], args: any[], parentScope: any) => {
  const bindings = Object.create(null)
  params.forEach((param, index) => {
    if (param.type === 'Identifier') {
      if (isUnsafeKey(param.name) || UNSAFE_IDENTIFIERS.has(param.name)) {
        throw new CompileError(`Parameter "${param.name}" is not allowed`)
      }
      bindings[param.name] = args[index]
      return
    }
    if (param.type === 'AssignmentPattern' && param.left?.type === 'Identifier') {
      if (isUnsafeKey(param.left.name) || UNSAFE_IDENTIFIERS.has(param.left.name)) {
        throw new CompileError(`Parameter "${param.left.name}" is not allowed`)
      }
      bindings[param.left.name] =
        args[index] === undefined ? evaluate(param.right, parentScope) : args[index]
      return
    }
    if (param.type === 'RestElement' && param.argument?.type === 'Identifier') {
      if (
        isUnsafeKey(param.argument.name) ||
        UNSAFE_IDENTIFIERS.has(param.argument.name)
      ) {
        throw new CompileError(`Parameter "${param.argument.name}" is not allowed`)
      }
      bindings[param.argument.name] = args.slice(index)
      return
    }
    throw new CompileError('Unsupported function parameter')
  })
  return createChildScope(parentScope, bindings)
}

const evaluateStatement = (
  node: any,
  scope: any,
  thisArg?: any
): { returned: boolean; value: any } => {
  switch (node.type) {
    case 'EmptyStatement':
      return { returned: false, value: undefined }
    case 'BlockStatement': {
      let value
      for (const statement of node.body) {
        const result = evaluateStatement(statement, scope, thisArg)
        if (result.returned) return result
        value = result.value
      }
      return { returned: false, value }
    }
    case 'ExpressionStatement':
      return {
        returned: false,
        value: evaluate(node.expression, scope, thisArg),
      }
    case 'ReturnStatement':
      return {
        returned: true,
        value: node.argument ? evaluate(node.argument, scope, thisArg) : undefined,
      }
    case 'VariableDeclaration':
      node.declarations.forEach((declaration: any) => {
        if (declaration.id?.type !== 'Identifier') {
          throw new CompileError('Unsupported variable declaration')
        }
        const name = declaration.id.name
        if (isUnsafeKey(name) || UNSAFE_IDENTIFIERS.has(name)) {
          throw new CompileError(`Declaring "${name}" is not allowed`)
        }
        scope[name] = declaration.init
          ? evaluate(declaration.init, scope, thisArg)
          : undefined
      })
      return { returned: false, value: undefined }
    case 'IfStatement': {
      if (evaluate(node.test, scope, thisArg)) {
        return evaluateStatement(node.consequent, scope, thisArg)
      }
      if (node.alternate) {
        return evaluateStatement(node.alternate, scope, thisArg)
      }
      return { returned: false, value: undefined }
    }
    default:
      throw new CompileError(`Unsupported statement "${node.type}"`)
  }
}

const evaluateFunctionBody = (node: any, scope: any, thisArg?: any) => {
  if (node.type !== 'BlockStatement') {
    return evaluate(node, scope, thisArg)
  }
  return evaluateStatement(node, scope, thisArg).value
}

const createFunction = (node: any, scope: any, lexicalThis: any) => {
  const isArrow = node.type === 'ArrowFunctionExpression'
  return function evaluatedFn(this: any, ...args: any[]) {
    const childScope = collectParams(node.params, args, scope)
    return evaluateFunctionBody(node.body, childScope, isArrow ? lexicalThis : this)
  }
}

export const evaluate = (node: any, scope: any, thisArg?: any): any => {
  if (!node) return undefined
  switch (node.type) {
    case 'Program':
      if (node.body.length !== 1) {
        throw new CompileError('Only a single expression is allowed')
      }
      return evaluate(node.body[0], scope, thisArg)
    case 'ExpressionStatement':
      return evaluate(node.expression, scope, thisArg)
    case 'ChainExpression':
      return evaluate(node.expression, scope, thisArg)
    case 'Literal':
      return evalLiteral(node)
    case 'Identifier':
      return resolveIdentifier(node.name, scope)
    case 'ThisExpression':
      return thisArg
    case 'TemplateLiteral': {
      let output = ''
      node.quasis.forEach((quasi: any, index: number) => {
        output += quasi.value.cooked ?? ''
        if (index < node.expressions.length) {
          const value = evaluate(node.expressions[index], scope, thisArg)
          output += value == null ? '' : String(value)
        }
      })
      return output
    }
    case 'ArrayExpression':
      return node.elements.map((element: any) => {
        if (!element) return undefined
        if (element.type === 'SpreadElement') {
          throw new CompileError('Spread syntax is not allowed')
        }
        return evaluate(element, scope, thisArg)
      })
    case 'ObjectExpression': {
      const result = Object.create(null)
      node.properties.forEach((property: any) => {
        if (property.type !== 'Property' || property.kind !== 'init') {
          throw new CompileError('Unsupported object property')
        }
        const key = property.computed
          ? evaluate(property.key, scope, thisArg)
          : property.key.type === 'Identifier'
          ? property.key.name
          : evaluate(property.key, scope, thisArg)
        if (isUnsafeKey(key)) {
          throw new CompileError(`Object key "${String(key)}" is not allowed`)
        }
        result[key] = evaluate(property.value, scope, thisArg)
      })
      return result
    }
    case 'UnaryExpression':
      if (node.operator === 'delete') {
        throw new CompileError('Unary operator "delete" is not allowed')
      }
      if (node.operator === 'typeof' && node.argument?.type === 'Identifier') {
        try {
          return typeof evaluate(node.argument, scope, thisArg)
        } catch (error) {
          if (error instanceof CompileError && /is not defined/.test(error.message)) {
            return 'undefined'
          }
          throw error
        }
      }
      return evalUnary(node.operator, evaluate(node.argument, scope, thisArg))
    case 'BinaryExpression':
      return evalBinary(
        node.operator,
        evaluate(node.left, scope, thisArg),
        evaluate(node.right, scope, thisArg)
      )
    case 'LogicalExpression': {
      const left = evaluate(node.left, scope, thisArg)
      if (node.operator === '&&') return left ? evaluate(node.right, scope, thisArg) : left
      if (node.operator === '||') return left ? left : evaluate(node.right, scope, thisArg)
      if (node.operator === '??')
        return left == null ? evaluate(node.right, scope, thisArg) : left
      throw new CompileError(`Operator "${node.operator}" is not allowed`)
    }
    case 'ConditionalExpression':
      return evaluate(node.test, scope, thisArg)
        ? evaluate(node.consequent, scope, thisArg)
        : evaluate(node.alternate, scope, thisArg)
    case 'SequenceExpression': {
      let value
      node.expressions.forEach((expression: any) => {
        value = evaluate(expression, scope, thisArg)
      })
      return value
    }
    case 'MemberExpression': {
      const object = evaluate(node.object, scope, thisArg)
      const optional = !!node.optional
      if (object == null && optional) return undefined
      const key = node.computed
        ? evaluate(node.property, scope, thisArg)
        : node.property.name
      return getProperty(object, key, optional)
    }
    case 'CallExpression': {
      const calleeNode = unwrapChain(node.callee)
      const optional = !!node.optional
      let boundThis: any
      let fn: any
      if (calleeNode.type === 'MemberExpression') {
        boundThis = evaluate(calleeNode.object, scope, thisArg)
        if (boundThis == null && (optional || calleeNode.optional)) return undefined
        const key = calleeNode.computed
          ? evaluate(calleeNode.property, scope, thisArg)
          : calleeNode.property.name
        fn = getProperty(boundThis, key, optional || calleeNode.optional)
      } else {
        fn = evaluate(node.callee, scope, thisArg)
      }
      if (fn == null && optional) return undefined
      assertCallable(fn)
      const args = node.arguments.map((argument: any) => {
        if (argument.type === 'SpreadElement') {
          throw new CompileError('Spread syntax is not allowed')
        }
        return evaluate(argument, scope, thisArg)
      })
      return fn.apply(boundThis, args)
    }
    case 'AssignmentExpression': {
      const left = node.left
      const right = evaluate(node.right, scope, thisArg)
      if (left.type === 'Identifier') {
        if (UNSAFE_IDENTIFIERS.has(left.name) || isUnsafeKey(left.name)) {
          throw new CompileError(`Assigning "${left.name}" is not allowed`)
        }
        const next = applyAssign(node.operator, scope?.[left.name], right)
        if (scope == null) {
          throw new CompileError('Cannot assign without a scope')
        }
        scope[left.name] = next
        return next
      }
      if (left.type === 'MemberExpression') {
        const object = evaluate(left.object, scope, thisArg)
        const key = left.computed
          ? evaluate(left.property, scope, thisArg)
          : left.property.name
        const current = getProperty(object, key)
        const next = applyAssign(node.operator, current, right)
        return setProperty(object, key, next)
      }
      throw new CompileError('Unsupported assignment target')
    }
    case 'UpdateExpression': {
      const argument = node.argument
      const delta = node.operator === '++' ? 1 : node.operator === '--' ? -1 : null
      if (delta == null) {
        throw new CompileError(`Update operator "${node.operator}" is not allowed`)
      }
      if (argument.type === 'Identifier') {
        const current = resolveIdentifier(argument.name, scope)
        const next = current + delta
        scope[argument.name] = next
        return node.prefix ? next : current
      }
      if (argument.type === 'MemberExpression') {
        const object = evaluate(argument.object, scope, thisArg)
        const key = argument.computed
          ? evaluate(argument.property, scope, thisArg)
          : argument.property.name
        const current = getProperty(object, key)
        const next = current + delta
        setProperty(object, key, next)
        return node.prefix ? next : current
      }
      throw new CompileError('Unsupported update target')
    }
    case 'ArrowFunctionExpression':
    case 'FunctionExpression':
      return createFunction(node, scope, thisArg)
    default:
      throw new CompileError(`Unsupported expression "${node.type}"`)
  }
}

export const parseExpression = (expression: string) => {
  try {
    return parse(`(${expression})`, {
      ecmaVersion: 2020,
      sourceType: 'script',
      allowAwaitOutsideFunction: false,
      allowReturnOutsideFunction: false,
    })
  } catch (error: any) {
    throw new CompileError(error?.message || 'Invalid expression', expression)
  }
}

export const safeCompile = (expression: string, scope: any = {}) => {
  const ast = parseExpression(expression)
  return evaluate(ast, scope)
}

export const unsafeCompile = (expression: string, scope: any = {}) => {
  return new Function('$root', `with($root) { return (${expression}); }`)(scope)
}
