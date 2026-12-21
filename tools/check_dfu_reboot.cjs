/* AI-assisted. "Reboot to DFU" in the configurator (js/configurator/dfu-reboot.js, AtlasCC.rebootToDfu, the button in the DFU
 * panel). ArduPilot 4.7.3 (libraries/GCS_MAVLink/GCS_Common.cpp, handle_preflight_reboot) reboots into the STM32 ROM DFU on
 * MAV_CMD_PREFLIGHT_REBOOT_SHUTDOWN with param1..4 = 42, 24, 71, 99 when the board is built with HAL_ENABLE_DFU_BOOT
 * (hwdef ENABLE_DFU_BOOT 1: Pixhawk6X, CubeOrange (CubeOrangePlus includes it), CUAV-X25-MEGA, TBS_LUCID_H7 (the Wing includes it);
 * not MatekH743, not Uni_IC743Mini), and it does so BEFORE its own "refuse reboot when armed" check. So the configurator must
 * refuse it itself unless the controller is DISARMED on a fresh USB heartbeat. */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = p => fs.readFileSync(p, 'utf8');

// the pure logic
const ctx = { window: {} };
vm.runInNewContext(read('js/configurator/dfu-reboot.js'), ctx);
const R = ctx.window.AtlasDfuReboot;
assert.ok(R, 'AtlasDfuReboot exported');
assert.deepEqual([...R.BOARDS].sort(), ['cuav-x25-mega', 'cube-orange-plus', 'holybro-pixhawk-6x-pro', 'tbs-lucid-h7-wing']);
assert.equal(R.COMMAND, 246);
assert.deepEqual([...R.PARAMS], [42, 24, 71, 99, 0, 0, 0]);

const now = 100000;
const live = { connected: true, demo: false, sysid: 1, transport: 'usb', lastHeartbeat: now - 500, armed: false };
const gate = (patch, board = 'holybro-pixhawk-6x-pro') => R.blockedBy({ ...live, ...patch }, board, now);
assert.equal(gate({}), 'ready');
for (const b of R.BOARDS) assert.equal(gate({}, b), 'ready', b);
assert.equal(gate({}, 'matek-h743-wing-v3'), 'board', 'Matek enters DFU with BOOT only');
assert.equal(gate({}, 'uni-ic743-mini'), 'board', 'Uni-IC743 Mini enters DFU with BOOT only');
assert.equal(gate({ armed: true }), 'armed', 'never while ARMED');
assert.equal(gate({ armed: null }), 'armed', 'never while the ARM state is unknown');
assert.equal(gate({ armed: undefined }), 'armed');
assert.equal(gate({ transport: 'bridge' }), 'usb', 'never over TCP/UDP or a telemetry radio');
assert.equal(gate({ transport: null }), 'usb');
assert.equal(gate({ demo: true }), 'demo');
assert.equal(gate({ connected: false }), 'link');
assert.equal(gate({ sysid: null }), 'link');
assert.equal(gate({ lastHeartbeat: now - 4000 }), 'stale', 'heartbeat must be fresh');
assert.equal(gate({ lastHeartbeat: undefined }), 'stale');
assert.equal(R.blockedBy(null, 'cube-orange-plus', now), 'link');
assert.equal(gate({ armed: true, transport: 'bridge' }, 'matek-h743-wing-v3'), 'board');

// what the answer means (ArduPilot reboots inside the command: the text and the link dropping are the usual signs)
assert.equal(R.outcome({ text: 'Entering DFU mode' }), 'entering');
assert.equal(R.outcome({ ack: { result: 0 } }), 'entering');
assert.equal(R.outcome({ linkLost: true }), 'entering');
assert.equal(R.outcome({ text: 'Refusing DFU for secure firmware', ack: { result: 4 } }), 'secure');
assert.equal(R.outcome({ ack: { result: 3 } }), 'unsupported', 'boards without HAL_ENABLE_DFU_BOOT answer UNSUPPORTED (param1 42 is not 1 or 3)');
assert.equal(R.outcome({ ack: { result: 3 }, linkLost: true }), 'unsupported');
assert.equal(R.outcome({ ack: { result: 1 } }), 'rejected');
assert.equal(R.outcome({ ack: { result: 4 } }), 'rejected');
assert.equal(R.outcome({}), 'noanswer');
assert.equal(R.outcome(null), 'noanswer');

