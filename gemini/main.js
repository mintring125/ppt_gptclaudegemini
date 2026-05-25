// ==========================================
// 5월 27일 더배움공동체 연수 발표자료 - main.js
// ==========================================

// --- DIAGNOSTIC STUDENTS DATA (SLIDE 4) ---
const studentsData = [
    { name: "김민준", score: 95, status: "도달 (우수)", wrongQuestions: [15], feedback: ["수학적 연산 처리 능력이 매우 뛰어나며 대부분의 개념을 완성도 높게 이해하고 있습니다.", "15번 문항은 문장제 계산 과정에서 다소 서두르다 생겨난 연산 기호 오독 실수로 판정됩니다."], niceText: "학업 수행 능력이 매우 우수하여 기초 학습 영역에서 완벽한 도달도를 보임. 수학 문장제 문항에서 문맥을 꼼꼼하게 읽는 훈련이 병행된다면 향후 심화 문제 해결 능력이 더욱 신장될 것으로 기대됨." },
    { name: "이서연", score: 85, status: "도달", wrongQuestions: [8, 12, 19], feedback: ["기독 지문을 파악하는 독해 능력이 좋으나, 추론 문제에서 약간의 오답을 보였습니다.", "가정 내에서 깊이 있는 독서 대화를 유도하고 차분하게 생각해보는 독후 활동이 도움을 줄 수 있습니다."], niceText: "기초 문해력이 잘 형성되어 있어 교과 지문 이해도가 준수함. 다만 정답 추론 과정에서 서두르는 면이 있으므로, 풀이 후 검토하는 습관을 형성하도록 격려함." },
    { name: "박우진", score: 55, status: "미도달", wrongQuestions: [3, 7, 9, 12, 15, 17, 18, 20], feedback: ["글자를 소리 내어 정확히 읽는 기초 해독 과정에 보충 지도가 필요한 상태입니다.", "지문이 길어지면 독해 주의력이 떨어지는 편이므로 하루 15분씩 가정에서 소리 내어 읽기를 권장합니다."], niceText: "읽기 및 쓰기 영역에서 긴 문장의 단어 해독에 다소 시간이 소요되는 모습임. 기초학력 향상을 위해 방과후 기초 다지기반에 성실하게 참여하고 있으며, 가정에서도 낱말 낭독 지도가 연계되기를 권장함." },
    { name: "최지아", score: 90, status: "도달", wrongQuestions: [5, 20], feedback: ["기본기가 매우 탄탄한 편이나 도형 개념 부분의 오답이 일부 발견되었습니다.", "입체도형 모형을 활용한 조작 놀이를 통해 도형 공간 지각력을 넓혀주는 방안이 좋습니다."], niceText: "학습 의욕이 높고 모든 영역에서 우수한 도달도를 보여줌. 수학 기하 영역의 기초 개념을 더 탄탄히 할 수 있도록 구체물을 활용한 기초 개념 확인 학습을 안내함." },
    { name: "정예준", score: 75, status: "도달", wrongQuestions: [4, 11, 14, 18, 20], feedback: ["계산 규칙을 응용하는 과정에서 개념 혼선이 보여 규칙 보충이 요구됩니다.", "곱셈구구와 덧셈/뺄셈 혼합 연산 구조의 기본 연산 카드 학습을 반복할 것을 추천합니다."], niceText: "교실 내 수업 참여는 원만하나 연산 규칙의 일부 개념 혼동이 있음. 계산 원리를 재점검하고 기초 연산 연습을 매일 일정 분량 지속하도록 조언하고 안내함." },
    { name: "강도현", score: 100, status: "도달 (만점)", wrongQuestions: [], feedback: ["기초학력 진단 전 문항을 정확히 해결한 최우수 학습 성취도 수준입니다.", "심화 문제 풀이 학습이나 독서 토론과 같은 흥미 자극 교육을 확대해도 좋습니다."], niceText: "모든 영역에서 기초 학력을 완벽하게 갖추고 있으며, 교과 연계 흥미가 대단히 높음. 자기주도적 심화 학습 태도가 잘 정착되도록 다채로운 심화 과제 해결 기회를 안내함." },
    { name: "윤소율", score: 60, status: "도달 (경계)", wrongQuestions: [2, 5, 8, 12, 16, 19, 20], feedback: ["정답 기준 커트라인에 아슬아슬하게 도달하여, 방심할 시 미도달 영역으로 전환될 위험이 있습니다.", "주차별 성취도 확인 테스트를 지속 실시하며 취약 단원을 계속 사후 지도할 필요가 있습니다."], niceText: "평가 전반에 걸쳐 기본 개념은 도달하였으나 집중도에 따른 성적 편차가 존재함. 지속적인 기초 성취 수준 관리가 필요하며, 매일 배운 개념을 스스로 말해보는 복습 지도를 제안함." },
    { name: "임지호", score: 45, status: "미도달", wrongQuestions: [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 20], feedback: ["한글 맞춤법 및 수 세기 등 2학년 성취 수준 요소의 결손이 다수 관찰됩니다.", "자존감이 상하지 않도록 칭찬과 소집단 개별 튜터링 지도를 제공하고 학습 결손을 집중 치료해야 합니다."], niceText: "기초 셈하기와 읽기 기초 기능에 대한 추가 학습 지도가 절실히 요구됨. 늘해랑 보충반에 배정되어 담임교사와 일대일 보강 학습을 성실히 수행 중이며 정서적 격려와 가정 학습 지원을 지속적으로 조언함." },
    { name: "한예은", score: 80, status: "도달", wrongQuestions: [6, 12, 18, 19], feedback: ["수학 연산은 매우 안정적이나 국어 쓰기 받아쓰기에서 받침 실수 오답이 있습니다.", "소리가 다르게 나는 낱말 맞춤법 카드 게임 등을 통한 가벼운 흥미 돋우기 지도를 권합니다."], niceText: "대인관계가 원만하며 평가 결과도 안정적임. 다만 맞춤법 받아쓰기 영역에서 헷갈리는 문항이 다소 관찰되어 교정 지도를 실시하였으며 일상 쓰기에서 정확성을 기하도록 장려함." },
    { name: "오지후", score: 70, status: "도달", wrongQuestions: [3, 9, 12, 15, 18], feedback: ["주어진 시간이 다소 부족해 뒷 문항들의 해결력이 일시적으로 저하되었습니다.", "타이머를 활용해 제한된 시간 동안 집중해서 문제를 푸는 시간 관리 학습이 요구됩니다."], niceText: "과제 해결 능력은 양호하나 시간 분배 조절이 어려워 오답률이 발생함. 모르는 문제는 건너뛰고 쉬운 문제부터 먼저 해결하는 시험 요령을 보완 학습을 통해 안내하고 격려함." },
    { name: "서하윤", score: 90, status: "도달", wrongQuestions: [7, 14], feedback: ["어휘력과 계산력 모두 고르게 도달 상태에 있습니다.", "고난도 수학 추론 문항이나 독창적인 창의 글쓰기 활동을 제안해 줄 것을 추천합니다."], niceText: "전 영역에서 골고루 도달하였으며, 수업 시간 동안 발표에 주도적임. 스스로 생각한 내용을 논리 정연하게 서술하는 문장 구성 연습에 더욱 정진하도록 지도 의견을 나눔." }
];

