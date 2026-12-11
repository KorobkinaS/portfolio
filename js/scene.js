/* ===========================================
   THREE.JS — каркасный тор-узел (без звёзд)
   Чёрный фон, тёмная золотисто-медная палитра
   =========================================== */
(function () {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        55,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.set(0, 0, 6);

    const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    /* ====== ТЁМНАЯ ПАЛИТРА ====== */
    const COLORS = {
        gold:   0x8a6a2b,   // тёмное золото
        copper: 0x6b4520,   // тёмная медь
        amber:  0x7a5a2a,   // тёмный янтарь
        white:  0xFFFFFF
    };

    /* ====== ОСНОВНОЙ КАРКАСНЫЙ ТОР-УЗЕЛ ====== */
    const knotGeo = new THREE.TorusKnotGeometry(1.3, 0.35, 200, 32, 2, 3);
    const knotMat = new THREE.MeshBasicMaterial({
        color: COLORS.gold,
        wireframe: true,
        transparent: true,
        opacity: 0.22
    });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    scene.add(knot);

    /* ====== ВТОРОЙ КАРКАС (крупнее, тоньше, в противофазе) ====== */
    const knot2Geo = new THREE.TorusKnotGeometry(1.7, 0.38, 160, 20, 2, 3);
    const knot2Mat = new THREE.MeshBasicMaterial({
        color: COLORS.copper,
        wireframe: true,
        transparent: true,
        opacity: 0.08
    });
    const knot2 = new THREE.Mesh(knot2Geo, knot2Mat);
    scene.add(knot2);

    /* ====== ЗОЛОТЫЕ УЗЛЫ ВДОЛЬ КРИВОЙ ====== 
    const nodeCount = 24;
    const nodeMat = new THREE.MeshBasicMaterial({ color: COLORS.gold });
    for (let i = 0; i < nodeCount; i++) {
        const t = i / nodeCount;
        const a = t * Math.PI * 2 * 2;
        const b = t * Math.PI * 2 * 3;
        const r = 1.3 + 0.35 * Math.cos(b);
        const x = r * Math.cos(a);
        const y = r * Math.sin(a);
        const z = 0.35 * Math.sin(b);

        const node = new THREE.Mesh(
            new THREE.SphereGeometry(0.03, 10, 10),
            nodeMat
        );
        node.position.set(x, y, z);
        scene.add(node);
    }
*/
    /* ====== ОРБИТАЛЬНЫЕ КОЛЬЦА ====== */
    const rings = [];

    const ring1 = new THREE.Mesh(
        new THREE.TorusGeometry(2.3, 0.01, 8, 140),
        new THREE.MeshBasicMaterial({
            color: COLORS.gold,
            transparent: true,
            opacity: 0.18
        })
    );
    ring1.rotation.x = Math.PI / 2.2;
    scene.add(ring1);
    rings.push({ mesh: ring1, speed: 0.12, axis: 'z' });

    const ring2 = new THREE.Mesh(
        new THREE.TorusGeometry(2.7, 0.008, 6, 120),
        new THREE.MeshBasicMaterial({
            color: COLORS.white,
            transparent: true,
            opacity: 0.10
        })
    );
    ring2.rotation.x = Math.PI / 3;
    ring2.rotation.y = Math.PI / 6;
    scene.add(ring2);
    rings.push({ mesh: ring2, speed: -0.08, axis: 'y' });

    const ring3 = new THREE.Mesh(
        new THREE.TorusGeometry(3.1, 0.006, 6, 100),
        new THREE.MeshBasicMaterial({
            color: COLORS.copper,
            transparent: true,
            opacity: 0.08
        })
    );
    ring3.rotation.x = Math.PI / 1.8;
    scene.add(ring3);
    rings.push({ mesh: ring3, speed: 0.06, axis: 'x' });

    /* ====== ИНТЕРАКТИВ ====== */
    const mouse = { x: 0, y: 0 };
    window.addEventListener('mousemove', (e) => {
        mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    let scrollProgress = 0;
    window.addEventListener('scroll', () => {
        const max = document.body.scrollHeight - window.innerHeight;
        scrollProgress = max > 0 ? window.scrollY / max : 0;
    });

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });

    /* ====== АНИМАЦИЯ ====== */
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        // Основной тор
        knot.rotation.x = t * 0.15 + scrollProgress * Math.PI * 2;
        knot.rotation.y = t * 0.2 + scrollProgress * Math.PI;
        knot.rotation.z = Math.sin(t * 0.3) * 0.08;

        // Второй каркас — противофаза
        knot2.rotation.x = -t * 0.1;
        knot2.rotation.y = -t * 0.14;
        knot2.rotation.z = scrollProgress * Math.PI * 0.4;

        // Кольца
        rings.forEach(({ mesh, speed, axis }) => {
            mesh.rotation[axis] = t * speed;
            if (axis !== 'x') {
                mesh.rotation.x += Math.sin(t * 0.2) * 0.002;
            }
        });

        // Камера
        camera.position.x += (mouse.x * 0.6 - camera.position.x) * 0.03;
        camera.position.y += (mouse.y * 0.5 - camera.position.y) * 0.03;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
    }

    animate();
})();