# Frostbreak II · 빙하의 균열 08

[브라우저에서 실행](https://ddoogg12.github.io/frostbreak/v2/)

15초 전장 비행 또는 쿠잔과 아카이누의 기술 시연을 선택할 수 있다. 기술 시연 중 위쪽 버튼을 누르면 각 기술로 이동한다. 대분화에서 힘을 모으는 장면은 0~1.6초, 빙하 타격은 약 2.04초, 파편 사이를 통과하는 구간은 2.3~5초다.

## 구조

- `index.html`은 네트워크 의존성이 없는 단일 실행 파일이다. 모바일에서는 첫 다운로드에 시간이 걸릴 수 있다.
- `src/`에는 Three.js의 바다와 항구 렌더링 모듈이 있다.
- `assets/`에는 쿠잔과 빙결 효과, 오디오 데이터가 있다.
- `tension/app.js`가 재생 시간과 모드를 관리한다. `actors.js`는 GLB와 공격 애니메이션, 붉은 번개를 제어한다.
- `tension/inferno.js`가 아카이누 기술 세 가지와 시점을 제어한다. `eruption.js`가 V1의 Blender Bullet 캐시 `glacier55.json`을 재생한다. 강체 584개, 분리 이벤트 319건을 담고 있다. 작은 부스러기와 조각 축소는 후처리다.
- `tension/Caldera.glb`는 24개 본과 표정, 옷 및 근육 변형용 셰이프 키 5개를 가진 아카이누 모델이다. `forge.py`, `portrait.py`, `anatomy.py`는 Blender 제작 과정의 소스다. 원본 V83 작업 파일과 대용량 시뮬레이션 캐시는 포함하지 않았다. 웹 빌드에는 내보낸 모델과 압축 데이터만 사용한다.

## 빌드

Node.js 22 이상에서 이 디렉터리로 이동해 실행한다.

```sh
npm install
npm run build
```

생성된 index.html을 브라우저에서 연다. 개발 중에는 원본 모듈을 편집한 뒤 다시 빌드한다. 재생 시 WebGL과 DecompressionStream을 지원하는 브라우저가 필요하다.