const studentNames = ["지훈", "민아", "태현", "소윤", "동현", "서연", "하은", "우진", "유진", "승우", "지민"];

// --- STATE MANAGEMENT ---
let currentSlide = 0;
const totalSlides = 6;
let scene, camera, renderer, controls;
let active3DGroup = null;
let raycaster, mouse;
let isTransitioning = false;

// 3D Object focus positions matching the transparent right column (Slide-Right)
// The target center is shifted positive-X to align visually with the slide card's right grid.
const cameraConfigs = [
    { pos: [2.0, 3.8, 8.5], target: [2.0, 0, 0] }, // Title Logo
    { pos: [1.8, 2.5, 5.0], target: [1.8, 0, 0] }, // Laptop
    { pos: [2.0, 4.0, 7.5], target: [2.0, -0.3, 0] }, // Excel Automation
    { pos: [1.6, 2.0, 6.0], target: [1.6, 0, 0] }, // Sociogram Network
    { pos: [2.0, 4.0, 6.2], target: [2.0, -1.0, 0] }, // Bar Chart
    { pos: [1.8, 1.5, 4.5], target: [1.8, 0, 0] }  // MediaPipe Hand tracker
];

// --- INIT APP ---
window.addEventListener('DOMContentLoaded', () => {
    initHTMLSlides();
    initThreeJS();
    switchSlide(0, true);
    animate();
});

