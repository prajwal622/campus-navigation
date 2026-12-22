import * as THREE from 'three';

/**
 * WalkingAvatar — A procedurally animated 3D stick-figure person
 * that walks along a CatmullRomCurve3 path in the campus scene.
 *
 * Features:
 *  - Rounded body: capsule torso, sphere head, limbs (arms / legs)
 *  - Procedural gait animation: leg / arm swing synced to speed
 *  - Soft shadow blob beneath feet
 *  - Orientation: always faces direction of travel
 *  - Controllable speed (slow / normal / fast)
 *  - Pause / Resume
 *  - Optional camera follow mode
 */
export class WalkingAvatar {
  constructor(scene, camera, cameraController) {
    this.scene            = scene;
    this.camera           = camera;
    this.cameraController = cameraController;

    this.curve          = null;     // CatmullRomCurve3 path
    this.progress       = 0;        // 0..1 along curve
    this.speed          = 1.0;      // normalized speed multiplier
    this.paused         = false;
    this.following      = false;    // camera follow mode
    this.active         = false;    // avatar visible & walking

    this._time          = 0;        // accumulated time for gait
    this._pathLength    = 1;        // arc length of curve (metres)
    this._walkComplete  = false;

    this.group          = new THREE.Group();
    this.group.name     = 'walking_avatar';
    this.group.visible  = false;
    this.scene.add(this.group);

    this._buildAvatar();
  }

  // ─────────────────────────────────────────────────────────────────────────
  // BUILD
  // ─────────────────────────────────────────────────────────────────────────

