// REFLEACTION Portfolio - Main JavaScript

// Devlog Content Data
const devlogPosts = {
  1: {
    title: "프로젝트 시작",
    date: "2026.08.09",
    content: `
      <h4 class="serif font-bold text-lg mb-4">프로젝트 시작하게 된 계기</h4>
      <p class="mb-4">여우누이뎐 프로젝트는 오랫동안 구상해오던 아이디어를 실현하기 위해 시작되었습니다. 
      개인 프로젝트로서 게임 개발의 전체 과정을 경험하고, 포트폴리오로 활용하고자 했습니다.</p>
      
      <h4 class="serif font-bold text-lg mb-4">초기 기획 과정</h4>
      <p class="mb-4">처음에는 장르부터 정했습니다. 어드벤처 장르를 선택한 이유는 스토리텔링에 집중할 수 있고, 개인적으로 좋아하는 생존 시뮬레이션 장르를 병합하기로 했습니다. 구미호를 소재로 택한 이유는 한중일 공통 설화기반에 여러 감정적 서사를 녹이기 좋기 때문이었습니다.</p>
      
      <h4 class="serif font-bold text-lg mb-4">기술적 고민사항</h4>
      <p>어떤 엔진을 사용할지, 어떤 플랫폼을 타겟으로 할지 등 많은 고민이 있었습니다. 결국 가장 제게 익숙한 언리얼기반으로 선택하여 접근성을 높이고, 다양한 기술을 실험해볼 수 있도록 했습니다.</p>
    `
  },
  2: {
    title: "기술 스택 선정",
    date: "2026.08.11",
    content: `
      <h4 class="serif font-bold text-lg mb-4">고려한 기술 스택</h4>
      <p class="mb-4">프로젝트 시작 전 여러 기술 스택을 고려했습니다. 
      Unreal engine, Unity, Godot 등 다양한 옵션이 있었지만, 개발 접근성과 학습 곡선을 고려하여 언리얼 기반으로 결정했습니다.</p>
      
      <h4 class="serif font-bold text-lg mb-4">최종 선택과 이유</h4>
      <p class="mb-4">선택한 이유는 최근까지 가장 많이 사용한 엔진이기 때문에 빠른 개발 속도와 다양한 기술 적용의 용이성 때문입니다.</p>
      
      <h4 class="serif font-bold text-lg mb-4">예상되는 장단점</h4>
      <p>장점으로는 품질과 다양한 에셋, 개발편의성, 단점으로는 배포용량과 성능 최적화, 카툰랜더링의 제약에 더 많은 노력이 필요할 수 있다는 점이 있습니다. 하지만 1인 프로젝트의 규모에 맞게 적정한 수준으로 목표를 잡아 개발을 계획하고 있습니다.</p>
    `
  },
  3: {
    title: "캐릭터 디자인",
    date: "2024.02.01",
    content: `
      <h4 class="serif font-bold text-lg mb-4">초기 컨셉</h4>
      <p class="mb-4">주인공 여우 캐릭터의 초기 컨셉은 '호기심 많고 용감한 모험가'였습니다. 
      여러 스케치를 통해 다양한 표정과 포즈를 실험해보았습니다.</p>
      
      <h4 class="serif font-bold text-lg mb-4">디자인 과정</h4>
      <p class="mb-4">처음에는 너무 복잡한 디자인이었지만, 게임의 전체적인 톤과 맞추기 위해 
      단순화 과정을 거쳤습니다. 색상은 따뜻한 주황색 계열을 선택하여 친근한 느낌을 주었습니다.</p>
      
      <h4 class="serif font-bold text-lg mb-4">최종 디자인</h4>
      <p>최종적으로는 큰 눈과 expressive한 표정이 특징인 디자인으로 확정했습니다. 
      애니메이션에서도 다양한 감정을 표현할 수 있도록 디자인을 구성했습니다.</p>
    `
  },
  4: {
    title: "레벨 디자인",
    date: "2024.02.15",
    content: `
      <h4 class="serif font-bold text-lg mb-4">첫 번째 레벨의 목표</h4>
      <p class="mb-4">첫 번째 레벨은 게임의 기본 메커니즘을 소개하고, 플레이어가 세계관에 
      익숙해지도록 하는 것을 목표로 했습니다.</p>
      
      <h4 class="serif font-bold text-lg mb-4">레이아웃 구성</h4>
      <p class="mb-4">시작 지점에서 점진적으로 새로운 요소를 소개하는 방식으로 레이아웃을 구성했습니다. 
      퍼즐의 난이도도 천천히 증가하도록 설계했습니다.</p>
      
      <h4 class="serif font-bold text-lg mb-4">플레이어 경험 고려사항</h4>
      <p>길을 잃지 않도록 시각적 단서를 배치하고, 중요한 지점에는 안내를 추가했습니다. 
      또한 실패했을 때도 쉽게 다시 시도할 수 있도록 체크포인트를 설치했습니다.</p>
    `
  }
};

