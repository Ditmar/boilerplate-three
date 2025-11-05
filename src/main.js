import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

class ThreeJSApp {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.sphere = null;
        this.lights = [];

        this.init();
        this.createLights();
        this.createSphere();
        this.setupControls();
        this.animate();
        this.handleResize();
    }

    init() {
        // Crear la escena
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x0a0a1a);

        // Crear la cámara
        this.camera = new THREE.PerspectiveCamera(
            75, // Field of view
            window.innerWidth / window.innerHeight, // Aspect ratio
            0.1, // Near clipping plane
            1000 // Far clipping plane
        );
        this.camera.position.set(5, 5, 5);

        // Crear el renderer
        this.renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        document.body.appendChild(this.renderer.domElement);
    }

    createLights() {
        // Luz ambiental
        const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
        this.scene.add(ambientLight);

        // Luz direccional principal
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        directionalLight.position.set(10, 10, 5);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        this.scene.add(directionalLight);

        // Luz de punto colorida
        const pointLight1 = new THREE.PointLight(0xff6b6b, 0.8, 100);
        pointLight1.position.set(-5, 3, -5);
        this.scene.add(pointLight1);

        const pointLight2 = new THREE.PointLight(0x4ecdc4, 0.8, 100);
        pointLight2.position.set(5, -3, 5);
        this.scene.add(pointLight2);

        this.lights = [ambientLight, directionalLight, pointLight1, pointLight2];
    }

    createSphere() {
        // Geometría de la esfera
        const geometry = new THREE.SphereGeometry(2, 64, 64);

        // Material con propiedades físicas realistas
        const material = new THREE.MeshStandardMaterial({
            color: 0x4fc3f7,
            metalness: 0.3,
            roughness: 0.1,
            envMapIntensity: 1.0
        });

        // Crear la esfera
        this.sphere = new THREE.Mesh(geometry, material);
        this.sphere.castShadow = true;
        this.sphere.receiveShadow = true;
        this.scene.add(this.sphere);

        // Agregar un plano para recibir sombras
        const planeGeometry = new THREE.PlaneGeometry(20, 20);
        const planeMaterial = new THREE.MeshStandardMaterial({
            color: 0x333333,
            transparent: true,
            opacity: 0.5
        });
        const plane = new THREE.Mesh(planeGeometry, planeMaterial);
        plane.rotation.x = -Math.PI / 2;
        plane.position.y = -3;
        plane.receiveShadow = true;
        this.scene.add(plane);

        // Agregar partículas de fondo
        this.createParticles();
    }

    createParticles() {
        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = 1000;
        const positions = new Float32Array(particlesCount * 3);

        for (let i = 0; i < particlesCount * 3; i++) {
            positions[i] = (Math.random() - 0.5) * 50;
        }

        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const particlesMaterial = new THREE.PointsMaterial({
            color: 0xffffff,
            size: 0.1,
            transparent: true,
            opacity: 0.6
        });

        const particles = new THREE.Points(particlesGeometry, particlesMaterial);
        this.scene.add(particles);
    }

    setupControls() {
        // Configurar los controles de órbita
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);

        // Configuraciones de los controles
        this.controls.enableDamping = true; // Suaviza el movimiento
        this.controls.dampingFactor = 0.05;
        this.controls.enableZoom = true;
        this.controls.enableRotate = true;
        this.controls.enablePan = true;

        // Límites de zoom
        this.controls.minDistance = 3;
        this.controls.maxDistance = 20;

        // Límites de rotación vertical
        this.controls.maxPolarAngle = Math.PI;
        this.controls.minPolarAngle = 0;

        // Velocidad de rotación
        this.controls.rotateSpeed = 0.5;
        this.controls.zoomSpeed = 1.2;
        this.controls.panSpeed = 0.8;

        // Target (punto al que mira la cámara)
        this.controls.target.set(0, 0, 0);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        if (this.sphere) {
            this.sphere.rotation.y += 0.01;
            this.sphere.rotation.x += 0.005;
            this.sphere.position.y = Math.sin(Date.now() * 0.001) * 0.5;
        }

        // Animar las luces de punto
        if (this.lights.length > 2) {
            const time = Date.now() * 0.001;
            this.lights[2].position.x = Math.sin(time) * 8;
            this.lights[2].position.z = Math.cos(time) * 8;

            this.lights[3].position.x = Math.sin(time + Math.PI) * 6;
            this.lights[3].position.z = Math.cos(time + Math.PI) * 6;
        }
        this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }

    handleResize() {
        window.addEventListener('resize', () => {
            // Actualizar tamaños
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }
}

// Inicializar la aplicación cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', () => {
    new ThreeJSApp();
});

// Agregar algunos eventos adicionales para mejorar la experiencia
window.addEventListener('load', () => {
    console.log('🎉 Three.js App cargada correctamente!');
    console.log('📱 Usa el ratón para interactuar con la escena');
});