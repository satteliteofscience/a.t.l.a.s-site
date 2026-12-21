/* AI-assisted. A.T.L.A.S. configurator: rebooting the flight controller into the STM32 ROM DFU over MAVLink, so that the full
 * erase and HEX write can start without the BOOT button. ArduPilot does this on MAV_CMD_PREFLIGHT_REBOOT_SHUTDOWN (246) with
 * param1..4 = 42, 24, 71, 99 on boards whose firmware and bootloader are built with ENABLE_DFU_BOOT (in ArduPilot 4.7.3:
 * Pixhawk6X, CubeOrange/CubeOrangePlus, CUAV-X25-MEGA, TBS_LUCID_H7 and its Wing; not MatekH743, not Uni_IC743Mini).
 * ArduPilot takes this command BEFORE its own ARM check, so the configurator refuses it unless the controller reports DISARMED
 * on a fresh heartbeat over USB. Over a TCP/UDP bridge or a telemetry radio it is never sent: a controller in DFU can only be
 * flashed over its own USB. Pure logic here (no DOM), so tools/check_dfu_reboot.cjs can run it. */
(function (root) {
  'use strict';
  const BOARDS = Object.freeze(['cube-orange-plus', 'holybro-pixhawk-6x-pro', 'cuav-x25-mega', 'tbs-lucid-h7-wing']);
  const COMMAND = 246;                                    // MAV_CMD_PREFLIGHT_REBOOT_SHUTDOWN
  const PARAMS = Object.freeze([42, 24, 71, 99, 0, 0, 0]); // the "reboot to DFU" values ArduPilot checks
  const HEARTBEAT_MS = 4000;

  // the first reason that keeps the command from being sent, or 'ready'
  function blockedBy(s, board, now) {
    if (!BOARDS.includes(board)) return 'board';
    if (!s || s.demo) return s ? 'demo' : 'link';
    if (!s.connected || s.sysid === null || s.sysid === undefined) return 'link';
    if (s.transport !== 'usb') return 'usb';
    if (!(now - s.lastHeartbeat < HEARTBEAT_MS)) return 'stale';
    if (s.armed !== false) return 'armed';
    return 'ready';
  }

  // what the controller answered. ArduPilot reboots inside the command, so a COMMAND_ACK usually never comes: the signs of
  // success are the text "Entering DFU mode" and the USB link dropping right after the command.
  function outcome(r) {
    const text = (r && r.text) || '';
    const ack = r && r.ack;
    if (/Refusing DFU/i.test(text)) return 'secure';
    if (ack && ack.result === 3) return 'unsupported';      // MAV_RESULT_UNSUPPORTED: no DFU reboot in this firmware/board
    if (ack && ack.result !== 0 && ack.result !== 5) return 'rejected';
    if (/Entering DFU/i.test(text) || (ack && ack.result === 0)) return 'entering';
    if (r && r.linkLost) return 'entering';
    return 'noanswer';
  }

  root.AtlasDfuReboot = Object.freeze({ BOARDS, COMMAND, PARAMS, HEARTBEAT_MS, blockedBy, outcome });
})(typeof window !== 'undefined' ? window : globalThis);
