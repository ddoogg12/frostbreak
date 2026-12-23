# Frostbreak · 삼중 해전

**[Frostbreak II · 빙하의 균열 19 실행](https://ddoogg12.github.io/frostbreak/v2/)** · [V2 소스와 빌드 방법](v2/)

## Frostbreak V1

브라우저에서 즐기는 3D 해상 전투 어트랙션과 8인 제트 바이크 레이싱 게임입니다. 어트랙션 모드에서는 시점이 수면과 군함 사이를 오가며 전투에 휘말립니다. 레이스에서는 플레이어가 직접 조종해 NPC 7명과 경쟁합니다.

**[게임 실행](https://ddoogg12.github.io/frostbreak/?v=161)** · **[소스 코드](_project/src/)** · **[빌드 도구](_project/tools/)** · **[블렌더 군중 모델 생성 코드](_project/blender/crew.py)**

> **코드 리뷰를 시작한다면** [메인 프레임 루프](_project/src/core/draw.js) → [검은수염 타임라인](_project/src/abyss/timeline.js) → [기술과 카메라](_project/src/abyss/powers.js) 순서로 읽어 보세요. 게임 메뉴에서 **검은수염 · 블랙홀**을 선택하면 이 부분만 바로 재생할 수 있습니다.

## 실행과 조작

| 메뉴 | 동작 |
| --- | --- |
| 어트랙션 모드 | 약 5분 동안 자동 비행합니다. 일반 모니터에서도 조작 없이 볼 수 있습니다. |
| 전체 레이스 | 4.2 km 코스입니다. 좌우 방향키 또는 A·D로 조향하고 Shift 또는 스페이스로 부스트를 사용합니다. |
| 빙결 해협 | 1.8 km 단축 코스입니다. |
| 공통 | P로 일시정지 및 재개, 화면의 소리 버튼으로 음소거합니다. 모바일에서는 화면 버튼을 사용합니다. |

## 로컬에서 소스 실행하기

Node.js 22 이상과 npm을 권장합니다. 빌드는 Node.js 내장 모듈만 사용합니다. 별도 패키지 설치나 API 키가 필요하지 않습니다. 기존 배포 기록이 커서 최신 커밋만 받는 예시입니다.

```sh
git clone --depth 1 https://github.com/ddoogg12/frostbreak.git
cd frostbreak/_project
npm test
npm start
```

[http://127.0.0.1:8080/](http://127.0.0.1:8080/)로 접속합니다. `npm test`는 게임을 빌드하고 스크립트 문법, 파일 해시, 압축 해제와 데이터 위치를 검사합니다. 서버를 종료하려면 Ctrl+C를 누릅니다.

- 코드를 수정한 후에는 같은 폴더에서 `npm run build`를 다시 실행하고 브라우저를 새로고침합니다.
- 단일 파일은 `npm run offline`으로 만듭니다. 생성된 `_project/Frostbreak.html`을 브라우저로 직접 열 수 있습니다.
- 웹 빌드인 `dist/index.html`은 추가 파일을 요청하므로 로컬 서버로 열어야 합니다.

## 기술 사양 · V161

| 영역 | 구현 |
| --- | --- |
| 런타임 | JavaScript, HTML, CSS. 게임 서버 없이 정적 파일로 실행 |
| 렌더링 | Three.js r160, WebGL, GLSL 셰이더, 인스턴싱, 카메라 거리에 따른 군중 모델 전환 |
| 물리 | Cannon 계열 강체 및 관절 제약, 미리 계산한 래그돌 재생, 시간 기반 파편 궤적 |
| 캐릭터 | Blender Python으로 군중 모델과 표정 변형 제작, 런타임에서 관절 행렬과 셰이더로 변형 |
| 음향 | Web Audio API, HTML 오디오, 대사 시점에 맞춘 애니메이션과 공간 효과음 |
| 로딩 | 해시 기반 파일 이름, gzip, Web Worker, DecompressionStream, 후반부 데이터 3그룹 순차 로드 |
| 배포 | GitHub Pages, main 브랜치 루트. V161은 웹 파일 46개, 약 57 MB이고 단일 HTML은 약 97 MiB입니다. |
| 확인 환경 | macOS, Node.js 26.13.1, Chrome, Blender 4.5.18 LTS. 모바일은 Chrome 터치 화면 에뮬레이션으로 확인했습니다. |

## V161 센고쿠와 검은수염의 충돌

검은수염 구간 56.86초부터 0.76초 동안 동작을 0.24배로 늦춥니다. [균열과 카메라](_project/src/abyss/shatter.js)는 실제 재생 시간을 따라 관객 쪽으로 금을 확장하고 조각을 회전시킵니다. 57.45초부터 시점이 뒤로 밀리고 58.76초에 대사와 동작의 시계가 다시 일치합니다. 운영체제의 동작 줄이기 설정을 켜면 시점과 파편의 이동 폭이 줄어듭니다.

## V160 크러시와 크로우즈

검은수염 구간 56.86초에 크러시 구체가 센고쿠의 충격파에 부딪히고 붉은 균열이 퍼집니다. 첨부 영상 IMG_1792의 40초 부근 파열음을 충돌에 맞췄습니다. 흰수염과 맞붙는 76.58초부터는 [대결 시계와 카메라](_project/src/abyss/contact.js)가 0.72초 동안 동작을 0.21배로 재생합니다. 대사 시계는 유지하고 반동이 끝날 때 두 시계를 다시 맞춥니다.

## V159 충돌 반응

검은수염, 흰수염, 센고쿠의 결투에 [Blender 셰이프 키](_project/blender/impact159.py)를 적용합니다. 타격 부위에서 팔과 몸통으로 압축과 반동이 전달되고 망토는 어깨보다 끝자락이 늦게 반응합니다. [게임 재생 코드](_project/src/abyss/response.js)는 초당 120개로 샘플링한 감쇠 곡선과 정점·법선 변위를 읽습니다. 손의 접촉과 발 고정은 기존 IK에서 처리합니다. 연조직과 천의 움직임은 키프레임 기반 근사입니다.

아래 골격 생성 명령으로 함께 출력되는 `impact159.gz`를 `_project/assets/inline/`에 복사합니다. `npm test`가 메시별 정점 수, 반응 순서와 자세 복귀를 검사합니다.

## V159 전신 리깅과 동작 재생

[Blender 제작 스크립트](_project/blender/skeleton.py)는 게임에서 추출한 메시와 군중 데이터를 이용해 21개 체형과 장면별 모델에 각각 변형 본 30개와 발 고정용 컨트롤 본 2개를 만듭니다. 좌우 발목은 두 관절 역기구학(IK)으로 위치를 유지하고 발은 컨트롤 본의 회전을 따릅니다. 골반에서 척추와 쇄골, 팔과 손, 손가락까지 이어지는 계층과 양쪽 다리를 포함합니다. 정점별로 최대 두 본에 가중치를 주고 Armature 모디파이어로 변형을 계산합니다.

일반 빌드에는 Blender가 필요하지 않습니다. 리깅을 확인하거나 웨이트를 다시 만들려면 아래 명령을 `_project`에서 실행하세요. 기존 작업을 보존하려면 같은 이름의 결과물을 먼저 옮겨 두세요.

```bash
blender -b --factory-startup --disable-autoexec --python-exit-code 1 -P blender/skeleton.py
```

- 생성된 `Frostbreak-159.blend`에서 1프레임은 기준 자세, 42프레임은 복귀입니다. 골격의 사용자 속성 `plant_frame`과 `hit_frame`에 준비와 타격 프레임이 들어 있습니다. 검은수염은 15·20, 흰수염의 지진 주먹은 14·19, 키자루 발차기는 9·13프레임입니다. 반동은 타격 4프레임 뒤입니다. 블렌더 파일은 골격과 변형 확인용이며 게임의 셰이더와 전장 전체를 포함하지 않습니다.
- 게임은 `assets/inline/skin158.gz`에 저장한 세 자세의 정점 변위와 전달 지연을 읽습니다. 재계산한 `skin158.gz`를 이 경로에 복사하고 `npm test`를 실행하면 변경 사항을 반영할 수 있습니다. 메시 구조가 바뀌면 바인드 데이터와 정점 순서도 맞춰야 합니다.
- [weights.js](_project/src/characters/weights.js)가 기존 IK와 물리 동작에 변형을 더합니다. 캐릭터마다 공격 시점을 지정하고 골반부터 손끝까지 기준 동작에서 최대 104ms의 시간차를 둡니다. 손과 무기가 만나는 순간에는 추가 변위를 줄입니다. 군중은 인스턴싱과 래그돌을 유지합니다. 먼 거리의 단순 도형과 별도 이펙트에는 피부 변형을 적용하지 않습니다.
- [release.js](_project/src/abyss/release.js)는 검은수염의 흡입과 해방 사이 회전 19채널을 보간합니다. [dynamics.js](_project/src/ride/dynamics.js)는 충격 직후 카메라 반동을 실제 경과 시간으로 계산합니다.

### 검은수염과 흰수염의 마지막 충돌

[대결 동작](_project/src/abyss/choreography.js)에서 검은수염은 앞발을 내딛고 골반과 어깨를 반대로 감았다가 당깁니다. `plant158`은 관절 길이를 유지하며 양발을 고정합니다. 흰수염의 하체는 단일 메시여서 [걸음 처리](_project/src/abyss/plaza.js)에서 보행 중 발마다 이동량과 회전을 보정합니다. 충돌 직후의 변위는 먼저 가슴에 적용하고 이후 물러날 때 하체가 움직입니다. 검은수염 편 75~77초에서 확인할 수 있습니다.

Blender에서 생성 결과의 발목 위치와 웨이트를 검사하려면 아래 명령을 실행하세요.

```bash
blender -b --disable-autoexec Frostbreak-159.blend --python-exit-code 1 -P blender/check_feet.py
```

## 저장소 구조

```text
frostbreak/
├── README.md
├── index.html                  GitHub Pages 진입점
├── <hash>.bin / .js / .jpg     현재 및 이전 배포에서 사용하는 정적 파일
└── _project/                   개발용 프로젝트
    ├── package.json            실행 명령
    ├── order.json              브라우저 스크립트 결합 순서
    ├── src/
    │   ├── index.html          메뉴, HUD, CSS, 첫 로딩 화면
    │   ├── worker.js           후반부 데이터 다운로드와 압축 해제
    │   ├── core/               초기화, 입력, 사운드, 메인 루프
    │   ├── characters/         얼굴, 피부, 리깅과 제스처
    │   ├── ride/               비행, 수중 연출, 카메라와 XR
    │   ├── world/              조명, 해수면, 항구, 전투 병력
    │   ├── episodes/           얼음, 빛, 마그마, 지진 전투
    │   ├── fleet/              함선, 갑판, 충돌과 구조 장면
    │   ├── abyss/              검은수염 편의 기술, 군중, 붕괴, 타임라인
    │   └── vendor/             Three.js와 물리 엔진 코드 및 저작권 고지
    ├── assets/
    │   ├── harbour.jpg         로딩 배경
    │   ├── inline/             기본 모델·음성·애니메이션 데이터
    │   ├── streams.json        후반부 데이터의 파일명·순서·바이트 범위
    │   └── packs/              후반부 압축 데이터
    ├── blender/                전신 리깅, 바인드 메시, 군중 제작 도구
    ├── tools/                  빌드, 검사, 로컬 서버, 물리 사전 계산
    └── dist/                   빌드 결과물, Git 추적 제외
```

## 코드를 따라가는 방법

[order.json](_project/order.json)에 있는 46개 파일은 하나의 브라우저 스크립트로 이어집니다. 기존 게임의 변수 범위와 실행 순서를 유지하기 때문에 일부 파일은 앞 파일에서 연 함수 안에서 시작합니다. 각 파일을 개별 모듈로 실행하지 마세요. 이름 뒤의 숫자는 해당 기능이 도입된 개발 버전을 나타내는 경우가 많습니다.

1. [HTML 로더](_project/src/index.html)가 초기 조각 13개를 내려받아 압축을 풀고 순서대로 결합합니다. [빌드 스크립트](_project/tools/build.cjs)는 이 과정에 필요한 목록과 `ASSET("…")` 자리의 데이터를 채웁니다.
2. [스트리밍 코드](_project/src/core/stream.js)가 [워커](_project/src/worker.js)에 후반부 3개 그룹을 요청합니다. 마지막 그룹에 흰수염과 검은수염 편 데이터가 함께 들어 있습니다. 필요한 장면으로 바로 이동하면 준비될 때까지 기다립니다.
3. [draw](_project/src/core/draw.js)가 매 프레임 게임과 카메라를 갱신합니다. 입력·일시정지·레이스 갱신은 [audio-input.js](_project/src/core/audio-input.js)에 있습니다.

### 검은수염 편 수정 예시

| 수정할 화면 | 파일과 검색어 |
| --- | --- |
| 리버레이션 급상승과 시점 기울기 | [powers.js](_project/src/abyss/powers.js) · `ride155` |
| 붉은 균열, 센고쿠 충격파, 지진 구체 흡수 | [powers.js](_project/src/abyss/powers.js) · `split155`, `power155` |
| 손과 무기 위치, 대치 동작 | [choreography.js](_project/src/abyss/choreography.js) · `cast143` |
| 근접 표정과 옷자락 변형 | [crowd.js](_project/src/abyss/crowd.js) · `dress155`, `reflex155` |
| 군중과 바닥 파편이 날아오는 시점 | [fracture.js](_project/src/abyss/fracture.js) · `fronts154`, `fractures154` |
| 충격파 직후 카메라 반동 | [timeline.js](_project/src/abyss/timeline.js) · `push152` |

타이밍을 조절할 때는 에피소드 경과 시간인 `clock`과 기존 애니메이션에 맞춰 변환한 `t`를 구분하세요. 검은수염 편 시작 후 약 27초에 해방, 52~57초에 센고쿠와의 힘겨루기, 63~77초에 흰수염과의 공방을 확인할 수 있습니다.

## 선택 작업 · 군중 에셋 다시 만들기

기본 빌드에는 사전 계산 결과가 포함돼 있습니다. 모델이나 래그돌을 수정할 때만 아래 명령을 `_project`에서 실행합니다. Blender 실행 파일이 PATH에 없다면 `blender`를 설치 경로로 바꿔 주세요.

```sh
blender -b --python-exit-code 1 -P blender/crew.py
node tools/bake-crowd.cjs
node tools/build.cjs --crew --physics
node tools/check.cjs
```

- [crew.py](_project/blender/crew.py)는 `Crew-155.blend`와 `tailor.bin`을 만듭니다. 블렌더의 1~40프레임에서 표정과 옷의 변형을 확인할 수 있습니다.
- [bake-crowd.cjs](_project/tools/bake-crowd.cjs)는 블랙홀 흡입·방출에 쓰이는 216명과 목재 96개의 데이터를 `generated/`에 만듭니다. 센고쿠전에서 튕겨 나가는 병력의 궤적은 별도로 `fracture.js`에서 계산합니다.
- 수정한 항목만 적용하려면 해당 플래그만 사용합니다. 플래그 없이 다시 빌드하면 저장소에 포함된 기본 데이터를 사용합니다.

## 배포와 자료 범위

저장소 루트는 서비스 중인 게임입니다. 소스만 변경하면 공개 게임은 그대로 유지됩니다. 게임 업데이트 시에는 빌드한 `dist/`의 정적 파일을 루트에 반영하고, 새로 받은 브라우저와 기존 캐시가 있는 브라우저에서 확인합니다.

이 저장소는 V161 게임을 실행하고 다시 빌드할 수 있는 소스와 데이터, 군중 제작 예제를 제공합니다. 작업용 원본 영상, 녹화본, 전체 제작 이력은 포함하지 않습니다. 팬 프로젝트에 사용된 캐릭터·음성 등 제3자 자료의 권리는 각 권리자에게 있습니다. 외부 라이브러리의 라이선스 고지는 [vendor](_project/src/vendor/)에 보존했습니다.