// --- PPT SLIDE NAVIGATION & DOM CONTROLS ---
function initHTMLSlides() {
    const btnPrev = document.getElementById('hud-prev');
    const btnNext = document.getElementById('hud-next');
    const btnCloseModal = document.getElementById('btn-close-modal');
    const btnCopyNice = document.getElementById('btn-copy-nice');
    const dotsContainer = document.getElementById('hud-dots');

    // Create navigation dots
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.className = `hud-dot ${i === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => {
            if (!isTransitioning && currentSlide !== i) switchSlide(i);
        });
        dotsContainer.appendChild(dot);
    }

    // Prev/Next Click listeners
    btnPrev.addEventListener('click', () => {
        if (!isTransitioning && currentSlide > 0) switchSlide(currentSlide - 1);
    });
    btnNext.addEventListener('click', () => {
        if (!isTransitioning && currentSlide < totalSlides - 1) switchSlide(currentSlide + 1);
    });

    // Keyboard controls
    window.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            if (!isTransitioning && currentSlide < totalSlides - 1) {
                switchSlide(currentSlide + 1);
                e.preventDefault();
            }
        } else if (e.key === 'ArrowLeft') {
            if (!isTransitioning && currentSlide > 0) {
                switchSlide(currentSlide - 1);
                e.preventDefault();
            }
        }
    });

    // Mouse movement tracking for WebGL interactions
    window.addEventListener('mousemove', (e) => {
        mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    // Close Modal handler
    btnCloseModal.addEventListener('click', () => {
        document.getElementById('report-modal').classList.remove('active');
    });

    document.getElementById('report-modal').addEventListener('click', (e) => {
        if (e.target.id === 'report-modal') {
            document.getElementById('report-modal').classList.remove('active');
        }
    });

    // Copy NICE Text
    btnCopyNice.addEventListener('click', () => {
        const niceText = document.getElementById('modal-nice-text').innerText;
        navigator.clipboard.writeText(niceText).then(() => {
            btnCopyNice.innerHTML = `<i class="fa-solid fa-check"></i> 문구 복사 완료!`;
            btnCopyNice.style.background = 'var(--accent-teal)';
            btnCopyNice.style.color = '#0b2521';
            setTimeout(() => {
                btnCopyNice.innerHTML = `<i class="fa-solid fa-copy"></i> 문구 복사하기`;
                btnCopyNice.style.background = 'var(--accent-indigo)';
                btnCopyNice.style.color = 'white';
            }, 1800);
        });
    });

    // Slide 2 automation simulator button
    const btnRunAuto = document.getElementById('btn-run-automation');
    btnRunAuto.addEventListener('click', () => {
        if (currentSlide === 2) {
            triggerExcelAutomation();
        }
    });
}

// Global function to copy prompt text in Slide 4
window.copyPromptText = function() {
    const text = document.getElementById('prompt-text').innerText;
    navigator.clipboard.writeText(text).then(() => {
        const copyBtn = document.querySelector('.prompt-copy-btn');
        copyBtn.innerHTML = `<i class="fa-solid fa-check"></i> 복사 완료`;
        setTimeout(() => {
            copyBtn.innerHTML = `<i class="fa-solid fa-copy"></i> 복사`;
        }, 1500);
    });
};

// --- SLIDE SWITCH MANAGER ---
function switchSlide(index, immediate = false) {
    if (isTransitioning) return;
    isTransitioning = true;

    const prevIndex = currentSlide;
    currentSlide = index;

    // Update HUD indicator states
    document.getElementById('hud-prev').disabled = (currentSlide === 0);
    document.getElementById('hud-next').disabled = (currentSlide === totalSlides - 1);
    document.getElementById('hud-current').innerText = String(currentSlide + 1).padStart(2, '0');
    document.getElementById('deck-progress').style.width = `${((currentSlide + 1) / totalSlides) * 100}%`;

    // Dot indicators active class toggle
    const dots = document.querySelectorAll('.hud-dot');
    dots.forEach((dot, idx) => {
        if (idx === currentSlide) dot.classList.add('active');
        else dot.classList.remove('active');
    });

    // PPT CSS card layout transitions (Applying active, prev, next classes to slides)
    const cards = document.querySelectorAll('.slide-card');
    cards.forEach((card, idx) => {
        card.className = 'slide-card'; // Reset
        if (idx === currentSlide) {
            card.classList.add('active');
        } else if (idx < currentSlide) {
            card.classList.add('prev');
        } else {
            card.classList.add('next');
        }
    });

    // WebGL 3D scenes transition
    transition3DScene(prevIndex, currentSlide, immediate);

    setTimeout(() => {
        isTransitioning = false;
    }, 800); // Align with CSS transition time (0.8s)
}

// --- THREEJS INIT ---
function initThreeJS() {
    const canvas = document.getElementById('webgl-canvas');

    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf1f5f9, 0.04); // Bright light gray-blue fog

    camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 100);

    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.setClearColor(0xf1f5f9, 1.0); // Bright light clear color

    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 + 0.05;
    controls.minDistance = 2;
    controls.maxDistance = 25;

    // Shift target slightly right to match Slide-Right grid column layout
    controls.target.set(2.0, 0, 0);

    // Dynamic bright lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7); // Bright ambient light for light theme
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(5, 12, 8);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const ptLightIndigo = new THREE.PointLight(0x4f46e5, 1.8, 15);
    ptLightIndigo.position.set(2, 2, 2);
    scene.add(ptLightIndigo);

    const ptLightTeal = new THREE.PointLight(0x0d9488, 1.8, 15);
    ptLightTeal.position.set(3, -2, -2);
    scene.add(ptLightTeal);

    raycaster = new THREE.Raycaster();
    mouse = new THREE.Vector2();

    active3DGroup = new THREE.Group();
    scene.add(active3DGroup);

    window.addEventListener('resize', onWindowResize);
    canvas.addEventListener('click', handleWebGLClick);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// --- 3D SCENE TRANSITIONS ---
function transition3DScene(fromIndex, toIndex, immediate = false) {
    // Clear previous slide assets
    while(active3DGroup.children.length > 0) {
        active3DGroup.remove(active3DGroup.children[0]);
    }

    // Reset interaction helpers
    document.getElementById('graph-tooltip').style.display = 'none';
    document.body.style.cursor = 'default';

    // Build specific 3D assets matching slide content
    switch (toIndex) {
        case 0:
            createTitleShieldScene();
            break;
        case 1:
            createLaptopScene();
            break;
        case 2:
            createExcelAutomationScene();
            break;
        case 3:
            createSociogramScene();
            break;
        case 4:
            createDiagnosticsScene();
            break;
        case 5:
            createWebcamSkeletonScene();
            break;
    }

    // Camera interpolate logic
    const config = cameraConfigs[toIndex];
    let startPos = { x: camera.position.x, y: camera.position.y, z: camera.position.z };
    let endPos = { x: config.pos[0], y: config.pos[1], z: config.pos[2] };
    let endTarget = { x: config.target[0], y: config.target[1], z: config.target[2] };

    if (immediate) {
        camera.position.set(endPos.x, endPos.y, endPos.z);
        controls.target.set(endTarget.x, endTarget.y, endTarget.z);
        controls.update();
    } else {
        let progress = 0;
        const duration = 1000; // ms
        const startTime = performance.now();

        const animCamera = (now) => {
            const elapsed = now - startTime;
            progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3); // Cubic out

            camera.position.x = startPos.x + (endPos.x - startPos.x) * ease;
            camera.position.y = startPos.y + (endPos.y - startPos.y) * ease;
            camera.position.z = startPos.z + (endPos.z - startPos.z) * ease;

            // Target drift
            controls.target.x = controls.target.x + (endTarget.x - controls.target.x) * 0.1;
            controls.target.y = controls.target.y + (endTarget.y - controls.target.y) * 0.1;
            controls.target.z = controls.target.z + (endTarget.z - controls.target.z) * 0.1;
            
            controls.update();

            if (progress < 1) {
                requestAnimationFrame(animCamera);
            }
        };
        requestAnimationFrame(animCamera);
    }
}

// --- SLIDE 0: HOLOGRAM TITLE SHIELD (RELEVANT TO LEARNING & AI) ---
let titleShield, titleGear, titleBook;
function createTitleShieldScene() {
    const group = new THREE.Group();
    group.position.set(2.0, 0, 0); // Align with Slide-Right column
    active3DGroup.add(group);

    // Glowing Neon Ring
    const ringGeom = new THREE.TorusGeometry(2, 0.05, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x4f46e5, transparent: true, opacity: 0.3 });
    const outerRing = new THREE.Mesh(ringGeom, ringMat);
    group.add(outerRing);

    // Gears representing automation/engines
    const gearTorusGeom = new THREE.TorusGeometry(1.4, 0.06, 8, 48);
    const gearMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.2, metalness: 0.8 });
    titleGear = new THREE.Mesh(gearTorusGeom, gearMat);
    
    // Add gear teeth
    for (let i = 0; i < 12; i++) {
        const toothGeom = new THREE.BoxGeometry(0.18, 0.2, 0.1);
        const tooth = new THREE.Mesh(toothGeom, gearMat);
        const angle = (i / 12) * Math.PI * 2;
        tooth.position.set(Math.cos(angle) * 1.45, Math.sin(angle) * 1.45, 0);
        tooth.rotation.z = angle;
        titleGear.add(tooth);
    }
    group.add(titleGear);

    // 3D Book representing Education
    titleBook = new THREE.Group();
    
    // Cover
    const coverGeom = new THREE.BoxGeometry(1.2, 0.1, 0.8);
    const coverMat = new THREE.MeshStandardMaterial({ color: 0x4f46e5, roughness: 0.3 });
    const coverL = new THREE.Mesh(coverGeom, coverMat);
    coverL.position.set(-0.6, 0, 0);
    coverL.rotation.z = 0.25; // Open angle
    titleBook.add(coverL);

    const coverR = new THREE.Mesh(coverGeom, coverMat);
    coverR.position.set(0.6, 0, 0);
    coverR.rotation.z = -0.25; // Open angle
    titleBook.add(coverR);

    // White Pages
    const pagesGeom = new THREE.BoxGeometry(1.15, 0.08, 0.76);
    const pagesMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    const pagesL = new THREE.Mesh(pagesGeom, pagesMat);
    pagesL.position.copy(coverL.position);
    pagesL.position.y += 0.02;
    pagesL.rotation.copy(coverL.rotation);
    titleBook.add(pagesL);

    const pagesR = new THREE.Mesh(pagesGeom, pagesMat);
    pagesR.position.copy(coverR.position);
    pagesR.position.y += 0.02;
    pagesR.rotation.copy(coverR.rotation);
    titleBook.add(pagesR);

    titleBook.scale.set(0.7, 0.7, 0.7);
    titleBook.position.set(0, -0.1, 0.2);
    titleBook.rotation.x = Math.PI / 6;
    group.add(titleBook);
}

// --- SLIDE 1: LAPTOP & PHONE CHECK (RELEVANT TO DEVICE LOGIN PREP) ---
let laptopScreenMesh;
let isLaptopOpen = false;
function createLaptopScene() {
    const group = new THREE.Group();
    group.position.set(1.8, -0.4, 0);
    active3DGroup.add(group);

    // Keyboard Base
    const baseGeom = new THREE.BoxGeometry(2.2, 0.06, 1.5);
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.4 });
    const keyboardBase = new THREE.Mesh(baseGeom, baseMat);
    keyboardBase.receiveShadow = true;
    group.add(keyboardBase);

    // Keys grid representation
    const keysGeom = new THREE.PlaneGeometry(1.9, 1.1);
    const keysMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0 });
    const keys = new THREE.Mesh(keysGeom, keysMat);
    keys.rotation.x = -Math.PI / 2;
    keys.position.set(0, 0.035, 0.1);
    group.add(keys);

    // Screen Hinge container (to rotate from hinge)
    laptopScreenMesh = new THREE.Group();
    laptopScreenMesh.position.set(0, 0.03, -0.73);
    
    // Set screen state to closed initially
    laptopScreenMesh.rotation.x = 0; // 0 = Closed flat, Math.PI * 0.6 = Open
    group.add(laptopScreenMesh);

    // Outer Screen Lid
    const lidGeom = new THREE.BoxGeometry(2.2, 1.4, 0.05);
    lidGeom.translate(0, 0.7, -0.025); // Offset origin to bottom hinge edge
    const lidMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.3 });
    const screenLid = new THREE.Mesh(lidGeom, lidMat);
    screenLid.castShadow = true;
    laptopScreenMesh.add(screenLid);

    // Inner Glass Screen
    const screenGeom = new THREE.PlaneGeometry(2.1, 1.3);
    screenGeom.translate(0, 0.7, 0.005);
    
    // Draw Claude.ai screen mock on canvas texture (bright styled mockup)
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 320;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fcfbf7'; // Claude styled warm white
    ctx.fillRect(0, 0, 512, 320);
    
    ctx.fillStyle = '#d97706'; // Claude orange branding
    ctx.font = 'bold 36px monospace';
    ctx.fillText('Claude', 190, 110);
    
    ctx.fillStyle = '#475569';
    ctx.font = '20px sans-serif';
    ctx.fillText('더배움공동체 실습 계정 준비완료', 120, 170);
    
    ctx.fillStyle = '#4f46e5'; // Indigo login status
    ctx.fillRect(170, 210, 180, 42);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('로그인 인증 성공', 190, 236);

    const screenTexture = new THREE.CanvasTexture(canvas);
    const screenMat = new THREE.MeshBasicMaterial({ map: screenTexture });
    const innerScreen = new THREE.Mesh(screenGeom, screenMat);
    laptopScreenMesh.add(innerScreen);

    // Add interactive mobile phone model on the side
    const phoneGeom = new THREE.BoxGeometry(0.5, 0.05, 0.9);
    const phoneMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.2 });
    const phone = new THREE.Mesh(phoneGeom, phoneMat);
    phone.position.set(1.4, 0.02, 0.3);
    phone.rotation.y = -Math.PI / 12;
    group.add(phone);

    const phoneScreenGeom = new THREE.PlaneGeometry(0.44, 0.84);
    const phoneScreenMat = new THREE.MeshBasicMaterial({ color: 0x818cf8 });
    const phoneScreen = new THREE.Mesh(phoneScreenGeom, phoneScreenMat);
    phoneScreen.rotation.x = -Math.PI / 2;
    phoneScreen.position.set(1.4, 0.048, 0.3);
    phoneScreen.rotation.y = -Math.PI / 12;
    group.add(phoneScreen);

    // Add click interaction banner instructions
    createHintBanner("노트북 클릭: 마우스로 노트북 화면을 직접 클릭하여 닫고 열어 보세요!");

    isLaptopOpen = false;
    setTimeout(() => {
        isLaptopOpen = true;
    }, 500);
}

// --- SLIDE 2: DATABASE TO EXCEL DATA PIPELINE (RELEVANT TO EXCEL UTILITY FLOW) ---
let dbMesh, excelSheetMesh;
let activePackets = [];
let isAutomating = false;
let automatedRowsCount = 0;
let gridCellMeshes = [];

function createExcelAutomationScene() {
    const group = new THREE.Group();
    group.position.set(2.0, 0, 0);
    active3DGroup.add(group);

    // 1. 3D Database cylinder representing the input source (Student requests)
    const dbGeom = new THREE.CylinderGeometry(0.6, 0.6, 1.2, 32);
    const dbMat = new THREE.MeshStandardMaterial({ color: 0x818cf8, roughness: 0.3, metalness: 0.4 });
    dbMesh = new THREE.Mesh(dbGeom, dbMat);
    dbMesh.position.set(-1.6, 0, 0);
    dbMesh.castShadow = true;
    group.add(dbMesh);

    // Add server band indicators
    for (let i = 0; i < 3; i++) {
        const bandGeom = new THREE.TorusGeometry(0.62, 0.02, 8, 32);
        const bandMat = new THREE.MeshBasicMaterial({ color: 0x0d9488, transparent: true, opacity: 0.7 });
        const band = new THREE.Mesh(bandGeom, bandMat);
        band.position.set(-1.6, -0.4 + (i * 0.4), 0);
        band.rotation.x = Math.PI / 2;
        group.add(band);
    }

    // 2. 3D Excel sheet grid plane representing output destination
    excelSheetMesh = new THREE.Group();
    excelSheetMesh.position.set(1.6, -0.4, 0);
    excelSheetMesh.rotation.x = -Math.PI / 6;
    excelSheetMesh.rotation.y = -Math.PI / 12;
    group.add(excelSheetMesh);

    // Excel Base Card
    const sheetBaseGeom = new THREE.BoxGeometry(2.2, 0.05, 1.8);
    const sheetBaseMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });
    const base = new THREE.Mesh(sheetBaseGeom, sheetBaseMat);
    base.receiveShadow = true;
    excelSheetMesh.add(base);

    // Grid rows (Excel cell structure visualised in 3D)
    gridCellMeshes = [];
    const cellGeom = new THREE.BoxGeometry(0.3, 0.04, 0.22);
    const normalCellMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95 });
    
    // Draw cells grid
    for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
            const cell = new THREE.Mesh(cellGeom, normalCellMat.clone());
            // Align in columns and rows
            const posX = -0.75 + (c * 0.38);
            const posZ = -0.55 + (r * 0.28);
            cell.position.set(posX, 0.05, posZ);
            cell.userData = { row: r, col: c, active: false };
            excelSheetMesh.add(cell);
            gridCellMeshes.push(cell);
        }
    }

    // Excel Top header bar representing green layout
    const headerGeom = new THREE.BoxGeometry(2.2, 0.06, 0.22);
    const headerMat = new THREE.MeshBasicMaterial({ color: 0x16a34a }); // Excel green
    const header = new THREE.Mesh(headerGeom, headerMat);
    header.position.set(0, 0.05, -0.79);
    excelSheetMesh.add(header);

    // 3. Curved Pipeline
    const p1 = new THREE.Vector3(-1.6, 0.3, 0);
    const p2 = new THREE.Vector3(0, 1.5, 0.5);
    const p3 = new THREE.Vector3(1.6, 0.3, 0);
    const pipeCurve = new THREE.QuadraticBezierCurve3(p1, p2, p3);

    const pipeGeom = new THREE.TubeGeometry(pipeCurve, 20, 0.06, 8, false);
    const pipeMat = new THREE.MeshBasicMaterial({
        color: 0x0d9488,
        transparent: true,
        opacity: 0.25,
        wireframe: true
    });
    const pipe = new THREE.Mesh(pipeGeom, pipeMat);
    group.add(pipe);

    activePackets = [];
    isAutomating = false;
    automatedRowsCount = 0;

    const btn = document.getElementById('btn-run-automation');
    if (btn) {
        btn.innerHTML = `<i class="fa-solid fa-play"></i> 엑셀 자동화 시뮬레이션 가동`;
        btn.className = 'action-trigger-btn';
    }
}

// Trigger particle data packets movement on click
function triggerExcelAutomation() {
    if (isAutomating) return;
    isAutomating = true;

    // Reset Excel cells visual states
    gridCellMeshes.forEach(cell => {
        cell.material.color.setHex(0xffffff);
        cell.position.y = 0.05;
        cell.userData.active = false;
    });

    const btn = document.getElementById('btn-run-automation');
    if (btn) {
        btn.innerHTML = `<i class="fa-solid fa-sync fa-spin"></i> 데이터 수합 자동 입력 중...`;
        btn.className = 'action-trigger-btn running';
    }

    automatedRowsCount = 0;
    
    // Spawn 5 sequential data packets representing rows
    for (let rowIdx = 0; rowIdx < 5; rowIdx++) {
        setTimeout(() => {
            if (currentSlide !== 2) return; // Guard
            spawnDataPacket(rowIdx);
        }, rowIdx * 650);
    }
}

function spawnDataPacket(targetRowIndex) {
    const packetGeom = new THREE.SphereGeometry(0.12, 16, 16);
    const packetMat = new THREE.MeshBasicMaterial({ color: 0x0d9488, blending: THREE.AdditiveBlending });
    const packet = new THREE.Mesh(packetGeom, packetMat);
    
    active3DGroup.add(packet);
    activePackets.push({
        mesh: packet,
        progress: 0,
        targetRow: targetRowIndex
    });
}

// --- SLIDE 3: DETAILED STUDENT SOCIOGRAM (RELATIONAL VISUALS) ---
let sociogramNodes = [];
let sociogramLinks = [];
let hoveredNode = null;
function createSociogramScene() {
    const group = new THREE.Group();
    group.position.set(1.6, -0.4, 0); // Align with slide-right area
    active3DGroup.add(group);

    sociogramNodes = [];
    sociogramLinks = [];

    const positions = [
        new THREE.Vector3(0, 1.2, 0),        // 0: 지훈 (Hub node)
        new THREE.Vector3(-0.9, 0.4, 0.9),   // 1: 민아
        new THREE.Vector3(-1.0, 1.3, -0.8),  // 2: 태현
        new THREE.Vector3(1.2, 0.4, 1.0),    // 3: 소윤
        new THREE.Vector3(1.5, 1.1, -0.5),   // 4: 동현
        new THREE.Vector3(0.5, -0.6, 0.8),   // 5: 서연
        new THREE.Vector3(-1.6, 0.3, 0.2),   // 6: 하은
        new THREE.Vector3(-2.0, -1.2, -0.5), // 7: 우진 (Isolated node - colored Red)
        new THREE.Vector3(-0.5, -0.8, -1.2), // 8: 유진
        new THREE.Vector3(1.0, -1.0, -0.8),  // 9: 승우
        new THREE.Vector3(-0.4, 1.8, 0.7)    // 10: 지민
    ];

    const sphereGeom = new THREE.SphereGeometry(0.24, 32, 32);

    // Create labeled node spheres
    for (let i = 0; i < 11; i++) {
        const isIsolated = (i === 7);
        const isHub = (i === 0);
        
        const color = isIsolated ? 0xe11d48 : (isHub ? 0x4f46e5 : 0x0d9488);
        const mat = new THREE.MeshPhysicalMaterial({
            color: color,
            roughness: 0.15,
            metalness: 0.3,
            clearcoat: 1.0
        });

        const sphere = new THREE.Mesh(sphereGeom, mat);
        sphere.position.copy(positions[i]);
        sphere.name = `node-${i}`;
        sphere.userData = {
            studentIndex: i,
            name: studentNames[i],
            connections: i === 0 ? 5 : (i === 7 ? 0 : 2),
            isHub: isHub,
            isIsolated: isIsolated,
            originalPos: positions[i].clone()
        };

        group.add(sphere);
        sociogramNodes.push(sphere);

        // Add 3D text/plane indicator names on top of nodes (Dark slate color for light theme!)
        const canvas = document.createElement('canvas');
        canvas.width = 128;
        canvas.height = 48;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = 'rgba(0, 0, 0, 0)';
        ctx.fillRect(0, 0, 128, 48);
        ctx.fillStyle = '#0f172a'; // Slate-900 (Dark text for light background)
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(studentNames[i], 64, 32);

        const tex = new THREE.CanvasTexture(canvas);
        const spriteMat = new THREE.SpriteMaterial({ map: tex, transparent: true });
        const sprite = new THREE.Sprite(spriteMat);
        sprite.position.copy(positions[i]);
        sprite.position.y += 0.42; // Floating above node
        sprite.scale.set(0.8, 0.3, 1);
        group.add(sprite);
    }

    // Create linkage lines
    const links = [
        [0, 1], [0, 2], [0, 4], [0, 5], [0, 10], // Hub connects
        [1, 3], [1, 5],
        [2, 6], [2, 10],
        [3, 4], [3, 9],
        [5, 9],
        [6, 10],
        [8, 2], [8, 9]
    ];

    links.forEach(pair => {
        const start = positions[pair[0]];
        const end = positions[pair[1]];

        const path = new THREE.LineCurve3(start, end);
        const tubeGeom = new THREE.TubeGeometry(path, 12, 0.024, 6, false);
        const tubeMat = new THREE.MeshBasicMaterial({
            color: 0x4f46e5,
            transparent: true,
            opacity: 0.35,
            blending: THREE.AdditiveBlending
        });

        const line = new THREE.Mesh(tubeGeom, tubeMat);
        group.add(line);
        sociogramLinks.push(line);
    });

    createHintBanner("마우스 이동: 노드 위에 마우스를 올리면 교우관계 상세 정보를 확인하실 수 있습니다.");
}

// --- SLIDE 4: DIAGNOSTIC BAR CHART & REPORT BOX ---
let chartBars = [];
function createDiagnosticsScene() {
    const group = new THREE.Group();
    group.position.set(2.0, 0, 0);
    active3DGroup.add(group);

    chartBars = [];

    // Base classroom floor grid plane (Uses light grey grid)
    const grid = new THREE.GridHelper(6, 12, 0x4f46e5, 0xcbd5e1);
    grid.position.y = -1.2;
    group.add(grid);

    // Create 11 student diagnostic bars
    const barWidth = 0.35;
    const gap = 0.52;
    const startX = -((11 - 1) * gap) / 2;

    studentsData.forEach((student, index) => {
        const score = student.score;
        const barHeight = ((score - 40) / 60) * 2.2 + 0.3;

        const barGeom = new THREE.BoxGeometry(barWidth, barHeight, barWidth);
        
        let colorHex = 0x0d9488; // Teal (Passed)
        if (score < 60) colorHex = 0xe11d48; // Red (Below criteria)
        else if (score < 80) colorHex = 0x4f46e5; // Indigo ( 경계선 )

        const barMat = new THREE.MeshPhysicalMaterial({
            color: colorHex,
            roughness: 0.15,
            metalness: 0.2,
            transmission: 0.4,
            thickness: 0.4,
            transparent: true,
            opacity: 0.85
        });

        const bar = new THREE.Mesh(barGeom, barMat);
        
        const posX = startX + index * gap;
        const posY = -1.2 + barHeight / 2;
        bar.position.set(posX, posY, 0);
        bar.castShadow = true;
        bar.receiveShadow = true;
        
        bar.name = `bar-${index}`;
        bar.userData = {
            studentIndex: index,
            name: student.name,
            score: score,
            height: barHeight,
            originalY: posY
        };

        group.add(bar);
        chartBars.push(bar);

        // Add small name tags floating on top of bars (Dark slate text)
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 32;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = 'rgba(0,0,0,0)';
        ctx.fillRect(0,0,64,32);
        ctx.fillStyle = '#0f172a'; // Slate-900
        ctx.font = '16px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(student.name, 32, 20);

        const tex = new THREE.CanvasTexture(canvas);
        const sMat = new THREE.SpriteMaterial({ map: tex, transparent: true });
        const sprite = new THREE.Sprite(sMat);
        sprite.position.set(posX, posY + barHeight/2 + 0.25, 0);
        sprite.scale.set(0.5, 0.25, 1);
        group.add(sprite);
    });

    createHintBanner("기둥 클릭: 기둥을 클릭하시면 해당 학생의 기초학력 상세 분석 리포트가 팝업됩니다.");
}

// --- SLIDE 5: WEBCAM POSE SKELETON (MEDIAPIPE GESTURE SIMULATOR) ---
let webcamCone;
let skeletonJoints = [];
let skeletonLines = [];
function createWebcamSkeletonScene() {
    const group = new THREE.Group();
    group.position.set(1.8, -0.5, 0);
    active3DGroup.add(group);

    // 1. Webcam model
    const tripod = new THREE.Group();
    tripod.position.set(0, -0.6, 0);
    
    const legMat = new THREE.LineBasicMaterial({ color: 0x475569 }); // Slate tripod legs
    for (let i = 0; i < 3; i++) {
        const angle = (i / 3) * Math.PI * 2;
        const legGeom = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(0, 1.2, 0),
            new THREE.Vector3(Math.cos(angle) * 0.4, 0, Math.sin(angle) * 0.4)
        ]);
        const leg = new THREE.Line(legGeom, legMat);
        tripod.add(leg);
    }
    
    const camGeom = new THREE.BoxGeometry(0.3, 0.2, 0.4);
    const camMat = new THREE.MeshStandardMaterial({ color: 0x334155 });
    const camBody = new THREE.Mesh(camGeom, camMat);
    camBody.position.set(0, 1.3, 0);
    tripod.add(camBody);

    const lensGeom = new THREE.CylinderGeometry(0.08, 0.08, 0.15, 16);
    const lensMat = new THREE.MeshStandardMaterial({ color: 0x0f172a });
    const lens = new THREE.Mesh(lensGeom, lensMat);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(0, 1.3, 0.2);
    tripod.add(lens);

    group.add(tripod);

    // 2. Translucent Volumetric scan beam cone (Slightly lighter opacity for light theme)
    const coneGeom = new THREE.ConeGeometry(1.6, 3.5, 32, 1, true);
    const coneMat = new THREE.MeshBasicMaterial({
        color: 0x0d9488,
        transparent: true,
        opacity: 0.08,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide
    });
    webcamCone = new THREE.Mesh(coneGeom, coneMat);
    webcamCone.rotation.x = Math.PI / 2;
    webcamCone.position.set(0, 0.7, 1.85);
    group.add(webcamCone);

    // 3. Hand Skeleton
    skeletonJoints = [];
    skeletonLines = [];
    
    const jointSphereGeom = new THREE.SphereGeometry(0.08, 16, 16);
    const jointMat = new THREE.MeshBasicMaterial({ color: 0x0d9488 });

    const baseJointPositions = [
        new THREE.Vector3(0, -0.6, 2.5), // Wrist (0)
        // Thumb (1-4)
        new THREE.Vector3(-0.4, -0.4, 2.5), new THREE.Vector3(-0.7, -0.2, 2.4), new THREE.Vector3(-0.9, -0.1, 2.3), new THREE.Vector3(-1.0, 0, 2.2),
        // Index (5-8)
        new THREE.Vector3(-0.35, 0.2, 2.5), new THREE.Vector3(-0.45, 0.6, 2.4), new THREE.Vector3(-0.55, 0.9, 2.3), new THREE.Vector3(-0.6, 1.1, 2.2),
        // Middle (9-12)
        new THREE.Vector3(-0.05, 0.3, 2.5), new THREE.Vector3(-0.05, 0.8, 2.4), new THREE.Vector3(-0.05, 1.2, 2.3), new THREE.Vector3(-0.05, 1.5, 2.2),
        // Ring (13-16)
        new THREE.Vector3(0.25, 0.2, 2.5), new THREE.Vector3(0.35, 0.7, 2.4), new THREE.Vector3(0.42, 1.0, 2.3), new THREE.Vector3(0.48, 1.3, 2.2),
        // Pinky (17-20)
        new THREE.Vector3(0.5, -0.1, 2.5), new THREE.Vector3(0.7, 0.2, 2.4), new THREE.Vector3(0.8, 0.5, 2.3), new THREE.Vector3(0.9, 0.7, 2.2)
    ];

    baseJointPositions.forEach((pos, idx) => {
        const joint = new THREE.Mesh(jointSphereGeom, jointMat);
        joint.position.copy(pos);
        joint.name = `joint-${idx}`;
        joint.userData = {
            index: idx,
            basePos: pos.clone()
        };
        group.add(joint);
        skeletonJoints.push(joint);
    });

    const bones = [
        [0, 1], [1, 2], [2, 3], [3, 4],
        [0, 5], [5, 6], [6, 7], [7, 8],
        [0, 9], [9, 10], [10, 11], [11, 12],
        [0, 13], [13, 14], [14, 15], [15, 16],
        [0, 17], [17, 18], [18, 19], [19, 20],
        [5, 9], [9, 13], [13, 17]
    ];

    bones.forEach(pair => {
        const start = baseJointPositions[pair[0]];
        const end = baseJointPositions[pair[1]];

        const boneGeom = new THREE.BufferGeometry().setFromPoints([start, end]);
        const boneMat = new THREE.LineBasicMaterial({
            color: 0x4f46e5,
            linewidth: 2,
            transparent: true,
            opacity: 0.65
        });
        const line = new THREE.Line(boneGeom, boneMat);
        line.userData = { from: pair[0], to: pair[1] };
        group.add(line);
        skeletonLines.push(line);
    });

    createHintBanner("마우스 이동: 웹캠 조작 빔 범위 내에서 마우스를 흔들면 실시간 21개 관절 트래킹 시연이 작동합니다.");
}

// Compute projected mouse coordinates specifically at the webcam scanning Z-depth
function getProjectedMouse3D() {
    const vec = new THREE.Vector3(mouse.x, mouse.y, 0.5);
    vec.unproject(camera);
    vec.sub(camera.position).normalize();
    
    const distance = (2.4 - camera.position.z) / vec.z;
    const target = camera.position.clone().add(vec.multiplyScalar(distance));
    return target;
}

// Draw hint text overlay on canvas
function createHintBanner(text) {
    const oldHint = document.querySelector('.canvas-hint');
    if (oldHint) oldHint.remove();

    const hint = document.createElement('div');
    hint.className = 'canvas-hint';
    hint.innerHTML = `<i class="fa-solid fa-circle-info" style="color: var(--accent-indigo)"></i> <span>${text}</span>`;
    document.body.appendChild(hint);
}

// --- CLICK INTERACT FOR 3D PPT OBJECTS ---
function handleWebGLClick(e) {
    raycaster.setFromCamera(mouse, camera);

    if (currentSlide === 1 && laptopScreenMesh) {
        const lidMesh = laptopScreenMesh.children[0];
        const intersects = raycaster.intersectObject(lidMesh);
        if (intersects.length > 0) {
            isLaptopOpen = !isLaptopOpen;
            const clickPos = intersects[0].point;
            spawnClickSparkles(clickPos, 0x0d9488);
        }
    }
    else if (currentSlide === 4 && chartBars.length > 0) {
        const intersects = raycaster.intersectObjects(chartBars);
        if (intersects.length > 0) {
            const bar = intersects[0].object;
            const studentIdx = bar.userData.studentIndex;

            bar.position.y += 0.3;
            setTimeout(() => {
                bar.position.y = bar.userData.originalY;
            }, 150);

            openStudentDetailModal(studentIdx);
        }
    }
}

// Trigger detailed student analysis modal card
function openStudentDetailModal(idx) {
    const student = studentsData[idx];
    
    document.getElementById('modal-student-name').innerText = `${student.name} 학생 진단 평가 리포트`;
    
    const scoreVal = document.getElementById('modal-student-score');
    scoreVal.innerText = `${student.score} / 100`;
    scoreVal.className = 'metric-val';
    if (student.score < 60) scoreVal.classList.add('score-low');
    else if (student.score < 80) scoreVal.classList.add('score-medium');
    else scoreVal.classList.add('score-high');

    const statusVal = document.getElementById('modal-student-status');
    statusVal.innerText = student.score >= 60 ? '도달 (기준점수: 60점)' : '미도달 (기준점수: 60점)';
    statusVal.className = 'metric-val';
    if (student.score >= 60) statusVal.classList.add('status-pass');
    else statusVal.classList.add('status-fail');

    // 20-Question grids
    const grid = document.getElementById('modal-question-grid');
    grid.innerHTML = '';
    for (let q = 1; q <= 20; q++) {
        const isWrong = student.wrongQuestions.includes(q);
        const qBox = document.createElement('div');
        qBox.className = `q-box ${isWrong ? 'wrong' : 'correct'}`;
        qBox.innerHTML = `
            <span class="q-num">Q${q}</span>
            <span class="q-status">${isWrong ? '✕' : '◯'}</span>
        `;
        grid.appendChild(qBox);
    }

    // Recommendation list
    const feedbackList = document.getElementById('modal-feedback-list');
    feedbackList.innerHTML = '';
    student.feedback.forEach(item => {
        const li = document.createElement('li');
        li.innerText = item;
        feedbackList.appendChild(li);
    });

    // NICE text
    document.getElementById('modal-nice-text').innerText = student.niceText;

    // Open modal card
    document.getElementById('report-modal').classList.add('active');
}

// Sparkle physics list
let sparklesPool = [];
function spawnClickSparkles(pos, colorHex) {
    const pCount = 30;
    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array(pCount * 3);
    const velocities = [];

    for (let i = 0; i < pCount; i++) {
        positions[i * 3] = pos.x;
        positions[i * 3 + 1] = pos.y;
        positions[i * 3 + 2] = pos.z;

        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        const speed = Math.random() * 0.1 + 0.04;

        velocities.push({
            x: Math.cos(theta) * Math.sin(phi) * speed,
            y: Math.sin(theta) * Math.sin(phi) * speed,
            z: Math.cos(phi) * speed
        });
    }

    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
        size: 0.1,
        color: colorHex,
        transparent: true,
        opacity: 1.0,
        blending: THREE.AdditiveBlending
    });

    const mesh = new THREE.Points(geom, mat);
    scene.add(mesh);
    sparklesPool.push({ mesh, velocities, lifespan: 1.0 });
}

// --- MAIN ANIMATION/RENDER LOOP ---
let lastTime = 0;
function animate(time = 0) {
    requestAnimationFrame(animate);

    const deltaTime = time - lastTime;
    lastTime = time;

    // 1. Scene-specific 3D active interactions
    if (currentSlide === 0) {
        if (titleGear) {
            titleGear.rotation.z += 0.005;
        }
        if (titleBook) {
            titleBook.rotation.y = Math.sin(time * 0.001) * 0.15;
            titleBook.position.y = -0.1 + Math.sin(time * 0.002) * 0.05;
        }
    }
    else if (currentSlide === 1 && laptopScreenMesh) {
        const targetAngle = isLaptopOpen ? Math.PI * 0.58 : 0.0;
        laptopScreenMesh.rotation.x += (targetAngle - laptopScreenMesh.rotation.x) * 0.08;
    }
    else if (currentSlide === 2) {
        if (dbMesh) {
            dbMesh.rotation.y += 0.008;
        }

        for (let i = activePackets.length - 1; i >= 0; i--) {
            const p = activePackets[i];
            p.progress += 0.022;

            if (p.progress >= 1.0) {
                active3DGroup.remove(p.mesh);
                
                const targetRow = p.targetRow;
                gridCellMeshes.forEach(cell => {
                    if (cell.userData.row === targetRow) {
                        cell.material.color.setHex(0x16a34a);
                        cell.position.y = 0.095;
                        cell.userData.active = true;
                    }
                });

                automatedRowsCount++;
                activePackets.splice(i, 1);

                if (automatedRowsCount === 5) {
                    isAutomating = false;
                    const btn = document.getElementById('btn-run-automation');
                    if (btn) {
                        btn.innerHTML = `<i class="fa-solid fa-check"></i> 자동 수합 입력 완료!`;
                        btn.className = 'action-trigger-btn';
                        setTimeout(() => {
                            btn.innerHTML = `<i class="fa-solid fa-play"></i> 엑셀 자동화 시뮬레이션 가동`;
                        }, 2500);
                    }
                }
            } else {
                const pCurveX1 = new THREE.Vector3(-1.6, 0.3, 0);
                const pCurveX2 = new THREE.Vector3(0, 1.5, 0.5);
                const pCurveX3 = new THREE.Vector3(1.6, 0.3, 0);
                const curve = new THREE.QuadraticBezierCurve3(pCurveX1, pCurveX2, pCurveX3);
                
                const currentPos = curve.getPointAt(p.progress);
                p.mesh.position.copy(currentPos);
            }
        }
    }
    else if (currentSlide === 3 && sociogramNodes.length > 0) {
        sociogramNodes.forEach(node => {
            const indexFactor = node.userData.studentIndex;
            const sizePulse = 1.0 + Math.sin(time * 0.0028 + indexFactor) * 0.05;
            node.scale.set(sizePulse, sizePulse, sizePulse);
        });

        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(sociogramNodes);
        const tooltip = document.getElementById('graph-tooltip');

        if (intersects.length > 0) {
            const node = intersects[0].object;
            if (hoveredNode !== node) {
                if (hoveredNode) hoveredNode.material.emissive.setHex(0x000000);
                hoveredNode = node;
                hoveredNode.material.emissive.setHex(0x334155);
            }

            tooltip.style.display = 'block';
            tooltip.style.left = `${(mouse.x + 1) * window.innerWidth / 2 + 15}px`;
            tooltip.style.top = `${(-mouse.y + 1) * window.innerHeight / 2 - 40}px`;
            
            let statusText = `수합 연결선: ${node.userData.connections}개`;
            if (node.userData.isIsolated) {
                statusText += `<br/><span style="color: var(--accent-coral);">⚠️ 고립 학생 (관계성 밀착 지도 요망)</span>`;
            } else if (node.userData.isHub) {
                statusText += `<br/><span style="color: var(--accent-indigo);">⭐ 핵심 인싸 허브 학생</span>`;
            }

            tooltip.innerHTML = `
                <strong>${node.userData.name} 학생 (3학년)</strong><br/>
                ${statusText}
            `;
            document.body.style.cursor = 'pointer';
        } else {
            if (hoveredNode) {
                hoveredNode.material.emissive.setHex(0x000000);
                hoveredNode = null;
            }
            tooltip.style.display = 'none';
            document.body.style.cursor = 'default';
        }
    }
    else if (currentSlide === 4 && chartBars.length > 0) {
        chartBars.forEach(bar => {
            bar.rotation.y += 0.005;
        });

        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(chartBars);
        if (intersects.length > 0) {
            document.body.style.cursor = 'pointer';
            const bar = intersects[0].object;
            bar.scale.set(1.15, 1.05, 1.15);
        } else {
            document.body.style.cursor = 'default';
            chartBars.forEach(bar => bar.scale.set(1, 1, 1));
        }
    }
    else if (currentSlide === 5 && skeletonJoints.length > 0) {
        if (webcamCone) {
            webcamCone.rotation.z += 0.01;
        }

        const rawMouseTarget = getProjectedMouse3D();
        const localWristTarget = rawMouseTarget.clone();
        localWristTarget.x -= 1.8;
        localWristTarget.y += 0.4;
        localWristTarget.z = Math.min(Math.max(localWristTarget.z, 1.8), 3.0);

        const wrist = skeletonJoints[0];
        wrist.position.x += (localWristTarget.x - wrist.position.x) * 0.12;
        wrist.position.y += (localWristTarget.y - wrist.position.y) * 0.12;
        wrist.position.z += (localWristTarget.z - wrist.position.z) * 0.12;

        skeletonJoints.forEach((joint, idx) => {
            if (idx === 0) return;
            const originalOffset = joint.userData.basePos.clone().sub(skeletonJoints[0].userData.basePos);
            const flex = Math.sin(time * 0.004 + idx) * 0.09;
            originalOffset.y += flex;
            originalOffset.x += Math.cos(time * 0.002 + idx) * 0.06;

            const desiredPos = wrist.position.clone().add(originalOffset);
            joint.position.x += (desiredPos.x - joint.position.x) * 0.15;
            joint.position.y += (desiredPos.y - joint.position.y) * 0.15;
            joint.position.z += (desiredPos.z - joint.position.z) * 0.15;
        });

        skeletonLines.forEach(line => {
            const p1 = line.userData.from;
            const p2 = line.userData.to;
            const pointsArray = line.geometry.attributes.position.array;

            pointsArray[0] = skeletonJoints[p1].position.x;
            pointsArray[1] = skeletonJoints[p1].position.y;
            pointsArray[2] = skeletonJoints[p1].position.z;

            pointsArray[3] = skeletonJoints[p2].position.x;
            pointsArray[4] = skeletonJoints[p2].position.y;
            pointsArray[5] = skeletonJoints[p2].position.z;

            line.geometry.attributes.position.needsUpdate = true;
        });
    }

    for (let i = sparklesPool.length - 1; i >= 0; i--) {
        const s = sparklesPool[i];
        const positions = s.mesh.geometry.attributes.position.array;
        const velocities = s.velocities;

        for (let j = 0; j < velocities.length; j++) {
            positions[j * 3] += velocities[j].x;
            positions[j * 3 + 1] += velocities[j].y;
            positions[j * 3 + 2] += velocities[j].z;
        }

        s.mesh.geometry.attributes.position.needsUpdate = true;
        s.lifespan -= 0.025;
        s.mesh.material.opacity = s.lifespan;

        if (s.lifespan <= 0) {
            scene.remove(s.mesh);
            sparklesPool.splice(i, 1);
        }
    }

    controls.update();
    renderer.render(scene, camera);
}
