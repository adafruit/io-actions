---
title: "Block: JSONPath Query"
editLink: true
definitionPath: advanced/json_path_query.md
---

# Block: JSONPath Query

Type: `advanced_json_path_query`

![The JSONPath Query block](/block_images/advanced_json_path_query.png "JSONPath Query")

Use **JSONPath Query** to read a value from a JSON feed. For example, if your feed contains `{"sensor-1":22.587,"sensor-2":13.182}`, the path `$.sensor-1` returns the number `22.587`.

## Inputs

- **Data** accepts JSON text. Connect [Get Feed Value](/blocks/feeds/get_value.md), a variable, or a text block.
- **Path** selects the value to read. Start with `$` for the whole document. Replace the example path `$.store.book[0].title` with one that fits your data. You can also build the path with other blocks. The Action checks the resulting path each time it runs.

## Path examples

Try these paths with the following feed value.

```json
{
  "room": "greenhouse",
  "readings": [
    {"temp": 19, "humidity": 60},
    {"temp": 21, "humidity": 58},
    {"temp": 24, "humidity": 53}
  ],
  "fan:on": true
}
```

| Path | What it selects | Result |
| --- | --- | --- |
| `$.room` | Room name | `greenhouse` |
| `$["fan:on"]` | A key containing punctuation | `true` |
| `$.readings[0].temp` | First temperature | `19` |
| `$.readings[-1].temp` | Last temperature | `24` |
| `$.readings[*].temp` | Every temperature | `[19,21,24]` |
| `$.readings[0:2].temp` | Temperatures at indexes 0 and 1 | `[19,21]` |
| `$.readings[::2].temp` | Every other temperature | `[19,24]` |
| `$..humidity` | Humidity values at any depth | `[60,58,53]` |

Indexes start at zero. A slice `[start:stop:step]` excludes the stop index and takes a positive step. Use `.*` or `[*]` to select all immediate children. For keys containing spaces, dots, or punctuation, use brackets and quotes as in `$["fan:on"]`.

## Results

A single match keeps its type for text, numbers, and booleans. A single object or array comes back as JSON text. Multiple matches come back as a JSON array in a text string. A missing value or a single `null` returns an empty string.

## Supported syntax

The block supports a subset of JSONPath. Filters, scripts, and unions such as `[0,2]` cause an error when the Action runs. To check whether the latest temperature exceeds 23, set **Path** to `$.readings[-1].temp`. Connect the block’s output to [Compare Numbers](/blocks/math/compare.md) and use the comparison in a [Conditional](/blocks/logic/if.md).

Queries can use up to 1,024 bytes and 64 steps. The block accepts up to 512 KiB of JSON nested up to 100 levels deep. It stops with an error if it visits more than 50,000 nodes, selects more than 4,096 matches in one step, or produces more than 512 KiB of output.
