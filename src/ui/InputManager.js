/**
 * InputManager — Unified Keyboard + Mouse PointerLock/Drag + Mobile Touch Controls.
 * Automatically activates sleek touch thumbstick & contextual buttons on touchscreens.
 */
export class InputManager {
  constructor(canvas, callbacks = {}) {
    this.canvas = canvas;
    this.cb = callbacks;
    this.keys = new Set();
    this.isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    this.enabled = false;
    this.uiBlocked = false; // true when Phone or Title screen is open

    this.state = {
      forward: false,
      backward: false,
      left: false,
      right: false,
      sprint: false,
      nitro: false,
      jump: false,
      handbrake: false,
      aim: false,
      fire: false,
      fireJustPressed: false,
      reloadJustPressed: false,
      hornJustPressed: false,
      wheelHeld: false,
      lookDeltaX: 0,
      lookDeltaY: 0,
      mouseLooking: false,
    };

    this._touchStick = { active: false, id: null, startX: 0, startY: 0, dx: 0, dy: 0 };
    this._touchLook = { active: false, id: null, lastX: 0, lastY: 0 };
    this._touchBtns = {
      fire: false,
      aim: false,
      jump: false,
      sprint: false,
      gas: false,
      brake: false,
      drift: false,
      nitro: false,
    };

    this._bindKeyboard();
    this._bindMouse();
    this._bindTouch();
  }

  setEnabled(val) {
    this.enabled = val;
    if (!val) this.resetTransient();
  }

  setUIBlocked(val) {
    this.uiBlocked = val;
    if (val && document.pointerLockElement === this.canvas) {
      document.exitPointerLock?.();
    }
  }

  resetTransient() {
    this.state.fireJustPressed = false;
    this.state.reloadJustPressed = false;
    this.state.hornJustPressed = false;
  }

