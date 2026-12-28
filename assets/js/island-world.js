/* 《三國別演了》高精緻低多邊形 3D 微縮群島引擎 (Three.js)
 * 包含：三層有機海岸島體、每島 5+ 專屬微縮地標、粗白邊角色貼紙立牌、
 *       陰影／漸層天空／浪花／遠山／木橋彩旗／帆船／雲朵飛鳥熱氣球、
 *       原創松鼠兔子鴨子蝴蝶與可點擊散步島民、日夜平滑切換與夜燈系統。
 */
(function () {
  "use strict";

  function isWebGLAvailable() {
    try {
      var testCanvas = document.createElement("canvas");
      return !!(
        window.WebGLRenderingContext &&
        (testCanvas.getContext("webgl2") ||
          testCanvas.getContext("webgl") ||
          testCanvas.getContext("experimental-webgl"))
      );
    } catch (e) {
      return false;
    }
  }

  // 有機海岸線半徑擾動函數（避免正六角柱）
  function islandRadiusAt(island, theta) {
    var s = island.seed || 1;
    var wave =
      1 +
      0.105 * Math.sin(3 * theta + s) +
      0.055 * Math.cos(5 * theta - s * 1.6) +
      0.028 * Math.sin(7 * theta + s * 0.7);
    return island.radius * wave;
  }

  // 建立自訂有機三層台地幾何體
  function createOrganicLayerGeo(island, scaleXZ, bottomY, topY, segs) {
    var THREE = window.THREE;
    segs = segs || 28;
    var positions = [];
    var indices = [];

    // 頂面中心 (0), 底面中心 (1)
    positions.push(0, topY, 0);
    positions.push(0, bottomY, 0);

    for (var i = 0; i < segs; i++) {
      var theta = (i / segs) * Math.PI * 2;
      var r = islandRadiusAt(island, theta) * scaleXZ;
      var rBot = r * 1.07;
      var vx = Math.cos(theta) * r;
      var vz = Math.sin(theta) * r;
      var bx = Math.cos(theta) * rBot;
      var bz = Math.sin(theta) * rBot;
      // top ring index: 2 + i*2, bottom ring index: 3 + i*2
      positions.push(vx, topY, vz);
      positions.push(bx, bottomY, bz);
    }

    for (var j = 0; j < segs; j++) {
      var next = (j + 1) % segs;
      var t0 = 2 + j * 2;
      var b0 = 3 + j * 2;
      var t1 = 2 + next * 2;
      var b1 = 3 + next * 2;
      // 頂面
      indices.push(0, t1, t0);
      // 側面
      indices.push(t0, t1, b1);
      indices.push(t0, b1, b0);
      // 底面
      indices.push(1, b0, b1);
    }

    var geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  // 建立白色浪花外環幾何體
  function createFoamRingGeo(island, segs) {
    var THREE = window.THREE;
    segs = segs || 36;
    var positions = [];
    var indices = [];
    for (var i = 0; i < segs; i++) {
      var theta = (i / segs) * Math.PI * 2;
      var rInner = islandRadiusAt(island, theta) * 1.05;
      var rOuter = rInner + 0.34 + 0.08 * Math.sin(theta * 6 + (island.seed || 1));
      positions.push(Math.cos(theta) * rInner, 0, Math.sin(theta) * rInner);
      positions.push(Math.cos(theta) * rOuter, 0, Math.sin(theta) * rOuter);
    }
    for (var j = 0; j < segs; j++) {
      var next = (j + 1) % segs;
      var i0 = j * 2;
      var o0 = j * 2 + 1;
      var i1 = next * 2;
      var o1 = next * 2 + 1;
      indices.push(i0, o0, o1);
      indices.push(i0, o1, i1);
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  // 建立粗白邊剪貼立牌材質（載入既有 .webp 角色插畫，零 3D 中文字）
  function createStickerStandeeTexture(avatarUrl, fallbackColor) {
    var THREE = window.THREE;
    var canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    var ctx = canvas.getContext("2d");

    function drawFrame(img) {
      ctx.clearRect(0, 0, 256, 256);
      // 柔和陰影＋粗白邊剪貼圓角外框
      ctx.save();
      ctx.shadowColor = "rgba(42, 31, 26, 0.35)";
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 5;
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(128, 128, 112, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.arc(128, 128, 98, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = fallbackColor || "#F3E8D5";
      ctx.fillRect(0, 0, 256, 256);
      if (img) {
        ctx.drawImage(img, 24, 18, 208, 208);
      }
      ctx.restore();

      // 金色細內框增加節目主視覺質感
      ctx.strokeStyle = "#C88A22";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(128, 128, 99, 0, Math.PI * 2);
      ctx.stroke();
    }

    drawFrame(null);
    var tex = new THREE.CanvasTexture(canvas);
    tex.encoding = THREE.sRGBEncoding;

    if (avatarUrl) {
      var img = new Image();
      img.onload = function () {
        drawFrame(img);
        tex.needsUpdate = true;
      };
      img.src = avatarUrl;
    }
    return tex;
  }

  // 建立書齋發光書架窗格紋理（純幾何書脊＋暖光，無任何文字）
  function createBookshelfWindowTexture() {
    var THREE = window.THREE;
    var canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 128;
    var ctx = canvas.getContext("2d");

    var grad = ctx.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0, "#FFE2A6");
    grad.addColorStop(1, "#D88934");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 128);

    // 三層木書架與書脊色塊
    var shelfY = [36, 78, 118];
    var bookColors = ["#8A2323", "#2E5E4E", "#4A6FA5", "#C88A22", "#6A4C3C"];
    shelfY.forEach(function (sy, rowIdx) {
      ctx.fillStyle = "#5B361F";
      ctx.fillRect(0, sy, 256, 8);
      var bx = 10;
      var ci = rowIdx * 2;
      while (bx < 240) {
        var bw = 10 + ((ci * 7) % 10);
        var bh = 22 + ((ci * 5) % 11);
        ctx.fillStyle = bookColors[ci % bookColors.length];
        ctx.fillRect(bx, sy - bh, bw, bh);
        bx += bw + 3;
        ci += 1;
      }
    });

    // 深色窗櫺格線
    ctx.strokeStyle = "#2E1A12";
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, 250, 122);
    ctx.beginPath();
    ctx.moveTo(128, 0);
    ctx.lineTo(128, 128);
    ctx.moveTo(0, 64);
    ctx.lineTo(256, 64);
    ctx.stroke();

    var tex = new THREE.CanvasTexture(canvas);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // 建立太陽／月亮柔和光暈 Sprite 紋理
  function createGlowTexture(innerHex, midHex) {
    var THREE = window.THREE;
    var canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    var ctx = canvas.getContext("2d");
    var g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    g.addColorStop(0, innerHex);
    g.addColorStop(0.35, midHex);
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    var tex = new THREE.CanvasTexture(canvas);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createWorld(opts) {
    if (window.__THREE_LOAD_FAILED__ || !window.THREE || !isWebGLAvailable()) {
      return null;
    }

    var THREE = window.THREE;
    // v3：以 sRGB 解讀所有色碼，避免整體畫面泛白、彩度不足
    if (THREE.ColorManagement) {
      THREE.ColorManagement.legacyMode = false;
    }
    var DATA = opts.data;
    var canvas = opts.canvas;
    var wrap = opts.wrap;
    var pinLayer = opts.pinLayer;

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: false,
        powerPreference: "high-performance"
      });
    } catch (e) {
      return null;
    }

    var isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.96;
    renderer.outputEncoding = THREE.sRGBEncoding;

    var scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x6faec2, 0.0085);

    var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 180);

    // 漸層天空穹頂
    var skyUniforms = {
      uTop: { value: new THREE.Color(0x5da9d6) },
      uHorizon: { value: new THREE.Color(0xf7dfb9) }
    };
    var skyMat = new THREE.ShaderMaterial({
      uniforms: skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      vertexShader:
        "varying vec3 vWorldPos; void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vWorldPos = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }",
      fragmentShader:
        "uniform vec3 uTop; uniform vec3 uHorizon; varying vec3 vWorldPos; void main(){ float h = clamp(normalize(vWorldPos).y * 1.45 + 0.12, 0.0, 1.0); gl_FragColor = linearToOutputTexel(vec4(mix(uHorizon, uTop, pow(h, 0.72)), 1.0)); }"
    });
    var skyDome = new THREE.Mesh(new THREE.SphereGeometry(95, 24, 16), skyMat);
    scene.add(skyDome);

    // 夜晚星空
    var starGeo = new THREE.BufferGeometry();
    var starCount = 260;
    var starPos = new Float32Array(starCount * 3);
    for (var si = 0; si < starCount; si++) {
      var st = Math.random() * Math.PI * 2;
      var sp = 0.22 + Math.random() * 1.05;
      var sr = 76;
      starPos[si * 3] = Math.cos(st) * Math.cos(sp) * sr;
      starPos[si * 3 + 1] = Math.sin(sp) * sr;
      starPos[si * 3 + 2] = Math.sin(st) * Math.cos(sp) * sr;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    var starMat = new THREE.PointsMaterial({ color: 0xfff3cb, size: 0.75, transparent: true, opacity: 0 });
    var starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // 太陽／月亮光暈
    var sunSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: createGlowTexture("rgba(255,248,210,1)", "rgba(255,205,112,0.55)"),
        transparent: true,
        depthWrite: false
      })
    );
    sunSprite.scale.set(9, 9, 1);
    sunSprite.position.set(22, 26, -24);
    scene.add(sunSprite);

    // 白天彩虹弧線
    var rainbowGroup = new THREE.Group();
    var rainbowColors = [0xe86a58, 0xf2a649, 0xf5dc6c, 0x76c077, 0x61a8db];
    rainbowColors.forEach(function (rc, rIdx) {
      var rGeo = new THREE.TorusGeometry(24 - rIdx * 0.42, 0.16, 6, 36, Math.PI);
      var rMat = new THREE.MeshBasicMaterial({ color: rc, transparent: true, opacity: 0.26, depthWrite: false });
      var arc = new THREE.Mesh(rGeo, rMat);
      rainbowGroup.add(arc);
    });
    rainbowGroup.position.set(0, -1.5, -24);
    rainbowGroup.rotation.y = 0.22;
    scene.add(rainbowGroup);

    // 燈光系統
    var hemiLight = new THREE.HemisphereLight(0xfff5e4, 0x1c4f5f, 0.85);
    scene.add(hemiLight);

    var sunLight = new THREE.DirectionalLight(0xffe9c2, 1.15);
    sunLight.position.set(18, 26, 15);
    sunLight.castShadow = true;
    var smSize = isMobile ? 1024 : 2048;
    sunLight.shadow.mapSize.set(smSize, smSize);
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 75;
    sunLight.shadow.camera.left = -22;
    sunLight.shadow.camera.right = 22;
    sunLight.shadow.camera.top = 22;
    sunLight.shadow.camera.bottom = -22;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    var nightCenterLight = new THREE.PointLight(0xffb44c, 0, 26, 1.5);
    nightCenterLight.position.set(0, 5.5, 0);
    scene.add(nightCenterLight);

    // 共用基礎幾何與柔和調色盤材質
    var boxGeo = new THREE.BoxGeometry(1, 1, 1);
    var coneGeo = new THREE.ConeGeometry(0.5, 1, 7);
    var cylGeo = new THREE.CylinderGeometry(0.5, 0.5, 1, 8);
    var sphereGeo = new THREE.SphereGeometry(0.5, 9, 7);

    var shared = {
      wood: new THREE.MeshStandardMaterial({ color: 0x7c4c29, roughness: 0.85, flatShading: true }),
      woodDark: new THREE.MeshStandardMaterial({ color: 0x523119, roughness: 0.88, flatShading: true }),
      stone: new THREE.MeshStandardMaterial({ color: 0x9b948a, roughness: 0.9, flatShading: true }),
      stoneDark: new THREE.MeshStandardMaterial({ color: 0x696159, roughness: 0.92, flatShading: true }),
      crimson: new THREE.MeshStandardMaterial({ color: 0x8a2323, roughness: 0.65, flatShading: true }),
      crimsonBright: new THREE.MeshStandardMaterial({ color: 0xc2382b, roughness: 0.6, flatShading: true }),
      gold: new THREE.MeshStandardMaterial({ color: 0xf0b23e, roughness: 0.35, metalness: 0.35, flatShading: true }),
      studyGreen: new THREE.MeshStandardMaterial({ color: 0x1e4a3b, roughness: 0.78, flatShading: true }),
      roofDark: new THREE.MeshStandardMaterial({ color: 0x421a1a, roughness: 0.75, flatShading: true }),
      paper: new THREE.MeshStandardMaterial({ color: 0xfbf5ea, roughness: 0.8, flatShading: true }),
      steel: new THREE.MeshStandardMaterial({ color: 0xc4ccd2, metalness: 0.55, roughness: 0.35, flatShading: true }),
      sakura: new THREE.MeshStandardMaterial({ color: 0xf5a9c4, roughness: 0.78, flatShading: true }),
      sakuraDeep: new THREE.MeshStandardMaterial({ color: 0xe684a8, roughness: 0.8, flatShading: true }),
      leafLight: new THREE.MeshStandardMaterial({ color: 0x6ea458, roughness: 0.82, flatShading: true }),
      leafDeep: new THREE.MeshStandardMaterial({ color: 0x3b6e42, roughness: 0.85, flatShading: true }),
      bamboo: new THREE.MeshStandardMaterial({ color: 0x599850, roughness: 0.7, flatShading: true }),
      waterBlue: new THREE.MeshStandardMaterial({ color: 0x56b4cc, roughness: 0.25, metalness: 0.15 }),
      flame: new THREE.MeshStandardMaterial({ color: 0xff6e30, emissive: 0xe84414, emissiveIntensity: 1.0, flatShading: true }),
      flameCore: new THREE.MeshStandardMaterial({ color: 0xffe066, emissive: 0xffaa22, emissiveIntensity: 1.15, flatShading: true }),
      warmWindow: new THREE.MeshStandardMaterial({
        map: createBookshelfWindowTexture(),
        emissive: 0xffb347,
        emissiveIntensity: 0.45,
        roughness: 0.4
      }),
      lampBulb: new THREE.MeshStandardMaterial({
        color: 0xffe79e,
        emissive: 0xffb838,
        emissiveIntensity: 0.45,
        roughness: 0.3
      }),
      lanternRed: new THREE.MeshStandardMaterial({
        color: 0xd93829,
        emissive: 0xd93829,
        emissiveIntensity: 0.3,
        roughness: 0.5
      }),
      fogSand: new THREE.MeshStandardMaterial({ color: 0xb4c2c9, transparent: true, opacity: 0.58, roughness: 0.9, flatShading: true }),
      fogRock: new THREE.MeshStandardMaterial({ color: 0x5a6e78, transparent: true, opacity: 0.62, roughness: 0.92, flatShading: true }),
      fogGrass: new THREE.MeshStandardMaterial({ color: 0x738e93, transparent: true, opacity: 0.58, roughness: 0.9, flatShading: true }),
      fogSilhouette: new THREE.MeshStandardMaterial({ color: 0x455b66, transparent: true, opacity: 0.68, roughness: 0.95, flatShading: true }),
      fogPuff: new THREE.MeshStandardMaterial({ color: 0xe6f0f5, transparent: true, opacity: 0.38, roughness: 1, depthWrite: false }),
      foam: new THREE.MeshBasicMaterial({ color: 0xf4fbff, transparent: true, opacity: 0.62, depthWrite: false }),
      farMtn: new THREE.MeshStandardMaterial({ color: 0x265464, roughness: 0.95, flatShading: true }),
      cloud: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, flatShading: true }),
      skin: new THREE.MeshStandardMaterial({ color: 0xf6d1aa, roughness: 0.8, flatShading: true })
    };

    var nightBulbGlowList = [];
    var redLanternGlowList = [];
    var rotatingProps = [];
    var wavingFlags = [];
    var flameMeshes = [];
    var fogPuffs = [];
    var foamRings = [];
    var lighthouseBeams = [];
    var waterfallDrops = [];
    var waterfallSplashes = [];
    var fireGlowDiscs = [];
    var animatedOars = [];
    var jumpingFish = [];
    var floatingProps = [];
    var risingProps = [];
    var clickableIslandMeshes = [];
    var clickableEntityMeshes = [];
    var loreMarkerGeo = new THREE.OctahedronGeometry(0.11, 0);
    var loreMarkersById = {};
    var burstParticles = [];
    var burstGeo = new THREE.OctahedronGeometry(0.09, 0);
    function triggerSparkleBurst(wx, wy, wz, hexColor, count) {
      if (worldState.reducedMotion) return;
      var n = count || 16;
      for (var bi = 0; bi < n; bi++) {
        var bMat = new THREE.MeshBasicMaterial({ color: hexColor || 0xffdc66, transparent: true, opacity: 1 });
        var pm = new THREE.Mesh(burstGeo, bMat);
        pm.position.set(wx, wy, wz);
        var th = Math.random() * Math.PI * 2;
        var phi = Math.random() * Math.PI * 0.72;
        var spd = 1.6 + Math.random() * 2.8;
        scene.add(pm);
        burstParticles.push({
          mesh: pm,
          mat: bMat,
          vx: Math.cos(th) * Math.sin(phi) * spd,
          vy: Math.cos(phi) * spd + 1.4,
          vz: Math.sin(th) * Math.sin(phi) * spd,
          life: 0,
          maxLife: 0.75 + Math.random() * 0.45
        });
      }
    }
    function celebrateFireworks() {
      var palette = [0xff4b3e, 0xffd152, 0x45e0a8, 0xff8ec4];
      var spots = [
        [0, 5.2, 0],
        [-3.4, 6.0, -2.2],
        [3.6, 5.8, -1.8],
        [0.4, 6.4, 2.8]
      ];
      spots.forEach(function (sp, idx) {
        setTimeout(function () {
          triggerSparkleBurst(sp[0], sp[1], sp[2], palette[idx % palette.length], 24);
        }, idx * 280);
      });
    }
    function addLoreHotspot(parent, x, y, z, hitR, hitH, markerY, entity) {
      var hit = new THREE.Mesh(
        new THREE.CylinderGeometry(hitR, hitR, hitH, 8),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hit.position.set(x, y + hitH * 0.5, z);
      hit.userData.entity = entity;
      parent.add(hit);
      clickableEntityMeshes.push(hit);
      if (markerY !== null && markerY !== undefined) {
        var mMat = new THREE.MeshStandardMaterial({
          color: 0xffe27a,
          emissive: 0xf0a828,
          emissiveIntensity: 0.55,
          roughness: 0.25,
          metalness: 0.4,
          flatShading: true
        });
        var gem = new THREE.Mesh(loreMarkerGeo, mMat);
        gem.position.set(x, markerY, z);
        parent.add(gem);
        floatingProps.push({ mesh: gem, baseY: markerY, amp: 0.08, speed: 2.4, phase: (x + z) * 0.7 });
        if (entity && entity.loreId) {
          if (!loreMarkersById[entity.loreId]) loreMarkersById[entity.loreId] = [];
          loreMarkersById[entity.loreId].push(mMat);
        }
      }
    }
    var seasonalTargets = [];
    function registerSeasonal(mat, autumnHex, winterHex) {
      if (!mat || !mat.color) return;
      seasonalTargets.push({
        mat: mat,
        normal: mat.color.clone(),
        autumn: new THREE.Color(autumnHex),
        winter: new THREE.Color(winterHex)
      });
    }
    registerSeasonal(shared.leafLight, 0xd94b22, 0xdceaf2);
    registerSeasonal(shared.leafDeep, 0x8c1e16, 0x7c9eb0);
    registerSeasonal(shared.bamboo, 0xd4782a, 0xc4d8e4);
    registerSeasonal(shared.sakura, 0xd43b24, 0xf2f7fc);
    registerSeasonal(shared.sakuraDeep, 0x9e1f18, 0xd2e2ee);
    registerSeasonal(shared.roofDark, 0x4c1d18, 0xd2e1ec);
    registerSeasonal(shared.farMtn, 0x753433, 0xa6c0d4);

    function registerShadow(obj, cast, receive) {
      obj.traverse(function (node) {
        if (node.isMesh) {
          if (cast !== false) node.castShadow = true;
          if (receive !== false) node.receiveShadow = true;
        }
      });
    }

    // 海面
    var oceanSegs = isMobile ? 32 : 46;
    var oceanGeo = new THREE.PlaneGeometry(118, 118, oceanSegs, oceanSegs);
    oceanGeo.rotateX(-Math.PI / 2);
    var oceanPos = oceanGeo.attributes.position;
    var oceanBaseY = new Float32Array(oceanPos.count);
    for (var vi = 0; vi < oceanPos.count; vi++) {
      oceanBaseY[vi] = (Math.sin(oceanPos.getX(vi) * 0.48) + Math.cos(oceanPos.getZ(vi) * 0.45)) * 0.08;
      oceanPos.setY(vi, oceanBaseY[vi]);
    }
    oceanGeo.computeVertexNormals();
    var oceanMat = new THREE.MeshStandardMaterial({
      color: 0x1e667b,
      roughness: 0.34,
      metalness: 0.16,
      flatShading: true
    });
    var oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
    oceanMesh.position.y = -0.22;
    oceanMesh.receiveShadow = true;
    scene.add(oceanMesh);

    // ===== v5 三國演義青綠山水遠山、赤壁丹霞峭壁、關隘城樓與江岸瀑布 =====
    var shanshuiMidMat = new THREE.MeshStandardMaterial({ color: 0x2a6158, roughness: 0.92, flatShading: true });
    var shanshuiPeakMat = new THREE.MeshStandardMaterial({ color: 0x3b7665, roughness: 0.88, flatShading: true });
    var shanshuiFarMat = new THREE.MeshStandardMaterial({ color: 0x1e4756, roughness: 0.95, flatShading: true });
    var chibiCliffMat = new THREE.MeshStandardMaterial({ color: 0x8e3e2d, roughness: 0.9, flatShading: true });
    var chibiRockMat = new THREE.MeshStandardMaterial({ color: 0x6b2f24, roughness: 0.92, flatShading: true });
    var mistBandMat = new THREE.MeshBasicMaterial({ color: 0xeef5f7, transparent: true, opacity: 0.24, depthWrite: false });
    var waterfallMat = new THREE.MeshBasicMaterial({ color: 0xdff6ff, transparent: true, opacity: 0.78 });
    registerSeasonal(shanshuiMidMat, 0x8f2419, 0xd6e5f0);
    registerSeasonal(shanshuiPeakMat, 0xc44120, 0xf2f8fc);
    registerSeasonal(shanshuiFarMat, 0x6e3136, 0x9db8cc);
    registerSeasonal(chibiCliffMat, 0xb03a24, 0xbfc8d1);
    registerSeasonal(chibiRockMat, 0x82281e, 0x8c9aa6);
    registerSeasonal(mistBandMat, 0xf7e6d6, 0xf5fbff);

    function addMountainCluster(x, z, scale, matMain, matSub, hasWaterfall, hasBeacon, hasPass) {
      var mg = new THREE.Group();
      mg.position.set(x, -0.35, z);
      mg.lookAt(0, -0.35, 0);

      // 主峰（層次青綠山水峰巒）
      var mainH = 6.2 * scale;
      var mainPeak = new THREE.Mesh(new THREE.ConeGeometry(4.2 * scale, mainH, 7), matMain);
      mainPeak.position.set(0, mainH * 0.48, 0);
      mainPeak.rotation.y = scale * 1.3;
      mg.add(mainPeak);

      // 左右雙側峰
      var leftH = 4.4 * scale;
      var leftPeak = new THREE.Mesh(new THREE.ConeGeometry(3.2 * scale, leftH, 6), matSub);
      leftPeak.position.set(-2.9 * scale, leftH * 0.45, 0.5 * scale);
      mg.add(leftPeak);

      var rightH = 3.8 * scale;
      var rightPeak = new THREE.Mesh(new THREE.ConeGeometry(2.9 * scale, rightH, 6), matSub);
      rightPeak.position.set(2.8 * scale, rightH * 0.45, 0.4 * scale);
      mg.add(rightPeak);

      // 山腳礁岩基座與松林剪影（嚴控底徑 4.5*scale，與外圈樓船航道留足 >2.3 安全間距）
      var baseRock = new THREE.Mesh(new THREE.CylinderGeometry(3.8 * scale, 4.5 * scale, 1.0 * scale, 8), shared.stoneDark);
      baseRock.position.set(0, 0.25, 0.2);
      mg.add(baseRock);

      // 山腰飄渺雲霧帶
      var mistBand = new THREE.Mesh(new THREE.CylinderGeometry(3.8 * scale, 4.3 * scale, 0.45, 10, 1, true), mistBandMat);
      mistBand.position.set(0, 1.8 * scale, 0);
      mg.add(mistBand);

      // 崖上迎客松
      [[-1.6, 2.2, 0.8], [1.7, 1.9, 0.7], [0.4, 3.0, 0.65]].forEach(function (tp) {
        var pine = new THREE.Mesh(coneGeo, shared.leafDeep);
        pine.scale.set(0.95 * tp[2] * scale, 1.45 * tp[2] * scale, 0.95 * tp[2] * scale);
        pine.position.set(tp[0] * scale, tp[1] * scale, 1.3 * scale);
        mg.add(pine);
      });

      // 赤壁丹霞層理岩階（強化赤壁峻峭層次）
      if (matMain === chibiCliffMat) {
        [
          { y: 1.35, w: 3.6, d: 1.4, z: 1.45 },
          { y: 2.65, w: 2.7, d: 1.1, z: 1.15 },
          { y: 3.85, w: 1.8, d: 0.85, z: 0.8 }
        ].forEach(function (ld) {
          var ledge = new THREE.Mesh(boxGeo, chibiRockMat);
          ledge.scale.set(ld.w * scale, 0.32 * scale, ld.d * scale);
          ledge.position.set(0, ld.y * scale, ld.z * scale);
          mg.add(ledge);
        });
      }

      if (hasWaterfall) {
        // 懸崖飛瀑瀉入江面＋動態水沫飛珠
        var fall = new THREE.Mesh(boxGeo, waterfallMat);
        fall.scale.set(0.55 * scale, 3.8 * scale, 0.14);
        fall.position.set(0.1 * scale, 1.9 * scale, 2.25 * scale);
        fall.rotation.x = -0.22;
        mg.add(fall);
        var splash = new THREE.Mesh(sphereGeo, shared.foam);
        splash.scale.set(1.35 * scale, 0.42 * scale, 0.95 * scale);
        splash.position.set(0.1 * scale, 0.22, 2.75 * scale);
        mg.add(splash);
        waterfallSplashes.push({ mesh: splash, baseSX: 1.35 * scale, baseSZ: 0.95 * scale, phase: x * 0.3 });
        for (var wdi = 0; wdi < 7; wdi++) {
          var drop = new THREE.Mesh(sphereGeo, shared.foam);
          drop.scale.set(0.16 * scale, 0.28 * scale, 0.14 * scale);
          mg.add(drop);
          waterfallDrops.push({
            mesh: drop,
            bx: (0.1 + ((wdi % 3) - 1) * 0.14) * scale,
            topY: 3.55 * scale,
            botY: 0.32,
            topZ: 1.9 * scale,
            botZ: 2.68 * scale,
            phase: wdi / 7 + (z * 0.03)
          });
        }
        // 臨江飛簷小亭＋金頂＋夜光紅燈籠
        var pavCol = new THREE.Mesh(cylGeo, shared.crimson);
        pavCol.scale.set(0.55 * scale, 0.75 * scale, 0.55 * scale);
        pavCol.position.set(-1.35 * scale, 2.55 * scale, 1.65 * scale);
        mg.add(pavCol);
        var pavRoof = new THREE.Mesh(coneGeo, shared.roofDark);
        pavRoof.scale.set(1.25 * scale, 0.65 * scale, 1.25 * scale);
        pavRoof.position.set(-1.35 * scale, 3.25 * scale, 1.65 * scale);
        mg.add(pavRoof);
        var pavFinial = new THREE.Mesh(sphereGeo, shared.gold);
        pavFinial.scale.set(0.18 * scale, 0.24 * scale, 0.18 * scale);
        pavFinial.position.set(-1.35 * scale, 3.62 * scale, 1.65 * scale);
        mg.add(pavFinial);
        var pavLant = new THREE.Mesh(sphereGeo, shared.lanternRed);
        pavLant.scale.set(0.18 * scale, 0.22 * scale, 0.18 * scale);
        pavLant.position.set(-1.35 * scale, 2.86 * scale, 2.02 * scale);
        mg.add(pavLant);
        redLanternGlowList.push(pavLant);
      }

      if (hasBeacon) {
        // 赤壁崖頂烽火台＋雙層跳動烈焰＋江面火光倒影
        var bTower = new THREE.Mesh(boxGeo, shared.stoneDark);
        bTower.scale.set(0.95 * scale, 1.35 * scale, 0.95 * scale);
        bTower.position.set(0, mainH * 0.94, 0.1);
        mg.add(bTower);
        var bFlame = new THREE.Mesh(coneGeo, shared.flame);
        bFlame.scale.set(0.88 * scale, 1.3 * scale, 0.88 * scale);
        bFlame.position.set(0, mainH * 0.94 + 1.15 * scale, 0.1);
        mg.add(bFlame);
        flameMeshes.push({ mesh: bFlame, baseScaleY: 1.3 * scale, phase: x * 0.2 });
        var bCore = new THREE.Mesh(coneGeo, shared.flameCore);
        bCore.scale.set(0.45 * scale, 0.82 * scale, 0.45 * scale);
        bCore.position.set(0, mainH * 0.94 + 0.98 * scale, 0.1);
        mg.add(bCore);
        flameMeshes.push({ mesh: bCore, baseScaleY: 0.82 * scale, phase: x * 0.2 + 1.1 });
        var fireGlowMat = new THREE.MeshBasicMaterial({ color: 0xff6e2e, transparent: true, opacity: 0.2, depthWrite: false });
        var fireGlow = new THREE.Mesh(new THREE.CircleGeometry(2.6 * scale, 16), fireGlowMat);
        fireGlow.rotation.x = -Math.PI / 2;
        fireGlow.position.set(0, 0.14, 4.1 * scale);
        mg.add(fireGlow);
        fireGlowDiscs.push({ mat: fireGlowMat, mesh: fireGlow, phase: x * 0.25 });
        // 烽火升空火星
        for (var emi = 0; emi < 3; emi++) {
          var ember = new THREE.Mesh(sphereGeo, shared.flameCore);
          ember.scale.set(0.16, 0.16, 0.16);
          ember.position.set(0, mainH * 0.94 + 1.6 * scale, 0.1);
          mg.add(ember);
          risingProps.push({ mesh: ember, baseX: (emi - 1) * 0.25, baseY: mainH * 0.94 + 1.5 * scale, speed: 0.48 + emi * 0.12, phase: emi * 0.33 });
        }
        addLoreHotspot(mg, 0, mainH * 0.75, 0.1, 1.5 * scale, 2.8 * scale, null, {
          kind: "lore",
          loreId: "chibi",
          name: "赤壁烽火台",
          role: "三國典故查核",
          islandName: "赤壁丹霞峭壁",
          lines: [
            "正史《三國志》中，赤壁之戰主帥是東吳周瑜聯合劉備以少勝多，真正點燃連環船大火的是老將黃蓋詐降放火！",
            "至於《三國演義》裡的「諸葛亮登七星壇作法借東風」，正史其實沒有這一段——長江冬季偶爾本就會刮起短暫東南風，周瑜與黃蓋是精準抓住了天時！"
          ]
        });
      }

      if (hasPass) {
        // 三國關隘城牆、石城垛、階梯與雙簷城樓（虎牢關／劍門關意象）
        var wallSeg = new THREE.Mesh(boxGeo, shared.stone);
        wallSeg.scale.set(4.6 * scale, 1.15 * scale, 0.55 * scale);
        wallSeg.position.set(0, 1.85 * scale, 2.15 * scale);
        mg.add(wallSeg);
        // 城牆齒狀石城垛
        for (var cdi = -2; cdi <= 2; cdi++) {
          var merlon = new THREE.Mesh(boxGeo, shared.stoneDark);
          merlon.scale.set(0.42 * scale, 0.34 * scale, 0.58 * scale);
          merlon.position.set(cdi * 0.92 * scale, 2.56 * scale, 2.15 * scale);
          mg.add(merlon);
        }
        // 城門洞與臨江石階
        var gateArch = new THREE.Mesh(boxGeo, shared.woodDark);
        gateArch.scale.set(0.82 * scale, 0.78 * scale, 0.62 * scale);
        gateArch.position.set(0, 1.62 * scale, 2.18 * scale);
        mg.add(gateArch);
        for (var sti = 0; sti < 3; sti++) {
          var pStep = new THREE.Mesh(boxGeo, shared.stone);
          pStep.scale.set((1.1 + sti * 0.22) * scale, 0.22 * scale, 0.42 * scale);
          pStep.position.set(0, (1.1 - sti * 0.32) * scale, (2.48 + sti * 0.34) * scale);
          mg.add(pStep);
        }
        var gateHouse = new THREE.Mesh(boxGeo, shared.crimson);
        gateHouse.scale.set(1.48 * scale, 0.95 * scale, 0.82 * scale);
        gateHouse.position.set(0, 2.75 * scale, 2.15 * scale);
        mg.add(gateHouse);
        var gateEave = new THREE.Mesh(boxGeo, shared.roofDark);
        gateEave.scale.set(1.92 * scale, 0.16 * scale, 1.12 * scale);
        gateEave.position.set(0, 3.16 * scale, 2.15 * scale);
        mg.add(gateEave);
        var gateRoof = new THREE.Mesh(coneGeo, shared.roofDark);
        gateRoof.scale.set(2.3 * scale, 0.78 * scale, 1.45 * scale);
        gateRoof.rotation.y = Math.PI / 4;
        gateRoof.position.set(0, 3.58 * scale, 2.15 * scale);
        mg.add(gateRoof);
        var gateFinial = new THREE.Mesh(boxGeo, shared.gold);
        gateFinial.scale.set(0.85 * scale, 0.12 * scale, 0.12 * scale);
        gateFinial.position.set(0, 3.96 * scale, 2.15 * scale);
        mg.add(gateFinial);
        // 城樓雙側夜光紅燈籠
        [-0.78, 0.78].forEach(function (lx) {
          var pLant = new THREE.Mesh(sphereGeo, shared.lanternRed);
          pLant.scale.set(0.2 * scale, 0.25 * scale, 0.2 * scale);
          pLant.position.set(lx * scale, 2.86 * scale, 2.6 * scale);
          mg.add(pLant);
          redLanternGlowList.push(pLant);
        });
        // 城樓紅旗
        var pFlag = new THREE.Mesh(boxGeo, shared.crimsonBright);
        pFlag.scale.set(0.65 * scale, 0.36 * scale, 0.05);
        pFlag.position.set(1.4 * scale, 2.95 * scale, 2.18 * scale);
        mg.add(pFlag);
        wavingFlags.push({ mesh: pFlag, baseRotY: 0, phase: z * 0.15 });
        addLoreHotspot(mg, 0, 1.5 * scale, 2.15 * scale, 2.1 * scale, 2.8 * scale, null, {
          kind: "lore",
          loreId: "pass",
          name: "三國雄關城樓",
          role: "三國典故查核",
          islandName: "山脊關隘",
          lines: [
            "《三國演義》經典名場面「三英戰呂布」發生在虎牢關，但正史裡根本沒有這場單挑——當時擊敗呂布的是江東猛虎孫堅！",
            "蜀漢守蜀天險則是「劍門關」，一夫當關萬夫莫開；後來魏將鄧艾帶兵偷渡陰平險道，才繞開了姜維重兵把守的劍門關！"
          ]
        });
      }

      scene.add(mg);
    }

    // 內圈青綠山水與赤壁／關隘／瀑布（半徑 29.8–31.2，內緣 >= 24.3，與半徑 21.2 樓船旗艦保持 >2.3 零穿模安全間距）
    var innerMountains = [
      { ang: -2.45, dist: 29.8, scale: 1.15, chibi: false, pass: true, fall: false, beacon: false },
      { ang: -1.75, dist: 30.8, scale: 1.28, chibi: true, pass: false, fall: false, beacon: true },
      { ang: -1.05, dist: 30.0, scale: 1.18, chibi: true, pass: false, fall: true, beacon: false },
      { ang: -0.35, dist: 31.2, scale: 1.10, chibi: false, pass: false, fall: false, beacon: false },
      { ang: 0.42, dist: 30.6, scale: 1.20, chibi: false, pass: false, fall: true, beacon: false },
      { ang: 1.18, dist: 31.0, scale: 1.08, chibi: false, pass: true, fall: false, beacon: false },
      { ang: 2.02, dist: 30.2, scale: 1.18, chibi: false, pass: false, fall: false, beacon: true },
      { ang: 2.75, dist: 30.6, scale: 1.12, chibi: false, pass: false, fall: false, beacon: false }
    ];
    innerMountains.forEach(function (m) {
      addMountainCluster(
        Math.cos(m.ang) * m.dist,
        Math.sin(m.ang) * m.dist,
        m.scale,
        m.chibi ? chibiCliffMat : shanshuiMidMat,
        m.chibi ? chibiRockMat : shanshuiPeakMat,
        m.fall,
        m.beacon,
        m.pass
      );
    });

    // 外圈遠黛重巒（半徑 39.5–46，營造水墨千里江山層次）
    for (var mi = 0; mi < 16; mi++) {
      var mAng = (mi / 16) * Math.PI * 2 + 0.22;
      var mDist = 39.5 + (mi % 3) * 3.2;
      var mH = 7.2 + (mi % 4) * 2.4;
      var mW = 6.2 + (mi % 3) * 2.1;
      var mMesh = new THREE.Mesh(new THREE.ConeGeometry(mW, mH, 7), shanshuiFarMat);
      mMesh.position.set(Math.cos(mAng) * mDist, mH * 0.42 - 0.5, Math.sin(mAng) * mDist);
      mMesh.rotation.y = mi * 0.7;
      scene.add(mMesh);
    }

    // 工具：多種低多邊形樹（圓球樹、針葉樹、櫻花樹、竹叢）
    function addRoundTree(parent, x, z, s, leafMat) {
      var g = new THREE.Group();
      g.position.set(x, 0, z);
      var trunk = new THREE.Mesh(cylGeo, shared.wood);
      trunk.scale.set(0.16 * s, 0.6 * s, 0.16 * s);
      trunk.position.y = 0.3 * s;
      g.add(trunk);
      var c1 = new THREE.Mesh(sphereGeo, leafMat || shared.leafLight);
      c1.scale.set(0.85 * s, 0.78 * s, 0.85 * s);
      c1.position.set(0, 0.86 * s, 0);
      g.add(c1);
      var c2 = new THREE.Mesh(sphereGeo, leafMat || shared.leafDeep);
      c2.scale.set(0.6 * s, 0.55 * s, 0.6 * s);
      c2.position.set(0.24 * s, 0.72 * s, 0.18 * s);
      g.add(c2);
      registerShadow(g, true, true);
      parent.add(g);
    }

    function addPineTree(parent, x, z, s, matLeaf) {
      var g = new THREE.Group();
      g.position.set(x, 0, z);
      var trunk = new THREE.Mesh(cylGeo, shared.woodDark);
      trunk.scale.set(0.14 * s, 0.5 * s, 0.14 * s);
      trunk.position.y = 0.25 * s;
      g.add(trunk);
      for (var t = 0; t < 2; t++) {
        var cone = new THREE.Mesh(coneGeo, matLeaf || shared.leafDeep);
        cone.scale.set((0.88 - t * 0.24) * s, 0.75 * s, (0.88 - t * 0.24) * s);
        cone.position.y = (0.72 + t * 0.42) * s;
        g.add(cone);
      }
      registerShadow(g, true, true);
      parent.add(g);
    }

    function addSakuraTree(parent, x, z, s) {
      var g = new THREE.Group();
      g.position.set(x, 0, z);
      var trunk = new THREE.Mesh(cylGeo, shared.woodDark);
      trunk.scale.set(0.16 * s, 0.62 * s, 0.16 * s);
      trunk.position.y = 0.31 * s;
      g.add(trunk);
      var offsets = [
        [0, 0.94, 0, 0.92],
        [-0.26, 0.76, 0.16, 0.62],
        [0.26, 0.8, -0.14, 0.6]
      ];
      offsets.forEach(function (o, idx) {
        var puff = new THREE.Mesh(sphereGeo, idx % 2 === 0 ? shared.sakura : shared.sakuraDeep);
        puff.scale.set(o[3] * s, o[3] * 0.72 * s, o[3] * s);
        puff.position.set(o[0] * s, o[1] * s, o[2] * s);
        g.add(puff);
      });
      registerShadow(g, true, true);
      parent.add(g);
    }

    function addFlowerPatch(parent, x, z, colors) {
      var g = new THREE.Group();
      g.position.set(x, 0, z);
      var list = colors || [0xf26c6c, 0xf7cf52, 0xf29cb8, 0xffffff];
      for (var i = 0; i < 6; i++) {
        var a = (i / 6) * Math.PI * 2 + i * 0.3;
        var r = 0.14 + (i % 2) * 0.14;
        var mat = new THREE.MeshStandardMaterial({ color: list[i % list.length], roughness: 0.7, flatShading: true });
        var petal = new THREE.Mesh(sphereGeo, mat);
        petal.scale.set(0.16, 0.12, 0.16);
        petal.position.set(Math.cos(a) * r, 0.08, Math.sin(a) * r);
        g.add(petal);
      }
      parent.add(g);
    }

    function addRockCluster(parent, x, z, s, mat) {
      var r1 = new THREE.Mesh(sphereGeo, mat || shared.stone);
      r1.scale.set(0.38 * s, 0.25 * s, 0.34 * s);
      r1.position.set(x, 0.11 * s, z);
      parent.add(r1);
      var r2 = new THREE.Mesh(sphereGeo, shared.stoneDark);
      r2.scale.set(0.24 * s, 0.18 * s, 0.22 * s);
      r2.position.set(x + 0.18 * s, 0.08 * s, z + 0.12 * s);
      parent.add(r2);
    }

    function addFenceSegment(parent, x, z, rotY, count) {
      var g = new THREE.Group();
      g.position.set(x, 0, z);
      g.rotation.y = rotY;
      count = count || 3;
      for (var i = 0; i < count; i++) {
        var post = new THREE.Mesh(boxGeo, shared.wood);
        post.scale.set(0.07, 0.3, 0.07);
        post.position.set(i * 0.38, 0.15, 0);
        g.add(post);
      }
      var rail = new THREE.Mesh(boxGeo, shared.wood);
      rail.scale.set((count - 1) * 0.38 + 0.1, 0.05, 0.04);
      rail.position.set(((count - 1) * 0.38) / 2, 0.22, 0);
      g.add(rail);
      registerShadow(g, true, true);
      parent.add(g);
    }

    function addSteppingPath(parent, x1, z1, x2, z2, steps) {
      steps = steps || 5;
      for (var i = 0; i < steps; i++) {
        var t = i / (steps - 1);
        var st = new THREE.Mesh(cylGeo, shared.stone);
        st.scale.set(0.34, 0.06, 0.28);
        st.position.set(x1 + (x2 - x1) * t + Math.sin(i * 1.4) * 0.08, 0.03, z1 + (z2 - z1) * t);
        st.rotation.y = i * 0.5;
        st.receiveShadow = true;
        parent.add(st);
      }
    }

    function addStreetLantern(parent, x, z, height) {
      var g = new THREE.Group();
      g.position.set(x, 0, z);
      var post = new THREE.Mesh(cylGeo, shared.woodDark);
      post.scale.set(0.07, height || 0.72, 0.07);
      post.position.y = (height || 0.72) / 2;
      g.add(post);
      var bulb = new THREE.Mesh(sphereGeo, shared.lampBulb);
      bulb.scale.set(0.2, 0.22, 0.2);
      bulb.position.y = (height || 0.72) + 0.08;
      g.add(bulb);
      nightBulbGlowList.push(bulb);
      var cap = new THREE.Mesh(coneGeo, shared.roofDark);
      cap.scale.set(0.32, 0.14, 0.32);
      cap.position.y = (height || 0.72) + 0.2;
      g.add(cap);
      registerShadow(g, true, false);
      parent.add(g);
    }

    function addStickStandee(parent, x, z, rotY, scale, avatarUrl, fallbackColor) {
      var g = new THREE.Group();
      g.position.set(x, 0, z);
      g.rotation.y = rotY || 0;

      var base = new THREE.Mesh(cylGeo, shared.wood);
      base.scale.set(0.55 * scale, 0.1 * scale, 0.34 * scale);
      base.position.y = 0.05 * scale;
      g.add(base);

      var tex = createStickerStandeeTexture(avatarUrl, fallbackColor);
      var cardMat = new THREE.MeshStandardMaterial({
        map: tex,
        transparent: true,
        alphaTest: 0.2,
        side: THREE.DoubleSide,
        roughness: 0.55
      });
      var card = new THREE.Mesh(new THREE.PlaneGeometry(0.95 * scale, 0.95 * scale), cardMat);
      card.position.y = 0.62 * scale;
      card.castShadow = true;
      g.add(card);
      parent.add(g);
    }

    function addDock(parent, angle, islandRadius) {
      var g = new THREE.Group();
      g.rotation.y = -angle;
      var plank = new THREE.Mesh(boxGeo, shared.wood);
      plank.scale.set(1.25, 0.1, 0.7);
      plank.position.set(islandRadius + 0.35, -0.35, 0);
      g.add(plank);
      for (var p = 0; p < 2; p++) {
        var pil = new THREE.Mesh(cylGeo, shared.woodDark);
        pil.scale.set(0.09, 0.65, 0.09);
        pil.position.set(islandRadius + 0.85, -0.45, p === 0 ? -0.26 : 0.26);
        g.add(pil);
      }
      registerShadow(g, true, true);
      parent.add(g);
    }

    function addBench(parent, x, z, rotY) {
      var g = new THREE.Group();
      g.position.set(x, 0, z);
      g.rotation.y = rotY || 0;
      var seat = new THREE.Mesh(boxGeo, shared.wood);
      seat.scale.set(0.56, 0.07, 0.24);
      seat.position.y = 0.16;
      g.add(seat);
      var back = new THREE.Mesh(boxGeo, shared.wood);
      back.scale.set(0.56, 0.18, 0.05);
      back.position.set(0, 0.27, -0.1);
      g.add(back);
      [-0.22, 0.22].forEach(function (lx) {
        var leg = new THREE.Mesh(boxGeo, shared.woodDark);
        leg.scale.set(0.06, 0.16, 0.2);
        leg.position.set(lx, 0.08, 0);
        g.add(leg);
      });
      registerShadow(g, true, true);
      parent.add(g);
    }

    // 建構每座島嶼專屬的精緻地標與點綴
    function populateIsland(surfaceGroup, island) {
      var isFog = island.status === "fog";

      if (island.id === "STUDIO") {
        // 1. 墨綠牆書齋建築＋紅褐瓦屋頂＋屋簷暖黃串燈＋發光書架大窗＋盆栽
        var wall = new THREE.Mesh(boxGeo, shared.studyGreen);
        wall.scale.set(2.9, 1.45, 1.75);
        wall.position.set(0, 0.72, -1.05);
        surfaceGroup.add(wall);

        var roof = new THREE.Mesh(coneGeo, shared.roofDark);
        roof.scale.set(4.5, 0.96, 3.1);
        roof.rotation.y = Math.PI / 4;
        roof.position.set(0, 1.92, -1.05);
        surfaceGroup.add(roof);

        var ridgeGold = new THREE.Mesh(boxGeo, shared.gold);
        ridgeGold.scale.set(0.32, 0.22, 0.32);
        ridgeGold.position.set(0, 2.45, -1.05);
        surfaceGroup.add(ridgeGold);

        var shelfWin = new THREE.Mesh(boxGeo, shared.warmWindow);
        shelfWin.scale.set(1.9, 0.85, 0.08);
        shelfWin.position.set(0, 0.8, -0.17);
        surfaceGroup.add(shelfWin);

        // 屋簷暖黃串燈弧線
        for (var li = -3; li <= 3; li++) {
          var bulb = new THREE.Mesh(sphereGeo, shared.lampBulb);
          bulb.scale.set(0.11, 0.11, 0.11);
          bulb.position.set(li * 0.44, 1.44 + Math.abs(li) * 0.03, -0.1);
          surfaceGroup.add(bulb);
          nightBulbGlowList.push(bulb);
        }

        // 盆栽兩盆
        [-1.35, 1.35].forEach(function (px) {
          var pot = new THREE.Mesh(cylGeo, shared.crimson);
          pot.scale.set(0.28, 0.25, 0.28);
          pot.position.set(px, 0.13, -0.05);
          surfaceGroup.add(pot);
          var plant = new THREE.Mesh(sphereGeo, shared.leafLight);
          plant.scale.set(0.38, 0.42, 0.38);
          plant.position.set(px, 0.38, -0.05);
          surfaceGroup.add(plant);
        });

        // 2. 戶外長方形木桌＋3支金色復古麥克風＋亮著的檯燈＋竹簡
        var desk = new THREE.Mesh(boxGeo, shared.wood);
        desk.scale.set(2.5, 0.12, 0.92);
        desk.position.set(0, 0.36, 0.92);
        surfaceGroup.add(desk);
        [-1.05, 1.05].forEach(function (lx) {
          var leg = new THREE.Mesh(boxGeo, shared.woodDark);
          leg.scale.set(0.12, 0.34, 0.72);
          leg.position.set(lx, 0.17, 0.92);
          surfaceGroup.add(leg);
        });

        // 三支金色復古麥克風
        [-0.78, 0, 0.78].forEach(function (mx) {
          var stand = new THREE.Mesh(cylGeo, shared.gold);
          stand.scale.set(0.05, 0.2, 0.05);
          stand.position.set(mx, 0.5, 0.92);
          surfaceGroup.add(stand);
          var mic = new THREE.Mesh(sphereGeo, shared.gold);
          mic.scale.set(0.13, 0.17, 0.13);
          mic.position.set(mx, 0.64, 0.92);
          surfaceGroup.add(mic);
        });

        // 亮著的復古金檯燈
        var lampStem = new THREE.Mesh(cylGeo, shared.gold);
        lampStem.scale.set(0.05, 0.24, 0.05);
        lampStem.position.set(-1.08, 0.54, 0.8);
        surfaceGroup.add(lampStem);
        var lampShade = new THREE.Mesh(coneGeo, shared.lampBulb);
        lampShade.scale.set(0.24, 0.16, 0.24);
        lampShade.position.set(-1.08, 0.68, 0.8);
        surfaceGroup.add(lampShade);
        nightBulbGlowList.push(lampShade);

        // 竹簡卷軸組
        var scroll = new THREE.Mesh(cylGeo, shared.paper);
        scroll.rotation.z = Math.PI / 2;
        scroll.scale.set(0.08, 0.36, 0.08);
        scroll.position.set(0.38, 0.45, 0.76);
        surfaceGroup.add(scroll);

        // 3. 三位主持人粗白邊貼紙立牌（曹操、諸葛亮、小喬粉色袍定版＋專屬點擊互動台詞）
        addStickStandee(surfaceGroup, -0.82, 0.36, 0.08, 0.98, "assets/img/cards/caocao.webp", "#303F56");
        addStickStandee(surfaceGroup, 0.0, 0.34, 0, 1.0, "assets/img/cards/zhugeliang.webp", "#D7E2E8");
        addStickStandee(surfaceGroup, 0.82, 0.36, -0.08, 0.98, "assets/img/cards/xiaoqiao.webp", "#F9D6E2");
        addLoreHotspot(surfaceGroup, -0.82, 0.35, 0.36, 0.42, 1.15, null, {
          kind: "host",
          name: "曹操",
          role: "節目主持人・問動機",
          islandName: "錄音室主島",
          lines: [
            "孤先問動機：讀歷史不能只看《三國演義》的劇本，你猜得出外海那艘草船跟銅雀台背後的正史真相嗎？",
            "點左上角「三國尋寶」看看線索，把 11 個正史彩蛋全找齊，孤就為你放一場慶典煙火！"
          ]
        });
        addLoreHotspot(surfaceGroup, 0.0, 0.35, 0.34, 0.42, 1.15, null, {
          kind: "host",
          name: "諸葛亮",
          role: "節目主持人・想辦法",
          islandName: "錄音室主島",
          lines: [
            "亮先想辦法：各座島上漂浮著閃亮「金色菱標」，還有外海三線航行的戰艦與赤壁烽火台，點下去都有正史查核彩蛋喔！",
            "試試切換左下角「晴、雨、楓、雪」四種季節，還能打開背景音樂邊聽邊逛群島！"
          ]
        });
        addLoreHotspot(surfaceGroup, 0.82, 0.35, 0.36, 0.42, 1.15, null, {
          kind: "host",
          name: "小喬",
          role: "節目主持人・問真話",
          islandName: "錄音室主島",
          lines: [
            "我負責問真話！聽說大家都在問「銅雀春深鎖二喬」是不是真的？快去問答特輯島點那隻金色銅雀就知道囉！",
            "每聽完一集節目記得在面板裡按「蓋章」，點亮全群島的燈塔與燈籠！"
          ]
        });

        // 4. 中央小噴泉廣場
        var fBasin = new THREE.Mesh(cylGeo, shared.stone);
        fBasin.scale.set(0.95, 0.18, 0.95);
        fBasin.position.set(-1.85, 0.09, 1.45);
        surfaceGroup.add(fBasin);
        var fWater = new THREE.Mesh(cylGeo, shared.waterBlue);
        fWater.scale.set(0.76, 0.19, 0.76);
        fWater.position.set(-1.85, 0.1, 1.45);
        surfaceGroup.add(fWater);
        var fSpout = new THREE.Mesh(coneGeo, shared.foam);
        fSpout.scale.set(0.24, 0.52, 0.24);
        fSpout.position.set(-1.85, 0.4, 1.45);
        surfaceGroup.add(fSpout);
        rotatingProps.push({ mesh: fSpout, axis: "y", speed: 2.2 });

        // 5. 櫻花樹、圓球樹、石板小路、木圍籬、花圃、路燈、碼頭
        addSakuraTree(surfaceGroup, 2.2, -0.8, 1.15);
        addRoundTree(surfaceGroup, -2.35, -1.1, 1.05, shared.leafLight);
        addPineTree(surfaceGroup, 2.35, 1.4, 0.95);
        addSteppingPath(surfaceGroup, 0, 1.45, 0, 2.75, 5);
        addFlowerPatch(surfaceGroup, 1.6, 2.0, [0xf26c6c, 0xf7cf52, 0xf29cb8]);
        addFlowerPatch(surfaceGroup, -1.3, 2.35, [0xf7cf52, 0xffffff, 0xe8739a]);
        addFenceSegment(surfaceGroup, -2.55, 0.35, 1.3, 3);
        addRockCluster(surfaceGroup, 2.55, 0.45, 1.1);
        addStreetLantern(surfaceGroup, -1.5, 2.0, 0.78);
        addStreetLantern(surfaceGroup, 1.5, 2.0, 0.78);
        addDock(surfaceGroup, 0.25, island.radius);
        registerShadow(surfaceGroup, true, true);
      } else if (island.id === "EP") {
        // 人物島：趙雲長槍、關羽青龍刀、黃月英圖紙桌、魯肅小船、劉禪棋盤＋來賓立牌＋最新上架紅金旗塔
        // 1. 最新上架高旗桿＋亮燈燈籠塔
        var towerBase = new THREE.Mesh(cylGeo, shared.stone);
        towerBase.scale.set(0.7, 0.28, 0.7);
        towerBase.position.set(0, 0.14, -0.35);
        surfaceGroup.add(towerBase);
        var pole = new THREE.Mesh(cylGeo, shared.gold);
        pole.scale.set(0.08, 2.4, 0.08);
        pole.position.set(0, 1.25, -0.35);
        surfaceGroup.add(pole);
        var banner = new THREE.Mesh(boxGeo, shared.crimsonBright);
        banner.scale.set(0.95, 0.5, 0.05);
        banner.position.set(0.5, 2.15, -0.35);
        surfaceGroup.add(banner);
        wavingFlags.push({ mesh: banner, baseRotY: 0, phase: 0.4 });
        var beaconTop = new THREE.Mesh(sphereGeo, shared.lampBulb);
        beaconTop.scale.set(0.32, 0.32, 0.32);
        beaconTop.position.set(0, 2.55, -0.35);
        surfaceGroup.add(beaconTop);
        nightBulbGlowList.push(beaconTop);

        // 2. 趙雲長槍架
        var sPole = new THREE.Mesh(cylGeo, shared.wood);
        sPole.scale.set(0.06, 1.6, 0.06);
        sPole.position.set(-1.55, 0.8, -0.5);
        surfaceGroup.add(sPole);
        var sTip = new THREE.Mesh(coneGeo, shared.steel);
        sTip.scale.set(0.18, 0.45, 0.18);
        sTip.position.set(-1.55, 1.75, -0.5);
        surfaceGroup.add(sTip);

        // 3. 關羽青龍刀碑
        var gBase = new THREE.Mesh(boxGeo, shared.stoneDark);
        gBase.scale.set(0.45, 0.24, 0.45);
        gBase.position.set(1.45, 0.12, -0.65);
        surfaceGroup.add(gBase);
        var gPole = new THREE.Mesh(cylGeo, shared.crimson);
        gPole.scale.set(0.07, 1.45, 0.07);
        gPole.position.set(1.45, 0.85, -0.65);
        surfaceGroup.add(gPole);
        var gBlade = new THREE.Mesh(boxGeo, shared.steel);
        gBlade.scale.set(0.12, 0.56, 0.3);
        gBlade.position.set(1.45, 1.65, -0.55);
        surfaceGroup.add(gBlade);

        // 4. 黃月英圖紙木工桌
        var yTable = new THREE.Mesh(boxGeo, shared.wood);
        yTable.scale.set(0.95, 0.38, 0.6);
        yTable.position.set(-0.2, 0.19, -1.65);
        surfaceGroup.add(yTable);
        var yBlueprint = new THREE.Mesh(boxGeo, shared.paper);
        yBlueprint.scale.set(0.75, 0.05, 0.44);
        yBlueprint.position.set(-0.2, 0.4, -1.65);
        surfaceGroup.add(yBlueprint);

        // 5. 魯肅小船＋劉禪棋盤＋來賓立牌牆
        var luBoat = new THREE.Mesh(boxGeo, shared.wood);
        luBoat.scale.set(0.92, 0.24, 0.38);
        luBoat.position.set(1.5, 0.12, 1.15);
        luBoat.rotation.y = 0.45;
        surfaceGroup.add(luBoat);
        var chessBoard = new THREE.Mesh(boxGeo, shared.gold);
        chessBoard.scale.set(0.56, 0.2, 0.56);
        chessBoard.position.set(-1.3, 0.1, 1.3);
        surfaceGroup.add(chessBoard);

        // 來賓立牌改由 decorateSignature 依 data.js 動態排成「名人堂」環形廣場

        // 點綴
        addSakuraTree(surfaceGroup, -2.0, -1.45, 0.95);
        addRoundTree(surfaceGroup, 2.0, -1.3, 0.9, shared.leafLight);
        addPineTree(surfaceGroup, 2.15, 0.3, 0.85);
        addSteppingPath(surfaceGroup, 0, 1.1, 0, 2.4, 4);
        addFlowerPatch(surfaceGroup, -0.65, 1.85);
        addFenceSegment(surfaceGroup, -2.2, 0.55, 1.2, 3);
        addBench(surfaceGroup, 0.72, 1.82, -0.4);
        addDock(surfaceGroup, 0.95, island.radius);
        registerShadow(surfaceGroup, true, true);
      } else if (island.id === "SB") {
        // 兵法島：中軍白帳軍營、火攻台、間諜小屋、四面風林火山旗、箭樓、圍石營火
        // 1. 中軍帥帳
        var tentBody = new THREE.Mesh(coneGeo, shared.paper);
        tentBody.scale.set(1.7, 1.15, 1.7);
        tentBody.position.set(-0.95, 0.58, -0.75);
        surfaceGroup.add(tentBody);
        var tentTrim = new THREE.Mesh(cylGeo, shared.crimson);
        tentTrim.scale.set(0.32, 0.22, 0.32);
        tentTrim.position.set(-0.95, 1.14, -0.75);
        surfaceGroup.add(tentTrim);

        // 2. 火攻台
        var fPlatform = new THREE.Mesh(cylGeo, shared.stoneDark);
        fPlatform.scale.set(1.15, 0.42, 1.15);
        fPlatform.position.set(1.15, 0.21, 0.2);
        surfaceGroup.add(fPlatform);
        var fOuter = new THREE.Mesh(coneGeo, shared.flame);
        fOuter.scale.set(0.75, 0.95, 0.75);
        fOuter.position.set(1.15, 0.86, 0.2);
        surfaceGroup.add(fOuter);
        var fInner = new THREE.Mesh(coneGeo, shared.flameCore);
        fInner.scale.set(0.42, 0.65, 0.42);
        fInner.position.set(1.15, 0.78, 0.2);
        surfaceGroup.add(fInner);
        flameMeshes.push({ mesh: fOuter, baseScaleY: 0.95, phase: 0 });
        flameMeshes.push({ mesh: fInner, baseScaleY: 0.65, phase: 1.3 });

        // 3. 間諜小屋
        var hut = new THREE.Mesh(boxGeo, shared.wood);
        hut.scale.set(0.9, 0.72, 0.85);
        hut.position.set(0.75, 0.36, -1.25);
        surfaceGroup.add(hut);
        var hutRoof = new THREE.Mesh(coneGeo, shared.roofDark);
        hutRoof.scale.set(1.3, 0.5, 1.3);
        hutRoof.rotation.y = Math.PI / 4;
        hutRoof.position.set(0.75, 0.95, -1.25);
        surfaceGroup.add(hutRoof);

        // 4. 風林火山四色戰旗
        var flagMats = [shared.crimsonBright, shared.gold, shared.studyGreen, new THREE.MeshStandardMaterial({ color: 0x26415c, flatShading: true })];
        for (var fi = 0; fi < 4; fi++) {
          var fp = new THREE.Mesh(cylGeo, shared.woodDark);
          fp.scale.set(0.05, 1.35, 0.05);
          fp.position.set(-1.35 + fi * 0.58, 0.68, 1.25);
          surfaceGroup.add(fp);
          var fl = new THREE.Mesh(boxGeo, flagMats[fi]);
          fl.scale.set(0.38, 0.28, 0.04);
          fl.position.set(-1.16 + fi * 0.58, 1.18, 1.25);
          surfaceGroup.add(fl);
          wavingFlags.push({ mesh: fl, baseRotY: 0, phase: fi * 0.8 });
        }

        // 5. 圍石營火＋石砌箭樓
        var tower = new THREE.Mesh(boxGeo, shared.stone);
        tower.scale.set(0.68, 1.35, 0.68);
        tower.position.set(-0.2, 0.68, -1.55);
        surfaceGroup.add(tower);
        var towerCap = new THREE.Mesh(coneGeo, shared.woodDark);
        towerCap.scale.set(0.95, 0.45, 0.95);
        towerCap.rotation.y = Math.PI / 4;
        towerCap.position.set(-0.2, 1.56, -1.55);
        surfaceGroup.add(towerCap);

        addRockCluster(surfaceGroup, -0.35, 0.4, 0.9);
        var campFire = new THREE.Mesh(coneGeo, shared.flame);
        campFire.scale.set(0.3, 0.42, 0.3);
        campFire.position.set(-0.35, 0.25, 0.4);
        surfaceGroup.add(campFire);
        flameMeshes.push({ mesh: campFire, baseScaleY: 0.42, phase: 2.1 });

        addPineTree(surfaceGroup, -1.9, 0.4, 0.95);
        addPineTree(surfaceGroup, 1.85, -0.8, 1.0);
        addRoundTree(surfaceGroup, 1.65, 1.3, 0.8, shared.leafDeep);
        addStreetLantern(surfaceGroup, 0.2, 1.65, 0.72);
        addDock(surfaceGroup, 2.3, island.radius);
        registerShadow(surfaceGroup, true, true);
      } else if (island.id === "CY") {
        // 成語島：畫餅攤、草木皆兵密林、茅草亭、竹叢、石水井
        // 1. 畫餅攤
        var stall = new THREE.Mesh(boxGeo, shared.wood);
        stall.scale.set(1.05, 0.52, 0.65);
        stall.position.set(-0.95, 0.26, 0.72);
        surfaceGroup.add(stall);
        var awning = new THREE.Mesh(boxGeo, shared.crimson);
        awning.scale.set(1.22, 0.14, 0.82);
        awning.position.set(-0.95, 0.95, 0.72);
        surfaceGroup.add(awning);
        [-1.42, -0.48].forEach(function (px) {
          var pole = new THREE.Mesh(cylGeo, shared.woodDark);
          pole.scale.set(0.06, 0.7, 0.06);
          pole.position.set(px, 0.6, 0.98);
          surfaceGroup.add(pole);
        });
        var bing1 = new THREE.Mesh(cylGeo, shared.gold);
        bing1.scale.set(0.32, 0.08, 0.32);
        bing1.position.set(-1.12, 0.55, 0.72);
        surfaceGroup.add(bing1);
        var bing2 = new THREE.Mesh(cylGeo, shared.gold);
        bing2.scale.set(0.28, 0.08, 0.28);
        bing2.position.set(-0.75, 0.55, 0.72);
        surfaceGroup.add(bing2);

        // 2. 草木皆兵樹林（多棵針葉＋小旗剪影）
        addPineTree(surfaceGroup, -0.4, -1.25, 1.05);
        addPineTree(surfaceGroup, 0.35, -1.45, 0.92);
        addPineTree(surfaceGroup, 1.05, -0.95, 1.02);
        addRoundTree(surfaceGroup, -1.25, -0.85, 0.95, shared.leafDeep);

        // 3. 茅草屋
        var hutBody = new THREE.Mesh(boxGeo, shared.paper);
        hutBody.scale.set(0.95, 0.64, 0.95);
        hutBody.position.set(1.0, 0.32, 0.25);
        surfaceGroup.add(hutBody);
        var thatch = new THREE.Mesh(coneGeo, new THREE.MeshStandardMaterial({ color: 0xdfb973, flatShading: true }));
        thatch.scale.set(1.45, 0.74, 1.45);
        thatch.position.set(1.0, 0.98, 0.25);
        surfaceGroup.add(thatch);

        // 4. 青竹叢＋古水井
        for (var bi = 0; bi < 4; bi++) {
          var bPole = new THREE.Mesh(cylGeo, shared.bamboo);
          bPole.scale.set(0.07, 1.2 + (bi % 2) * 0.3, 0.07);
          bPole.position.set(-1.55 + bi * 0.14, 0.6, -0.15 + (bi % 2) * 0.16);
          surfaceGroup.add(bPole);
        }
        var well = new THREE.Mesh(cylGeo, shared.stone);
        well.scale.set(0.55, 0.36, 0.55);
        well.position.set(0.15, 0.18, 1.15);
        surfaceGroup.add(well);

        addSakuraTree(surfaceGroup, 1.45, 1.25, 0.85);
        addSteppingPath(surfaceGroup, -0.45, 0.65, 0.55, 0.35, 4);
        addFlowerPatch(surfaceGroup, 0.1, 0.1);
        addStreetLantern(surfaceGroup, -0.15, 1.45, 0.7);
        registerShadow(surfaceGroup, true, true);
      } else if (island.id === "QA_SP") {
        // 問答特輯島：紅金信箱塔、假新聞佈告欄、跨年燈籠拱門、旋轉風車、彩色花田
        // 1. 紅金信箱鐘樓塔
        var mailBox = new THREE.Mesh(boxGeo, shared.crimson);
        mailBox.scale.set(0.72, 1.45, 0.72);
        mailBox.position.set(-0.95, 0.72, -0.55);
        surfaceGroup.add(mailBox);
        var mailRoof = new THREE.Mesh(coneGeo, shared.gold);
        mailRoof.scale.set(1.08, 0.5, 1.08);
        mailRoof.rotation.y = Math.PI / 4;
        mailRoof.position.set(-0.95, 1.66, -0.55);
        surfaceGroup.add(mailRoof);

        // 2. 假新聞佈告欄
        var boardWood = new THREE.Mesh(boxGeo, shared.wood);
        boardWood.scale.set(1.22, 0.82, 0.14);
        boardWood.position.set(0.85, 0.58, -0.82);
        surfaceGroup.add(boardWood);
        var boardPaper = new THREE.Mesh(boxGeo, shared.paper);
        boardPaper.scale.set(0.98, 0.56, 0.16);
        boardPaper.position.set(0.85, 0.6, -0.82);
        surfaceGroup.add(boardPaper);

        // 3. 跨年大紅燈籠拱門
        [-0.5, 0.5].forEach(function (ax) {
          var pillar = new THREE.Mesh(cylGeo, shared.crimson);
          pillar.scale.set(0.11, 1.15, 0.11);
          pillar.position.set(ax, 0.58, 1.25);
          surfaceGroup.add(pillar);
        });
        var beam = new THREE.Mesh(boxGeo, shared.gold);
        beam.scale.set(1.25, 0.12, 0.14);
        beam.position.set(0, 1.16, 1.25);
        surfaceGroup.add(beam);
        [-0.28, 0.28].forEach(function (lx) {
          var lant = new THREE.Mesh(sphereGeo, shared.lanternRed);
          lant.scale.set(0.28, 0.34, 0.28);
          lant.position.set(lx, 0.94, 1.25);
          surfaceGroup.add(lant);
          redLanternGlowList.push(lant);
        });

        // 4. 旋轉木風車
        var wmBody = new THREE.Mesh(cylGeo, shared.paper);
        wmBody.scale.set(0.55, 1.25, 0.55);
        wmBody.position.set(1.42, 0.62, 0.62);
        surfaceGroup.add(wmBody);
        var wmRoof = new THREE.Mesh(coneGeo, shared.crimson);
        wmRoof.scale.set(0.78, 0.45, 0.78);
        wmRoof.position.set(1.42, 1.44, 0.62);
        surfaceGroup.add(wmRoof);
        var hub = new THREE.Group();
        hub.position.set(1.42, 1.05, 0.96);
        for (var wi = 0; wi < 4; wi++) {
          var sail = new THREE.Mesh(boxGeo, shared.paper);
          sail.scale.set(0.16, 0.66, 0.04);
          sail.position.set(Math.sin((wi * Math.PI) / 2) * 0.35, Math.cos((wi * Math.PI) / 2) * 0.35, 0);
          sail.rotation.z = -(wi * Math.PI) / 2;
          hub.add(sail);
        }
        surfaceGroup.add(hub);
        rotatingProps.push({ mesh: hub, axis: "z", speed: 1.4 });

        // 5. 花田＋長椅＋櫻花
        addFlowerPatch(surfaceGroup, -1.5, 0.8, [0xf26c6c, 0xf7cf52, 0x6cb8e8, 0xf29cb8]);
        addFlowerPatch(surfaceGroup, -0.95, 0.45, [0xf7cf52, 0xf29cb8, 0xffffff]);
        addBench(surfaceGroup, 0.1, 0.22, 0);
        addRoundTree(surfaceGroup, -1.85, -1.1, 0.9, shared.leafLight);
        addSakuraTree(surfaceGroup, 1.8, -0.25, 0.88);
        addStreetLantern(surfaceGroup, -0.5, 0.4, 0.72);
        registerShadow(surfaceGroup, true, true);
      } else if (island.id === "MV") {
        // 音樂島：紅金舞台、空城古城門樓、巨型金色麥克風塔、旋轉光束燈塔、觀演長椅
        // 1. 紅金舞台
        var stage = new THREE.Mesh(cylGeo, shared.crimson);
        stage.scale.set(1.85, 0.28, 1.5);
        stage.position.set(0, 0.14, 0.42);
        surfaceGroup.add(stage);
        var stageRim = new THREE.Mesh(cylGeo, shared.gold);
        stageRim.scale.set(1.92, 0.08, 1.56);
        stageRim.position.set(0, 0.26, 0.42);
        surfaceGroup.add(stageRim);

        // 2. 空城城門樓
        [-0.72, 0.72].forEach(function (gx) {
          var wallSeg = new THREE.Mesh(boxGeo, shared.stoneDark);
          wallSeg.scale.set(0.55, 1.12, 0.48);
          wallSeg.position.set(gx, 0.56, -1.25);
          surfaceGroup.add(wallSeg);
        });
        var gateDeck = new THREE.Mesh(boxGeo, shared.stone);
        gateDeck.scale.set(2.05, 0.36, 0.54);
        gateDeck.position.set(0, 1.24, -1.25);
        surfaceGroup.add(gateDeck);
        var gateRoof = new THREE.Mesh(coneGeo, shared.roofDark);
        gateRoof.scale.set(2.15, 0.62, 1.15);
        gateRoof.rotation.y = Math.PI / 4;
        gateRoof.position.set(0, 1.72, -1.25);
        surfaceGroup.add(gateRoof);

        // 3. 巨型金色麥克風塔
        var micPole = new THREE.Mesh(cylGeo, shared.steel);
        micPole.scale.set(0.09, 1.55, 0.09);
        micPole.position.set(0.0, 0.95, 0.42);
        surfaceGroup.add(micPole);
        var micHead = new THREE.Mesh(sphereGeo, shared.gold);
        micHead.scale.set(0.36, 0.42, 0.36);
        micHead.position.set(0.0, 1.85, 0.42);
        surfaceGroup.add(micHead);

        // 4. 岸邊紅白燈塔＋夜晚旋轉光束
        var lhBase = new THREE.Mesh(cylGeo, shared.paper);
        lhBase.scale.set(0.52, 1.1, 0.52);
        lhBase.position.set(-1.65, 0.55, -0.45);
        surfaceGroup.add(lhBase);
        var lhStripe = new THREE.Mesh(cylGeo, shared.crimsonBright);
        lhStripe.scale.set(0.46, 0.55, 0.46);
        lhStripe.position.set(-1.65, 1.35, -0.45);
        surfaceGroup.add(lhStripe);
        var lhLight = new THREE.Mesh(sphereGeo, shared.lampBulb);
        lhLight.scale.set(0.34, 0.34, 0.34);
        lhLight.position.set(-1.65, 1.76, -0.45);
        surfaceGroup.add(lhLight);
        nightBulbGlowList.push(lhLight);

        var beamPivot = new THREE.Group();
        beamPivot.position.set(-1.65, 1.76, -0.45);
        var beamMat = new THREE.MeshBasicMaterial({
          color: 0xffe484,
          transparent: true,
          opacity: 0.0,
          depthWrite: false,
          side: THREE.DoubleSide
        });
        var beamCone = new THREE.Mesh(new THREE.ConeGeometry(1.1, 4.2, 10, 1, true), beamMat);
        beamCone.rotation.z = Math.PI / 2;
        beamCone.position.x = 2.1;
        beamPivot.add(beamCone);
        surfaceGroup.add(beamPivot);
        lighthouseBeams.push({ pivot: beamPivot, mat: beamMat });

        // 5. 觀演木長椅＋櫻花樹＋花叢
        addBench(surfaceGroup, -0.65, 1.65, 0.15);
        addBench(surfaceGroup, 0.65, 1.65, -0.15);
        addSakuraTree(surfaceGroup, 1.75, -0.4, 0.95);
        addRoundTree(surfaceGroup, 1.55, 1.0, 0.85, shared.leafLight);
        addFlowerPatch(surfaceGroup, -1.35, 1.3);
        addDock(surfaceGroup, 0.1, island.radius);
        registerShadow(surfaceGroup, true, true);
      } else if (island.id === "TK") {
        // 黑科技島：已上架時全面散霧為上色動態工坊；無集數時維持霧島剪影
        var tkFog = island.status === "fog";
        if (tkFog) {
          var ox = new THREE.Mesh(boxGeo, shared.fogSilhouette);
          ox.scale.set(0.85, 0.55, 0.45);
          ox.position.set(-0.95, 0.32, 0.65);
          surfaceGroup.add(ox);

          var crossbow = new THREE.Mesh(boxGeo, shared.fogSilhouette);
          crossbow.scale.set(0.92, 0.2, 0.65);
          crossbow.position.set(0.85, 0.36, 0.72);
          surfaceGroup.add(crossbow);

          var wheel = new THREE.Mesh(cylGeo, shared.fogSilhouette);
          wheel.scale.set(0.85, 0.2, 0.85);
          wheel.rotation.z = Math.PI / 2;
          wheel.position.set(-0.85, 0.55, -0.82);
          surfaceGroup.add(wheel);

          var bellows = new THREE.Mesh(boxGeo, shared.fogSilhouette);
          bellows.scale.set(0.82, 0.72, 0.78);
          bellows.position.set(0.1, 0.36, -1.1);
          surfaceGroup.add(bellows);

          var ship = new THREE.Mesh(boxGeo, shared.fogSilhouette);
          ship.scale.set(1.1, 0.95, 0.62);
          ship.position.set(1.05, 0.48, -0.55);
          surfaceGroup.add(ship);
        } else {
          // 1. 木牛流馬原型台（暖木車身＋金色齒輪＋牛首四足）
          var oxGroup = new THREE.Group();
          oxGroup.position.set(-0.95, 0, 0.65);
          oxGroup.rotation.y = 0.55;
          var oxPed = new THREE.Mesh(boxGeo, shared.stone);
          oxPed.scale.set(0.95, 0.12, 0.66);
          oxPed.position.y = 0.06;
          oxGroup.add(oxPed);
          var oxBody = new THREE.Mesh(boxGeo, shared.wood);
          oxBody.scale.set(0.58, 0.26, 0.36);
          oxBody.position.set(0, 0.34, 0);
          oxGroup.add(oxBody);
          var oxHd = new THREE.Mesh(boxGeo, shared.woodDark);
          oxHd.scale.set(0.22, 0.2, 0.22);
          oxHd.position.set(-0.36, 0.42, 0);
          oxGroup.add(oxHd);
          [[-0.2, -0.13], [-0.2, 0.13], [0.2, -0.13], [0.2, 0.13]].forEach(function (lg) {
            var leg = new THREE.Mesh(cylGeo, shared.woodDark);
            leg.scale.set(0.06, 0.22, 0.06);
            leg.position.set(lg[0], 0.19, lg[1]);
            oxGroup.add(leg);
          });
          var oxGear = new THREE.Mesh(cylGeo, shared.gold);
          oxGear.scale.set(0.24, 0.06, 0.24);
          oxGear.rotation.x = Math.PI / 2;
          oxGear.position.set(0.04, 0.34, 0.21);
          oxGroup.add(oxGear);
          rotatingProps.push({ mesh: oxGear, axis: "y", speed: 1.1 });
          surfaceGroup.add(oxGroup);

          // 2. 損益連弩實驗架（深木底座＋精鋼弓臂＋金箭匣）
          var cbGroup = new THREE.Group();
          cbGroup.position.set(0.95, 0, 0.72);
          cbGroup.rotation.y = -0.45;
          var cbStand = new THREE.Mesh(boxGeo, shared.woodDark);
          cbStand.scale.set(0.32, 0.36, 0.32);
          cbStand.position.y = 0.18;
          cbGroup.add(cbStand);
          var cbStock = new THREE.Mesh(boxGeo, shared.wood);
          cbStock.scale.set(0.86, 0.1, 0.2);
          cbStock.position.set(0, 0.42, 0);
          cbGroup.add(cbStock);
          var cbBow = new THREE.Mesh(boxGeo, shared.steel);
          cbBow.scale.set(0.1, 0.08, 0.92);
          cbBow.position.set(0.26, 0.44, 0);
          cbGroup.add(cbBow);
          var cbMag = new THREE.Mesh(boxGeo, shared.gold);
          cbMag.scale.set(0.38, 0.16, 0.14);
          cbMag.position.set(-0.08, 0.54, 0);
          cbGroup.add(cbMag);
          surfaceGroup.add(cbGroup);

          // 3. 青銅翻車水輪（水池＋暖木水輪框）
          var pool = new THREE.Mesh(cylGeo, shared.waterBlue);
          pool.scale.set(1.05, 0.08, 0.88);
          pool.position.set(-0.9, 0.04, -0.82);
          surfaceGroup.add(pool);
          var wRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.055, 6, 12), shared.wood);
          wRing.rotation.y = Math.PI / 2;
          wRing.position.set(-0.9, 0.52, -0.82);
          surfaceGroup.add(wRing);
          rotatingProps.push({ mesh: wRing, axis: "x", speed: 0.9 });
          [-0.22, 0.22].forEach(function (wz) {
            var wp = new THREE.Mesh(cylGeo, shared.woodDark);
            wp.scale.set(0.06, 0.62, 0.06);
            wp.position.set(-0.9 + wz, 0.31, -0.82);
            surfaceGroup.add(wp);
          });

          // 4. 水排煉鐵工坊（石牆＋飛簷頂＋發光爐口＋升空火星）
          var forgeBody = new THREE.Mesh(boxGeo, shared.stone);
          forgeBody.scale.set(0.92, 0.72, 0.84);
          forgeBody.position.set(0.12, 0.36, -1.12);
          surfaceGroup.add(forgeBody);
          var forgeRoof = new THREE.Mesh(coneGeo, shared.roofDark);
          forgeRoof.scale.set(1.42, 0.52, 1.32);
          forgeRoof.rotation.y = Math.PI / 4;
          forgeRoof.position.set(0.12, 0.94, -1.12);
          surfaceGroup.add(forgeRoof);
          var forgeFire = new THREE.Mesh(boxGeo, shared.flame);
          forgeFire.scale.set(0.32, 0.28, 0.08);
          forgeFire.position.set(0.12, 0.22, -0.68);
          surfaceGroup.add(forgeFire);
          flameMeshes.push({ mesh: forgeFire, baseScaleY: 0.28, phase: 1.7 });
          nightBulbGlowList.push(forgeFire);
          var chimney = new THREE.Mesh(cylGeo, shared.stoneDark);
          chimney.scale.set(0.22, 0.45, 0.22);
          chimney.position.set(0.38, 1.05, -1.28);
          surfaceGroup.add(chimney);
          for (var spk = 0; spk < 3; spk++) {
            var ember = new THREE.Mesh(sphereGeo, shared.flameCore);
            ember.scale.set(0.1, 0.1, 0.1);
            ember.position.set(0.38, 1.35, -1.28);
            surfaceGroup.add(ember);
            risingProps.push({ mesh: ember, baseX: 0.38 + (spk - 1) * 0.08, baseY: 1.3, speed: 0.55 + spk * 0.12, phase: spk * 0.33 });
          }

          // 5. 華佗草藥陶爐與雙層樓船模型（呼應 TK02 醫學黑科技）
          var herbTable = new THREE.Mesh(boxGeo, shared.crimson);
          herbTable.scale.set(0.76, 0.3, 0.52);
          herbTable.position.set(1.08, 0.15, -0.48);
          surfaceGroup.add(herbTable);
          var herbPot = new THREE.Mesh(cylGeo, shared.woodDark);
          herbPot.scale.set(0.24, 0.22, 0.24);
          herbPot.position.set(0.92, 0.41, -0.48);
          surfaceGroup.add(herbPot);
          var herbLeaf = new THREE.Mesh(sphereGeo, shared.leafLight);
          herbLeaf.scale.set(0.24, 0.22, 0.24);
          herbLeaf.position.set(1.22, 0.38, -0.46);
          surfaceGroup.add(herbLeaf);
          var tkLant = new THREE.Mesh(sphereGeo, shared.lanternRed);
          tkLant.scale.set(0.18, 0.22, 0.18);
          tkLant.position.set(1.08, 0.62, -0.2);
          surfaceGroup.add(tkLant);
          redLanternGlowList.push(tkLant);
          var tkShipHull = new THREE.Mesh(boxGeo, shared.wood);
          tkShipHull.scale.set(0.86, 0.22, 0.46);
          tkShipHull.position.set(1.42, 0.11, -1.18);
          surfaceGroup.add(tkShipHull);

          // 季節松樹與圓樹
          addPineTree(surfaceGroup, -1.68, -0.15, 0.78, shared.leafDeep);
          addRoundTree(surfaceGroup, 1.55, 0.15, 0.72, shared.leafLight);
        }
      } else if (island.id === "SS") {
        // 世說新語島（霧島剪影）：八卦涼亭、梅子樹、雞肋餐桌、郭嘉常駐剪影
        var pavBase = new THREE.Mesh(cylGeo, shared.fogSilhouette);
        pavBase.scale.set(1.2, 0.25, 1.2);
        pavBase.position.set(-0.65, 0.13, -0.55);
        surfaceGroup.add(pavBase);
        var pavRoof = new THREE.Mesh(coneGeo, shared.fogSilhouette);
        pavRoof.scale.set(1.5, 0.85, 1.5);
        pavRoof.position.set(-0.65, 1.15, -0.55);
        surfaceGroup.add(pavRoof);

        addPineTree(surfaceGroup, 0.95, -0.75, 1.0, shared.fogSilhouette);
        addRoundTree(surfaceGroup, -1.35, 0.85, 0.88, shared.fogSilhouette);

        var ribTable = new THREE.Mesh(boxGeo, shared.fogSilhouette);
        ribTable.scale.set(0.78, 0.38, 0.52);
        ribTable.position.set(-0.3, 0.19, 0.92);
        surfaceGroup.add(ribTable);

        var guojia = new THREE.Mesh(coneGeo, shared.fogSilhouette);
        guojia.scale.set(0.48, 1.08, 0.48);
        guojia.position.set(0.9, 0.54, 0.68);
        surfaceGroup.add(guojia);
      }
    }

    // ===== v3 美術強化：地形細節（草叢、崖石、沙灘卵石）與各島招牌造景 =====
    var stageBeams = [];
    var tuftGeo = new THREE.ConeGeometry(0.07, 0.26, 4);
    var pebbleGeo = new THREE.DodecahedronGeometry(0.12, 0);
    var smokeMat = new THREE.MeshStandardMaterial({ color: 0xf2f2ee, roughness: 1, transparent: true, opacity: 0.72, depthWrite: false });
    var soldierMat = new THREE.MeshStandardMaterial({ color: 0x34503d, roughness: 0.9, flatShading: true });
    var darkMat = new THREE.MeshStandardMaterial({ color: 0x2a211d, roughness: 0.7, flatShading: true });
    var noteMat = new THREE.MeshStandardMaterial({ color: 0xffd36b, emissive: 0xc88a22, emissiveIntensity: 0.55, roughness: 0.4 });
    var letterMat = new THREE.MeshStandardMaterial({ color: 0xfffdf6, roughness: 0.6, flatShading: true, side: THREE.DoubleSide });

    function seededRand(seed) {
      var s = Math.abs(Math.floor(seed * 9973)) % 2147483647 || 1;
      return function () {
        s = (s * 16807) % 2147483647;
        return (s - 1) / 2147483646;
      };
    }

    function shadeColor(hex, dl) {
      var c = new THREE.Color(hex);
      c.offsetHSL(0, 0, dl);
      return c;
    }

    function addStringLights(parent, a, b, n, sag) {
      var pts = [];
      for (var i = 0; i <= n; i++) {
        var t = i / n;
        var p = new THREE.Vector3(
          a[0] + (b[0] - a[0]) * t,
          a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * sag,
          a[2] + (b[2] - a[2]) * t
        );
        pts.push(p);
        if (i > 0 && i < n) {
          var bulb = new THREE.Mesh(sphereGeo, i % 2 ? shared.lampBulb : shared.lanternRed);
          bulb.scale.set(0.09, 0.11, 0.09);
          bulb.position.set(p.x, p.y - 0.05, p.z);
          parent.add(bulb);
        }
      }
      parent.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x3a2a20 })));
    }

    // 每座島共用：雙層草叢、崖壁碎石、沙灘卵石，讓島體不再是光滑色塊
    function decorateTerrain(sg, island) {
      var isFog = island.status === "fog";
      var pal = island.palette || {};
      var elev = island.elevation || 0.65;
      var rnd = seededRand(island.seed || 1);
      var tuftMat = isFog ? shared.fogGrass : new THREE.MeshStandardMaterial({ color: shadeColor(pal.grassMain, -0.08), roughness: 0.9, flatShading: true });
      if (!isFog) registerSeasonal(tuftMat, 0xc44b2b, 0xe4f0f8);
      var rockMat = isFog ? shared.fogRock : new THREE.MeshStandardMaterial({ color: shadeColor(pal.rock, 0.05), roughness: 0.95, flatShading: true });

      var tuftCount = isMobile ? 28 : 54;
      var tufts = new THREE.InstancedMesh(tuftGeo, tuftMat, tuftCount);
      var m4 = new THREE.Matrix4();
      var q = new THREE.Quaternion();
      var sc = new THREE.Vector3();
      var pos = new THREE.Vector3();
      var up = new THREE.Vector3(0, 1, 0);
      for (var i = 0; i < tuftCount; i++) {
        var th = rnd() * Math.PI * 2;
        var edge = islandRadiusAt(island, th);
        var onRing = i % 3 !== 0;
        var rr = onRing ? edge * (0.76 + rnd() * 0.12) : edge * (0.3 + rnd() * 0.36);
        pos.set(Math.cos(th) * rr, onRing ? -0.12 : 0, Math.sin(th) * rr);
        q.setFromAxisAngle(up, rnd() * 6.28);
        var s = 0.7 + rnd() * 0.9;
        sc.set(s, s * (0.8 + rnd() * 0.6), s);
        m4.compose(pos, q, sc);
        tufts.setMatrixAt(i, m4);
      }
      tufts.receiveShadow = true;
      sg.add(tufts);

      var rockCount = isMobile ? 10 : 18;
      for (var r = 0; r < rockCount; r++) {
        var t2 = (r / rockCount) * Math.PI * 2 + rnd() * 0.3;
        var e2 = islandRadiusAt(island, t2) * 0.955;
        var rock = new THREE.Mesh(pebbleGeo, rockMat);
        var rs = 1.2 + rnd() * 1.8;
        rock.scale.set(rs, rs * 0.8, rs);
        rock.position.set(Math.cos(t2) * e2, -elev * (0.3 + rnd() * 0.45), Math.sin(t2) * e2);
        rock.rotation.set(rnd() * 3, rnd() * 3, 0);
        rock.castShadow = !isFog;
        sg.add(rock);
      }

      var sandY = 0.14 - (0.24 + elev);
      var pebbleMat = isFog ? shared.fogRock : shared.stone;
      for (var p = 0; p < (isMobile ? 6 : 10); p++) {
        var t3 = rnd() * Math.PI * 2;
        var e3 = islandRadiusAt(island, t3) * (0.99 + rnd() * 0.04);
        var pb = new THREE.Mesh(pebbleGeo, pebbleMat);
        var ps = 0.5 + rnd() * 0.6;
        pb.scale.set(ps, ps * 0.6, ps);
        pb.position.set(Math.cos(t3) * e3, sandY + 0.03, Math.sin(t3) * e3);
        sg.add(pb);
      }
    }

    // 各島招牌造景（零 3D 中文字）
    function decorateSignature(sg, island) {
      var g = new THREE.Group();
      sg.add(g);
      var after = [];

      if (island.id === "STUDIO") {
        // 紅柱門廊、無字金匾、紅地毯、前院串燈
        [-1.3, 1.3].forEach(function (px) {
          var col = new THREE.Mesh(cylGeo, shared.crimson);
          col.scale.set(0.15, 1.4, 0.15);
          col.position.set(px, 0.7, -0.1);
          g.add(col);
          var capital = new THREE.Mesh(boxGeo, shared.gold);
          capital.scale.set(0.24, 0.08, 0.24);
          capital.position.set(px, 1.42, -0.1);
          g.add(capital);
        });
        var plaque = new THREE.Mesh(boxGeo, shared.gold);
        plaque.scale.set(0.9, 0.2, 0.06);
        plaque.position.set(0, 1.32, -0.1);
        g.add(plaque);
        var plaqueInner = new THREE.Mesh(boxGeo, shared.crimson);
        plaqueInner.scale.set(0.76, 0.12, 0.07);
        plaqueInner.position.set(0, 1.32, -0.1);
        g.add(plaqueInner);
        var carpet = new THREE.Mesh(boxGeo, shared.crimson);
        carpet.scale.set(3.0, 0.02, 1.5);
        carpet.position.set(0, 0.012, 0.92);
        g.add(carpet);
        var carpetTrim = new THREE.Mesh(boxGeo, shared.gold);
        carpetTrim.scale.set(3.1, 0.015, 1.6);
        carpetTrim.position.set(0, 0.006, 0.92);
        g.add(carpetTrim);
        addStringLights(g, [-1.5, 0.92, 2.0], [1.5, 0.92, 2.0], 12, 0.26);
      } else if (island.id === "EP") {
        // 來賓名人堂：依 data.js 已上架人物集數，超過 10 位自動排成雙層交錯同心環避免重疊
        var guests = (island.episodes || []).filter(function (e) { return e.avatar; });
        var twoRings = guests.length > 10;
        var plaza = new THREE.Mesh(cylGeo, shared.stone);
        plaza.scale.set(twoRings ? 2.55 : 2.3, 0.04, twoRings ? 2.55 : 2.3);
        plaza.position.set(0, 0.02, -0.35);
        g.add(plaza);
        var plazaRing = new THREE.Mesh(cylGeo, shared.gold);
        plazaRing.scale.set(twoRings ? 2.68 : 2.42, 0.025, twoRings ? 2.68 : 2.42);
        plazaRing.position.set(0, 0.012, -0.35);
        g.add(plazaRing);
        if (twoRings) {
          var outerCount = Math.ceil(guests.length * 0.62);
          var innerCount = guests.length - outerCount;
          guests.forEach(function (ep, idx) {
            var isOuter = idx < outerCount;
            var ringR = isOuter ? 1.08 : 0.56;
            var a = isOuter
              ? (idx / outerCount) * Math.PI * 2
              : ((idx - outerCount + 0.5) / innerCount) * Math.PI * 2;
            addStickStandee(g, Math.sin(a) * ringR, -0.35 + Math.cos(a) * ringR, a, 0.38, ep.avatar, "#F3E8D5");
          });
        } else {
          var ringR = 0.92;
          guests.forEach(function (ep, idx) {
            var a = (idx / guests.length) * Math.PI * 2;
            addStickStandee(g, Math.sin(a) * ringR, -0.35 + Math.cos(a) * ringR, a, 0.44, ep.avatar, "#F3E8D5");
          });
        }
      } else if (island.id === "SB") {
        // 後方尖木柵欄、戰鼓、箭樓紅旗
        for (var k = 0; k < 16; k++) {
          var t = ((200 + (140 * k) / 15) * Math.PI) / 180;
          var edge = islandRadiusAt(island, t);
          var er = Math.min(edge * 0.7, Math.max(2.05, edge * 0.64));
          var log = new THREE.Mesh(cylGeo, shared.wood);
          log.scale.set(0.13, 0.56, 0.13);
          log.position.set(Math.cos(t) * er, 0.28, Math.sin(t) * er);
          g.add(log);
          var tip = new THREE.Mesh(coneGeo, shared.woodDark);
          tip.scale.set(0.13, 0.18, 0.13);
          tip.position.set(Math.cos(t) * er, 0.65, Math.sin(t) * er);
          g.add(tip);
        }
        var drum = new THREE.Mesh(cylGeo, shared.crimsonBright);
        drum.scale.set(0.46, 0.36, 0.46);
        drum.position.set(0.3, 0.3, -0.22);
        g.add(drum);
        [0.12, 0.48].forEach(function (yy) {
          var rim = new THREE.Mesh(cylGeo, shared.gold);
          rim.scale.set(0.49, 0.04, 0.49);
          rim.position.set(0.3, yy, -0.22);
          g.add(rim);
        });
        var pennantPole = new THREE.Mesh(cylGeo, shared.woodDark);
        pennantPole.scale.set(0.04, 0.6, 0.04);
        pennantPole.position.set(-0.2, 2.05, -1.55);
        g.add(pennantPole);
        var pennant = new THREE.Mesh(boxGeo, shared.crimsonBright);
        pennant.scale.set(0.42, 0.24, 0.03);
        pennant.position.set(0.02, 2.22, -1.55);
        g.add(pennant);
        wavingFlags.push({ mesh: pennant, baseRotY: 0, phase: 1.7 });
      } else if (island.id === "CY") {
        // 遠看就認得的金色大圓餅招牌、茅屋炊煙、草木皆兵林中暗影
        var signPole = new THREE.Mesh(cylGeo, shared.woodDark);
        signPole.scale.set(0.06, 1.55, 0.06);
        signPole.position.set(-1.6, 0.78, 0.45);
        g.add(signPole);
        var bigBing = new THREE.Mesh(cylGeo, shared.gold);
        bigBing.scale.set(0.7, 0.1, 0.7);
        bigBing.rotation.x = Math.PI / 2;
        bigBing.position.set(-1.6, 1.62, 0.5);
        g.add(bigBing);
        var bingCenter = new THREE.Mesh(cylGeo, new THREE.MeshStandardMaterial({ color: 0xc9772b, roughness: 0.6, flatShading: true }));
        bingCenter.scale.set(0.42, 0.11, 0.42);
        bingCenter.rotation.x = Math.PI / 2;
        bingCenter.position.set(-1.6, 1.62, 0.51);
        g.add(bingCenter);
        [[-0.75, -1.0], [0.0, -1.05], [0.72, -1.25], [1.4, -0.55], [-1.15, -1.25]].forEach(function (sp) {
          var soldier = new THREE.Mesh(coneGeo, soldierMat);
          soldier.scale.set(0.2, 0.46, 0.2);
          soldier.position.set(sp[0], 0.23, sp[1]);
          g.add(soldier);
          var tinyFlag = new THREE.Mesh(boxGeo, shared.crimsonBright);
          tinyFlag.scale.set(0.14, 0.09, 0.02);
          tinyFlag.position.set(sp[0] + 0.08, 0.56, sp[1]);
          g.add(tinyFlag);
        });
        for (var sm = 0; sm < 4; sm++) {
          var puff = new THREE.Mesh(sphereGeo, smokeMat);
          puff.position.set(1.18, 1.3, 0.35);
          after.push(puff);
          risingProps.push({ mesh: puff, baseX: 1.18, baseY: 1.3, speed: 0.32, phase: sm * 0.25 });
        }
      } else if (island.id === "QA_SP") {
        // 繞著信箱塔飛舞的信件、拱門到信箱塔的燈籠串
        var orbit = new THREE.Group();
        orbit.position.set(-0.95, 2.05, -0.55);
        for (var lt = 0; lt < 5; lt++) {
          var la = (lt / 5) * Math.PI * 2;
          var letter = new THREE.Mesh(boxGeo, letterMat);
          letter.scale.set(0.22, 0.02, 0.15);
          letter.position.set(Math.cos(la) * 0.62, Math.sin(la * 2) * 0.12, Math.sin(la) * 0.62);
          letter.rotation.set(0.3, -la, 0.2);
          orbit.add(letter);
          var seal = new THREE.Mesh(sphereGeo, shared.crimsonBright);
          seal.scale.set(0.05, 0.03, 0.05);
          seal.position.set(Math.cos(la) * 0.62, Math.sin(la * 2) * 0.12 + 0.015, Math.sin(la) * 0.62);
          orbit.add(seal);
        }
        g.add(orbit);
        rotatingProps.push({ mesh: orbit, axis: "y", speed: 0.85 });
        addStringLights(g, [-0.5, 1.12, 1.25], [-0.95, 1.4, -0.2], 8, 0.22);
      } else if (island.id === "MV") {
        // 舞台背板金框、喇叭、雙聚光燈與光束、漂浮音符、空城城牆垛口
        var backdrop = new THREE.Mesh(boxGeo, shared.crimson);
        backdrop.scale.set(2.0, 1.15, 0.08);
        backdrop.position.set(0, 0.86, -0.3);
        g.add(backdrop);
        var frameTop = new THREE.Mesh(boxGeo, shared.gold);
        frameTop.scale.set(2.15, 0.12, 0.12);
        frameTop.position.set(0, 1.47, -0.3);
        g.add(frameTop);
        [-1.03, 1.03].forEach(function (fx) {
          var side = new THREE.Mesh(boxGeo, shared.gold);
          side.scale.set(0.1, 1.22, 0.12);
          side.position.set(fx, 0.8, -0.3);
          g.add(side);
          var spk = new THREE.Mesh(boxGeo, darkMat);
          spk.scale.set(0.34, 0.52, 0.3);
          spk.position.set(fx * 1.02, 0.26, 0.18);
          g.add(spk);
          var cone = new THREE.Mesh(cylGeo, shared.gold);
          cone.scale.set(0.2, 0.03, 0.2);
          cone.rotation.x = Math.PI / 2;
          cone.position.set(fx * 1.02, 0.3, 0.34);
          g.add(cone);
        });
        [-1.2, 1.2].forEach(function (lx) {
          var lpole = new THREE.Mesh(cylGeo, shared.steel);
          lpole.scale.set(0.05, 1.6, 0.05);
          lpole.position.set(lx, 0.8, 0.95);
          g.add(lpole);
          var head = new THREE.Mesh(boxGeo, darkMat);
          head.scale.set(0.22, 0.17, 0.22);
          head.position.set(lx, 1.64, 0.95);
          g.add(head);
          var from = new THREE.Vector3(lx, 1.6, 0.95);
          var to = new THREE.Vector3(0, 0.3, 0.42);
          var dir = from.clone().sub(to);
          var len = dir.length();
          var beamMat = new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide });
          var beam = new THREE.Mesh(new THREE.ConeGeometry(0.42, len, 12, 1, true), beamMat);
          beam.position.copy(from).add(to).multiplyScalar(0.5);
          beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
          after.push(beam);
          stageBeams.push(beamMat);
        });
        [[-0.62, 1.75, 0.45, 0], [0.58, 2.0, 0.6, 1.6], [0.1, 2.3, 0.1, 3.1]].forEach(function (nd) {
          var note = new THREE.Group();
          var headN = new THREE.Mesh(sphereGeo, noteMat);
          headN.scale.set(0.18, 0.13, 0.13);
          note.add(headN);
          var stem = new THREE.Mesh(boxGeo, noteMat);
          stem.scale.set(0.03, 0.32, 0.03);
          stem.position.set(0.075, 0.16, 0);
          note.add(stem);
          var flagN = new THREE.Mesh(boxGeo, noteMat);
          flagN.scale.set(0.12, 0.04, 0.03);
          flagN.position.set(0.13, 0.3, 0);
          flagN.rotation.z = -0.5;
          note.add(flagN);
          note.position.set(nd[0], nd[1], nd[2]);
          after.push(note);
          floatingProps.push({ mesh: note, baseY: nd[1], amp: 0.14, speed: 1.5, phase: nd[3] });
        });
        [-1.35, 1.35].forEach(function (wx) {
          var wall = new THREE.Mesh(boxGeo, shared.stoneDark);
          wall.scale.set(0.62, 0.74, 0.38);
          wall.position.set(wx, 0.37, -1.25);
          g.add(wall);
          for (var cr = 0; cr < 3; cr++) {
            var crenel = new THREE.Mesh(boxGeo, shared.stone);
            crenel.scale.set(0.14, 0.16, 0.38);
            crenel.position.set(wx - 0.22 + cr * 0.22, 0.82, -1.25);
            g.add(crenel);
          }
        });
      } else if (island.status === "fog") {
        // 霧島：緩慢旋轉的低空霧帶
        var mist = new THREE.Mesh(new THREE.TorusGeometry(island.radius * 0.92, 0.34, 6, 28), shared.fogPuff);
        mist.rotation.x = Math.PI / 2;
        mist.position.y = 0.25;
        after.push(mist);
        rotatingProps.push({ mesh: mist, axis: "z", speed: 0.12 });
      }

      registerShadow(g, true, true);
      after.forEach(function (obj) {
        sg.add(obj);
      });
    }

    // ===== v4 精雕細節：各島專屬微縮道具與海面氛圍 =====
    var emberMat = new THREE.MeshBasicMaterial({ color: 0xffb347, transparent: true, opacity: 0.9 });
    var ceramicMat = new THREE.MeshStandardMaterial({ color: 0xe9e2d0, roughness: 0.4, flatShading: true });
    var rubyGlowMat = new THREE.MeshStandardMaterial({ color: 0xe63946, emissive: 0xe63946, emissiveIntensity: 0.9, roughness: 0.3 });
    var sandBoxMat = new THREE.MeshStandardMaterial({ color: 0xe7cc96, roughness: 0.95, flatShading: true });
    var chessBlackMat = new THREE.MeshStandardMaterial({ color: 0x1e1e1e, roughness: 0.4 });
    var chessWhiteMat = new THREE.MeshStandardMaterial({ color: 0xfaf8f2, roughness: 0.4 });
    var blueMarkerMat = new THREE.MeshStandardMaterial({ color: 0x2b6cb0, roughness: 0.5, flatShading: true });

    function decorateFineDetails(sg, island) {
      var g = new THREE.Group();
      sg.add(g);
      var after = [];

      if (island.id === "STUDIO") {
        // 書齋四角飛簷翹角＋門廊雙紅燈籠
        [[-1.65, -1.95], [1.65, -1.95], [-1.65, -0.15], [1.65, -0.15]].forEach(function (ec) {
          var eave = new THREE.Mesh(coneGeo, shared.gold);
          eave.scale.set(0.16, 0.24, 0.16);
          eave.position.set(ec[0], 1.56, ec[1]);
          eave.rotation.z = ec[0] < 0 ? 0.45 : -0.45;
          g.add(eave);
        });
        [-1.3, 1.3].forEach(function (lx) {
          var lant = new THREE.Mesh(sphereGeo, shared.lanternRed);
          lant.scale.set(0.22, 0.26, 0.22);
          lant.position.set(lx, 1.18, 0.06);
          g.add(lant);
          redLanternGlowList.push(lant);
        });
        // 長木桌微縮道具：陶壺、三只茶杯、竹簡筆筒、發光紅寶石開麥燈
        var pot = new THREE.Mesh(sphereGeo, ceramicMat);
        pot.scale.set(0.16, 0.14, 0.16);
        pot.position.set(-0.35, 0.48, 0.78);
        g.add(pot);
        [-0.5, -0.2, 0.12].forEach(function (cx) {
          var cup = new THREE.Mesh(cylGeo, ceramicMat);
          cup.scale.set(0.06, 0.06, 0.06);
          cup.position.set(cx, 0.45, 1.05);
          g.add(cup);
        });
        var brushHolder = new THREE.Mesh(cylGeo, shared.woodDark);
        brushHolder.scale.set(0.1, 0.16, 0.1);
        brushHolder.position.set(0.98, 0.5, 0.78);
        g.add(brushHolder);
        var onAirStand = new THREE.Mesh(cylGeo, shared.gold);
        onAirStand.scale.set(0.04, 0.16, 0.04);
        onAirStand.position.set(1.12, 0.5, 0.92);
        g.add(onAirStand);
        var onAirOrb = new THREE.Mesh(sphereGeo, rubyGlowMat);
        onAirOrb.scale.set(0.11, 0.11, 0.11);
        onAirOrb.position.set(1.12, 0.62, 0.92);
        g.add(onAirOrb);
        // 噴泉動態躍動水花
        for (var fd = 0; fd < 3; fd++) {
          var drop = new THREE.Mesh(sphereGeo, shared.foam);
          drop.position.set(-1.85, 0.45, 1.45);
          after.push(drop);
          risingProps.push({ mesh: drop, baseX: -1.85 + (fd - 1) * 0.12, baseY: 0.3, speed: 0.9, phase: fd * 0.33 });
        }
      } else if (island.id === "EP") {
        // 碼頭入口紅金石牌坊
        [-0.62, 0.62].forEach(function (px) {
          var pCol = new THREE.Mesh(cylGeo, shared.crimson);
          pCol.scale.set(0.1, 1.15, 0.1);
          pCol.position.set(px, 0.58, 2.05);
          g.add(pCol);
        });
        var pBeam = new THREE.Mesh(boxGeo, shared.gold);
        pBeam.scale.set(1.5, 0.13, 0.18);
        pBeam.position.set(0, 1.18, 2.05);
        g.add(pBeam);
        var pRoof = new THREE.Mesh(boxGeo, shared.roofDark);
        pRoof.scale.set(1.66, 0.12, 0.28);
        pRoof.position.set(0, 1.3, 2.05);
        g.add(pRoof);
        // 趙雲長槍紅纓
        var tassel = new THREE.Mesh(sphereGeo, shared.crimsonBright);
        tassel.scale.set(0.16, 0.14, 0.16);
        tassel.position.set(-1.55, 1.54, -0.5);
        g.add(tassel);
        // 黃月英圖紙桌木齒輪
        var gear = new THREE.Mesh(cylGeo, shared.gold);
        gear.scale.set(0.24, 0.05, 0.24);
        gear.position.set(0.05, 0.44, -1.62);
        g.add(gear);
        rotatingProps.push({ mesh: gear, axis: "y", speed: 1.1 });
        // 劉禪棋盤黑白棋子與雙石凳
        [[-1.4, 1.2], [-1.2, 1.38], [-1.22, 1.22], [-1.38, 1.38]].forEach(function (cp, idx) {
          var stoneP = new THREE.Mesh(cylGeo, idx % 2 === 0 ? chessBlackMat : chessWhiteMat);
          stoneP.scale.set(0.07, 0.04, 0.07);
          stoneP.position.set(cp[0], 0.22, cp[1]);
          g.add(stoneP);
        });
        [-1.78, -0.82].forEach(function (sx) {
          var stool = new THREE.Mesh(cylGeo, shared.stone);
          stool.scale.set(0.24, 0.16, 0.24);
          stool.position.set(sx, 0.08, 1.3);
          g.add(stool);
        });
        // 魯肅碼頭旁米袋木箱
        var crate = new THREE.Mesh(boxGeo, shared.wood);
        crate.scale.set(0.32, 0.26, 0.28);
        crate.position.set(1.85, 0.13, 0.85);
        g.add(crate);
        var sack = new THREE.Mesh(sphereGeo, shared.paper);
        sack.scale.set(0.24, 0.22, 0.24);
        sack.position.set(1.62, 0.11, 0.78);
        g.add(sack);
      } else if (island.id === "SB") {
        // 中軍帥帳前沙盤推演台（木框＋沙地＋紅藍軍棋子＋小山）
        var stFrame = new THREE.Mesh(boxGeo, shared.woodDark);
        stFrame.scale.set(1.02, 0.28, 0.72);
        stFrame.position.set(-0.92, 0.14, 0.35);
        g.add(stFrame);
        var stSand = new THREE.Mesh(boxGeo, sandBoxMat);
        stSand.scale.set(0.9, 0.06, 0.6);
        stSand.position.set(-0.92, 0.29, 0.35);
        g.add(stSand);
        var miniMtn = new THREE.Mesh(coneGeo, shared.stone);
        miniMtn.scale.set(0.22, 0.16, 0.22);
        miniMtn.position.set(-0.92, 0.39, 0.32);
        g.add(miniMtn);
        [[-1.2, 0.28, shared.crimsonBright], [-1.12, 0.44, shared.crimsonBright], [-0.66, 0.26, blueMarkerMat], [-0.72, 0.44, blueMarkerMat]].forEach(function (mk) {
          var pin = new THREE.Mesh(coneGeo, mk[2]);
          pin.scale.set(0.08, 0.14, 0.08);
          pin.position.set(mk[0], 0.38, mk[1]);
          g.add(pin);
        });
        // 木拒馬
        [-1.62, -1.22].forEach(function (rx) {
          var bar1 = new THREE.Mesh(cylGeo, shared.wood);
          bar1.scale.set(0.05, 0.46, 0.05);
          bar1.rotation.z = 0.65;
          bar1.position.set(rx, 0.18, 0.85);
          g.add(bar1);
          var bar2 = new THREE.Mesh(cylGeo, shared.wood);
          bar2.scale.set(0.05, 0.46, 0.05);
          bar2.rotation.z = -0.65;
          bar2.position.set(rx, 0.18, 0.85);
          g.add(bar2);
        });
        // 火攻台上升火星粒子
        for (var em = 0; em < 4; em++) {
          var spark = new THREE.Mesh(sphereGeo, emberMat);
          spark.position.set(1.15, 1.3, 0.2);
          after.push(spark);
          risingProps.push({ mesh: spark, baseX: 1.15 + (em - 1.5) * 0.14, baseY: 1.25, speed: 0.75, phase: em * 0.25 });
        }
      } else if (island.id === "CY") {
        // 畫餅攤掛燈籠、顧客小板凳、竹蒸籠
        [-1.38, -0.52].forEach(function (lx) {
          var sl = new THREE.Mesh(sphereGeo, shared.lanternRed);
          sl.scale.set(0.16, 0.2, 0.16);
          sl.position.set(lx, 0.8, 1.05);
          g.add(sl);
          redLanternGlowList.push(sl);
        });
        [-1.18, -0.72].forEach(function (bx) {
          var stool = new THREE.Mesh(boxGeo, shared.wood);
          stool.scale.set(0.24, 0.16, 0.18);
          stool.position.set(bx, 0.08, 1.28);
          g.add(stool);
        });
        var steamer = new THREE.Mesh(cylGeo, shared.paper);
        steamer.scale.set(0.22, 0.2, 0.22);
        steamer.position.set(-0.56, 0.62, 0.62);
        g.add(steamer);
        // 茅草屋暖光窗＋石磨
        var hutWin = new THREE.Mesh(boxGeo, shared.lampBulb);
        hutWin.scale.set(0.32, 0.28, 0.06);
        hutWin.position.set(1.0, 0.36, 0.74);
        g.add(hutWin);
        nightBulbGlowList.push(hutWin);
        var mill = new THREE.Mesh(cylGeo, shared.stoneDark);
        mill.scale.set(0.34, 0.18, 0.34);
        mill.position.set(1.62, 0.09, 0.68);
        g.add(mill);
        // 古水井木架井棚與吊桶
        [-0.1, 0.4].forEach(function (wx) {
          var wp = new THREE.Mesh(cylGeo, shared.woodDark);
          wp.scale.set(0.05, 0.65, 0.05);
          wp.position.set(wx, 0.5, 1.15);
          g.add(wp);
        });
        var wellRoof = new THREE.Mesh(coneGeo, shared.wood);
        wellRoof.scale.set(0.85, 0.32, 0.65);
        wellRoof.position.set(0.15, 0.94, 1.15);
        g.add(wellRoof);
      } else if (island.id === "QA_SP") {
        // 信箱鐘樓金色鐘面與指針＋塔底郵包堆
        var clockFace = new THREE.Mesh(cylGeo, shared.paper);
        clockFace.scale.set(0.42, 0.04, 0.42);
        clockFace.rotation.x = Math.PI / 2;
        clockFace.position.set(-0.95, 1.12, -0.18);
        g.add(clockFace);
        var clockHand = new THREE.Mesh(boxGeo, darkMat);
        clockHand.scale.set(0.04, 0.16, 0.04);
        clockHand.position.set(-0.95, 1.16, -0.15);
        g.add(clockHand);
        [[-0.45, 0.11, -0.35], [-0.4, 0.14, -0.62]].forEach(function (pb) {
          var parcel = new THREE.Mesh(boxGeo, shared.wood);
          parcel.scale.set(0.28, 0.22, 0.24);
          parcel.position.set(pb[0], pb[1], pb[2]);
          g.add(parcel);
        });
        // 假新聞佈告欄斜頂雨簷與便條色塊
        var bRoof = new THREE.Mesh(boxGeo, shared.crimson);
        bRoof.scale.set(1.36, 0.12, 0.36);
        bRoof.position.set(0.85, 1.04, -0.82);
        g.add(bRoof);
        [0.52, 0.85, 1.16].forEach(function (nx, idx) {
          var noteSq = new THREE.Mesh(boxGeo, idx === 1 ? shared.crimsonBright : shared.gold);
          noteSq.scale.set(0.2, 0.16, 0.03);
          noteSq.position.set(nx, 0.62, -0.73);
          g.add(noteSq);
        });
        // 長椅旁遮陽茶傘
        var uPole = new THREE.Mesh(cylGeo, shared.woodDark);
        uPole.scale.set(0.05, 0.92, 0.05);
        uPole.position.set(0.58, 0.46, 0.22);
        g.add(uPole);
        var uTop = new THREE.Mesh(coneGeo, shared.crimsonBright);
        uTop.scale.set(0.95, 0.32, 0.95);
        uTop.position.set(0.58, 0.96, 0.22);
        g.add(uTop);
      } else if (island.id === "MV") {
        // 空城城門頂《空城計》古琴案＋香爐嫋嫋炊煙＋雙紅燈籠
        var qinTable = new THREE.Mesh(boxGeo, shared.woodDark);
        qinTable.scale.set(0.62, 0.18, 0.26);
        qinTable.position.set(0, 1.5, -1.04);
        g.add(qinTable);
        var qin = new THREE.Mesh(boxGeo, shared.gold);
        qin.scale.set(0.46, 0.04, 0.1);
        qin.position.set(0, 1.61, -1.04);
        g.add(qin);
        for (var is = 0; is < 3; is++) {
          var incSmoke = new THREE.Mesh(sphereGeo, smokeMat);
          incSmoke.position.set(0.32, 1.62, -1.04);
          after.push(incSmoke);
          risingProps.push({ mesh: incSmoke, baseX: 0.32, baseY: 1.6, speed: 0.36, phase: is * 0.33 });
        }
        [-0.72, 0.72].forEach(function (glx) {
          var gl = new THREE.Mesh(sphereGeo, shared.lanternRed);
          gl.scale.set(0.2, 0.24, 0.2);
          gl.position.set(glx, 1.04, -0.96);
          g.add(gl);
          redLanternGlowList.push(gl);
        });
        // 舞台前緣彩色地燈＋燈塔頂圍欄
        var flColors = [shared.gold, shared.crimsonBright, shared.sakura, shared.gold, shared.crimsonBright];
        for (var fli = 0; fli < 5; fli++) {
          var fa = -0.75 + fli * 0.375;
          var footBulb = new THREE.Mesh(sphereGeo, flColors[fli]);
          footBulb.scale.set(0.11, 0.11, 0.11);
          footBulb.position.set(Math.sin(fa) * 0.95, 0.34, 0.42 + Math.cos(fa) * 0.76);
          g.add(footBulb);
        }
        addStringLights(g, [-1.2, 1.6, 0.95], [1.2, 1.6, 0.95], 8, 0.22);
        var lhRail = new THREE.Mesh(cylGeo, darkMat);
        lhRail.scale.set(0.56, 0.08, 0.56);
        lhRail.position.set(-1.65, 1.62, -0.45);
        g.add(lhRail);
      } else if (island.id === "TK") {
        // 旋轉水輪輻條與樓船桅杆帆影（散霧後改用木／金／布實色）
        var isTkFog = island.status === "fog";
        var tkSpokeMat = isTkFog ? shared.fogSilhouette : shared.woodDark;
        var tkMastMat = isTkFog ? shared.fogSilhouette : shared.woodDark;
        var tkSailMat = isTkFog ? shared.fogSilhouette : shared.paper;
        var spoke = new THREE.Group();
        spoke.position.set(-0.9, 0.52, -0.82);
        for (var sk = 0; sk < 4; sk++) {
          var bar = new THREE.Mesh(boxGeo, tkSpokeMat);
          bar.scale.set(0.055, 0.84, 0.055);
          bar.rotation.x = (sk * Math.PI) / 4;
          spoke.add(bar);
        }
        g.add(spoke);
        rotatingProps.push({ mesh: spoke, axis: "x", speed: 0.9 });
        var shipMast = new THREE.Mesh(cylGeo, tkMastMat);
        shipMast.scale.set(0.045, 0.92, 0.045);
        shipMast.position.set(1.42, 0.62, -1.18);
        g.add(shipMast);
        var shipSail = new THREE.Mesh(boxGeo, tkSailMat);
        shipSail.scale.set(0.5, 0.42, 0.04);
        shipSail.position.set(1.42, 0.78, -1.15);
        g.add(shipSail);
      } else if (island.id === "SS") {
        // 霧中八卦涼亭立柱與梅花微光點綴
        for (var sp = 0; sp < 4; sp++) {
          var sa = (sp / 4) * Math.PI * 2 + Math.PI / 4;
          var col = new THREE.Mesh(cylGeo, shared.fogSilhouette);
          col.scale.set(0.07, 0.7, 0.07);
          col.position.set(-0.65 + Math.cos(sa) * 0.45, 0.55, -0.55 + Math.sin(sa) * 0.45);
          g.add(col);
        }
        var plum = new THREE.Mesh(sphereGeo, shared.fogPuff);
        plum.scale.set(0.32, 0.28, 0.32);
        plum.position.set(0.95, 1.35, -0.75);
        g.add(plum);
      }

      registerShadow(g, island.status !== "fog", true);
      after.forEach(function (obj) {
        sg.add(obj);
      });
    }

    // ===== v6 詩詞歌畫水墨屏風紋理（純繪畫筆觸與朱紅方印，零中文字） =====
    function createChinesePaintingTexture(kind) {
      var c = document.createElement("canvas");
      c.width = 256;
      c.height = 160;
      var ctx = c.getContext("2d");

      if (kind === "opera") {
        // 紅金戲台祥雲山河背景屏風
        var og = ctx.createLinearGradient(0, 0, 0, 160);
        og.addColorStop(0, "#6E1818");
        og.addColorStop(1, "#9E2A22");
        ctx.fillStyle = og;
        ctx.fillRect(0, 0, 256, 160);
        ctx.strokeStyle = "#F0B23E";
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, 244, 148);
        // 金色遠山剪影與祥雲弧線
        ctx.fillStyle = "rgba(240,178,62,0.28)";
        ctx.beginPath();
        ctx.moveTo(10, 148);
        ctx.lineTo(66, 78);
        ctx.lineTo(122, 118);
        ctx.lineTo(186, 62);
        ctx.lineTo(246, 148);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#F5D076";
        ctx.lineWidth = 3;
        for (var ci = 0; ci < 3; ci++) {
          ctx.beginPath();
          ctx.arc(54 + ci * 74, 42 + (ci % 2) * 10, 16, Math.PI, 0);
          ctx.stroke();
        }
      } else {
        // 宣紙底色＋青綠山水 或 紅梅竹枝
        var pg = ctx.createLinearGradient(0, 0, 0, 160);
        pg.addColorStop(0, "#F7EEDB");
        pg.addColorStop(1, "#E7D5B3");
        ctx.fillStyle = pg;
        ctx.fillRect(0, 0, 256, 160);

        if (kind === "shanshui") {
          // 遠山青黛＋近山青綠＋江波＋孤舟
          ctx.fillStyle = "#4A7A76";
          ctx.beginPath();
          ctx.moveTo(0, 120);
          ctx.lineTo(52, 48);
          ctx.lineTo(116, 102);
          ctx.lineTo(176, 36);
          ctx.lineTo(256, 116);
          ctx.lineTo(256, 160);
          ctx.lineTo(0, 160);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = "#2E5B4C";
          ctx.beginPath();
          ctx.moveTo(0, 136);
          ctx.lineTo(86, 82);
          ctx.lineTo(156, 126);
          ctx.lineTo(222, 76);
          ctx.lineTo(256, 128);
          ctx.lineTo(256, 160);
          ctx.lineTo(0, 160);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = "#D8E7E5";
          ctx.fillRect(0, 126, 256, 34);
          ctx.strokeStyle = "#5B8E94";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(22, 140);
          ctx.quadraticCurveTo(82, 134, 142, 142);
          ctx.stroke();
        } else {
          // 紅梅青竹水墨畫
          ctx.strokeStyle = "#3E2C22";
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(22, 152);
          ctx.quadraticCurveTo(96, 98, 210, 44);
          ctx.stroke();
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(112, 92);
          ctx.lineTo(156, 118);
          ctx.stroke();
          // 紅梅花點
          ctx.fillStyle = "#C83430";
          [[98, 86], [132, 74], [164, 58], [192, 48], [148, 106], [76, 108]].forEach(function (pt) {
            ctx.beginPath();
            ctx.arc(pt[0], pt[1], 7, 0, Math.PI * 2);
            ctx.fill();
          });
          // 青竹三枝
          ctx.strokeStyle = "#2F6F4E";
          ctx.lineWidth = 4;
          [206, 224, 238].forEach(function (bx, i) {
            ctx.beginPath();
            ctx.moveTo(bx, 156);
            ctx.lineTo(bx - 6, 34 + i * 16);
            ctx.stroke();
          });
        }
        // 右上角朱紅方印（無文字純裝飾印塊）
        ctx.fillStyle = "#B82820";
        ctx.fillRect(216, 18, 20, 20);
        ctx.strokeStyle = "#6B4226";
        ctx.lineWidth = 5;
        ctx.strokeRect(3, 3, 250, 154);
      }

      var tex = new THREE.CanvasTexture(c);
      tex.encoding = THREE.sRGBEncoding;
      return tex;
    }

    var shanshuiScreenMat = new THREE.MeshStandardMaterial({ map: createChinesePaintingTexture("shanshui"), roughness: 0.65, side: THREE.DoubleSide });
    var plumScreenMat = new THREE.MeshStandardMaterial({ map: createChinesePaintingTexture("plum"), roughness: 0.65, side: THREE.DoubleSide });
    var operaScreenMat = new THREE.MeshStandardMaterial({ map: createChinesePaintingTexture("opera"), roughness: 0.58, side: THREE.DoubleSide });

    function addFoldingScreen(parent, x, z, rotY, scale, artMat) {
      var scg = new THREE.Group();
      scg.position.set(x, 0, z);
      scg.rotation.y = rotY || 0;
      [-0.58, 0, 0.58].forEach(function (px, idx) {
        var panel = new THREE.Group();
        panel.position.set(px * scale, 0.44 * scale, idx === 1 ? 0 : 0.08 * scale);
        panel.rotation.y = idx === 0 ? 0.28 : idx === 2 ? -0.28 : 0;
        var frame = new THREE.Mesh(boxGeo, shared.woodDark);
        frame.scale.set(0.56 * scale, 0.86 * scale, 0.05 * scale);
        panel.add(frame);
        var art = new THREE.Mesh(new THREE.PlaneGeometry(0.48 * scale, 0.74 * scale), artMat);
        art.position.z = 0.03 * scale;
        panel.add(art);
        scg.add(panel);
      });
      parent.add(scg);
    }

    function decorateThreeKingdomsArt(sg, island) {
      var g = new THREE.Group();
      sg.add(g);

      if (island.id === "STUDIO") {
        // ===== 第 1 座島深度精雕：錄音室主島（STUDIO） =====
        // 1. 書齋重簷雙層瓦頂＋金色正脊鴟吻雙端飾＋屋簷朱紅斗拱＋兩側暖光月洞圓窗
        var upperStudy = new THREE.Mesh(boxGeo, shared.studyGreen);
        upperStudy.scale.set(2.15, 0.56, 1.25);
        upperStudy.position.set(0, 2.02, -1.05);
        g.add(upperStudy);
        var upperStudyRoof = new THREE.Mesh(coneGeo, shared.roofDark);
        upperStudyRoof.scale.set(3.25, 0.72, 2.2);
        upperStudyRoof.rotation.y = Math.PI / 4;
        upperStudyRoof.position.set(0, 2.62, -1.05);
        g.add(upperStudyRoof);
        var topRidgeBar = new THREE.Mesh(boxGeo, shared.gold);
        topRidgeBar.scale.set(1.15, 0.08, 0.1);
        topRidgeBar.position.set(0, 2.98, -1.05);
        g.add(topRidgeBar);
        [-0.58, 0.58].forEach(function (rx) {
          var chiwen = new THREE.Mesh(coneGeo, shared.gold);
          chiwen.scale.set(0.14, 0.24, 0.14);
          chiwen.position.set(rx, 3.08, -1.05);
          chiwen.rotation.z = rx < 0 ? 0.3 : -0.3;
          g.add(chiwen);
        });
        // 屋簷朱紅斗拱列
        for (var di = -3; di <= 3; di++) {
          var dougong = new THREE.Mesh(boxGeo, shared.crimson);
          dougong.scale.set(0.12, 0.12, 0.16);
          dougong.position.set(di * 0.4, 1.48, -0.16);
          g.add(dougong);
        }
        // 書齋左右兩側暖光月洞圓窗
        [-1.47, 1.47].forEach(function (sx) {
          var moonFrame = new THREE.Mesh(cylGeo, shared.gold);
          moonFrame.scale.set(0.56, 0.06, 0.56);
          moonFrame.rotation.z = Math.PI / 2;
          moonFrame.position.set(sx, 0.82, -1.05);
          g.add(moonFrame);
          var moonGlass = new THREE.Mesh(cylGeo, shared.lampBulb);
          moonGlass.scale.set(0.46, 0.08, 0.46);
          moonGlass.rotation.z = Math.PI / 2;
          moonGlass.position.set(sx, 0.82, -1.05);
          g.add(moonGlass);
          nightBulbGlowList.push(moonGlass);
        });
        // 書齋基座漢白玉階梯
        var plinth = new THREE.Mesh(boxGeo, shared.stone);
        plinth.scale.set(3.25, 0.14, 2.05);
        plinth.position.set(0, 0.07, -1.05);
        g.add(plinth);

        // 2. 錄音桌升級：三張朱紅太師椅背＋金漆算盤＋點心碗＋諸葛亮羽扇（對照 reference 01/02）
        [-0.82, 0, 0.82].forEach(function (cx) {
          var chairBack = new THREE.Mesh(boxGeo, shared.crimson);
          chairBack.scale.set(0.44, 0.48, 0.07);
          chairBack.position.set(cx, 0.28, 0.16);
          g.add(chairBack);
          var chairRim = new THREE.Mesh(boxGeo, shared.gold);
          chairRim.scale.set(0.48, 0.06, 0.09);
          chairRim.position.set(cx, 0.53, 0.16);
          g.add(chairRim);
        });
        var abacus = new THREE.Mesh(boxGeo, shared.woodDark);
        abacus.scale.set(0.32, 0.04, 0.18);
        abacus.position.set(-0.46, 0.44, 0.94);
        g.add(abacus);
        var abacusBeads = new THREE.Mesh(boxGeo, shared.gold);
        abacusBeads.scale.set(0.24, 0.05, 0.1);
        abacusBeads.position.set(-0.46, 0.45, 0.94);
        g.add(abacusBeads);
        var snackBowl = new THREE.Mesh(cylGeo, shared.stoneDark);
        snackBowl.scale.set(0.2, 0.08, 0.2);
        snackBowl.position.set(0.38, 0.46, 1.04);
        g.add(snackBowl);
        var snack = new THREE.Mesh(sphereGeo, shared.gold);
        snack.scale.set(0.14, 0.08, 0.14);
        snack.position.set(0.38, 0.51, 1.04);
        g.add(snack);
        var featherFan = new THREE.Mesh(coneGeo, shared.paper);
        featherFan.scale.set(0.18, 0.28, 0.03);
        featherFan.rotation.x = Math.PI / 2;
        featherFan.rotation.z = 0.5;
        featherFan.position.set(-0.08, 0.44, 0.78);
        g.add(featherFan);

        // 3. 書齋側院青綠山水三折屏風＋紅毯守門金石小獅座
        addFoldingScreen(g, 1.85, 0.25, -0.75, 0.88, shanshuiScreenMat);
        [-1.12, 1.12].forEach(function (lx) {
          var ped = new THREE.Mesh(boxGeo, shared.stone);
          ped.scale.set(0.28, 0.24, 0.28);
          ped.position.set(lx, 0.12, 1.82);
          g.add(ped);
          var lion = new THREE.Mesh(sphereGeo, shared.gold);
          lion.scale.set(0.22, 0.24, 0.26);
          lion.position.set(lx, 0.34, 1.82);
          g.add(lion);
        });

        // 4. 噴泉旁荷葉與粉荷＋櫻花樹下石圓桌茶座＋碼頭迎賓燈柱
        [[-1.62, 1.62], [-2.05, 1.32]].forEach(function (lp, idx) {
          var pad = new THREE.Mesh(cylGeo, shared.leafDeep);
          pad.scale.set(0.24, 0.03, 0.24);
          pad.position.set(lp[0], 0.21, lp[1]);
          g.add(pad);
          if (idx === 0) {
            var lotus = new THREE.Mesh(sphereGeo, shared.sakuraDeep);
            lotus.scale.set(0.12, 0.1, 0.12);
            lotus.position.set(lp[0], 0.26, lp[1]);
            g.add(lotus);
          }
        });
        var gardenTable = new THREE.Mesh(cylGeo, shared.stone);
        gardenTable.scale.set(0.46, 0.26, 0.46);
        gardenTable.position.set(2.35, 0.13, 0.38);
        g.add(gardenTable);
        [[2.05, 0.65], [2.62, 0.15]].forEach(function (sd) {
          var stool = new THREE.Mesh(cylGeo, shared.stoneDark);
          stool.scale.set(0.2, 0.16, 0.2);
          stool.position.set(sd[0], 0.08, sd[1]);
          g.add(stool);
        });
      } else if (island.id === "EP") {
        // ===== 第 2 座島深度精雕：人物島（EP） =====
        // 1. 沖天大牌坊升級：四柱石鼓礎＋金脊鴟吻＋紅金無字匾＋雙紅燈籠＋迎賓串燈
        [-1.02, 1.02].forEach(function (px) {
          var subCol = new THREE.Mesh(cylGeo, shared.crimson);
          subCol.scale.set(0.08, 0.9, 0.08);
          subCol.position.set(px, 0.45, 2.05);
          g.add(subCol);
          var subRoof = new THREE.Mesh(boxGeo, shared.roofDark);
          subRoof.scale.set(0.42, 0.09, 0.22);
          subRoof.position.set(px, 0.94, 2.05);
          g.add(subRoof);
          var drumBase = new THREE.Mesh(cylGeo, shared.stone);
          drumBase.scale.set(0.18, 0.14, 0.18);
          drumBase.position.set(px, 0.07, 2.05);
          g.add(drumBase);
        });
        [-0.62, 0.62].forEach(function (mx) {
          var mainBase = new THREE.Mesh(cylGeo, shared.stone);
          mainBase.scale.set(0.22, 0.16, 0.22);
          mainBase.position.set(mx, 0.08, 2.05);
          g.add(mainBase);
        });
        var archPlaque = new THREE.Mesh(boxGeo, shared.crimson);
        archPlaque.scale.set(0.72, 0.16, 0.08);
        archPlaque.position.set(0, 1.18, 2.13);
        g.add(archPlaque);
        var archRidge = new THREE.Mesh(boxGeo, shared.gold);
        archRidge.scale.set(1.25, 0.07, 0.08);
        archRidge.position.set(0, 1.4, 2.05);
        g.add(archRidge);
        [-0.52, 0.52].forEach(function (lx) {
          var pl = new THREE.Mesh(sphereGeo, shared.lanternRed);
          pl.scale.set(0.14, 0.18, 0.14);
          pl.position.set(lx, 1.0, 2.05);
          g.add(pl);
          redLanternGlowList.push(pl);
        });
        addStringLights(g, [-0.62, 1.12, 2.05], [-0.9, 0.72, 0.75], 6, 0.16);
        addStringLights(g, [0.62, 1.12, 2.05], [0.9, 0.72, 0.75], 6, 0.16);

        // 2. 英雄碑亭（補齊四根朱紅角柱＋亭頂金寶珠＋青石碑）
        var stBase = new THREE.Mesh(boxGeo, shared.stone);
        stBase.scale.set(0.78, 0.12, 0.78);
        stBase.position.set(-1.75, 0.06, 0.45);
        g.add(stBase);
        [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]].forEach(function (cc) {
          var pCol = new THREE.Mesh(cylGeo, shared.crimson);
          pCol.scale.set(0.055, 0.72, 0.055);
          pCol.position.set(-1.75 + cc[0], 0.44, 0.45 + cc[1]);
          g.add(pCol);
        });
        var stele = new THREE.Mesh(boxGeo, shared.stoneDark);
        stele.scale.set(0.26, 0.56, 0.1);
        stele.position.set(-1.75, 0.4, 0.45);
        g.add(stele);
        var stRoof = new THREE.Mesh(coneGeo, shared.crimson);
        stRoof.scale.set(1.06, 0.42, 1.06);
        stRoof.rotation.y = Math.PI / 4;
        stRoof.position.set(-1.75, 0.98, 0.45);
        g.add(stRoof);
        var stFinial = new THREE.Mesh(sphereGeo, shared.gold);
        stFinial.scale.set(0.14, 0.16, 0.14);
        stFinial.position.set(-1.75, 1.24, 0.45);
        g.add(stFinial);

        // 3. 桃園結義桃花香案（紅布祭天案＋三只金爵酒杯＋青銅香爐）
        var oathTable = new THREE.Mesh(boxGeo, shared.crimson);
        oathTable.scale.set(0.72, 0.32, 0.42);
        oathTable.position.set(-1.28, 0.16, -1.45);
        g.add(oathTable);
        var oathTop = new THREE.Mesh(boxGeo, shared.gold);
        oathTop.scale.set(0.76, 0.04, 0.46);
        oathTop.position.set(-1.28, 0.33, -1.45);
        g.add(oathTop);
        [-1.46, -1.28, -1.1].forEach(function (jx) {
          var cup = new THREE.Mesh(cylGeo, shared.gold);
          cup.scale.set(0.07, 0.1, 0.07);
          cup.position.set(jx, 0.4, -1.38);
          g.add(cup);
        });
        var censer = new THREE.Mesh(cylGeo, shared.stoneDark);
        censer.scale.set(0.14, 0.12, 0.14);
        censer.position.set(-1.28, 0.41, -1.56);
        g.add(censer);
        // 香爐裊裊青煙＋桃園結義可點擊典故彩蛋
        for (var isi = 0; isi < 2; isi++) {
          var smoke = new THREE.Mesh(sphereGeo, shared.fogPuff);
          smoke.scale.set(0.08, 0.08, 0.08);
          smoke.position.set(-1.28, 0.55, -1.56);
          g.add(smoke);
          risingProps.push({ mesh: smoke, baseX: -1.28, baseY: 0.52, speed: 0.36 + isi * 0.14, phase: isi * 0.5 });
        }
        addLoreHotspot(g, -1.28, 0, -1.45, 0.62, 0.95, 1.05, {
          kind: "lore",
          loreId: "oath",
          name: "桃園結義香案",
          role: "三國典故查核",
          islandName: "人物島",
          lines: [
            "《三國志》其實沒寫劉備、關羽、張飛在桃園拜把結義，只用八個字形容三人感情：「寢則同床，恩若兄弟」！",
            "雖然沒有小說裡的祭天誓詞，但他們從河北涿郡一路相挺到建立蜀漢，革命情誼比親兄弟還鐵喔！"
          ]
        });

        // 4. 三國演武兵器架（呂布方天畫戟、蛇矛、長劍＋演武銅鑼）
        var wRack = new THREE.Group();
        wRack.position.set(1.75, 0, -0.05);
        wRack.rotation.y = -0.5;
        [-0.35, 0.35].forEach(function (rx) {
          var post = new THREE.Mesh(cylGeo, shared.woodDark);
          post.scale.set(0.05, 0.72, 0.05);
          post.position.set(rx, 0.36, 0);
          wRack.add(post);
        });
        var cross = new THREE.Mesh(boxGeo, shared.wood);
        cross.scale.set(0.82, 0.06, 0.06);
        cross.position.set(0, 0.56, 0);
        wRack.add(cross);
        // 方天畫戟（帶金月牙）＋黑鐵長矛＋紅鞘劍
        var halberd = new THREE.Mesh(cylGeo, shared.crimson);
        halberd.scale.set(0.035, 1.15, 0.035);
        halberd.position.set(-0.2, 0.58, 0.06);
        halberd.rotation.x = -0.18;
        wRack.add(halberd);
        var crescent = new THREE.Mesh(boxGeo, shared.gold);
        crescent.scale.set(0.22, 0.12, 0.03);
        crescent.position.set(-0.2, 1.05, -0.02);
        wRack.add(crescent);
        var snakeSpear = new THREE.Mesh(cylGeo, darkMat);
        snakeSpear.scale.set(0.035, 1.1, 0.035);
        snakeSpear.position.set(0.02, 0.55, 0.06);
        snakeSpear.rotation.x = -0.18;
        wRack.add(snakeSpear);
        var sword = new THREE.Mesh(boxGeo, shared.steel);
        sword.scale.set(0.06, 0.72, 0.03);
        sword.position.set(0.22, 0.44, 0.06);
        sword.rotation.x = -0.18;
        wRack.add(sword);
        g.add(wRack);

        // 5. 名人堂四隅石雕宮燈（夜晚照亮 13 位來賓立牌）
        [[0.95, 0.6], [-0.95, 0.6], [0.95, -1.25], [-0.95, -1.25]].forEach(function (gp) {
          var base = new THREE.Mesh(cylGeo, shared.stone);
          base.scale.set(0.16, 0.24, 0.16);
          base.position.set(gp[0], 0.12, gp[1]);
          g.add(base);
          var lamp = new THREE.Mesh(sphereGeo, shared.lampBulb);
          lamp.scale.set(0.14, 0.16, 0.14);
          lamp.position.set(gp[0], 0.3, gp[1]);
          g.add(lamp);
          nightBulbGlowList.push(lamp);
        });
      } else if (island.id === "SB") {
        // ===== 第 3 座島深度精雕：兵法島（SB） =====
        // 1. 雙層飛簷敵樓城樓（朱紅廊樓、二層飛簷屋頂、金寶頂與戰樓紅燈籠）
        var balc = new THREE.Mesh(boxGeo, shared.crimson);
        balc.scale.set(0.86, 0.36, 0.86);
        balc.position.set(-0.2, 1.48, -1.55);
        g.add(balc);
        var upperRoof = new THREE.Mesh(coneGeo, shared.roofDark);
        upperRoof.scale.set(1.38, 0.48, 1.38);
        upperRoof.rotation.y = Math.PI / 4;
        upperRoof.position.set(-0.2, 1.9, -1.55);
        g.add(upperRoof);
        var finial = new THREE.Mesh(sphereGeo, shared.gold);
        finial.scale.set(0.16, 0.2, 0.16);
        finial.position.set(-0.2, 2.18, -1.55);
        g.add(finial);
        [-0.58, 0.18].forEach(function (lx) {
          var wl = new THREE.Mesh(sphereGeo, shared.lanternRed);
          wl.scale.set(0.14, 0.18, 0.14);
          wl.position.set(lx, 1.46, -1.08);
          g.add(wl);
          redLanternGlowList.push(wl);
        });

        // 2. 軍營轅門（碼頭入口雙木柱＋紅金橫額＋雙火把）
        [-0.48, 0.48].forEach(function (gx) {
          var gPost = new THREE.Mesh(cylGeo, shared.woodDark);
          gPost.scale.set(0.08, 1.05, 0.08);
          gPost.position.set(gx, 0.52, 1.72);
          g.add(gPost);
          var torch = new THREE.Mesh(coneGeo, shared.flame);
          torch.scale.set(0.14, 0.22, 0.14);
          torch.position.set(gx, 1.14, 1.72);
          g.add(torch);
          flameMeshes.push({ mesh: torch, baseScaleY: 0.22, phase: gx * 2.1 });
        });
        var gBeam = new THREE.Mesh(boxGeo, shared.crimson);
        gBeam.scale.set(1.22, 0.15, 0.12);
        gBeam.position.set(0, 0.96, 1.72);
        g.add(gBeam);

        // 3. 三國霹靂投石車（東南側空地：木車架、四輪、斜拋臂與石彈吊籃）
        var cata = new THREE.Group();
        cata.position.set(1.05, 0, 1.38);
        cata.rotation.y = -0.55;
        var cBase = new THREE.Mesh(boxGeo, shared.wood);
        cBase.scale.set(0.54, 0.12, 0.78);
        cBase.position.y = 0.16;
        cata.add(cBase);
        [[-0.28, -0.26], [0.28, -0.26], [-0.28, 0.26], [0.28, 0.26]].forEach(function (wh) {
          var wheel = new THREE.Mesh(cylGeo, shared.woodDark);
          wheel.scale.set(0.2, 0.06, 0.2);
          wheel.rotation.z = Math.PI / 2;
          wheel.position.set(wh[0], 0.1, wh[1]);
          cata.add(wheel);
        });
        [-0.2, 0.2].forEach(function (ax) {
          var frame = new THREE.Mesh(boxGeo, shared.woodDark);
          frame.scale.set(0.07, 0.54, 0.07);
          frame.position.set(ax, 0.44, 0.08);
          cata.add(frame);
        });
        var arm = new THREE.Mesh(boxGeo, shared.wood);
        arm.scale.set(0.08, 0.92, 0.08);
        arm.rotation.x = 0.58;
        arm.position.set(0, 0.62, -0.06);
        cata.add(arm);
        var stoneBall = new THREE.Mesh(sphereGeo, shared.stone);
        stoneBall.scale.set(0.18, 0.18, 0.18);
        stoneBall.position.set(0, 0.96, -0.32);
        cata.add(stoneBall);
        g.add(cata);

        // 4. 糧草輜重車（西南側：雙輪木車＋米袋堆）
        var cart = new THREE.Group();
        cart.position.set(-1.55, 0, 1.2);
        cart.rotation.y = 0.45;
        var cartBed = new THREE.Mesh(boxGeo, shared.wood);
        cartBed.scale.set(0.56, 0.1, 0.64);
        cartBed.position.y = 0.18;
        cart.add(cartBed);
        [-0.31, 0.31].forEach(function (wx) {
          var cw = new THREE.Mesh(cylGeo, shared.woodDark);
          cw.scale.set(0.28, 0.06, 0.28);
          cw.rotation.z = Math.PI / 2;
          cw.position.set(wx, 0.14, 0);
          cart.add(cw);
        });
        [[-0.12, 0.3, -0.08], [0.12, 0.3, -0.08], [0, 0.42, 0.06]].forEach(function (bg) {
          var bag = new THREE.Mesh(sphereGeo, shared.paper);
          bag.scale.set(0.24, 0.18, 0.32);
          bag.position.set(bg[0], bg[1], bg[2]);
          cart.add(bag);
        });
        g.add(cart);

        // 5. 間諜木屋暖光窗
        var spyWin = new THREE.Mesh(boxGeo, shared.lampBulb);
        spyWin.scale.set(0.28, 0.22, 0.06);
        spyWin.position.set(0.75, 0.42, -0.81);
        g.add(spyWin);
        nightBulbGlowList.push(spyWin);

        // 6. 諸葛亮「木牛流馬」運糧木牛＋「八陣圖」河灘石陣（可點擊典故彩蛋）
        var oxCart = new THREE.Group();
        oxCart.position.set(-1.38, 0, -0.35);
        oxCart.rotation.y = 0.72;
        var oxBody = new THREE.Mesh(boxGeo, shared.wood);
        oxBody.scale.set(0.42, 0.24, 0.64);
        oxBody.position.y = 0.24;
        oxCart.add(oxBody);
        var oxHead = new THREE.Mesh(boxGeo, shared.woodDark);
        oxHead.scale.set(0.24, 0.2, 0.22);
        oxHead.position.set(0, 0.34, 0.4);
        oxCart.add(oxHead);
        [-0.1, 0.1].forEach(function (hx) {
          var horn = new THREE.Mesh(coneGeo, shared.gold);
          horn.scale.set(0.04, 0.14, 0.04);
          horn.rotation.z = hx < 0 ? 0.55 : -0.55;
          horn.position.set(hx, 0.46, 0.42);
          oxCart.add(horn);
        });
        [[-0.24, -0.18], [0.24, -0.18], [-0.24, 0.18], [0.24, 0.18]].forEach(function (wh) {
          var ow = new THREE.Mesh(cylGeo, shared.woodDark);
          ow.scale.set(0.18, 0.05, 0.18);
          ow.rotation.z = Math.PI / 2;
          ow.position.set(wh[0], 0.1, wh[1]);
          oxCart.add(ow);
        });
        var oxGrain = new THREE.Mesh(sphereGeo, shared.gold);
        oxGrain.scale.set(0.28, 0.18, 0.38);
        oxGrain.position.set(0, 0.42, -0.04);
        oxCart.add(oxGrain);
        g.add(oxCart);
        // 八陣圖八方石堆
        for (var bzi = 0; bzi < 8; bzi++) {
          var bza = (bzi / 8) * Math.PI * 2;
          var bzStone = new THREE.Mesh(coneGeo, shared.stone);
          bzStone.scale.set(0.16, 0.22, 0.16);
          bzStone.position.set(1.52 + Math.cos(bza) * 0.42, 0.1, -0.22 + Math.sin(bza) * 0.42);
          g.add(bzStone);
        }
        addLoreHotspot(g, -1.38, 0, -0.35, 0.65, 0.95, 1.05, {
          kind: "lore",
          loreId: "wooden-ox",
          name: "木牛流馬與八陣圖",
          role: "三國正史典故",
          islandName: "兵法島",
          lines: [
            "正史《三國志》確實記載諸葛亮北伐時主持製造「木牛流馬」運糧，還改良出「一弩十矢」的損益連弩，以及演練兵法「八陣圖」！",
            "不過木人推磨、木牛舌頭防盜鎖屬於民間傳說與演義加料；學者推測木牛流馬其實是專為崎嶇蜀道改良的山地推車喔！"
          ]
        });
      } else if (island.id === "CY") {
        // ===== 第 4 座島深度精雕：成語島（CY） =====
        // 1. 詩畫長廊（紅梅青竹水墨三折屏風）＋戶外文房四寶石案
        addFoldingScreen(g, 0.25, -0.35, 0.25, 0.86, plumScreenMat);
        var desk = new THREE.Mesh(boxGeo, shared.stone);
        desk.scale.set(0.76, 0.32, 0.44);
        desk.position.set(0.32, 0.16, 0.32);
        g.add(desk);
        var paperRoll = new THREE.Mesh(boxGeo, shared.paper);
        paperRoll.scale.set(0.56, 0.03, 0.28);
        paperRoll.position.set(0.32, 0.34, 0.32);
        g.add(paperRoll);
        var inkStone = new THREE.Mesh(boxGeo, darkMat);
        inkStone.scale.set(0.14, 0.04, 0.1);
        inkStone.position.set(0.52, 0.35, 0.26);
        g.add(inkStone);

        // 2. 「三顧茅廬」柴門竹籬笆＋門前紙燈籠＋無字紅金酒旗
        addFenceSegment(g, 0.42, 0.92, -0.3, 3);
        var bannerPole = new THREE.Mesh(cylGeo, shared.bamboo);
        bannerPole.scale.set(0.04, 1.38, 0.04);
        bannerPole.position.set(0.45, 0.69, 0.92);
        g.add(bannerPole);
        var wineFlag = new THREE.Mesh(boxGeo, shared.crimsonBright);
        wineFlag.scale.set(0.36, 0.22, 0.03);
        wineFlag.position.set(0.64, 1.22, 0.92);
        g.add(wineFlag);
        wavingFlags.push({ mesh: wineFlag, baseRotY: 0, phase: 2.3 });

        // 3. 「畫餅充飢」烤餅紅磚土窯爐（帶微火光）
        var kiln = new THREE.Mesh(sphereGeo, chibiCliffMat);
        kiln.scale.set(0.52, 0.46, 0.48);
        kiln.position.set(-1.42, 0.22, 0.18);
        g.add(kiln);
        var kilnFire = new THREE.Mesh(boxGeo, shared.flame);
        kilnFire.scale.set(0.18, 0.16, 0.06);
        kilnFire.position.set(-1.42, 0.12, 0.41);
        g.add(kilnFire);

        // 4. 庭園荷塘與「曹沖稱象」微縮小舟（可愛低多邊形小象站上木舟＋秤重石塊，可點擊正史彩蛋）
        var pond = new THREE.Mesh(cylGeo, shared.waterBlue);
        pond.scale.set(1.05, 0.04, 0.82);
        pond.position.set(-0.48, 0.02, 1.48);
        g.add(pond);
        var miniPad = new THREE.Mesh(cylGeo, shared.leafDeep);
        miniPad.scale.set(0.22, 0.03, 0.22);
        miniPad.position.set(-0.92, 0.05, 1.58);
        g.add(miniPad);
        var miniLotus = new THREE.Mesh(sphereGeo, shared.sakuraDeep);
        miniLotus.scale.set(0.1, 0.09, 0.1);
        miniLotus.position.set(-0.92, 0.1, 1.58);
        g.add(miniLotus);
        // 曹沖稱象小木舟＋小灰象
        var eleBoat = new THREE.Group();
        eleBoat.position.set(-0.34, 0.08, 1.44);
        eleBoat.rotation.y = 0.4;
        var ebHull = new THREE.Mesh(boxGeo, shared.wood);
        ebHull.scale.set(0.36, 0.12, 0.56);
        eleBoat.add(ebHull);
        var eleMat = new THREE.MeshStandardMaterial({ color: 0x8c97a3, roughness: 0.85, flatShading: true });
        var eleBody = new THREE.Mesh(sphereGeo, eleMat);
        eleBody.scale.set(0.24, 0.22, 0.3);
        eleBody.position.set(0, 0.22, -0.02);
        eleBoat.add(eleBody);
        var eleHead = new THREE.Mesh(sphereGeo, eleMat);
        eleHead.scale.set(0.18, 0.18, 0.18);
        eleHead.position.set(0, 0.32, 0.14);
        eleBoat.add(eleHead);
        var eleTrunk = new THREE.Mesh(cylGeo, eleMat);
        eleTrunk.scale.set(0.05, 0.18, 0.05);
        eleTrunk.rotation.x = 0.45;
        eleTrunk.position.set(0, 0.25, 0.25);
        eleBoat.add(eleTrunk);
        [-0.1, 0.1].forEach(function (ex) {
          var ear = new THREE.Mesh(boxGeo, eleMat);
          ear.scale.set(0.03, 0.14, 0.12);
          ear.position.set(ex, 0.32, 0.12);
          eleBoat.add(ear);
        });
        g.add(eleBoat);
        addLoreHotspot(g, -0.34, 0, 1.44, 0.65, 0.9, 0.98, {
          kind: "lore",
          loreId: "elephant",
          name: "曹沖稱象與畫餅充飢",
          role: "三國正史典故",
          islandName: "成語島",
          lines: [
            "「曹沖稱象」是真的！正史《三國志・鄧哀王沖傳》記載，五六歲的曹沖把大象牽上船刻下吃水線，再改放石頭稱重，小小年紀就懂等量代換原理！",
            "「畫餅充飢」也是道地三國正史成語！魏明帝曹叡囑咐盧毓：「選舉莫取有名，名如畫地作餅，不可啖也。」提醒大家真才實學比虛名重要！"
          ]
        });
      } else if (island.id === "QA_SP") {
        // ===== 第 5 座島深度精雕：問答特輯島（QA_SP） =====
        // 1. 說書茶棚（紅柱＋紅金彩棚頂＋三折山水屏風＋說書紅布木案＋醒木＋聽書長凳）
        addFoldingScreen(g, -0.1, -0.32, 0.05, 0.78, shanshuiScreenMat);
        var storyTable = new THREE.Mesh(boxGeo, shared.crimson);
        storyTable.scale.set(0.68, 0.34, 0.36);
        storyTable.position.set(-0.1, 0.17, 0.18);
        g.add(storyTable);
        var gavel = new THREE.Mesh(boxGeo, shared.gold);
        gavel.scale.set(0.14, 0.06, 0.08);
        gavel.position.set(-0.1, 0.37, 0.18);
        g.add(gavel);
        [[-0.58, -0.42], [0.38, -0.42], [-0.58, 0.44], [0.38, 0.44]].forEach(function (cp) {
          var sCol = new THREE.Mesh(cylGeo, shared.crimson);
          sCol.scale.set(0.055, 0.98, 0.055);
          sCol.position.set(cp[0], 0.49, cp[1]);
          g.add(sCol);
        });
        var canopy = new THREE.Mesh(coneGeo, shared.crimson);
        canopy.scale.set(1.52, 0.4, 1.38);
        canopy.rotation.y = Math.PI / 4;
        canopy.position.set(-0.1, 1.15, 0.01);
        g.add(canopy);
        var canopyFinial = new THREE.Mesh(sphereGeo, shared.gold);
        canopyFinial.scale.set(0.14, 0.16, 0.14);
        canopyFinial.position.set(-0.1, 1.4, 0.01);
        g.add(canopyFinial);
        // 說書紅亭頂「銅雀台金雀」展翅雕像（可點擊典故彩蛋）
        var bronzeBird = new THREE.Group();
        bronzeBird.position.set(-0.1, 1.56, 0.01);
        var bbBody = new THREE.Mesh(sphereGeo, shared.gold);
        bbBody.scale.set(0.16, 0.14, 0.28);
        bronzeBird.add(bbBody);
        [-0.16, 0.16].forEach(function (wx) {
          var bbWing = new THREE.Mesh(boxGeo, shared.gold);
          bbWing.scale.set(0.26, 0.04, 0.14);
          bbWing.rotation.z = wx < 0 ? -0.45 : 0.45;
          bbWing.position.set(wx, 0.06, 0);
          bronzeBird.add(bbWing);
        });
        g.add(bronzeBird);
        addLoreHotspot(g, -0.1, 0.9, 0.01, 0.72, 1.05, 1.98, {
          kind: "lore",
          loreId: "tongque",
          name: "銅雀台金雀",
          role: "三國典故查核",
          islandName: "問答特輯島",
          lines: [
            "杜牧詩寫「東風不與周郎便，銅雀春深鎖二喬」，讓大家都以為曹操打赤壁是為了把大喬、小喬搶進銅雀台！",
            "其實赤壁之戰在西元 208 年，曹操直到兩年後的 210 年才蓋好銅雀台，曹植〈登臺賦〉也沒提過二喬——這全是後世詩人與小說的浪漫想像喔！"
          ]
        });

        // 2. 聽書木長凳＋茶碗
        addBench(g, -0.1, 0.78, Math.PI);

        // 3. 跨年拱門串連鞭炮＋信箱塔金寶頂＋小郵筒
        [-0.5, 0.5].forEach(function (ax) {
          for (var fc = 0; fc < 3; fc++) {
            var cracker = new THREE.Mesh(cylGeo, shared.crimsonBright);
            cracker.scale.set(0.07, 0.12, 0.07);
            cracker.position.set(ax, 0.45 + fc * 0.18, 1.34);
            g.add(cracker);
          }
        });
        var mFinial = new THREE.Mesh(sphereGeo, shared.gold);
        mFinial.scale.set(0.18, 0.22, 0.18);
        mFinial.position.set(-0.95, 1.96, -0.55);
        g.add(mFinial);
        var miniPost = new THREE.Mesh(cylGeo, shared.crimsonBright);
        miniPost.scale.set(0.2, 0.42, 0.2);
        miniPost.position.set(-0.32, 0.21, -0.82);
        g.add(miniPost);
        var miniPostCap = new THREE.Mesh(sphereGeo, shared.gold);
        miniPostCap.scale.set(0.22, 0.12, 0.22);
        miniPostCap.position.set(-0.32, 0.44, -0.82);
        g.add(miniPostCap);
      } else if (island.id === "MV") {
        // ===== 第 6 座島深度精雕：音樂島（MV） =====
        // 1. 戲台紅金祥雲山河背景畫＋紅金華蓋帷幔＋左右大堂鼓與琵琶古箏架
        var operaArt = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.05), operaScreenMat);
        operaArt.position.set(0, 0.86, -0.25);
        g.add(operaArt);
        var valance = new THREE.Mesh(boxGeo, shared.crimson);
        valance.scale.set(2.24, 0.16, 0.22);
        valance.position.set(0, 1.54, -0.24);
        g.add(valance);
        // 左右朱紅金釘大堂鼓（呼應主題曲曹操打鼓！）
        [-0.78, 0.78].forEach(function (dx) {
          var drumStand = new THREE.Mesh(boxGeo, shared.woodDark);
          drumStand.scale.set(0.32, 0.16, 0.26);
          drumStand.position.set(dx, 0.36, 0.65);
          g.add(drumStand);
          var taiko = new THREE.Mesh(cylGeo, shared.crimsonBright);
          taiko.scale.set(0.36, 0.3, 0.36);
          taiko.rotation.x = Math.PI / 2;
          taiko.position.set(dx, 0.56, 0.65);
          g.add(taiko);
          var drumFace = new THREE.Mesh(cylGeo, shared.paper);
          drumFace.scale.set(0.3, 0.32, 0.3);
          drumFace.rotation.x = Math.PI / 2;
          drumFace.position.set(dx, 0.56, 0.65);
          g.add(drumFace);
        });
        // 古箏展示架（呼應諸葛亮撫琴！）
        var guzheng = new THREE.Mesh(boxGeo, shared.wood);
        guzheng.scale.set(0.62, 0.08, 0.2);
        guzheng.position.set(-0.52, 0.48, 0.26);
        guzheng.rotation.y = 0.25;
        g.add(guzheng);

        // 2. 空城城門重簷歇山古城樓＋深拱門扇＋城頭蜀漢四小旌旗
        var upperGate = new THREE.Mesh(boxGeo, shared.crimson);
        upperGate.scale.set(1.38, 0.42, 0.62);
        upperGate.position.set(0, 1.98, -1.25);
        g.add(upperGate);
        var upperGateRoof = new THREE.Mesh(coneGeo, shared.roofDark);
        upperGateRoof.scale.set(1.75, 0.52, 1.05);
        upperGateRoof.rotation.y = Math.PI / 4;
        upperGateRoof.position.set(0, 2.44, -1.25);
        g.add(upperGateRoof);
        var gFinial = new THREE.Mesh(sphereGeo, shared.gold);
        gFinial.scale.set(0.18, 0.22, 0.18);
        gFinial.position.set(0, 2.75, -1.25);
        g.add(gFinial);
        // 城樓廊下諸葛亮撫琴剪影（白鶴袍＋高黑帽＋綠玉橫簪＋香煙＋空城計典故彩蛋）
        var zglMini = new THREE.Group();
        zglMini.position.set(0, 1.72, -0.92);
        var zRobe = new THREE.Mesh(coneGeo, shared.paper);
        zRobe.scale.set(0.24, 0.28, 0.24);
        zRobe.position.y = 0.14;
        zglMini.add(zRobe);
        var zHead = new THREE.Mesh(sphereGeo, shared.skin);
        zHead.scale.set(0.15, 0.15, 0.15);
        zHead.position.y = 0.34;
        zglMini.add(zHead);
        var zHat = new THREE.Mesh(cylGeo, darkMat);
        zHat.scale.set(0.14, 0.15, 0.14);
        zHat.position.y = 0.46;
        zglMini.add(zHat);
        var zPin = new THREE.Mesh(cylGeo, shared.bamboo);
        zPin.scale.set(0.025, 0.24, 0.025);
        zPin.rotation.z = Math.PI / 2;
        zPin.position.y = 0.44;
        zglMini.add(zPin);
        g.add(zglMini);
        addLoreHotspot(g, 0, 1.4, -1.1, 0.85, 1.45, 3.05, {
          kind: "lore",
          loreId: "kongcheng",
          name: "空城計古城樓",
          role: "三國典故查核",
          islandName: "音樂島",
          lines: [
            "《三國演義》最緊張的「諸葛亮空城計」其實沒發生過——當時司馬懿正在千里之外討伐孟達，根本不在西城城下！",
            "不過正史裡真的上演過「開門嚇退敵軍」的冷靜神操作，主角其實是曹操、趙雲和魏國名將文聘喔！"
          ]
        });
        var gateArch = new THREE.Mesh(boxGeo, darkMat);
        gateArch.scale.set(0.68, 0.78, 0.52);
        gateArch.position.set(0, 0.39, -1.25);
        g.add(gateArch);
        [-1.2, 1.2].forEach(function (fx) {
          var pole = new THREE.Mesh(cylGeo, shared.woodDark);
          pole.scale.set(0.04, 0.72, 0.04);
          pole.position.set(fx, 1.18, -1.25);
          g.add(pole);
          var fl = new THREE.Mesh(boxGeo, shared.crimsonBright);
          fl.scale.set(0.28, 0.18, 0.03);
          fl.position.set(fx + 0.15, 1.44, -1.25);
          g.add(fl);
          wavingFlags.push({ mesh: fl, baseRotY: 0, phase: fx * 1.4 });
        });

        // 3. 燈塔旁守塔小木屋
        var lhHut = new THREE.Mesh(boxGeo, shared.paper);
        lhHut.scale.set(0.65, 0.48, 0.55);
        lhHut.position.set(-1.72, 0.24, 0.28);
        g.add(lhHut);
        var lhHutRoof = new THREE.Mesh(coneGeo, shared.crimson);
        lhHutRoof.scale.set(0.95, 0.35, 0.85);
        lhHutRoof.rotation.y = Math.PI / 4;
        lhHutRoof.position.set(-1.72, 0.65, 0.28);
        g.add(lhHutRoof);
      } else if (island.id === "TK") {
        // ===== 第 7 座島：黑科技島（散霧後加金色齒輪與正史黑科技彩蛋） =====
        if (island.status === "fog") {
          [[-1.18, 0.52], [-1.18, 0.78], [-0.72, 0.52], [-0.72, 0.78]].forEach(function (lg) {
            var leg = new THREE.Mesh(cylGeo, shared.fogSilhouette);
            leg.scale.set(0.08, 0.3, 0.08);
            leg.position.set(lg[0], 0.15, lg[1]);
            g.add(leg);
          });
          var oxHead = new THREE.Mesh(boxGeo, shared.fogSilhouette);
          oxHead.scale.set(0.28, 0.26, 0.24);
          oxHead.position.set(-1.45, 0.48, 0.65);
          g.add(oxHead);
          var bowArc = new THREE.Mesh(boxGeo, shared.fogSilhouette);
          bowArc.scale.set(0.14, 0.12, 1.12);
          bowArc.position.set(1.22, 0.42, 0.72);
          g.add(bowArc);
          var mistGear = new THREE.Mesh(cylGeo, shared.fogSilhouette);
          mistGear.scale.set(0.55, 0.12, 0.55);
          mistGear.position.set(0.1, 0.82, -1.1);
          g.add(mistGear);
          rotatingProps.push({ mesh: mistGear, axis: "y", speed: 0.65 });
        } else {
          var goldGear = new THREE.Mesh(cylGeo, shared.gold);
          goldGear.scale.set(0.38, 0.09, 0.38);
          goldGear.position.set(0.12, 1.24, -1.12);
          g.add(goldGear);
          rotatingProps.push({ mesh: goldGear, axis: "y", speed: 0.9 });
          addLoreHotspot(g, 0.12, 0.2, -1.1, 0.85, 1.3, 1.85, {
            kind: "lore",
            loreId: "heikeji",
            name: "馬鈞翻車與華佗麻沸散",
            role: "三國黑科技正史",
            islandName: "黑科技島",
            lines: [
              "《三國志》真的記載了曹魏巧匠馬鈞改良的腳踏「翻車」灌溉水車、水力鼓風煉鐵的「水排」，以及一弩十矢的「損益連弩」！",
              "醫學上更有華佗「麻沸散」全身麻醉手術與張仲景《傷寒雜病論》辨證論治——但魏晉流行的「五石散」其實是會中毒的危險偏方喔！"
            ]
          });
        }
      } else if (island.id === "SS") {
        // ===== 第 8 座島深度精雕：世說新語島（SS 霧島剪影升級，不露未公開集名與日期） =====
        // 八卦涼亭上層重簷剪影＋亭內石桌
        var upperPav = new THREE.Mesh(coneGeo, shared.fogSilhouette);
        upperPav.scale.set(0.92, 0.52, 0.92);
        upperPav.position.set(-0.65, 1.65, -0.55);
        g.add(upperPav);
        // 雞肋餐桌酒壺與碗盞剪影
        var winePot = new THREE.Mesh(cylGeo, shared.fogSilhouette);
        winePot.scale.set(0.12, 0.22, 0.12);
        winePot.position.set(-0.3, 0.48, 0.92);
        g.add(winePot);
        // 梅林暗香淡白梅花點點（望梅止渴意象）
        [[0.75, 1.15, -0.58], [1.12, 1.25, -0.82], [0.88, 1.42, -0.95]].forEach(function (mp) {
          var bl = new THREE.Mesh(sphereGeo, shared.fogPuff);
          bl.scale.set(0.24, 0.22, 0.24);
          bl.position.set(mp[0], mp[1], mp[2]);
          g.add(bl);
        });
        // 郭嘉剪影頭冠與手持羽扇輪廓
        var gjHead = new THREE.Mesh(sphereGeo, shared.fogSilhouette);
        gjHead.scale.set(0.26, 0.26, 0.26);
        gjHead.position.set(0.9, 1.15, 0.68);
        g.add(gjHead);
      }

      registerShadow(g, island.status !== "fog", true);
    }

    // 外海江心礁石（半徑 25.4，座落山隙之間，與船道 17.4–21.2 留足 >1.5、與內圈山腳留足 >3.2，絕不穿模）
    var seaStacks = [
      [-12.82, -21.93, 1.15],
      [19.43, -16.36, 1.25],
      [17.70, 18.22, 1.05],
      [-18.38, 17.53, 1.15]
    ];
    seaStacks.forEach(function (st, stIdx) {
      var sg = new THREE.Group();
      sg.position.set(st[0], -0.18, st[1]);
      var rock = new THREE.Mesh(coneGeo, stIdx === 0 || stIdx === 1 ? chibiRockMat : shared.stoneDark);
      rock.scale.set(st[2] * 1.5, st[2] * 1.35, st[2] * 1.35);
      rock.position.y = st[2] * 0.5;
      sg.add(rock);
      var sideRock = new THREE.Mesh(coneGeo, shared.stoneDark);
      sideRock.scale.set(st[2] * 0.9, st[2] * 0.7, st[2] * 0.85);
      sideRock.position.set(-0.55 * st[2], st[2] * 0.25, 0.45 * st[2]);
      sg.add(sideRock);
      addPineTree(sg, 0.12, 0.08, 0.62 * st[2], shared.leafDeep);
      // 礁石白浪底座
      var foamBase = new THREE.Mesh(new THREE.RingGeometry(st[2] * 0.65, st[2] * 1.05, 10), shared.foam);
      foamBase.rotation.x = -Math.PI / 2;
      foamBase.position.y = 0.04;
      sg.add(foamBase);
      // 江防木樁水寨（兩根連繩尖樁）
      [-0.95, -1.35].forEach(function (px) {
        var stake = new THREE.Mesh(cylGeo, shared.woodDark);
        stake.scale.set(0.08, 0.68, 0.08);
        stake.position.set(px * st[2], 0.22, 0.25);
        sg.add(stake);
      });
      registerShadow(sg, true, true);
      scene.add(sg);
    });

    // 夜晚緩緩升起的孔明燈（天燈）
    var kongmingMat = new THREE.MeshStandardMaterial({
      color: 0xffc86b,
      emissive: 0xff8c24,
      emissiveIntensity: 0.95,
      transparent: true,
      opacity: 0.85
    });
    for (var km = 0; km < 7; km++) {
      var kAng = (km / 7) * Math.PI * 2 + 0.35;
      var kDist = 14.5 + (km % 3) * 3.8;
      var kmLantern = new THREE.Mesh(cylGeo, kongmingMat);
      kmLantern.scale.set(0.24, 0.34, 0.24);
      kmLantern.position.set(Math.cos(kAng) * kDist, 2.2 + (km % 3) * 1.5, Math.sin(kAng) * kDist);
      scene.add(kmLantern);
      nightBulbGlowList.push(kmLantern);
      floatingProps.push({ mesh: kmLantern, baseY: 3.4 + (km % 3) * 1.4, amp: 0.85, speed: 0.45, phase: km * 1.1 });
    }

    for (var wl = 0; wl < 8; wl++) {
      var wa = (wl / 8) * Math.PI * 2 + 0.4;
      var wr = 5.4 + (wl % 2) * 1.6;
      var waterLantern = new THREE.Group();
      var wlBase = new THREE.Mesh(boxGeo, shared.wood);
      wlBase.scale.set(0.24, 0.05, 0.24);
      waterLantern.add(wlBase);
      var wlGlow = new THREE.Mesh(sphereGeo, shared.lampBulb);
      wlGlow.scale.set(0.14, 0.16, 0.14);
      wlGlow.position.y = 0.1;
      waterLantern.add(wlGlow);
      nightBulbGlowList.push(wlGlow);
      waterLantern.position.set(Math.cos(wa) * wr, -0.16, Math.sin(wa) * wr);
      scene.add(waterLantern);
      floatingProps.push({ mesh: waterLantern, baseY: -0.16, amp: 0.04, speed: 1.8, phase: wl * 0.9 });
    }

    // 建構島嶼實體、地標光球、霧粒子、木橋、小船、動物與散步島民
    var beaconOrbsByIsland = {};
    var walkingActors = [];
    var animalActors = [];
    var pinElements = {};

    DATA.islands.forEach(function (island) {
      var group = new THREE.Group();
      group.position.set(island.x, 0, island.z);
      var isFog = island.status === "fog";
      var pal = island.palette || {};
      var elev = island.elevation || 0.65;

      // 三層有機島體：沙灘 → 岩壁 → 兩層草地
      var sandMat = isFog ? shared.fogSand : new THREE.MeshStandardMaterial({ color: pal.sand, roughness: 0.9, flatShading: true });
      var rockMat = isFog ? shared.fogRock : new THREE.MeshStandardMaterial({ color: pal.rock, roughness: 0.92, flatShading: true });
      var grassMat1 = isFog ? shared.fogGrass : new THREE.MeshStandardMaterial({ color: pal.grassMain, roughness: 0.85, flatShading: true });
      var grassMat2 = isFog ? shared.fogGrass : new THREE.MeshStandardMaterial({ color: pal.grassHigh, roughness: 0.82, flatShading: true });
      if (!isFog) {
        var seedMod = (island.seed || 1) % 3;
        var autumnGrass1 = seedMod === 0 ? 0xb85226 : (seedMod === 1 ? 0xa63f22 : 0xc4642a);
        var autumnGrass2 = seedMod === 0 ? 0xd17c34 : (seedMod === 1 ? 0xc45a28 : 0xd98a38);
        registerSeasonal(sandMat, 0xe0c49a, 0xdce7ef);
        registerSeasonal(grassMat1, autumnGrass1, 0xeaf3fa);
        registerSeasonal(grassMat2, autumnGrass2, 0xf6fbff);
      }

      var sandMesh = new THREE.Mesh(createOrganicLayerGeo(island, 1.04, -0.25, 0.14, 28), sandMat);
      var rockMesh = new THREE.Mesh(createOrganicLayerGeo(island, 0.95, 0.12, 0.12 + elev * 0.65, 28), rockMat);
      var grassMesh = new THREE.Mesh(createOrganicLayerGeo(island, 0.91, 0.12 + elev * 0.62, 0.12 + elev, 28), grassMat1);
      var plateauMesh = new THREE.Mesh(createOrganicLayerGeo(island, 0.72, 0.12 + elev, 0.24 + elev, 24), grassMat2);

      [sandMesh, rockMesh, grassMesh, plateauMesh].forEach(function (m) {
        m.castShadow = !isFog;
        m.receiveShadow = true;
        group.add(m);
      });

      // 海岸動態白色浪花環
      var foamRing = new THREE.Mesh(createFoamRingGeo(island, 36), shared.foam);
      foamRing.position.y = -0.14;
      group.add(foamRing);
      foamRings.push({ mesh: foamRing, phase: island.seed || 1 });

      // 島頂表面容器（所有地標站在 y = 0.24 + elev 上）
      var surfaceGroup = new THREE.Group();
      surfaceGroup.position.y = 0.24 + elev;
      populateIsland(surfaceGroup, island);
      decorateTerrain(surfaceGroup, island);
      decorateSignature(surfaceGroup, island);
      decorateFineDetails(surfaceGroup, island);
      // ===== v6 三國演義主題：詩詞歌畫屏風、重簷城樓、牌坊與文房器物（零 3D 中文） =====
      decorateThreeKingdomsArt(surfaceGroup, island);
      group.add(surfaceGroup);

      // 隱形點擊感應體
      var hitMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(island.radius * 1.06, island.radius * 1.06, 2.8, 10),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitMesh.position.y = 1.1;
      hitMesh.userData.islandId = island.id;
      group.add(hitMesh);
      clickableIslandMeshes.push(hitMesh);

      // 已上架系列島集章光球
      if (island.status === "published" && Array.isArray(island.episodes)) {
        beaconOrbsByIsland[island.id] = [];
        var ringR = island.radius * 0.76;
        island.episodes.forEach(function (ep, idx) {
          var a = (idx / island.episodes.length) * Math.PI * 2;
          var orbMat = new THREE.MeshStandardMaterial({
            color: 0xf4dca0,
            emissive: 0xc88a22,
            emissiveIntensity: 0.2,
            roughness: 0.3
          });
          var orb = new THREE.Mesh(sphereGeo, orbMat);
          orb.scale.set(0.18, 0.18, 0.18);
          orb.position.set(Math.cos(a) * ringR, 0.26 + elev + 0.16, Math.sin(a) * ringR);
          group.add(orb);
          beaconOrbsByIsland[island.id].push({ code: ep.code, mesh: orb, mat: orbMat });
        });
      }

      // 霧島：多層飄動霧氣粒子
      if (isFog) {
        for (var pi = 0; pi < 11; pi++) {
          var pa = (pi / 11) * Math.PI * 2;
          var puff = new THREE.Mesh(sphereGeo, shared.fogPuff);
          var pr = 0.65 + (pi % 3) * 0.72;
          var bx = Math.cos(pa) * pr;
          var bz = Math.sin(pa) * pr;
          var by = 0.9 + (pi % 3) * 0.35;
          puff.scale.set(1.65, 0.62, 1.35);
          puff.position.set(bx, by, bz);
          group.add(puff);
          fogPuffs.push({ mesh: puff, baseX: bx, baseY: by, baseZ: bz, phase: pi * 0.7 + island.x });
        }
      }

      // 虛線小船航線
      if (island.id !== "STUDIO") {
        var rPts = [];
        for (var ri = 0; ri <= 20; ri++) {
          var t = ri / 20;
          rPts.push(new THREE.Vector3(island.x * t, 0.04 + Math.sin(t * Math.PI) * 0.08, island.z * t));
        }
        var line = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(rPts),
          new THREE.LineDashedMaterial({
            color: isFog ? 0x8da3af : 0xf0b23e,
            dashSize: 0.45,
            gapSize: 0.3,
            transparent: true,
            opacity: isFog ? 0.4 : 0.78
          })
        );
        line.computeLineDistances();
        scene.add(line);
      }

      // 原創三國漢服散步島民（交領寬袍、玉帶、儒生高帽／武將紅披風、手持羽扇或竹簡）
      if (Array.isArray(island.residents) && island.residents.length > 0) {
        var coatColors = [0x8a2323, 0x264872, 0x2d6a4f, 0xb56b26];
        island.residents.forEach(function (res, rIdx) {
          var npc = new THREE.Group();
          var coatMat = new THREE.MeshStandardMaterial({
            color: coatColors[(rIdx + Math.round(island.seed)) % coatColors.length],
            roughness: 0.76,
            flatShading: true
          });
          var isGeneral = island.id === "SB" || (rIdx === 1 && island.id === "EP");

          // 寬袍下擺＋玉帶＋交領領口
          var body = new THREE.Mesh(coneGeo, coatMat);
          body.scale.set(0.36, 0.48, 0.36);
          body.position.y = 0.24;
          npc.add(body);
          var sash = new THREE.Mesh(cylGeo, shared.gold);
          sash.scale.set(0.24, 0.06, 0.24);
          sash.position.y = 0.26;
          npc.add(sash);
          var collar = new THREE.Mesh(boxGeo, shared.paper);
          collar.scale.set(0.14, 0.12, 0.16);
          collar.position.set(0, 0.42, 0.04);
          npc.add(collar);

          if (isGeneral) {
            // 武將朱紅披風
            var cape = new THREE.Mesh(boxGeo, shared.crimsonBright);
            cape.scale.set(0.28, 0.36, 0.06);
            cape.position.set(0, 0.26, -0.14);
            cape.rotation.x = 0.2;
            npc.add(cape);
          }

          var head = new THREE.Mesh(sphereGeo, shared.skin);
          head.scale.set(0.24, 0.24, 0.24);
          head.position.y = 0.56;
          npc.add(head);

          // 儒生高帽＋玉簪 或 武將金冠頭盔
          var hat = new THREE.Mesh(cylGeo, isGeneral ? shared.stoneDark : darkMat);
          hat.scale.set(0.25, 0.12, 0.25);
          hat.position.y = 0.69;
          npc.add(hat);
          var hatTop = new THREE.Mesh(isGeneral ? coneGeo : boxGeo, isGeneral ? shared.crimsonBright : shared.gold);
          hatTop.scale.set(0.12, 0.14, 0.12);
          hatTop.position.y = 0.79;
          npc.add(hatTop);

          var armL = new THREE.Mesh(boxGeo, coatMat);
          armL.scale.set(0.1, 0.24, 0.1);
          armL.position.set(-0.2, 0.34, 0);
          npc.add(armL);
          var armR = new THREE.Mesh(boxGeo, coatMat);
          armR.scale.set(0.1, 0.24, 0.1);
          armR.position.set(0.2, 0.34, 0);
          // 右手持羽扇或竹簡
          var prop = new THREE.Mesh(boxGeo, isGeneral ? shared.gold : shared.paper);
          prop.scale.set(0.14, 0.18, 0.04);
          prop.position.set(0.04, -0.08, 0.1);
          armR.add(prop);
          npc.add(armR);

          var hitNpc = new THREE.Mesh(
            new THREE.CylinderGeometry(0.45, 0.45, 0.95, 6),
            new THREE.MeshBasicMaterial({ visible: false })
          );
          hitNpc.position.y = 0.48;
          hitNpc.userData.entity = {
            kind: "resident",
            islandId: island.id,
            islandName: island.name,
            name: res.name,
            role: res.role,
            lines: res.lines,
            group: npc,
            pauseUntil: 0
          };
          npc.add(hitNpc);
          clickableEntityMeshes.push(hitNpc);

          registerShadow(npc, true, false);
          surfaceGroup.add(npc);
          walkingActors.push({
            group: npc,
            armL: armL,
            armR: armR,
            orbitR: island.radius * 0.56,
            angle: rIdx * Math.PI + (island.seed || 0),
            speed: 0.34 + rIdx * 0.07,
            entity: hitNpc.userData.entity
          });
        });
      }

      scene.add(group);

      // HTML 島名標籤按鈕（程式打字、零 3D 中文）
      var pin = document.createElement("button");
      pin.type = "button";
      pin.className = "island-pin" + (isFog ? " is-fog" : "");
      pin.setAttribute("data-island-id", island.id);
      var badge = island.isLatest ? '<span class="pin-badge">NEW</span>' : "";
      pin.innerHTML =
        badge + "<span>" + island.name + "</span>" + '<span class="pin-count"></span>';
      pin.addEventListener("click", function () {
        if (typeof opts.onIslandClick === "function") {
          opts.onIslandClick(island.id);
        }
      });
      pinLayer.appendChild(pin);
      pinElements[island.id] = pin;
    });

    // 相鄰島嶼之間木棧橋＋彩旗串（STUDIO 連到 EP, SB, QA_SP, MV）
    var bridges = [
      ["STUDIO", "EP"],
      ["STUDIO", "SB"],
      ["STUDIO", "QA_SP"],
      ["STUDIO", "MV"]
    ];
    bridges.forEach(function (pair, bIdx) {
      var a = DATA.islands.filter(function (i) { return i.id === pair[0]; })[0];
      var b = DATA.islands.filter(function (i) { return i.id === pair[1]; })[0];
      if (!a || !b) return;
      var dx = b.x - a.x;
      var dz = b.z - a.z;
      var dist = Math.hypot(dx, dz);
      var yaw = Math.atan2(dx, dz);
      var startT = (a.radius * 0.92) / dist;
      var endT = 1 - (b.radius * 0.92) / dist;
      var plankCount = 9;
      for (var k = 0; k < plankCount; k++) {
        var t = startT + (endT - startT) * (k / (plankCount - 1));
        var arcY = 0.12 + Math.sin((k / (plankCount - 1)) * Math.PI) * 0.36;
        var plank = new THREE.Mesh(boxGeo, shared.wood);
        plank.scale.set(0.68, 0.08, 0.36);
        plank.position.set(a.x + dx * t, arcY, a.z + dz * t);
        plank.rotation.y = yaw;
        plank.castShadow = true;
        scene.add(plank);
        if (k % 3 === 1) {
          var post = new THREE.Mesh(cylGeo, shared.woodDark);
          post.scale.set(0.05, 0.42, 0.05);
          post.position.set(a.x + dx * t, arcY + 0.21, a.z + dz * t);
          scene.add(post);
          var bunt = new THREE.Mesh(coneGeo, k % 2 === 0 ? shared.crimsonBright : shared.gold);
          bunt.scale.set(0.18, 0.22, 0.06);
          bunt.rotation.x = Math.PI;
          bunt.position.set(a.x + dx * t, arcY + 0.36, a.z + dz * t);
          scene.add(bunt);
        }
      }
    });

    // 原創低多邊形動物（松鼠、兔子、鴨子、蝴蝶）
    function spawnAnimal(kind, islandId, offsetR, orbitSpeed, phase) {
      var isl = DATA.islands.filter(function (i) { return i.id === islandId; })[0];
      if (!isl) return;
      var g = new THREE.Group();
      var baseY = kind === "duck" ? -0.14 : 0.24 + (isl.elevation || 0.65);

      if (kind === "squirrel") {
        var sBody = new THREE.Mesh(sphereGeo, new THREE.MeshStandardMaterial({ color: 0xb56835, flatShading: true }));
        sBody.scale.set(0.24, 0.22, 0.32);
        sBody.position.y = 0.14;
        g.add(sBody);
        var sTail = new THREE.Mesh(sphereGeo, new THREE.MeshStandardMaterial({ color: 0x994f22, flatShading: true }));
        sTail.scale.set(0.14, 0.28, 0.18);
        sTail.position.set(0, 0.26, -0.2);
        g.add(sTail);
      } else if (kind === "rabbit") {
        var rMat = new THREE.MeshStandardMaterial({ color: 0xf9f7f2, flatShading: true });
        var rBody = new THREE.Mesh(sphereGeo, rMat);
        rBody.scale.set(0.24, 0.22, 0.3);
        rBody.position.y = 0.12;
        g.add(rBody);
        [-0.06, 0.06].forEach(function (ex) {
          var ear = new THREE.Mesh(cylGeo, rMat);
          ear.scale.set(0.05, 0.22, 0.05);
          ear.position.set(ex, 0.3, 0.08);
          g.add(ear);
        });
      } else if (kind === "duck") {
        var dBody = new THREE.Mesh(sphereGeo, new THREE.MeshStandardMaterial({ color: 0xf7cf46, flatShading: true }));
        dBody.scale.set(0.22, 0.18, 0.28);
        dBody.position.y = 0.12;
        g.add(dBody);
        var beak = new THREE.Mesh(coneGeo, new THREE.MeshStandardMaterial({ color: 0xe66a22, flatShading: true }));
        beak.scale.set(0.08, 0.12, 0.08);
        beak.rotation.x = Math.PI / 2;
        beak.position.set(0, 0.16, 0.2);
        g.add(beak);
      } else if (kind === "butterfly") {
        baseY = 1.35 + (isl.elevation || 0.65);
        var wMat = new THREE.MeshStandardMaterial({ color: 0xf59ec6, emissive: 0x61223e, emissiveIntensity: 0.2, flatShading: true, side: THREE.DoubleSide });
        var wL = new THREE.Mesh(boxGeo, wMat);
        wL.scale.set(0.18, 0.02, 0.14);
        wL.position.x = -0.1;
        g.add(wL);
        var wR = new THREE.Mesh(boxGeo, wMat);
        wR.scale.set(0.18, 0.02, 0.14);
        wR.position.x = 0.1;
        g.add(wR);
      }

      var speech = (DATA.animalSpeech && DATA.animalSpeech[kind]) || { name: kind, role: "島上動物", lines: ["你好！"] };
      var hitAnimal = new THREE.Mesh(
        new THREE.SphereGeometry(0.45, 6, 5),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitAnimal.position.y = 0.18;
      hitAnimal.userData.entity = {
        kind: "animal",
        animalType: kind,
        islandId: islandId,
        islandName: isl.name,
        name: speech.name,
        role: speech.role,
        lines: speech.lines,
        group: g,
        pauseUntil: 0
      };
      g.add(hitAnimal);
      clickableEntityMeshes.push(hitAnimal);

      registerShadow(g, kind !== "butterfly", false);
      scene.add(g);
      animalActors.push({
        kind: kind,
        group: g,
        cx: isl.x,
        cz: isl.z,
        baseY: baseY,
        orbitR: offsetR,
        speed: orbitSpeed,
        phase: phase,
        entity: hitAnimal.userData.entity
      });
    }

    spawnAnimal("squirrel", "STUDIO", 2.35, 0.42, 0.5);
    spawnAnimal("squirrel", "CY", 1.75, 0.48, 2.1);
    spawnAnimal("rabbit", "EP", 2.05, 0.52, 1.1);
    spawnAnimal("rabbit", "QA_SP", 1.85, 0.46, 3.2);
    spawnAnimal("duck", "EP", 4.55, 0.24, 0.4);
    spawnAnimal("duck", "MV", 4.25, 0.27, 2.4);
    spawnAnimal("butterfly", "STUDIO", 1.5, 0.9, 0.7);
    spawnAnimal("butterfly", "QA_SP", 1.4, 1.05, 2.2);

    // ===== v5 三國長江戰艦艦隊（樓船旗艦、艨艟戰艦、草船借箭輕舟） =====
    var sailboats = [];
    var weiSailMat = new THREE.MeshStandardMaterial({ color: 0x264872, roughness: 0.65, flatShading: true });
    var shuSailMat = new THREE.MeshStandardMaterial({ color: 0x2f754d, roughness: 0.65, flatShading: true });
    var wuSailMat = new THREE.MeshStandardMaterial({ color: 0xb83025, roughness: 0.65, flatShading: true });
    var strawMat = new THREE.MeshStandardMaterial({ color: 0xe6c15c, roughness: 0.9, flatShading: true });

    function createChineseSail(width, height, mat) {
      var sg = new THREE.Group();
      var cloth = new THREE.Mesh(boxGeo, mat);
      cloth.scale.set(width, height, 0.05);
      sg.add(cloth);
      // 橫向竹骨帆筋（中式硬帆特色）
      for (var bi = -1; bi <= 1; bi++) {
        var batten = new THREE.Mesh(cylGeo, shared.woodDark);
        batten.rotation.z = Math.PI / 2;
        batten.scale.set(0.03, width * 1.06, 0.03);
        batten.position.y = bi * (height * 0.28);
        sg.add(batten);
      }
      return sg;
    }

    function createThreeKingdomsShip(type, sailMat) {
      var ship = new THREE.Group();
      if (type === "louchuan") {
        // 雙層樓船旗艦：翹首翹尾深木船身＋龍首金飾＋兩側盾牌＋雙層紅樓＋前後中式硬帆＋燈籠
        var hull = new THREE.Mesh(boxGeo, shared.woodDark);
        hull.scale.set(0.95, 0.34, 2.35);
        hull.position.y = 0.12;
        ship.add(hull);
        var prow = new THREE.Mesh(coneGeo, shared.wood);
        prow.scale.set(0.86, 0.85, 0.86);
        prow.rotation.x = Math.PI / 2;
        prow.position.set(0, 0.22, 1.48);
        ship.add(prow);
        var dragonHead = new THREE.Mesh(sphereGeo, shared.gold);
        dragonHead.scale.set(0.24, 0.28, 0.34);
        dragonHead.position.set(0, 0.44, 1.72);
        ship.add(dragonHead);
        // 龍首金角與船尾舵
        [-0.08, 0.08].forEach(function (hx) {
          var dHorn = new THREE.Mesh(coneGeo, shared.gold);
          dHorn.scale.set(0.05, 0.2, 0.05);
          dHorn.rotation.z = hx < 0 ? 0.4 : -0.4;
          dHorn.position.set(hx, 0.6, 1.66);
          ship.add(dHorn);
        });
        var rudder = new THREE.Mesh(boxGeo, shared.woodDark);
        rudder.scale.set(0.06, 0.32, 0.34);
        rudder.position.set(0, 0.06, -1.28);
        ship.add(rudder);
        // 兩側動態划槳
        [-0.58, 0.58].forEach(function (ox) {
          for (var oi = -1; oi <= 1; oi++) {
            var lOar = new THREE.Mesh(boxGeo, shared.wood);
            lOar.scale.set(0.4, 0.04, 0.06);
            lOar.rotation.z = ox < 0 ? 0.35 : -0.35;
            lOar.position.set(ox, 0.12, oi * 0.52);
            ship.add(lOar);
            animatedOars.push({ mesh: lOar, side: ox < 0 ? -1 : 1, phase: oi * 0.8 });
          }
        });
        // 兩側朱紅金邊戰盾
        [-0.5, 0.5].forEach(function (sx) {
          for (var si = -2; si <= 2; si++) {
            var shield = new THREE.Mesh(boxGeo, shared.crimson);
            shield.scale.set(0.06, 0.22, 0.22);
            shield.position.set(sx, 0.36, si * 0.36);
            ship.add(shield);
          }
        });
        // 雙層船樓＋飛簷金飾瓦頂＋暖光艙窗
        var deck1 = new THREE.Mesh(boxGeo, shared.crimson);
        deck1.scale.set(0.76, 0.46, 1.25);
        deck1.position.set(0, 0.5, -0.1);
        ship.add(deck1);
        var deckWin = new THREE.Mesh(boxGeo, shared.lampBulb);
        deckWin.scale.set(0.8, 0.14, 0.86);
        deckWin.position.set(0, 0.52, -0.1);
        ship.add(deckWin);
        nightBulbGlowList.push(deckWin);
        var roof1 = new THREE.Mesh(boxGeo, shared.roofDark);
        roof1.scale.set(0.98, 0.12, 1.45);
        roof1.position.set(0, 0.78, -0.1);
        ship.add(roof1);
        [[-0.48, 0.62], [0.48, 0.62], [-0.48, -0.82], [0.48, -0.82]].forEach(function (ec) {
          var eaveTip = new THREE.Mesh(coneGeo, shared.gold);
          eaveTip.scale.set(0.08, 0.14, 0.08);
          eaveTip.position.set(ec[0], 0.86, ec[1]);
          ship.add(eaveTip);
        });
        var deck2 = new THREE.Mesh(boxGeo, shared.wood);
        deck2.scale.set(0.54, 0.38, 0.78);
        deck2.position.set(0, 1.02, -0.18);
        ship.add(deck2);
        var roof2 = new THREE.Mesh(coneGeo, shared.roofDark);
        roof2.scale.set(1.08, 0.38, 1.25);
        roof2.rotation.y = Math.PI / 4;
        roof2.position.set(0, 1.38, -0.18);
        ship.add(roof2);
        var roof2Finial = new THREE.Mesh(sphereGeo, shared.gold);
        roof2Finial.scale.set(0.11, 0.14, 0.11);
        roof2Finial.position.set(0, 1.6, -0.18);
        ship.add(roof2Finial);
        // 前主桅＋中式硬帆＋桅頂飄動長旌旗
        var mast = new THREE.Mesh(cylGeo, shared.woodDark);
        mast.scale.set(0.06, 2.25, 0.06);
        mast.position.set(0, 1.25, 0.58);
        ship.add(mast);
        var mainSail = createChineseSail(1.18, 1.15, sailMat);
        mainSail.position.set(0, 1.48, 0.61);
        ship.add(mainSail);
        var topFlag = new THREE.Mesh(boxGeo, shared.gold);
        topFlag.scale.set(0.45, 0.2, 0.03);
        topFlag.position.set(0.24, 2.28, 0.58);
        ship.add(topFlag);
        wavingFlags.push({ mesh: topFlag, baseRotY: 0, phase: 0.6 });
        // 後副桅＋小中式硬帆（雙桅樓船旗艦氣勢）
        var aftMast = new THREE.Mesh(cylGeo, shared.woodDark);
        aftMast.scale.set(0.045, 1.55, 0.045);
        aftMast.position.set(0, 1.05, -0.92);
        ship.add(aftMast);
        var aftSail = createChineseSail(0.76, 0.74, sailMat);
        aftSail.position.set(0, 1.26, -0.9);
        ship.add(aftSail);
        // 船首與船尾暖光航行燈籠
        [1.35, -1.18].forEach(function (lz) {
          var shipLant = new THREE.Mesh(sphereGeo, shared.lanternRed);
          shipLant.scale.set(0.16, 0.2, 0.16);
          shipLant.position.set(0, 0.52, lz);
          ship.add(shipLant);
          redLanternGlowList.push(shipLant);
        });
      } else if (type === "mengchong") {
        // 艨艟快戰艦：窄長銳利船身＋青銅撞角＋遮箭斜棚＋動態雙排划槳＋中式戰帆＋戰旗
        var mHull = new THREE.Mesh(boxGeo, shared.wood);
        mHull.scale.set(0.64, 0.26, 1.85);
        mHull.position.y = 0.08;
        ship.add(mHull);
        var mRam = new THREE.Mesh(coneGeo, shared.gold);
        mRam.scale.set(0.26, 0.55, 0.26);
        mRam.rotation.x = Math.PI / 2;
        mRam.position.set(0, 0.14, 1.15);
        ship.add(mRam);
        var mCanopy = new THREE.Mesh(coneGeo, shared.woodDark);
        mCanopy.scale.set(0.88, 0.45, 1.65);
        mCanopy.position.set(0, 0.4, -0.05);
        ship.add(mCanopy);
        [-0.44, 0.44].forEach(function (ox) {
          for (var oi = -1; oi <= 1; oi++) {
            var oar = new THREE.Mesh(boxGeo, shared.wood);
            oar.scale.set(0.42, 0.04, 0.06);
            oar.rotation.z = ox < 0 ? 0.35 : -0.35;
            oar.position.set(ox, 0.1, oi * 0.42);
            ship.add(oar);
            animatedOars.push({ mesh: oar, side: ox < 0 ? -1 : 1, phase: oi * 0.9 + 1.4 });
          }
        });
        var mMast = new THREE.Mesh(cylGeo, shared.woodDark);
        mMast.scale.set(0.05, 1.68, 0.05);
        mMast.position.set(0, 0.95, 0.25);
        ship.add(mMast);
        var mSail = createChineseSail(0.88, 0.9, sailMat);
        mSail.position.set(0, 1.15, 0.28);
        ship.add(mSail);
        var mPennant = new THREE.Mesh(boxGeo, shared.crimsonBright);
        mPennant.scale.set(0.36, 0.14, 0.03);
        mPennant.position.set(0.2, 1.72, 0.25);
        ship.add(mPennant);
        wavingFlags.push({ mesh: mPennant, baseRotY: 0, phase: 1.9 });
        var mLant = new THREE.Mesh(sphereGeo, shared.lampBulb);
        mLant.scale.set(0.14, 0.16, 0.14);
        mLant.position.set(0, 0.42, 0.92);
        ship.add(mLant);
        nightBulbGlowList.push(mLant);
      } else {
        // 草船借箭輕舟：烏篷木舟＋兩排金黃稻草束＋密密麻麻白羽箭＋船頭漁火
        var sHull = new THREE.Mesh(boxGeo, shared.wood);
        sHull.scale.set(0.56, 0.22, 1.48);
        sHull.position.y = 0.08;
        ship.add(sHull);
        [-0.18, 0.18].forEach(function (bx) {
          for (var bi = -1; bi <= 1; bi++) {
            var straw = new THREE.Mesh(cylGeo, strawMat);
            straw.scale.set(0.16, 0.36, 0.16);
            straw.position.set(bx, 0.34, bi * 0.34);
            ship.add(straw);
            // 插滿稻草束的白羽箭
            for (var ai = 0; ai < 3; ai++) {
              var arrow = new THREE.Group();
              var aShaft = new THREE.Mesh(cylGeo, shared.woodDark);
              aShaft.scale.set(0.015, 0.28, 0.015);
              arrow.add(aShaft);
              var aFletch = new THREE.Mesh(boxGeo, shared.paper);
              aFletch.scale.set(0.045, 0.07, 0.015);
              aFletch.position.y = 0.13;
              arrow.add(aFletch);
              arrow.position.set(bx + (bx < 0 ? -0.05 : 0.05), 0.42 + ai * 0.04, bi * 0.34 + (ai - 1) * 0.05);
              arrow.rotation.z = (bx < 0 ? 0.52 : -0.52) + (ai - 1) * 0.14;
              arrow.rotation.x = (ai - 1) * 0.18;
              ship.add(arrow);
            }
          }
        });
        var sMast = new THREE.Mesh(cylGeo, shared.woodDark);
        sMast.scale.set(0.04, 1.22, 0.04);
        sMast.position.set(0, 0.72, 0.12);
        ship.add(sMast);
        var sSail = createChineseSail(0.68, 0.68, sailMat);
        sSail.position.set(0, 0.88, 0.14);
        ship.add(sSail);
        var sLant = new THREE.Mesh(sphereGeo, shared.lampBulb);
        sLant.scale.set(0.15, 0.16, 0.15);
        sLant.position.set(0, 0.38, 0.72);
        ship.add(sLant);
        nightBulbGlowList.push(sLant);
      }

      // 船尾白色 V 字尾波
      var wake = new THREE.Mesh(coneGeo, shared.foam);
      wake.scale.set(0.75, 1.15, 0.04);
      wake.rotation.x = Math.PI / 2;
      wake.position.set(0, 0.02, -1.55);
      ship.add(wake);

      // 每艘三國戰艦皆可點擊查看正史典故！
      var shipLore = type === "louchuan"
        ? {
            kind: "lore",
            loreId: "louchuan",
            name: "樓船旗艦",
            role: "三國水戰典故",
            islandName: "長江外海航道",
            lines: [
              "《三國志》確實寫到曹操把戰船首尾相連，但並不是龐統獻「連環計」，而是北方士兵不習水戰容易暈船，才用鐵索連船穩定船身！",
              "雙層樓船是東漢三國時期的旗艦級巨艦，甲板立盾、樓上射箭，但一旦起火又連在一起，反而成了周瑜火攻的絕佳目標！"
            ]
          }
        : type === "mengchong"
          ? {
              kind: "lore",
              loreId: "mengchong",
              name: "艨艟戰艦",
              role: "三國水戰典故",
              islandName: "長江中線航道",
              lines: [
                "正史裡真正點燃赤壁大火的是東吳老將黃蓋！他把十艘蒙衝鬥艦裝滿乾柴膏油、外披帷幕假裝投降，趁東南風起直衝曹軍水寨！",
                "艨艟（蒙衝）窄長靈活、船頂覆有生牛皮遮箭斜棚，兩側水手奮力划槳，是三國長江上的高速突擊快艦！"
              ]
            }
          : {
              kind: "lore",
              loreId: "strawboat",
              name: "草船借箭輕舟",
              role: "三國典故查核",
              islandName: "長江內線航道",
              lines: [
                "《三國演義》說諸葛亮濃霧草船借箭十萬支，但正史《魏略》記載，原型主角其實是東吳的「孫權」！",
                "孫權搭大船去濡須口視察曹軍水寨，船身一側中箭太多差點翻覆，才機智調頭讓另一側也受箭平衡安全返航，並不是故意去借箭喔！"
              ]
            };
      addLoreHotspot(ship, 0, 0, 0, type === "louchuan" ? 1.15 : 0.88, 1.9, null, shipLore);

      registerShadow(ship, true, false);
      return ship;
    }

    // 三條同心零碰撞航道（半徑 17.4 / 19.2 / 21.2，全 360 度對島嶼 >=1.09、航道間 >=0.50、礁石 >=1.51、遠山 >=2.30 零穿模）
    var fleetSpecs = [
      { type: "strawboat", mat: shared.paper, radius: 17.4, speed: 0.11, phase: 0.5 },
      { type: "strawboat", mat: shuSailMat, radius: 17.4, speed: 0.11, phase: 0.5 + Math.PI },
      { type: "mengchong", mat: shuSailMat, radius: 19.2, speed: -0.095, phase: 1.4 },
      { type: "mengchong", mat: wuSailMat, radius: 19.2, speed: -0.095, phase: 1.4 + Math.PI },
      { type: "louchuan", mat: wuSailMat, radius: 21.2, speed: 0.08, phase: 2.2 },
      { type: "louchuan", mat: weiSailMat, radius: 21.2, speed: 0.08, phase: 2.2 + Math.PI }
    ];
    fleetSpecs.forEach(function (fs) {
      var shipMesh = createThreeKingdomsShip(fs.type, fs.mat);
      scene.add(shipMesh);
      sailboats.push({ mesh: shipMesh, radius: fs.radius, speed: fs.speed, phase: fs.phase });
    });

    // ===== v6/v8 三國祥瑞動物：丹頂白鶴、擺尾錦鯉、躍水金鯉、山林梅花鹿 =====
    var craneActors = [];
    for (var cri = 0; cri < 3; cri++) {
      var crane = new THREE.Group();
      var cBody = new THREE.Mesh(sphereGeo, shared.paper);
      cBody.scale.set(0.22, 0.14, 0.52);
      crane.add(cBody);
      var cTail = new THREE.Mesh(coneGeo, shared.stoneDark);
      cTail.scale.set(0.14, 0.26, 0.06);
      cTail.rotation.x = -Math.PI / 2;
      cTail.position.set(0, 0.02, -0.34);
      crane.add(cTail);
      var cNeck = new THREE.Mesh(cylGeo, shared.paper);
      cNeck.scale.set(0.05, 0.32, 0.05);
      cNeck.rotation.x = Math.PI / 3;
      cNeck.position.set(0, 0.08, 0.32);
      crane.add(cNeck);
      var cCrown = new THREE.Mesh(sphereGeo, shared.crimsonBright);
      cCrown.scale.set(0.07, 0.07, 0.07);
      cCrown.position.set(0, 0.18, 0.45);
      crane.add(cCrown);
      var cBeak = new THREE.Mesh(coneGeo, shared.gold);
      cBeak.scale.set(0.03, 0.14, 0.03);
      cBeak.rotation.x = Math.PI / 2;
      cBeak.position.set(0, 0.16, 0.54);
      crane.add(cBeak);
      var cwLPivot = new THREE.Group();
      cwLPivot.position.set(-0.08, 0.02, 0);
      var cwL = new THREE.Mesh(boxGeo, shared.paper);
      cwL.scale.set(0.46, 0.03, 0.2);
      cwL.position.set(-0.23, 0, 0);
      cwLPivot.add(cwL);
      var cwLTip = new THREE.Mesh(boxGeo, shared.stoneDark);
      cwLTip.scale.set(0.2, 0.026, 0.16);
      cwLTip.position.set(-0.54, 0, -0.02);
      cwLPivot.add(cwLTip);
      crane.add(cwLPivot);
      var cwRPivot = new THREE.Group();
      cwRPivot.position.set(0.08, 0.02, 0);
      var cwR = new THREE.Mesh(boxGeo, shared.paper);
      cwR.scale.set(0.46, 0.03, 0.2);
      cwR.position.set(0.23, 0, 0);
      cwRPivot.add(cwR);
      var cwRTip = new THREE.Mesh(boxGeo, shared.stoneDark);
      cwRTip.scale.set(0.2, 0.026, 0.16);
      cwRTip.position.set(0.54, 0, -0.02);
      cwRPivot.add(cwRTip);
      crane.add(cwRPivot);
      scene.add(crane);
      craneActors.push({ group: crane, wL: cwLPivot, wR: cwRPivot, radius: 10.5 + cri * 3.2, y: 5.4 + cri * 0.9, speed: 0.26 - cri * 0.03, phase: cri * 2.1 });
    }

    // 碼頭水畔擺尾錦鯉（紅白錦鯉在主島與人物島岸邊戲水）
    var koiActors = [];
    var koiMatRed = new THREE.MeshStandardMaterial({ color: 0xe84d2a, roughness: 0.35, flatShading: true });
    var koiAnchors = [
      { cx: 5.1, cz: 4.9, r: 0.72 },
      { cx: -2.1, cz: -6.9, r: 0.72 }
    ];
    koiAnchors.forEach(function (ka, kIdx) {
      for (var kf = 0; kf < 2; kf++) {
        var koiGroup = new THREE.Group();
        var kMat = kf === 0 ? koiMatRed : shared.gold;
        var koiBody = new THREE.Mesh(coneGeo, kMat);
        koiBody.scale.set(0.14, 0.28, 0.09);
        koiBody.rotation.x = Math.PI / 2;
        koiGroup.add(koiBody);
        var koiTail = new THREE.Mesh(coneGeo, shared.paper);
        koiTail.scale.set(0.12, 0.14, 0.04);
        koiTail.rotation.x = -Math.PI / 2;
        koiTail.position.set(0, 0, -0.18);
        koiGroup.add(koiTail);
        scene.add(koiGroup);
        koiActors.push({ mesh: koiGroup, tail: koiTail, cx: ka.cx, cz: ka.cz, r: ka.r + kf * 0.22, speed: 1.05 + kf * 0.2, phase: kIdx * 2.4 + kf * 3.1 });
      }
    });

    // 開闊水道躍水金鯉（週期性弧線躍出江面＋白色水花漣漪，皆經幾何驗證避開島嶼與木橋）
    [
      { x: 0.2, z: -7.8, rotY: 0.6, phase: 0.2 },
      { x: 6.5, z: -0.1, rotY: 2.3, phase: 2.1 },
      { x: -4.7, z: 4.9, rotY: -1.2, phase: 4.3 }
    ].forEach(function (jf) {
      var jfGroup = new THREE.Group();
      jfGroup.position.set(jf.x, -0.22, jf.z);
      jfGroup.rotation.y = jf.rotY;
      var fish = new THREE.Group();
      var fBody = new THREE.Mesh(sphereGeo, koiMatRed);
      fBody.scale.set(0.16, 0.14, 0.42);
      fish.add(fBody);
      var fTail = new THREE.Mesh(coneGeo, shared.gold);
      fTail.scale.set(0.16, 0.18, 0.05);
      fTail.rotation.x = -Math.PI / 2;
      fTail.position.set(0, 0, -0.26);
      fish.add(fTail);
      jfGroup.add(fish);
      var rippleMat = new THREE.MeshBasicMaterial({ color: 0xf4fbff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
      var ripple = new THREE.Mesh(new THREE.RingGeometry(0.14, 0.26, 16), rippleMat);
      ripple.rotation.x = -Math.PI / 2;
      ripple.position.y = 0.03;
      jfGroup.add(ripple);
      scene.add(jfGroup);
      jumpingFish.push({ group: jfGroup, fish: fish, ripple: ripple, rippleMat: rippleMat, phase: jf.phase });
    });

    // ===== v9 江面波光粼粼、季節水面漂浮物（秋紅浮葉／冬日浮冰）=====
    var waterGlints = [];
    var glintMat = new THREE.MeshBasicMaterial({ color: 0xfff4d6, transparent: true, opacity: 0.45, depthWrite: false });
    var glintCount = isMobile ? 24 : 44;
    for (var gi = 0; gi < glintCount; gi++) {
      var gAng = (gi / glintCount) * Math.PI * 2 + (gi % 5) * 0.13;
      var gDist = 6.2 + (gi % 7) * 2.55;
      var glint = new THREE.Mesh(boxGeo, glintMat);
      var gw = 0.28 + (gi % 3) * 0.14;
      glint.scale.set(gw, 0.015, 0.07);
      glint.position.set(Math.cos(gAng) * gDist, -0.19, Math.sin(gAng) * gDist);
      glint.rotation.y = gAng + Math.PI / 2;
      scene.add(glint);
      waterGlints.push({ mesh: glint, baseScaleX: gw, phase: gi * 0.73 });
    }

    var winterIceGroup = new THREE.Group();
    winterIceGroup.visible = false;
    var iceTopMat = new THREE.MeshStandardMaterial({ color: 0xf4fbff, roughness: 0.55, flatShading: true });
    var iceSideMat = new THREE.MeshStandardMaterial({ color: 0xb9ddf0, roughness: 0.4, flatShading: true });
    var winterIceFloes = [];
    [
      { x: -1.4, z: -10.5, s: 1.05, rot: 0.4 },
      { x: 14.2, z: -2.1, s: 1.15, rot: 1.3 },
      { x: 11.5, z: 9.8, s: 0.95, rot: 2.1 },
      { x: -14.3, z: -4.2, s: 1.0, rot: 0.9 },
      { x: 3.4, z: 5.5, s: 0.82, rot: 1.8 }
    ].forEach(function (fl, fIdx) {
      var fg = new THREE.Group();
      fg.position.set(fl.x, -0.18, fl.z);
      fg.rotation.y = fl.rot;
      var base = new THREE.Mesh(new THREE.CylinderGeometry(0.75 * fl.s, 0.92 * fl.s, 0.16, 6), iceSideMat);
      fg.add(base);
      var cap = new THREE.Mesh(new THREE.CylinderGeometry(0.68 * fl.s, 0.76 * fl.s, 0.07, 6), iceTopMat);
      cap.position.y = 0.09;
      fg.add(cap);
      winterIceGroup.add(fg);
      winterIceFloes.push({ group: fg, phase: fIdx * 1.3 });
    });
    scene.add(winterIceGroup);

    var autumnLeavesGroup = new THREE.Group();
    autumnLeavesGroup.visible = false;
    var mapleLeafRed = new THREE.MeshBasicMaterial({ color: 0xd93c26, side: THREE.DoubleSide });
    var mapleLeafGold = new THREE.MeshBasicMaterial({ color: 0xebb038, side: THREE.DoubleSide });
    var autumnWaterLeaves = [];
    for (var ali = 0; ali < 24; ali++) {
      var alAng = (ali / 24) * Math.PI * 2 + 0.17;
      var alR = 6.2 + (ali % 4) * 3.1;
      var leaf = new THREE.Mesh(boxGeo, ali % 2 === 0 ? mapleLeafRed : mapleLeafGold);
      leaf.scale.set(0.18, 0.015, 0.14);
      leaf.position.set(Math.cos(alAng) * alR, -0.185, Math.sin(alAng) * alR);
      leaf.rotation.y = ali * 0.9;
      autumnLeavesGroup.add(leaf);
      autumnWaterLeaves.push({ mesh: leaf, ang: alAng, r: alR, speed: 0.04 + (ali % 3) * 0.012, phase: ali * 0.8 });
    }
    scene.add(autumnLeavesGroup);

    // 山林祥瑞梅花鹿（主島與成語島樹下）
    var deerMat = new THREE.MeshStandardMaterial({ color: 0xc2864d, roughness: 0.8, flatShading: true });
    [
      { x: 2.35, z: -0.15, y: 0.96, rot: -0.6 },
      { x: 10.95, z: 3.9, y: 0.89, rot: 2.1 }
    ].forEach(function (d) {
      var deer = new THREE.Group();
      deer.position.set(d.x, d.y, d.z);
      deer.rotation.y = d.rot;
      var dBody = new THREE.Mesh(boxGeo, deerMat);
      dBody.scale.set(0.2, 0.2, 0.42);
      dBody.position.y = 0.26;
      deer.add(dBody);
      var dNeck = new THREE.Mesh(cylGeo, deerMat);
      dNeck.scale.set(0.08, 0.24, 0.08);
      dNeck.position.set(0, 0.42, 0.16);
      deer.add(dNeck);
      var dHead = new THREE.Mesh(sphereGeo, deerMat);
      dHead.scale.set(0.15, 0.14, 0.2);
      dHead.position.set(0, 0.54, 0.22);
      deer.add(dHead);
      [-0.05, 0.05].forEach(function (ax) {
        var antler = new THREE.Mesh(cylGeo, shared.woodDark);
        antler.scale.set(0.025, 0.16, 0.025);
        antler.position.set(ax, 0.66, 0.18);
        antler.rotation.z = ax < 0 ? 0.3 : -0.3;
        deer.add(antler);
      });
      [[-0.06, 0.14], [0.06, 0.14], [-0.06, -0.14], [0.06, -0.14]].forEach(function (lg) {
        var leg = new THREE.Mesh(cylGeo, shared.woodDark);
        leg.scale.set(0.035, 0.22, 0.035);
        leg.position.set(lg[0], 0.11, lg[1]);
        deer.add(leg);
      });
      registerShadow(deer, true, false);
      scene.add(deer);
    });

    // 天空高處雲朵（位於半徑 29–39、高度 14.5 以上，優雅漂浮於遠山之上不擋鏡頭）
    var clouds = [];
    for (var ci = 0; ci < 10; ci++) {
      var cGroup = new THREE.Group();
      for (var cp = 0; cp < 4; cp++) {
        var puff = new THREE.Mesh(sphereGeo, shared.cloud);
        var ps = cp === 1 ? 1.05 : 0.78;
        puff.scale.set(ps * 1.4, ps * 0.72, ps * 1.1);
        puff.position.set((cp - 1.5) * 0.58, (cp % 2) * 0.18, ((cp * 3) % 2) * 0.22);
        cGroup.add(puff);
      }
      var cAngle = (ci / 10) * Math.PI * 2;
      var cDist = 29 + (ci % 3) * 4.5;
      cGroup.position.set(Math.cos(cAngle) * cDist, 14.5 + (ci % 3) * 2.2, Math.sin(cAngle) * cDist);
      scene.add(cGroup);
      clouds.push({ mesh: cGroup, dist: cDist, angle: cAngle, y: cGroup.position.y, speed: 0.022 + (ci % 3) * 0.006 });
    }

    // 白天 V 字飛鳥群（夜晚自動隱藏）
    var birdFlocks = [];
    for (var fi = 0; fi < 2; fi++) {
      var flock = new THREE.Group();
      for (var bi = 0; bi < 5; bi++) {
        var bird = new THREE.Group();
        var wingL = new THREE.Mesh(boxGeo, shared.paper);
        wingL.scale.set(0.24, 0.03, 0.1);
        wingL.position.x = -0.11;
        bird.add(wingL);
        var wingR = new THREE.Mesh(boxGeo, shared.paper);
        wingR.scale.set(0.24, 0.03, 0.1);
        wingR.position.x = 0.11;
        bird.add(wingR);
        var row = Math.ceil(bi / 2);
        var side = bi % 2 === 0 ? 1 : -1;
        bird.position.set(bi === 0 ? 0 : side * row * 0.52, 0, -row * 0.45);
        flock.add(bird);
      }
      scene.add(flock);
      birdFlocks.push({ group: flock, radius: 13 + fi * 4, y: 6.2 + fi * 1.4, speed: 0.22, phase: fi * 3.1 });
    }

    // 熱氣球（2 顆）
    var balloons = [];
    var bColors = [0xd9483b, 0x2f8f83];
    for (var hbi = 0; hbi < 2; hbi++) {
      var hb = new THREE.Group();
      var env = new THREE.Mesh(sphereGeo, new THREE.MeshStandardMaterial({ color: bColors[hbi], roughness: 0.65, flatShading: true }));
      env.scale.set(1.25, 1.5, 1.25);
      env.position.y = 0.75;
      hb.add(env);
      var basket = new THREE.Mesh(boxGeo, shared.wood);
      basket.scale.set(0.38, 0.28, 0.38);
      basket.position.y = -0.35;
      hb.add(basket);
      scene.add(hb);
      balloons.push({ group: hb, radius: 14.5 + hbi * 3.5, baseY: 7.4 + hbi * 1.2, speed: 0.075, phase: hbi * 3.14 });
    }

    // 夜晚螢火蟲粒子
    var ffGeo = new THREE.BufferGeometry();
    var ffCount = 48;
    var ffPos = new Float32Array(ffCount * 3);
    for (var ffi = 0; ffi < ffCount; ffi++) {
      var islPick = DATA.islands[ffi % DATA.islands.length];
      var fa = ffi * 1.9;
      ffPos[ffi * 3] = islPick.x + Math.cos(fa) * 1.6;
      ffPos[ffi * 3 + 1] = 1.15 + (ffi % 3) * 0.35;
      ffPos[ffi * 3 + 2] = islPick.z + Math.sin(fa) * 1.6;
    }
    ffGeo.setAttribute("position", new THREE.BufferAttribute(ffPos, 3));
    var ffMat = new THREE.PointsMaterial({ color: 0xdff872, size: 0.24, transparent: true, opacity: 0 });
    var fireflies = new THREE.Points(ffGeo, ffMat);
    scene.add(fireflies);

    // 日夜狀態插值系統
    var TIME_PRESETS = {
      day: {
        skyTop: new THREE.Color(0x4b99cc),
        skyHorizon: new THREE.Color(0xf6dfba),
        fog: new THREE.Color(0x6faec2),
        ocean: new THREE.Color(0x18586e),
        sunColor: new THREE.Color(0xffebd0),
        sunIntensity: 1.05,
        hemiIntensity: 0.72,
        sunPos: new THREE.Vector3(18, 26, 15),
        nightFactor: 0,
        rainbowOpacity: 0.26
      },
      dusk: {
        skyTop: new THREE.Color(0x473f78),
        skyHorizon: new THREE.Color(0xf08556),
        fog: new THREE.Color(0xa6665d),
        ocean: new THREE.Color(0x20425c),
        sunColor: new THREE.Color(0xff9652),
        sunIntensity: 0.78,
        hemiIntensity: 0.52,
        sunPos: new THREE.Vector3(-22, 11, -14),
        nightFactor: 0.5,
        rainbowOpacity: 0.08
      },
      night: {
        skyTop: new THREE.Color(0x071022),
        skyHorizon: new THREE.Color(0x172945),
        fog: new THREE.Color(0x0d1f30),
        ocean: new THREE.Color(0x0a2130),
        sunColor: new THREE.Color(0x7ca6e8),
        sunIntensity: 0.24,
        hemiIntensity: 0.25,
        sunPos: new THREE.Vector3(-16, 22, 18),
        nightFactor: 1,
        rainbowOpacity: 0
      }
    };

    var worldState = {
      timeMode: "day",
      weatherMode: "clear",
      currentNightFactor: 0,
      reducedMotion: window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      pausedByTour: false,
      userInteracted: false,
      selectedIslandId: null,
      stamps: {}
    };

    // ===== v8 動態天氣系統（晴 / 細雨 / 落櫻 / 飛雪）=====
    function createWeatherSpriteTexture() {
      var wc = document.createElement("canvas");
      wc.width = 64;
      wc.height = 64;
      var wctx = wc.getContext("2d");
      var grad = wctx.createRadialGradient(32, 32, 4, 32, 32, 30);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.55, "rgba(255,255,255,0.85)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      wctx.fillStyle = grad;
      wctx.fillRect(0, 0, 64, 64);
      return new THREE.CanvasTexture(wc);
    }

    var weatherCount = isMobile ? 180 : 340;
    var weatherPositions = new Float32Array(weatherCount * 3);
    var weatherPhases = new Float32Array(weatherCount);
    for (var wi = 0; wi < weatherCount; wi++) {
      weatherPositions[wi * 3] = (Math.random() - 0.5) * 46;
      weatherPositions[wi * 3 + 1] = Math.random() * 17 + 0.3;
      weatherPositions[wi * 3 + 2] = (Math.random() - 0.5) * 46;
      weatherPhases[wi] = Math.random() * Math.PI * 2;
    }
    var weatherGeo = new THREE.BufferGeometry();
    weatherGeo.setAttribute("position", new THREE.BufferAttribute(weatherPositions, 3));
    var weatherMat = new THREE.PointsMaterial({
      color: 0xffffff,
      map: createWeatherSpriteTexture(),
      size: 0.34,
      transparent: true,
      opacity: 0.85,
      depthWrite: false
    });
    var weatherPoints = new THREE.Points(weatherGeo, weatherMat);
    weatherPoints.visible = false;
    scene.add(weatherPoints);

    var rainFogTint = new THREE.Color(0x526b7a);
    var autumnFogTint = new THREE.Color(0xdca886);
    var winterFogTint = new THREE.Color(0xdbeaf5);
    function setWeatherMode(mode) {
      var valid = mode === "rain" || mode === "sakura" || mode === "snow" ? mode : "clear";
      worldState.weatherMode = valid;
      winterIceGroup.visible = valid === "snow";
      autumnLeavesGroup.visible = valid === "sakura";
      if (valid === "clear") {
        weatherPoints.visible = false;
      } else if (valid === "rain") {
        weatherPoints.visible = true;
        weatherMat.color.setHex(0xc8e4ff);
        weatherMat.size = 0.28;
        weatherMat.opacity = 0.78;
      } else if (valid === "sakura") {
        weatherPoints.visible = true;
        weatherMat.color.setHex(0xff846e);
        weatherMat.size = 0.44;
        weatherMat.opacity = 0.92;
      } else if (valid === "snow") {
        weatherPoints.visible = true;
        weatherMat.color.setHex(0xf8fcff);
        weatherMat.size = 0.38;
        weatherMat.opacity = 0.9;
      }
    }

    function getTargetPreset(nowSec) {
      if (worldState.timeMode === "auto") {
        // 約 2.5 分鐘循環一天
        var cycle = (nowSec / 150) % 1;
        if (cycle < 0.45) return TIME_PRESETS.day;
        if (cycle < 0.65) return TIME_PRESETS.dusk;
        if (cycle < 0.92) return TIME_PRESETS.night;
        return TIME_PRESETS.dusk;
      }
      return TIME_PRESETS[worldState.timeMode] || TIME_PRESETS.day;
    }

    // 相機與電影史詩開場運鏡
    var cam = {
      yaw: 0.36,
      pitch: 0.64,
      distance: window.innerWidth < 768 ? 30 : 24.5,
      targetYaw: 0.36,
      targetPitch: 0.64,
      targetDistance: window.innerWidth < 768 ? 30 : 24.5,
      look: new THREE.Vector3(0, 0.7, 1.4),
      targetLook: new THREE.Vector3(0, 0.7, 1.4),
      introActive: false,
      introProgress: 0
    };

    function getOverviewDist() {
      return window.innerWidth < 768 ? 30.5 : 24.5;
    }

    function startIntroCinematic(forceReplay) {
      if (worldState.reducedMotion) return;
      var alreadyPlayed = false;
      try {
        alreadyPlayed = window.localStorage.getItem("sgby_intro_played_v1") === "1";
      } catch (e) {}
      if (alreadyPlayed && !forceReplay) return;

      cam.introActive = true;
      cam.introProgress = 0;
      try {
        window.localStorage.setItem("sgby_intro_played_v1", "1");
      } catch (e) {}
    }

    function skipIntroCinematic() {
      if (cam.introActive) {
        cam.introActive = false;
      }
    }

    startIntroCinematic(false);

    function focusIsland(island) {
      skipIntroCinematic();
      worldState.selectedIslandId = island.id;
      var mobile = window.innerWidth < 768;
      cam.targetLook.set(island.x, mobile ? 0.1 : 0.75, island.z);
      cam.targetDistance = mobile ? 13.5 : 11.2;
      cam.targetPitch = 0.56;
    }

    function focusPoint(x, y, z, dist) {
      skipIntroCinematic();
      worldState.selectedIslandId = null;
      cam.targetLook.set(x, y, z);
      cam.targetDistance = dist || (window.innerWidth < 768 ? 16 : 13.5);
      cam.targetPitch = 0.52;
    }

    function resetOverview() {
      skipIntroCinematic();
      worldState.selectedIslandId = null;
      cam.targetLook.set(0, 0.7, 1.4);
      cam.targetDistance = getOverviewDist();
      cam.targetPitch = 0.64;
    }

    // 指標拖曳、滾輪與點擊射線偵測
    var pointers = {};
    var isDragging = false;
    var prevPos = { x: 0, y: 0 };
    var dragDist = 0;
    var prevPinch = 0;
    var raycaster = new THREE.Raycaster();
    var ndcVec = new THREE.Vector2();

    function pIds() { return Object.keys(pointers); }
    function pinchDist() {
      var ids = pIds();
      if (ids.length < 2) return 0;
      return Math.hypot(pointers[ids[0]].x - pointers[ids[1]].x, pointers[ids[0]].y - pointers[ids[1]].y);
    }

    canvas.addEventListener("pointerdown", function (ev) {
      skipIntroCinematic();
      pointers[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
      worldState.userInteracted = true;
      if (typeof opts.onManualInteract === "function") opts.onManualInteract();
      if (pIds().length === 1) {
        isDragging = true;
        prevPos = { x: ev.clientX, y: ev.clientY };
        dragDist = 0;
        canvas.classList.add("is-dragging");
      } else if (pIds().length === 2) {
        prevPinch = pinchDist();
      }
    });

    window.addEventListener("pointermove", function (ev) {
      if (!pointers[ev.pointerId]) return;
      pointers[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
      var ids = pIds();
      if (ids.length === 2) {
        var pd = pinchDist();
        if (prevPinch > 0) {
          cam.targetDistance = Math.min(40, Math.max(8.5, cam.targetDistance + (prevPinch - pd) * 0.05));
        }
        prevPinch = pd;
        dragDist = 999;
      } else if (ids.length === 1 && isDragging) {
        var dx = ev.clientX - prevPos.x;
        var dy = ev.clientY - prevPos.y;
        prevPos = { x: ev.clientX, y: ev.clientY };
        dragDist += Math.hypot(dx, dy);
        cam.targetYaw -= dx * 0.007;
        cam.targetPitch = Math.min(1.22, Math.max(0.28, cam.targetPitch + dy * 0.0055));
      }
    });

    var lastHoverCheck = 0;
    canvas.addEventListener("pointermove", function (ev) {
      if (isDragging || worldState.selectedIslandId && ev.buttons > 0) return;
      var now = performance.now();
      if (now - lastHoverCheck < 90) return;
      lastHoverCheck = now;
      var rect = canvas.getBoundingClientRect();
      ndcVec.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      ndcVec.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(ndcVec, camera);
      var hit = raycaster.intersectObjects(clickableEntityMeshes, false).length > 0 ||
        raycaster.intersectObjects(clickableIslandMeshes, false).length > 0;
      canvas.classList.toggle("is-interactive", hit);
    });

    function onPointerEnd(ev) {
      var had = !!pointers[ev.pointerId];
      delete pointers[ev.pointerId];
      if (pIds().length < 2) prevPinch = 0;
      if (pIds().length === 0 && isDragging) {
        isDragging = false;
        canvas.classList.remove("is-dragging");
        if (had && dragDist < 7 && ev.target === canvas) {
          handleCanvasTap(ev.clientX, ev.clientY);
        }
      }
    }
    window.addEventListener("pointerup", onPointerEnd);
    window.addEventListener("pointercancel", onPointerEnd);

    canvas.addEventListener(
      "wheel",
      function (ev) {
        ev.preventDefault();
        skipIntroCinematic();
        worldState.userInteracted = true;
        cam.targetDistance = Math.min(40, Math.max(8.5, cam.targetDistance + ev.deltaY * 0.015));
      },
      { passive: false }
    );

    function handleCanvasTap(cx, cy) {
      var rect = canvas.getBoundingClientRect();
      ndcVec.x = ((cx - rect.left) / rect.width) * 2 - 1;
      ndcVec.y = -((cy - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(ndcVec, camera);

      // 優先檢查點擊居民／動物／三國典故地標
      var entityHits = raycaster.intersectObjects(clickableEntityMeshes, false);
      if (entityHits.length > 0 && entityHits[0].object.userData.entity) {
        var ent = entityHits[0].object.userData.entity;
        ent.pauseUntil = performance.now() + 4500;
        var pt = entityHits[0].point;
        if (ent.kind === "lore" || ent.kind === "host") {
          triggerSparkleBurst(pt.x, pt.y + 0.25, pt.z, ent.kind === "lore" ? 0xffdc66 : 0xff9ec4, 16);
        }
        if (typeof opts.onCharacterClick === "function") {
          opts.onCharacterClick(ent, cx, cy);
        }
        return;
      }

      // 再檢查島嶼點擊
      var islandHits = raycaster.intersectObjects(clickableIslandMeshes, false);
      if (islandHits.length > 0 && islandHits[0].object.userData.islandId) {
        if (typeof opts.onIslandClick === "function") {
          opts.onIslandClick(islandHits[0].object.userData.islandId);
        }
        return;
      }

      if (typeof opts.onEmptyOceanClick === "function") {
        opts.onEmptyOceanClick();
      }
    }

    function syncLore(foundMap) {
      foundMap = foundMap || {};
      Object.keys(loreMarkersById).forEach(function (lid) {
        var found = !!foundMap[lid];
        loreMarkersById[lid].forEach(function (m) {
          m.color.setHex(found ? 0x52e0b2 : 0xffe27a);
          m.emissive.setHex(found ? 0x1ea87c : 0xf0a828);
          m.emissiveIntensity = found ? 0.65 : 0.55;
        });
      });
    }

    // 慶典煙火／彩蛋金光爆發粒子更新
    function updateBursts(delta) {
      for (var bi = burstParticles.length - 1; bi >= 0; bi--) {
        var bp = burstParticles[bi];
        bp.life += delta;
        if (bp.life >= bp.maxLife) {
          scene.remove(bp.mesh);
          bp.mat.dispose();
          burstParticles.splice(bi, 1);
          continue;
        }
        bp.vy -= 4.8 * delta;
        bp.mesh.position.x += bp.vx * delta;
        bp.mesh.position.y += bp.vy * delta;
        bp.mesh.position.z += bp.vz * delta;
        bp.mesh.rotation.x += delta * 5;
        bp.mesh.rotation.y += delta * 6;
        var k = 1 - bp.life / bp.maxLife;
        bp.mat.opacity = k;
        bp.mesh.scale.setScalar(0.5 + k * 0.9);
      }
    }

    function syncStamps(stampsObj) {
      worldState.stamps = stampsObj || {};
      Object.keys(beaconOrbsByIsland).forEach(function (id) {
        beaconOrbsByIsland[id].forEach(function (item) {
          var stamped = !!worldState.stamps[item.code];
          item.mat.emissiveIntensity = stamped ? 1.85 : 0.2;
          item.mat.color.setHex(stamped ? 0xfff3b2 : 0xd6b97c);
          var s = stamped ? 0.25 : 0.16;
          item.mesh.scale.set(s, s, s);
        });
      });
    }

    function resize() {
      var w = wrap.clientWidth || window.innerWidth;
      var h = wrap.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      if (!worldState.selectedIslandId && !worldState.userInteracted) {
        cam.targetDistance = getOverviewDist();
      }
    }
    window.addEventListener("resize", resize);
    resize();

    var projVec = new THREE.Vector3();
    var lastT = performance.now();
    var currentFogColor = new THREE.Color(0x8ec3d4);

    function animate(now) {
      requestAnimationFrame(animate);
      if (opts.isPaused && opts.isPaused()) return;

      var dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      var sec = now * 0.001;
      var rm = worldState.reducedMotion;

      // 日夜插值
      var preset = getTargetPreset(sec);
      var tSpeed = rm ? 1 : Math.min(1, dt * 1.4);
      skyUniforms.uTop.value.lerp(preset.skyTop, tSpeed);
      skyUniforms.uHorizon.value.lerp(preset.skyHorizon, tSpeed);
      currentFogColor.lerp(preset.fog, tSpeed);
      if (worldState.weatherMode === "rain") {
        scene.fog.color.copy(currentFogColor).lerp(rainFogTint, 0.28);
      } else if (worldState.weatherMode === "sakura") {
        scene.fog.color.copy(currentFogColor).lerp(autumnFogTint, 0.22 * (1 - worldState.currentNightFactor * 0.75));
      } else if (worldState.weatherMode === "snow") {
        scene.fog.color.copy(currentFogColor).lerp(winterFogTint, 0.24 * (1 - worldState.currentNightFactor * 0.8));
      } else {
        scene.fog.color.copy(currentFogColor);
      }
      var seasonLerp = rm ? 1 : Math.min(1, dt * 3.2);
      var seasonKey = worldState.weatherMode === "sakura" ? "autumn" : (worldState.weatherMode === "snow" ? "winter" : "normal");
      for (var sti = 0; sti < seasonalTargets.length; sti++) {
        seasonalTargets[sti].mat.color.lerp(seasonalTargets[sti][seasonKey], seasonLerp);
      }
      oceanMat.color.lerp(preset.ocean, tSpeed);
      sunLight.color.lerp(preset.sunColor, tSpeed);
      sunLight.intensity += (preset.sunIntensity - sunLight.intensity) * tSpeed;
      hemiLight.intensity += (preset.hemiIntensity - hemiLight.intensity) * tSpeed;
      sunLight.position.lerp(preset.sunPos, tSpeed);
      sunSprite.position.copy(sunLight.position).multiplyScalar(1.3);

      worldState.currentNightFactor += (preset.nightFactor - worldState.currentNightFactor) * tSpeed;
      var nf = worldState.currentNightFactor;

      starMat.opacity = Math.max(0, (nf - 0.35) * 1.45);
      ffMat.opacity = rm ? 0 : Math.max(0, (nf - 0.4) * 1.4);
      nightCenterLight.intensity = nf * 1.4;
      shared.warmWindow.emissiveIntensity = 0.35 + nf * 1.25;
      shared.lampBulb.emissiveIntensity = 0.25 + nf * 1.65;
      shared.lanternRed.emissiveIntensity = 0.2 + nf * 1.3;
      lighthouseBeams.forEach(function (b) {
        b.mat.opacity = nf * 0.34;
        if (!rm) b.pivot.rotation.y = sec * 1.15;
      });
      kongmingMat.opacity = 0.16 + nf * 0.8;
      stageBeams.forEach(function (sbm) {
        sbm.opacity = 0.06 + nf * 0.24;
      });
      rainbowGroup.children.forEach(function (arc) {
        arc.material.opacity = worldState.weatherMode === "rain" ? preset.rainbowOpacity * 0.12 : preset.rainbowOpacity;
      });
      fireGlowDiscs.forEach(function (fg) {
        var pulse = 0.88 + Math.sin(sec * 6.2 + fg.phase) * 0.14;
        fg.mat.opacity = (0.08 + nf * 0.34) * pulse;
        fg.mesh.scale.set(pulse, pulse, 1);
      });

      // 電影史詩開場運鏡或軌道控制
      if (cam.introActive && !rm) {
        var introDur = window.innerWidth < 768 ? 2.8 : 4.0;
        cam.introProgress = Math.min(1, cam.introProgress + dt / introDur);
        var e = 1 - Math.pow(1 - cam.introProgress, 3);
        cam.yaw = -0.8 + e * 1.16;
        cam.pitch = 0.92 - e * 0.28;
        cam.distance = getOverviewDist() * (1.35 - e * 0.35);
        cam.look.set(0, 0.7, 1.4);
        if (cam.introProgress >= 1) {
          cam.introActive = false;
        }
      } else {
        if (!worldState.userInteracted && !worldState.selectedIslandId && !worldState.pausedByTour && !rm) {
          cam.targetYaw += 0.08 * dt;
        }
        var lf = rm ? 1 : Math.min(1, dt * 6.0);
        cam.yaw += (cam.targetYaw - cam.yaw) * lf;
        cam.pitch += (cam.targetPitch - cam.pitch) * lf;
        cam.distance += (cam.targetDistance - cam.distance) * lf;
        cam.look.lerp(cam.targetLook, lf);
      }

      var cp = Math.cos(cam.pitch);
      camera.position.set(
        cam.look.x + Math.sin(cam.yaw) * cp * cam.distance,
        cam.look.y + Math.sin(cam.pitch) * cam.distance,
        cam.look.z + Math.cos(cam.yaw) * cp * cam.distance
      );
      camera.lookAt(cam.look);

      // 動態物件（受「減少動態」開關控制）
      if (!rm) {
        for (var oi = 0; oi < oceanPos.count; oi++) {
          var ox = oceanPos.getX(oi);
          var oz = oceanPos.getZ(oi);
          oceanPos.setY(oi, oceanBaseY[oi] + Math.sin(sec * 1.4 + ox * 0.4 + oz * 0.35) * 0.055);
        }
        oceanPos.needsUpdate = true;

        foamRings.forEach(function (f) {
          var s = 1 + Math.sin(sec * 2.0 + f.phase) * 0.025;
          f.mesh.scale.set(s, 1, s);
        });

        rotatingProps.forEach(function (rp) {
          rp.mesh.rotation[rp.axis] += rp.speed * dt;
        });

        wavingFlags.forEach(function (wf) {
          wf.mesh.rotation.y = wf.baseRotY + Math.sin(sec * 3.4 + wf.phase) * 0.22;
        });

        flameMeshes.forEach(function (fm) {
          fm.mesh.scale.y = fm.baseScaleY * (0.86 + Math.sin(sec * 8.5 + fm.phase) * 0.16);
        });

        floatingProps.forEach(function (flp) {
          flp.mesh.position.y = flp.baseY + Math.sin(sec * flp.speed + flp.phase) * flp.amp;
          flp.mesh.rotation.y += dt * 0.9;
        });

        risingProps.forEach(function (rsp) {
          var k = (sec * rsp.speed + rsp.phase) % 1;
          rsp.mesh.position.y = rsp.baseY + k * 1.1;
          rsp.mesh.position.x = rsp.baseX + Math.sin(k * 6.2) * 0.09;
          var ss = 0.12 + k * 0.24;
          rsp.mesh.scale.set(ss, ss, ss);
        });

        fogPuffs.forEach(function (fp) {
          fp.mesh.position.x = fp.baseX + Math.sin(sec * 0.65 + fp.phase) * 0.26;
          fp.mesh.position.y = fp.baseY + Math.cos(sec * 0.85 + fp.phase) * 0.09;
        });

        sailboats.forEach(function (sb) {
          var a = sec * sb.speed + sb.phase;
          sb.mesh.position.set(Math.cos(a) * sb.radius, -0.1 + Math.sin(sec * 2 + sb.phase) * 0.05, Math.sin(a) * sb.radius);
          sb.mesh.rotation.y = sb.speed >= 0 ? -a : -a + Math.PI;
          sb.mesh.rotation.z = Math.sin(sec * 2.4 + sb.phase) * 0.06;
        });

        clouds.forEach(function (cl) {
          var a = cl.angle + sec * cl.speed;
          cl.mesh.position.set(Math.cos(a) * cl.dist, cl.y, Math.sin(a) * cl.dist);
        });

        birdFlocks.forEach(function (bf) {
          bf.group.visible = nf < 0.72;
          if (!bf.group.visible) return;
          var a = sec * bf.speed + bf.phase;
          bf.group.position.set(Math.cos(a) * bf.radius, bf.y + Math.sin(sec * 1.5 + bf.phase) * 0.3, Math.sin(a) * bf.radius);
          bf.group.rotation.y = -a;
          bf.group.children.forEach(function (bird, bIdx) {
            var flap = Math.sin(sec * 9 + bIdx) * 0.45;
            bird.children[0].rotation.z = flap;
            bird.children[1].rotation.z = -flap;
          });
        });

        craneActors.forEach(function (cr) {
          var a = sec * cr.speed + cr.phase;
          cr.group.position.set(Math.cos(a) * cr.radius, cr.y + Math.sin(sec * 1.1 + cr.phase) * 0.35, Math.sin(a) * cr.radius);
          cr.group.rotation.y = -a;
          var flap = Math.sin(sec * 4.5 + cr.phase) * 0.32;
          cr.wL.rotation.z = flap;
          cr.wR.rotation.z = -flap;
        });

        koiActors.forEach(function (ko) {
          var a = sec * ko.speed + ko.phase;
          ko.mesh.position.set(ko.cx + Math.cos(a) * ko.r, -0.17, ko.cz + Math.sin(a) * ko.r);
          ko.mesh.rotation.y = -a;
          if (ko.tail) {
            ko.tail.rotation.y = Math.sin(sec * 9.5 + ko.phase) * 0.35;
          }
        });

        animatedOars.forEach(function (oa) {
          oa.mesh.rotation.y = Math.sin(sec * 3.8 + oa.phase) * 0.36 * oa.side;
          oa.mesh.rotation.z = (oa.side < 0 ? 0.35 : -0.35) + Math.cos(sec * 3.8 + oa.phase) * 0.14 * oa.side;
        });

        waterfallDrops.forEach(function (wd) {
          var t = (sec * 0.85 + wd.phase) % 1;
          wd.mesh.position.set(wd.bx, wd.topY + (wd.botY - wd.topY) * t, wd.topZ + (wd.botZ - wd.topZ) * t);
        });

        waterfallSplashes.forEach(function (ws) {
          var ps = 1 + Math.sin(sec * 5.2 + ws.phase) * 0.14;
          ws.mesh.scale.set(ws.baseSX * ps, 0.42, ws.baseSZ * ps);
        });

        jumpingFish.forEach(function (jf) {
          var cycle = (sec * 0.24 + jf.phase) % 1;
          if (cycle < 0.34) {
            var u = cycle / 0.34;
            jf.fish.visible = true;
            jf.fish.position.set(0, Math.sin(u * Math.PI) * 1.15 - 0.08, (u - 0.5) * 1.45);
            jf.fish.rotation.x = -(Math.cos(u * Math.PI) * 0.95);
            jf.rippleMat.opacity = (1 - Math.abs(u - 0.5) * 2) * 0.55;
            var rs = 1 + u * 2.2;
            jf.ripple.scale.set(rs, rs, 1);
          } else {
            jf.fish.visible = false;
            jf.rippleMat.opacity = 0;
          }
        });

        // 江面波光與季節水面漂浮物
        glintMat.opacity = worldState.weatherMode === "rain" ? 0.12 : (0.28 + (1 - nf) * 0.24);
        glintMat.color.setHex(nf > 0.6 ? 0xcce4ff : (worldState.timeMode === "dusk" ? 0xffcf82 : 0xfff8e6));
        waterGlints.forEach(function (gl) {
          var shimmer = 0.45 + Math.max(0, Math.sin(sec * 2.6 + gl.phase)) * 0.85;
          gl.mesh.scale.x = gl.baseScaleX * shimmer;
        });
        if (winterIceGroup.visible) {
          winterIceFloes.forEach(function (fl) {
            fl.group.position.y = -0.18 + Math.sin(sec * 1.4 + fl.phase) * 0.035;
            fl.group.rotation.y += dt * 0.05;
          });
        }
        if (autumnLeavesGroup.visible) {
          autumnWaterLeaves.forEach(function (al) {
            var a = al.ang + sec * al.speed;
            al.mesh.position.set(Math.cos(a) * al.r, -0.185 + Math.sin(sec * 1.8 + al.phase) * 0.02, Math.sin(a) * al.r);
            al.mesh.rotation.y = a * 2.2;
          });
        }

        if (weatherPoints.visible) {
          var wp = weatherGeo.attributes.position.array;
          var wMode = worldState.weatherMode;
          for (var wpi = 0; wpi < weatherCount; wpi++) {
            var idx = wpi * 3;
            var ph = weatherPhases[wpi];
            if (wMode === "rain") {
              wp[idx] -= 1.8 * dt;
              wp[idx + 1] -= 12.5 * dt;
            } else if (wMode === "sakura") {
              wp[idx] += Math.sin(sec * 1.6 + ph) * 1.15 * dt;
              wp[idx + 1] -= 1.45 * dt;
              wp[idx + 2] += Math.cos(sec * 1.2 + ph) * 0.85 * dt;
            } else if (wMode === "snow") {
              wp[idx] += Math.sin(sec * 0.9 + ph) * 0.55 * dt;
              wp[idx + 1] -= 1.85 * dt;
              wp[idx + 2] += Math.cos(sec * 0.8 + ph) * 0.45 * dt;
            }
            if (wp[idx + 1] < 0.1) {
              wp[idx + 1] = 16.5 + (wpi % 5) * 0.35;
              wp[idx] = ((wpi * 73.1 % 46) - 23);
              wp[idx + 2] = ((wpi * 41.7 % 46) - 23);
            }
            if (wp[idx] < -23) wp[idx] = 23;
            if (wp[idx] > 23) wp[idx] = -23;
          }
          weatherGeo.attributes.position.needsUpdate = true;
        }

        balloons.forEach(function (hb) {
          var a = sec * hb.speed + hb.phase;
          hb.group.position.set(Math.cos(a) * hb.radius, hb.baseY + Math.sin(sec * 0.8 + hb.phase) * 0.45, Math.sin(a) * hb.radius);
        });

        walkingActors.forEach(function (wa) {
          if (now < wa.entity.pauseUntil) {
            // 被點擊時停下揮手轉向鏡頭
            wa.armR.rotation.z = Math.sin(sec * 9) * 0.65 - 0.8;
            return;
          }
          wa.angle += wa.speed * dt;
          wa.group.position.set(Math.cos(wa.angle) * wa.orbitR, 0, Math.sin(wa.angle) * wa.orbitR);
          wa.group.rotation.y = -wa.angle;
          wa.armL.rotation.x = Math.sin(sec * 6) * 0.35;
          wa.armR.rotation.x = -Math.sin(sec * 6) * 0.35;
          wa.armR.rotation.z = 0;
        });

        animalActors.forEach(function (aa) {
          aa.group.visible = !(aa.kind === "butterfly" && nf > 0.75);
          if (!aa.group.visible) return;
          if (now < aa.entity.pauseUntil) {
            aa.group.position.y = aa.baseY + Math.abs(Math.sin(sec * 7)) * 0.22;
            return;
          }
          var a = sec * aa.speed + aa.phase;
          var hop = aa.kind === "rabbit" ? Math.abs(Math.sin(sec * 5 + aa.phase)) * 0.14 : Math.sin(sec * 4 + aa.phase) * 0.04;
          aa.group.position.set(aa.cx + Math.cos(a) * aa.orbitR, aa.baseY + hop, aa.cz + Math.sin(a) * aa.orbitR);
          aa.group.rotation.y = -a;
        });

        updateBursts(dt);
      }

      renderer.render(scene, camera);

      // 更新投影 HTML 島名標籤（避免放大時畫面外標籤堆積在角落）
      var w = wrap.clientWidth || window.innerWidth;
      var h = wrap.clientHeight || window.innerHeight;
      DATA.islands.forEach(function (isl) {
        var pin = pinElements[isl.id];
        if (!pin) return;
        projVec.set(isl.x, isl.id === "STUDIO" ? 3.55 : 2.95, isl.z);
        projVec.project(camera);
        if (projVec.z > 1 || projVec.z < -1) {
          pin.style.opacity = "0";
          pin.style.pointerEvents = "none";
          return;
        }
        var rawX = (projVec.x * 0.5 + 0.5) * w;
        var rawY = (-projVec.y * 0.5 + 0.5) * h;
        var isFocused = worldState.selectedIslandId !== null;
        if (isFocused && isl.id !== worldState.selectedIslandId) {
          if (rawX < 40 || rawX > w - 40 || rawY < 32 || rawY > h - 48) {
            pin.style.opacity = "0";
            pin.style.pointerEvents = "none";
            return;
          }
        }
        var sx = Math.max(58, Math.min(w - 58, rawX));
        var sy = Math.max(48, Math.min(h - 68, rawY));
        pin.style.opacity = "1";
        pin.style.pointerEvents = "auto";
        pin.style.left = sx.toFixed(1) + "px";
        pin.style.top = sy.toFixed(1) + "px";
      });
    }

    requestAnimationFrame(animate);

    return {
      focusIsland: focusIsland,
      focusPoint: focusPoint,
      resetOverview: resetOverview,
      syncStamps: syncStamps,
      syncLore: syncLore,
      celebrateFireworks: celebrateFireworks,
      resize: resize,
      setTimeMode: function (mode) { worldState.timeMode = mode; },
      setWeatherMode: setWeatherMode,
      setReducedMotion: function (enabled) { worldState.reducedMotion = !!enabled; },
      setShadowEnabled: function (enabled) { renderer.shadowMap.enabled = !!enabled; },
      setTourPaused: function (paused) { worldState.pausedByTour = !!paused; },
      replayIntro: function () { startIntroCinematic(true); },
      skipIntro: skipIntroCinematic
    };
  }

  window.SANGUO_ISLAND_WORLD = {
    isWebGLAvailable: isWebGLAvailable,
    create: createWorld
  };
})();
