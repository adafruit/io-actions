import { test, expect, PARK } from '../helpers.js'


test.describe('mutator popups', () => {
  test('cog opens the popup and clicking it again closes it', async ({ open, h, clickAt }) => {
    await open()
    const root = await h('rootId')

    await clickAt(await h('mutatorCenter', root))
    await expect.poll(() => h('mutatorOpen', root)).toBe(true)

    await clickAt(await h('mutatorCenter', root))
    await expect.poll(() => h('mutatorOpen', root)).toBe(false)
  })

  // app/scripts/hacks.js closes open popups on any outside click
  test('clicking outside closes the popup', async ({ open, h, clickAt }) => {
    await open()
    const root = await h('rootId')

    await clickAt(await h('mutatorCenter', root))
    await expect.poll(() => h('mutatorOpen', root)).toBe(true)

    await clickAt(PARK)
    await expect.poll(() => h('mutatorOpen', root)).toBe(false)
  })

  // Blockly draws dropdown menus outside the popup, so the outside-click
  // handler must not treat picking an option as a click outside
  test('picking a dropdown option inside a popup keeps it open and applies it', async ({ open, h, clickAt }) => {
    await open({ workspace: 'empty', orphans: 'off' })
    const
      scheduleId = await h('append', { type: 'on_schedule', x: 200, y: 150 }),
      minuteId = await h('append', { type: 'one_minute', fields: { MINUTE: '15' } }),
      scheduleMinute = async () => (await h('saveWorkspace')).blocks.blocks
        .find(block => block.type === 'on_schedule')?.inputs?.MINUTE?.block?.fields?.MINUTE
    await h('connect', scheduleId, 'MINUTE', minuteId)

    await clickAt(await h('mutatorCenter', minuteId))
    await expect.poll(() => h('mutatorOpen', minuteId)).toBe(true)

    await clickAt(await h('mutatorFieldCenter', minuteId, 'one_minute', 'MINUTE'))
    await expect.poll(() => h('dropdownOpen')).toBe(true)

    await clickAt(await h('dropdownOptionCenter', '10'))
    await expect.poll(() => h('dropdownOpen')).toBe(false)
    await expect.poll(() => h('mutatorOpen', minuteId)).toBe(true)
    await expect.poll(() => h('mutatorFieldValue', minuteId, 'one_minute', 'MINUTE')).toBe('10')

    // closing the popup (it swaps in a fresh minute block) applies the choice
    await clickAt(PARK)
    await expect.poll(scheduleMinute).toBe('10')
  })

  test('schedule chips open their settings popup', async ({ open, h, clickAt }) => {
    await open({ workspace: 'empty' })
    const id = await h('append', { type: 'days_of_week', x: 300, y: 200 })

    await clickAt(await h('mutatorCenter', id))
    await expect.poll(() => h('mutatorOpen', id)).toBe(true)
  })
})