// DOM Elements
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelectorAll('.navlink');
const mobileNavLinks = document.querySelectorAll('.navlink');
const devlogCards = document.querySelectorAll('.devlog-card');
const devlogModal = document.getElementById('devlog-modal');
const modalClose = document.getElementById('modal-close');
const modalTitle = document.getElementById('modal-title');
const modalContent = document.getElementById('modal-content');

// Page Navigation Function
function go(pageName) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
  
  // Show target page
  const targetPage = document.getElementById(pageName);
  if (targetPage) {
    targetPage.classList.add('active');
  }
  
  // Update nav links
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-page') === pageName) {
      link.classList.add('active');
    }
  });
  
  mobileNavLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-page') === pageName) {
      link.classList.add('active');
    }
  });
  
  // Update URL hash
  window.location.hash = pageName;
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
  
  // Close mobile menu
  mobileMenu.classList.remove('show');
  
  // Re-trigger reveal animations
  setTimeout(() => {
    targetPage.querySelectorAll('.reveal').forEach(el => {
      el.classList.remove('in');
      setTimeout(() => el.classList.add('in'), 100);
    });
  }, 600);
}

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('show');
});

// Handle hash-based navigation on load
function handleInitialRoute() {
  const hash = window.location.hash.slice(1) || 'home';
  go(hash);
}

// Initial route handling
window.addEventListener('load', handleInitialRoute);
window.addEventListener('hashchange', () => {
  const hash = window.location.hash.slice(1) || 'home';
  go(hash);
});

// Add click handlers to nav links
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const pageName = link.getAttribute('data-page');
    go(pageName);
  });
});

mobileNavLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const pageName = link.getAttribute('data-page');
    go(pageName);
  });
});

// Devlog Modal Functions
function openModal(postId) {
  const post = devlogPosts[postId];
  if (!post) return;
  
  modalTitle.textContent = post.title;
  modalContent.innerHTML = post.content;
  
  devlogModal.classList.remove('hidden');
  devlogModal.classList.add('flex');
  
  // Trigger animation
  setTimeout(() => {
    devlogModal.classList.add('show');
  }, 10);
  
  // Prevent body scroll
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  devlogModal.classList.remove('show');
  
  setTimeout(() => {
    devlogModal.classList.add('hidden');
    devlogModal.classList.remove('flex');
  }, 300);
  
  // Restore body scroll
  document.body.style.overflow = '';
}

// Devlog Card Click Events
devlogCards.forEach(card => {
  card.addEventListener('click', () => {
    const postId = card.getAttribute('data-post');
    openModal(postId);
  });
});

// Modal Close Events
modalClose.addEventListener('click', closeModal);
devlogModal.addEventListener('click', (e) => {
  if (e.target === devlogModal) {
    closeModal();
  }
});

// Keyboard close for modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !devlogModal.classList.contains('hidden')) {
    closeModal();
  }
});

// Scroll Animation with Intersection Observer
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
    }
  });
}, observerOptions);

// Observe reveal elements
document.querySelectorAll('.reveal').forEach(element => {
  revealObserver.observe(element);
});

// Initialize first page reveals
setTimeout(() => {
  const firstPage = document.querySelector('.page.active');
  if (firstPage) {
    firstPage.querySelectorAll('.reveal').forEach(el => {
      el.classList.add('in');
    });
  }
}, 600);

console.log('REFLEACTION Portfolio initialized successfully!');