  _buildAvatar() {
    const g = this.group;

    // Materials
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xffcc99,
      roughness: 0.55,
      metalness: 0.05
    });
    const shirtMat = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,      // Deep blue shirt
      roughness: 0.6,
      metalness: 0.05,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.08
    });
    const pantsMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.7,
      metalness: 0.05
    });
    const shoesMat = new THREE.MeshStandardMaterial({
      color: 0x292524,
      roughness: 0.8
    });
    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x1c1917,
      roughness: 0.9
    });
    const bagMat = new THREE.MeshStandardMaterial({
      color: 0x854d0e,
      roughness: 0.65
    });

    // HEAD
    const headGeo = new THREE.SphereGeometry(0.28, 16, 12);
    this._head = new THREE.Mesh(headGeo, skinMat);
    this._head.position.set(0, 1.75, 0);
    this._head.castShadow = true;
    g.add(this._head);

    // Hair cap
    const hairGeo = new THREE.SphereGeometry(0.295, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
    const hair    = new THREE.Mesh(hairGeo, hairMat);
    hair.position.set(0, 1.75, 0);
    g.add(hair);

    // TORSO (shirt)
    const torsoGeo = new THREE.CapsuleGeometry(0.22, 0.50, 8, 10);
    this._torso    = new THREE.Mesh(torsoGeo, shirtMat);
    this._torso.position.set(0, 1.18, 0);
    this._torso.castShadow = true;
    g.add(this._torso);

    // BACKPACK
    const bagGeo = new THREE.BoxGeometry(0.22, 0.34, 0.12);
    this._bag    = new THREE.Mesh(bagGeo, bagMat);
    this._bag.position.set(0, 1.2, -0.25);
    g.add(this._bag);

    // HIPS
    const hipGeo  = new THREE.CapsuleGeometry(0.18, 0.12, 6, 8);
    this._hips    = new THREE.Mesh(hipGeo, pantsMat);
    this._hips.position.set(0, 0.86, 0);
    g.add(this._hips);

    // LEGS ─ L/R thigh + calf + foot groups
    this._leftLeg  = this._buildLeg(pantsMat, shoesMat, -0.13);
    this._rightLeg = this._buildLeg(pantsMat, shoesMat,  0.13);
    g.add(this._leftLeg);
    g.add(this._rightLeg);

    // ARMS ─ L/R upper + forearm groups
    this._leftArm  = this._buildArm(shirtMat, skinMat, -0.24);
    this._rightArm = this._buildArm(shirtMat, skinMat,  0.24);
    g.add(this._leftArm);
    g.add(this._rightArm);

    // SHADOW BLOB (soft ground disc)
    const shadowGeo = new THREE.CircleGeometry(0.35, 24);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this._shadowBlob = new THREE.Mesh(shadowGeo, shadowMat);
    this._shadowBlob.rotation.x = -Math.PI / 2;
    this._shadowBlob.position.set(0, 0.05, 0);
    g.add(this._shadowBlob);

    // INDICATOR RING (glowing pulse ring under avatar)
    const ringGeo = new THREE.RingGeometry(0.42, 0.58, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this._ring = new THREE.Mesh(ringGeo, ringMat);
    this._ring.rotation.x = -Math.PI / 2;
    this._ring.position.set(0, 0.08, 0);
    g.add(this._ring);

    // DESTINATION REACHED STAR BURST (hidden by default)
    this._arrivalGroup = this._buildArrivalBurst();
    g.add(this._arrivalGroup);
  }

  _buildLeg(thighMat, shoeMat, xOffset) {
    const legGroup = new THREE.Group();
    legGroup.position.set(xOffset, 0.82, 0);

    // Thigh
    const thighGeo = new THREE.CapsuleGeometry(0.085, 0.30, 6, 8);
    const thigh    = new THREE.Mesh(thighGeo, thighMat);
    thigh.position.set(0, -0.17, 0);
    legGroup.add(thigh);

    // Calf joint pivot
    const calfPivot = new THREE.Group();
    calfPivot.position.set(0, -0.36, 0);
    legGroup.add(calfPivot);

    // Calf
    const calfGeo = new THREE.CapsuleGeometry(0.072, 0.26, 6, 8);
    const calf    = new THREE.Mesh(calfGeo, thighMat);
    calf.position.set(0, -0.16, 0);
    calfPivot.add(calf);

    // Shoe
    const shoeGeo = new THREE.BoxGeometry(0.12, 0.06, 0.20);
    const shoe    = new THREE.Mesh(shoeGeo, shoeMat);
    shoe.position.set(0, -0.32, 0.045);
    calfPivot.add(shoe);

    legGroup.userData.calfPivot = calfPivot;
    return legGroup;
  }

  _buildArm(sleeveMat, skinMat, xOffset) {
    const armGroup = new THREE.Group();
    armGroup.position.set(xOffset, 1.38, 0);

    // Upper arm
    const upperGeo = new THREE.CapsuleGeometry(0.068, 0.22, 6, 8);
    const upper    = new THREE.Mesh(upperGeo, sleeveMat);
    upper.position.set(0, -0.13, 0);
    armGroup.add(upper);

    // Forearm pivot
    const forearmPivot = new THREE.Group();
    forearmPivot.position.set(0, -0.29, 0);
    armGroup.add(forearmPivot);

    // Forearm
    const forearmGeo = new THREE.CapsuleGeometry(0.055, 0.20, 6, 8);
    const forearm    = new THREE.Mesh(forearmGeo, skinMat);
    forearm.position.set(0, -0.12, 0);
    forearmPivot.add(forearm);

    // Hand
    const handGeo = new THREE.SphereGeometry(0.065, 8, 8);
    const hand    = new THREE.Mesh(handGeo, skinMat);
    hand.position.set(0, -0.24, 0);
    forearmPivot.add(hand);

    armGroup.userData.forearmPivot = forearmPivot;
    return armGroup;
  }

  _buildArrivalBurst() {
    const g = new THREE.Group();
    g.visible = false;

    // Several radiating spikes
    for (let i = 0; i < 8; i++) {
      const angle   = (i / 8) * Math.PI * 2;
      const spikeGeo = new THREE.ConeGeometry(0.05, 0.35, 6);
      const spikeMat = new THREE.MeshBasicMaterial({
        color: 0xfbbf24,
        transparent: true,
        opacity: 0.9
      });
      const spike = new THREE.Mesh(spikeGeo, spikeMat);
      spike.position.set(
        Math.cos(angle) * 0.55,
        2.5,
        Math.sin(angle) * 0.55
      );
      spike.rotation.z = angle + Math.PI / 2;
      g.add(spike);
    }

    // Central star sphere
    const starGeo = new THREE.SphereGeometry(0.14, 12, 12);
    const starMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
    const star = new THREE.Mesh(starGeo, starMat);
    star.position.set(0, 2.5, 0);
    g.add(star);

    return g;
  }

  // ─────────────────────────────────────────────────────────────────────────
  // PUBLIC API
  // ─────────────────────────────────────────────────────────────────────────

  /** Start walking along a CatmullRomCurve3 */
  startWalking(curve) {
    this.curve        = curve;
    this.progress     = 0;
    this._walkComplete = false;
    this._time        = 0;
    this.paused       = false;
    this.active       = true;
    this._arrivalGroup.visible = false;

    // Estimate path length from a dense sample
    this._pathLength = curve.getLength();

    // Position avatar at start
    const startPt = curve.getPointAt(0);
    this.group.position.set(startPt.x, 0, startPt.z);
    this.group.visible = true;
  }

  /** Stop walking and hide avatar */
  stop() {
    this.active  = false;
    this.paused  = false;
    this.curve   = null;
    this.group.visible = false;
    this._arrivalGroup.visible = false;
  }

  togglePause() {
    if (!this.active) return;
    this.paused = !this.paused;
    return this.paused;
  }

  setSpeed(multiplier) {
    this.speed = Math.max(0.2, Math.min(5.0, multiplier));
  }

  setFollowCamera(enabled) {
    this.following = enabled;
  }

  isComplete() {
    return this._walkComplete;
  }

  // ─────────────────────────────────────────────────────────────────────────
  // ANIMATION UPDATE
  // ─────────────────────────────────────────────────────────────────────────

  update(delta, elapsed) {
    if (!this.active || !this.curve) return;

    // Pulse the indicator ring
    const ringPulse = 0.3 + 0.25 * Math.abs(Math.sin(elapsed * 3.5));
    this._ring.material.opacity = ringPulse;
    this._ring.rotation.z       = elapsed * 1.5;

    if (this._walkComplete) {
      // Spin the arrival burst
      if (this._arrivalGroup.visible) {
        this._arrivalGroup.rotation.y += delta * 2.5;
      }
      return;
    }

    if (this.paused) return;

    // ── Advance progress along curve ──────────────────────────────────────
    // Speed: 1.35 m/s walking pace × speed multiplier
    const walkSpeedMps   = 1.35 * this.speed;
    const progressPerSec = walkSpeedMps / Math.max(1, this._pathLength);
    this.progress       += progressPerSec * delta;
    this._time          += delta * this.speed;

    if (this.progress >= 1.0) {
      this.progress     = 1.0;
      this._walkComplete = true;
      this._onArrival();
      return;
    }

    // ── Get position on curve ─────────────────────────────────────────────
    const pos    = this.curve.getPointAt(this.progress);
    const lookAt = this.curve.getTangentAt(this.progress);

    this.group.position.set(pos.x, 0, pos.z);
    // Store last travel direction for external use (e.g. minimap arrow)
    this._lastDir = { x: lookAt.x, z: lookAt.z };

    // ── Orientation: face direction of travel ─────────────────────────────
    if (lookAt.length() > 0.001) {
      const angle = Math.atan2(lookAt.x, lookAt.z);
      this.group.rotation.y = angle;
    }

    // ── Procedural gait animation ─────────────────────────────────────────
    this._animateGait(this._time);

    // ── Optional camera follow mode ───────────────────────────────────────
    if (this.following && this.cameraController) {
      this._updateFollowCamera(pos, lookAt);
    }
  }

  _animateGait(t) {
    const freq  = 2.8;    // gait cycles per second
    const swing = 0.42;   // max leg swing angle (radians)
    const armSw = 0.28;   // max arm swing angle

    const legPhase = Math.sin(t * freq * Math.PI * 2);

    // LEFT LEG: positive swing forward, right leg opposite
    this._leftLeg.rotation.x  =  legPhase * swing;
    this._rightLeg.rotation.x = -legPhase * swing;

    // CALVES: bend trailing leg slightly at knee
    const leftCalf  = this._leftLeg.userData.calfPivot;
    const rightCalf = this._rightLeg.userData.calfPivot;
    leftCalf.rotation.x  = Math.max(0, -legPhase) * 0.55;
    rightCalf.rotation.x = Math.max(0,  legPhase) * 0.55;

    // ARMS: swing opposite to legs (natural gait)
    this._leftArm.rotation.x  = -legPhase * armSw;
    this._rightArm.rotation.x =  legPhase * armSw;

    // Forearm bend slightly on downswing
    const leftForearm  = this._leftArm.userData.forearmPivot;
    const rightForearm = this._rightArm.userData.forearmPivot;
    leftForearm.rotation.x  = Math.max(0, legPhase) * 0.22;
    rightForearm.rotation.x = Math.max(0, -legPhase) * 0.22;

    // BODY BOB: subtle vertical bob and torso sway
    const bob = Math.abs(Math.sin(t * freq * Math.PI * 2)) * 0.045;
    this._torso.position.y  = 1.18 + bob;
    this._head.position.y   = 1.75 + bob * 0.8;
    this._hips.position.y   = 0.86 + bob * 0.3;

    // Slight torso lean forward
    this.group.rotation.x   = -0.04;

    // Lateral sway
    const sway = Math.sin(t * freq * Math.PI) * 0.018;
    this._torso.rotation.z  = sway;
  }

  _onArrival() {
    this._arrivalGroup.visible = true;
    this._arrivalGroup.position.set(0, 0, 0);

    // Freeze gait in neutral standing pose
    this._leftLeg.rotation.x   = 0;
    this._rightLeg.rotation.x  = 0;
    this._leftArm.rotation.x   = 0;
    this._rightArm.rotation.x  = 0;
    this._leftLeg.userData.calfPivot.rotation.x  = 0;
    this._rightLeg.userData.calfPivot.rotation.x = 0;
    this._torso.position.y = 1.18;
    this._head.position.y  = 1.75;

    if (this.onComplete) this.onComplete();
  }

  _updateFollowCamera(avatarPos, tangent) {
    // Place camera behind avatar and slightly elevated
    const behindDist = 16;
    const height     = 10;

    // Offset behind the avatar in its direction of travel
    const behind = new THREE.Vector3(
      -tangent.x * behindDist,
      0,
      -tangent.z * behindDist
    );

    const camTarget = new THREE.Vector3(
      avatarPos.x + behind.x,
      height,
      avatarPos.z + behind.z
    );

    // Smoothly lerp camera position & OrbitControls target so follow mode doesn't fight damping
    this.camera.position.lerp(camTarget, 0.06);

    const lookTarget = new THREE.Vector3(avatarPos.x, 1.2, avatarPos.z);
    if (this.cameraController && this.cameraController.controls) {
      this.cameraController.controls.target.lerp(lookTarget, 0.1);
    } else {
      this.camera.lookAt(lookTarget);
    }
  }
}
