/** @type {import('#types').BlockDefinitionRaw} */
export default {
  type: 'advanced_json_path_query',
  bytecodeKey: "jsonPathQuery",
  name: "JSONPath Query",

  colour: '#6B7280',
  inputsInline: true,

  description: "Extract specific values from JSON data using JSONPath query syntax. Select keys and array elements with a path. Filters and scripts are unsupported.",

  connections: {
    mode: "value",
    output: "expression",
  },

  template: `
    JSONPath Query |CENTER
    Data: %DATA
    Path: %PATH
  `,

  inputs: {
    DATA: {
      description: "Connect a feed value, variable, or text block containing JSON.",
      check: "expression",
      shadow: "io_text"
    },
    PATH: {
      description: "Start at $ and select keys or array elements. For example, $.store.book[0].title reads the first book’s title. The Action checks the path each time it runs.",
      check: "expression",
      shadow: {
        type: "io_text",
        fields: {
          TEXT: '$.store.book[0].title'
        }
      }
    }
  },

  generators: {
    json: (block, generator) => {
      const
        path = generator.valueToCode(block, 'PATH', 0) || null,
        data = generator.valueToCode(block, 'DATA', 0) || null,
        blockPayload = JSON.stringify({
          jsonPathQuery: {
            path: JSON.parse(path),
            data: JSON.parse(data)
          },
        })
      return [ blockPayload, 0 ]
    }
  },

  regenerators: {
    json: (blockObject, helpers) => {
      const
        { path, data } = blockObject.jsonPathQuery,
        inputs = {
          DATA: helpers.expressionToBlock(data, { shadow: "io_text" }),
          PATH: helpers.expressionToBlock(path, {
            shadow: {
              type: "io_text",
              fields: {
                TEXT: '$.store.book[0].title'
              }
            }
          })
        }
      return { type: 'advanced_json_path_query', inputs }
    }
  }
}
