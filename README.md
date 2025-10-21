# 🛸Galaga Game (React + Vite)

작은 캔버스 슈팅 게임을 React + Vite로 리팩터링한 프로젝트입니다.
캔버스 렌더링은 유지하면서, 입력/루프/엔티티 로직을 커스텀 훅과 엔티티 클래스로 모듈화했습니다.

- Demo: https://galaga-game.vercel.app/

## ✨ 주요 기능 (Features)

- 캔버스 기반 렌더링: 배경/우주선/총알/적을 requestAnimationFrame으로 매 프레임 그리기

- 반응형 DPI 스케일링: devicePixelRatio에 맞춰 선명한 캔버스 표시

- 키보드 입력: ← → 이동, Space 발사

- 충돌 판정: AABB 방식(isRectOverlap)으로 탄환-적 충돌 처리

- 난이도 단계(Phase) 업

- 0–29.9초: Enemy(속도 3, 처치 +5점)

- 30–59.9초: Enemy2 등장(속도 6, 처치 +10점)

- 60초~: Enemy3 등장(속도 9, 처치 +20점)

- 게임 오버 & 재시작: 바닥에 닿은 적이 있으면 종료, 오버레이 UI에서 Restart

- 배경 블러 레이어: 캔버스는 선명, 뒤 배경만 부드럽게 블러 처리

## 🧰 기술 스택 (Tech Stack)

- Framework: React 18

- Build Tool: Vite

- Language: JavaScript (ES Modules)

- Canvas: HTML5 Canvas 2D Context

- State: React Hooks(useRef, useState, useEffect), 커스텀 훅(useSpaceShooter)

- 구조화: 엔티티 클래스(Bullet, Enemy, Enemy2, Enemy3) + 프레젠테이션 컴포넌트(GameCanvas, GameOver)

## 📁 프로젝트 구조 (Folder Structure)
<pre>
<code> 
src/
├─ App.jsx
├─ App.css
├─ main.jsx
├─ hooks/
│  └─ useSpaceShooter.js
├─ components/
│  ├─ GameCanvas.jsx
│  ├─ GameOver.jsx
│  └─ entities/
│     ├─ Bullet.js
│     └─ Enemy.js   // Enemy, Enemy2, Enemy3 클래스 포함
├─ images/
│  ├─ background.jpg
│  ├─ spaceship.png
│  ├─ bullet.png
│  ├─ enemy.png
│  ├─ enemy2.png
│  └─ enemy3.png
└─ lib/
   └─ utils.js      // createImage, isRectOverlap
</code>
</pre>

## 🚀 시작하기 (Getting Started)
1) 설치
```
npm install
```
2) 개발 서버
```
npm run dev
```

브라우저에서 안내된 로컬 주소로 접속하세요.

3) 프로덕션 빌드
```
npm run build
npm run preview
```
## 🎮 조작법 (Controls)

- ← / → : 좌우 이동

- Space : 총알 발사

- Restart : 게임 오버 오버레이의 Restart 버튼 클릭

## 🧠 게임 로직 개요 (Game Logic)

- 매 프레임:

  - 1. 입력에 따라 우주선 x 좌표 갱신 (경계 체크)

  - 2. 모든 탄환/적 update() 실행

  - 3. 탄환 ↔ 적 충돌 확인 → 적 제거 + 점수 가산

  - 4. 바닥에 닿은 적이 있으면 Game Over

- 적 스폰: 1초 간격 setInterval
  - 페이즈는 performance.now() 기반 생존 시간으로 결정

- 점수: e.scoreValue에 따라 +5/+10/+20

## 🖼️ UI / 렌더링

- GameCanvas: 캔버스 DOM만 담당(스타일 포함)

- GameOver: 게임오버 시 화면 중앙 오버레이(최종 점수 + 재시작 버튼)

- 배경 블러: .gamewrap::before 가상 요소에 filter: blur() 적용, 캔버스는 z-index로 위에 배치

## 📸 게임 플레이 화면

<table>
  <tr>
    <th style="text-align:center;">게임 화면</th>
    <th style="text-align:center;">게임 오버 화면</th>
  </tr>
  <tr>
    <td align="center">
      <div style="background-color:#f5f5f5; padding:10px; border-radius:12px; display:inline-block;">
        <img src="https://github.com/user-attachments/assets/3b9acd3f-b2cf-4880-b30a-7b63033139fa" width="250" style="border-radius:12px;" />
      </div>
    </td>
    <td align="center">
      <div style="background-color:#f5f5f5; padding:10px; border-radius:12px; display:inline-block;">
        <img src="https://github.com/user-attachments/assets/7c7ce584-9f6f-4d6e-b851-304bf636a52c" width="250" style="border-radius:12px;" />
      </div>
    </td>
  </tr>
</table>