  _bindKeyboard() {
    window.addEventListener('keydown', (e) => {
      if (!this.enabled) return;
      const code = e.code;

      // Global shortcuts even if Phone open
      if (code === 'KeyP' || code === 'Escape') {
        if (code === 'KeyP') {
          e.preventDefault();
          this.cb.onTogglePhone?.();
          return;
        }
        if (code === 'Escape' && this.uiBlocked) {
          this.cb.onCloseOverlays?.();
          return;
        }
      }

      if (this.uiBlocked) return;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(code)) {
        e.preventDefault();
      }

      if (!this.keys.has(code)) {
        if (code === 'KeyF' || code === 'KeyE') this.cb.onToggleVehicle?.();
        if (code === 'KeyR') this.state.reloadJustPressed = true;
        if (code === 'KeyH') this.state.hornJustPressed = true;
        if (code === 'KeyN') this.cb.onNextRadio?.();
        if (code === 'KeyT') this.cb.onCycleTime?.();
        if (code === 'Tab') this.cb.onSwitchChar?.();
        if (code === 'Digit1') this.cb.onSelectWeapon?.(0);
        if (code === 'Digit2') this.cb.onSelectWeapon?.(1);
        if (code === 'Digit3') this.cb.onSelectWeapon?.(2);
        if (code === 'Digit4') this.cb.onSelectWeapon?.(3);
      }

      this.keys.add(code);
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    window.addEventListener('blur', () => {
      this.keys.clear();
      this.state.fire = false;
      this.state.aim = false;
    });
  }

  _bindMouse() {
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    this.canvas.addEventListener('mousedown', (e) => {
      if (!this.enabled || this.uiBlocked) return;
      this.cb.onUserInteract?.();
      if (e.button === 0) {
        if (!this.isTouch && document.pointerLockElement !== this.canvas) {
          try {
            this.canvas.requestPointerLock?.();
          } catch (_) {}
        }
        this.state.fire = true;
        this.state.fireJustPressed = true;
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
      } else if (e.button === 2) {
        this.state.aim = true;
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) {
        this.state.fire = false;
        dragging = false;
      } else if (e.button === 2) {
        this.state.aim = false;
      }
    });

    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    window.addEventListener('mousemove', (e) => {
      if (!this.enabled || this.uiBlocked) return;
      if (document.pointerLockElement === this.canvas) {
        this.state.lookDeltaX += e.movementX;
        this.state.lookDeltaY += e.movementY;
        this.state.mouseLooking = true;
      } else if (dragging) {
        this.state.lookDeltaX += (e.clientX - lastX) * 1.4;
        this.state.lookDeltaY += (e.clientY - lastY) * 1.4;
        lastX = e.clientX;
        lastY = e.clientY;
        this.state.mouseLooking = true;
      } else {
        this.state.mouseLooking = false;
      }
    });
  }

  _bindTouch() {
    // Camera drag on the 3D canvas
    this.canvas.addEventListener(
      'touchstart',
      (e) => {
        if (!this.enabled || this.uiBlocked) return;
        this.cb.onUserInteract?.();
        for (const t of e.changedTouches) {
          if (t.clientX > window.innerWidth * 0.35 && !this._touchLook.active) {
            this._touchLook.active = true;
            this._touchLook.id = t.identifier;
            this._touchLook.lastX = t.clientX;
            this._touchLook.lastY = t.clientY;
          }
        }
      },
      { passive: true }
    );

    this.canvas.addEventListener(
      'touchmove',
      (e) => {
        if (!this._touchLook.active) return;
        for (const t of e.changedTouches) {
          if (t.identifier === this._touchLook.id) {
            this.state.lookDeltaX += (t.clientX - this._touchLook.lastX) * 1.9;
            this.state.lookDeltaY += (t.clientY - this._touchLook.lastY) * 1.6;
            this._touchLook.lastX = t.clientX;
            this._touchLook.lastY = t.clientY;
            this.state.mouseLooking = true;
          }
        }
      },
      { passive: true }
    );

    const endLook = (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === this._touchLook.id) {
          this._touchLook.active = false;
          this.state.mouseLooking = false;
        }
      }
    };
    this.canvas.addEventListener('touchend', endLook, { passive: true });
    this.canvas.addEventListener('touchcancel', endLook, { passive: true });
  }

  /** Bind DOM elements for virtual thumbstick & mobile action pads */
  bindTouchUI(stickZone, stickKnob, buttons) {
    if (stickZone && stickKnob) {
      stickZone.addEventListener(
        'touchstart',
        (e) => {
          e.preventDefault();
          this.cb.onUserInteract?.();
          const t = e.changedTouches[0];
          const rect = stickZone.getBoundingClientRect();
          this._touchStick.active = true;
          this._touchStick.id = t.identifier;
          this._touchStick.startX = rect.left + rect.width * 0.5;
          this._touchStick.startY = rect.top + rect.height * 0.5;
          this._updateStick(t.clientX, t.clientY, stickKnob);
        },
        { passive: false }
      );
      stickZone.addEventListener(
        'touchmove',
        (e) => {
          e.preventDefault();
          for (const t of e.changedTouches) {
            if (t.identifier === this._touchStick.id) {
              this._updateStick(t.clientX, t.clientY, stickKnob);
            }
          }
        },
        { passive: false }
      );
      const resetStick = (e) => {
        for (const t of e.changedTouches) {
          if (t.identifier === this._touchStick.id) {
            this._touchStick.active = false;
            this._touchStick.dx = 0;
            this._touchStick.dy = 0;
            stickKnob.style.transform = 'translate(0px, 0px)';
          }
        }
      };
      stickZone.addEventListener('touchend', resetStick, { passive: true });
      stickZone.addEventListener('touchcancel', resetStick, { passive: true });
    }

    const bindHold = (el, key, onPress = null) => {
      if (!el) return;
      el.addEventListener(
        'touchstart',
        (e) => {
          e.preventDefault();
          this.cb.onUserInteract?.();
          this._touchBtns[key] = true;
          if (onPress) onPress();
        },
        { passive: false }
      );
      const release = () => {
        this._touchBtns[key] = false;
      };
      el.addEventListener('touchend', release, { passive: true });
      el.addEventListener('touchcancel', release, { passive: true });
    };

    bindHold(buttons.fire, 'fire', () => {
      this.state.fireJustPressed = true;
    });
    bindHold(buttons.aim, 'aim');
    bindHold(buttons.jump, 'jump');
    bindHold(buttons.sprint, 'sprint');
    bindHold(buttons.gas, 'gas');
    bindHold(buttons.brake, 'brake');
    bindHold(buttons.drift, 'drift');
    bindHold(buttons.nitro, 'nitro');
  }

  _updateStick(cx, cy, knob) {
    const maxR = 42;
    let dx = cx - this._touchStick.startX;
    let dy = cy - this._touchStick.startY;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    this._touchStick.dx = dx / maxR;
    this._touchStick.dy = dy / maxR;
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
  }

  sample(inVehicle) {
    const k = this.keys;
    const s = this.state;
    const tb = this._touchBtns;
    const st = this._touchStick;

    if (this.uiBlocked || !this.enabled) {
      s.forward = s.backward = s.left = s.right = s.sprint = s.nitro = s.jump = s.handbrake = s.fire = s.aim = s.wheelHeld = false;
      return s;
    }

    s.forward = k.has('KeyW') || k.has('ArrowUp') || st.dy < -0.25 || (inVehicle && tb.gas);
    s.backward = k.has('KeyS') || k.has('ArrowDown') || st.dy > 0.25 || (inVehicle && tb.brake);
    s.left = k.has('KeyA') || k.has('ArrowLeft') || st.dx < -0.25;
    s.right = k.has('KeyD') || k.has('ArrowRight') || st.dx > 0.25;

    s.sprint = k.has('ShiftLeft') || k.has('ShiftRight') || tb.sprint;
    s.nitro = k.has('ShiftLeft') || k.has('ShiftRight') || tb.nitro;
    s.jump = k.has('Space') || tb.jump;
    s.handbrake = k.has('Space') || tb.drift;
    s.wheelHeld = k.has('KeyQ');

    if (this.isTouch) {
      s.fire = tb.fire;
      s.aim = tb.aim;
    }
    return s;
  }
}