// the COMMAND_LONG the configurator sends
const mctx = { window: {}, TextEncoder, TextDecoder, Uint8Array, DataView };
vm.runInNewContext(read('js/configurator/mavlink.js'), mctx);
const M = mctx.window.AtlasMAV;
const payload = M.commandLong(1, 1, R.COMMAND, [...R.PARAMS]);
const v = new DataView(payload.buffer, payload.byteOffset, payload.byteLength);
assert.deepEqual([0, 1, 2, 3].map(i => v.getFloat32(i * 4, true)), [42, 24, 71, 99]);
assert.equal(v.getUint16(28, true), 246);

// the controller API refuses it by the same gate, plus any parameter write in progress, and sends exactly that command
const cfg = read('js/configurator/configurator.js');
const api = cfg.slice(cfg.indexOf('rebootToDfu:()=>{'), cfg.indexOf('command:(id,p=[])=>'));
assert.ok(api.length > 100, 'AtlasCC.rebootToDfu exists');
assert.ok(api.includes("R.blockedBy({connected:state.connected,demo:state.demo,sysid:state.sysid,transport:state.transport,lastHeartbeat:state.lastHeartbeat,armed:state.armed},state.selectedBoard,Date.now())!=='ready'"), 'API gate');
for (const busy of ['state.writeWait', 'state.servoConfigBusy', 'state.bulk?.running', 'orderCommandPending']) assert.ok(api.includes(busy), busy);
assert.ok(api.includes('transmit(76,M.commandLong(state.sysid,state.compid,R.COMMAND,[...R.PARAMS]))'), 'sends 246 with 42/24/71/99');

// the page: the button, the script before the configurator, the panel logic and its texts
const html = read('configurator.html');
assert.ok(html.includes('<button id="dfuRebootBtn" class="cc-button outline" type="button" data-dfu-t="rebootDfu" disabled>'), 'button, disabled until the gate opens');
assert.ok(html.includes('id="dfuRebootGate"'), 'gate chip');
assert.ok(html.indexOf('js/configurator/dfu-reboot.js') > 0 && html.indexOf('js/configurator/dfu-reboot.js') < html.indexOf('js/configurator/configurator.js'), 'dfu-reboot.js loads before configurator.js');
const ui = read('js/configurator/dfu-ui.js');
const flow = ui.slice(ui.indexOf('async function rebootToDfu(){'), ui.indexOf('async function flash(){'));
assert.ok(flow.indexOf('confirm(') > 0 && flow.indexOf('confirm(') < flow.indexOf('window.AtlasCC.rebootToDfu()'), 'operator confirmation before sending');
assert.ok(flow.split("rebootGate()!=='ready'").length - 1 >= 2, 'the gate is checked again after the confirmation dialog');
assert.ok(flow.indexOf('nextMessage(') < flow.indexOf('window.AtlasCC.rebootToDfu()'), 'listening starts before the command is sent');
assert.ok(ui.includes("btn.disabled=rebootBusy||busy||gate!=='ready';"), 'button disabled during DFU operations and when blocked');
assert.ok(ui.includes("$('dfuRebootBtn').addEventListener('click',rebootToDfu);"));
assert.ok(!flow.includes('requestDevice'), 'no automatic WebUSB chooser: "Connect DFU" stays the operator\'s click');
const T = ui.slice(ui.indexOf('const T={'), ui.indexOf('const CUBE_T={'));
for (const lang of ['ru', 'uk', 'en']) {
  const block = T.slice(T.indexOf(`${lang}:{`));
  for (const key of ['rebootDfu', 'rbSending', 'rb_board', 'rb_demo', 'rb_link', 'rb_usb', 'rb_stale', 'rb_armed', 'rb_ready', 'rbConfirm', 'rbEntering', 'rbUnsupported', 'rbSecure', 'rbRejected', 'rbNoAnswer'])
    assert.ok(block.includes(`${key}:'`), `${lang}.${key}`);
}
// Cube: no more ".apj preferred", the button instead (the user installs every version by a full erase and the HEX)
const cube = ui.slice(ui.indexOf('const CUBE_T={'), ui.indexOf('const UNI_T={'));
assert.ok(!/\.apj/i.test(cube), 'Cube DFU texts do not recommend .apj');
for (const t of ['кнопкой «Перезагрузить в DFU»', 'кнопкою «Перезавантажити в DFU»', 'the “Reboot to DFU” button']) assert.ok(cube.includes(t), t);
const quick = read('js/configurator/quick-setup.js');
assert.ok(!/Cube[^.']*\.apj|\.apj[^.']*Cube/.test(quick), 'quick setup does not send Cube users to .apj');
console.log('PASS: Reboot to DFU: 246 with 42/24/71/99, only DISARMED on a fresh USB heartbeat, four boards with ENABLE_DFU_BOOT, confirmation, answer handling, texts.');
