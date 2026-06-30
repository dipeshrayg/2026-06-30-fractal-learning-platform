const initializeFractal = (canvas) => {
  // Set up scene, camera, and renderer
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-2, 2, 2, -2, 0.1, 100);
  camera.position.z = 1;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(window.devicePixelRatio);

  // Shader material for Mandelbrot set rendering
  const uniforms = {
    u_zoom: { value: 1.0 },
    u_center: { value: new THREE.Vector2(0.0, 0.0) },
    u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    u_iterations: { value: 100 },
    u_exploreEffect: { value: 0.0 },
    u_time: { value: 0.0 } // Additional uniform for animation
  };

  const fragmentShader = `
    uniform float u_zoom;
    uniform vec2 u_center;
    uniform vec2 u_resolution;
    uniform float u_iterations;
    uniform float u_exploreEffect;
    uniform float u_time;

    vec2 complexSquare(vec2 c) {
      return vec2(c.x * c.x - c.y * c.y, 2.0 * c.x * c.y);
    }

    void main() {
      vec2 coord = (gl_FragCoord.xy / u_resolution - 0.5) * 2.0;
      coord.x *= u_resolution.x / u_resolution.y;
      coord = coord / u_zoom + u_center;

      vec2 z = vec2(0.0, 0.0);
      vec2 c = coord;
      int iterations = 0;
      const int maxIterations = 200;

      while (dot(z, z) < 4.0 && iterations < int(u_iterations)) {
        z = complexSquare(z) + c;
        iterations++;
      }

      float t = float(iterations) / float(maxIterations);
      vec3 baseColor = mix(vec3(0.0, 0.0, 0.0), vec3(0.3, 0.5, 1.0), t);
      vec3 exploreTint = vec3(sin(u_time + u_exploreEffect), cos(u_time + u_exploreEffect), sin(u_time + u_exploreEffect) * cos(u_time));
      vec3 color = mix(baseColor, exploreTint, u_exploreEffect * 0.5);
      gl_FragColor = vec4(color, 1.0);
    }
  `;

  const geometry = new THREE.PlaneGeometry(4, 4);
  const material = new THREE.ShaderMaterial({
    uniforms,
    fragmentShader,
    vertexShader: `
      void main() {
        gl_Position = vec4(position, 1.0);
      }
    `
  });

  const fractalMesh = new THREE.Mesh(geometry, material);
  scene.add(fractalMesh);

  // Handle resize events
  const onResize = () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    uniforms.u_resolution.value.set(window.innerWidth, window.innerHeight);
    renderer.render(scene, camera);
  };

  onResize(); // Ensure the canvas is correctly sized initially

  let explorationMode = false;
  let time = 0;

  const setZoom = (zoomLevel) => {
    uniforms.u_zoom.value = zoomLevel;
    renderer.render(scene, camera);
  };

  const setCenter = (x, y) => {
    uniforms.u_center.value.set(x, y);
    renderer.render(scene, camera);
  };

  const toggleExploreMode = () => {
    explorationMode = !explorationMode;

    if (explorationMode) {
      uniforms.u_exploreEffect.value = 1.0;
      uniforms.u_iterations.value = 300; // Increase iterations for more detail
    } else {
      uniforms.u_exploreEffect.value = 0.0;
      uniforms.u_iterations.value = 100; // Reset iterations
    }
    renderer.render(scene, camera);
  };

  const animate = () => {
    requestAnimationFrame(animate);
    if (explorationMode) {
      time += 0.01;
      uniforms.u_time.value = time;
    }
    renderer.render(scene, camera);
  };

  return { scene, camera, renderer, animate, setZoom, toggleExploreMode, setCenter, resize: onResize };
};