# ai-native

AI 도구를 활용한 개발을 위한 공통 지침과 GitHub 설정 템플릿입니다.
특정 AI 도구나 언어·프레임워크에 종속되지 않습니다.

## 구성

- [AGENTS.md](AGENTS.md): AI 개발 도구가 따를 공통 작업 지침
- [AI 개발 자동화 지침](docs/ai-automation.md): Issue 기반 개발·리뷰·CI·머지·종료와 장애 복구 요구사항
- [AI 개발 자동화 체크리스트](docs/ai-automation-checklist.md): 프로젝트별 도입·개선 점검
- [장애 회귀 검증](docs/ai-automation-regression.md): 변경과 관련된 시나리오별 기대 결과
- [자동 개발 Issue 작성 기준](docs/ai-automation-issues.md): 자동 개발용 Issue의 범위·분할·완료 조건
- [상태 기록 공통 필드](docs/ai-automation-state.md): 관측 도구가 저장소 구분 없이 읽는 상태 기록의 필드 이름·형식
- [모델 사용량 집계 기준](docs/ai-automation-usage.md): 공급자별 토큰·캐시 사용량 기록과 집계
- [CI·Release 기준](docs/ci-release.md): CI 구성과 GitHub Release·Tag·Deployment 운영 기준
- [main.json](.github/rulesets/main.json) / [dev.json](.github/rulesets/dev.json): 브랜치 룰셋
- [PR 템플릿](.github/PULL_REQUEST_TEMPLATE.md): 변경 내용과 검증 결과를 정리하는 기본 양식
- [Prettier 설정](templates/prettier/prettier.config.mjs): 프로젝트에서 선택해 사용하는 포맷 설정

## 사용 방법

1. **Use this template**으로 새 저장소를 생성합니다.
2. README를 프로젝트 소개와 사용법으로 교체합니다.
3. AGENTS.md에 프로젝트별 지침을 보완합니다.
4. 사용하는 브랜치에 맞는 룰셋만 적용합니다. `main`만 장기 브랜치로 운영하면 `main.json`만 사용합니다. `dev`는 선택 사항이며 별도 통합 브랜치로 운영할 때만 `dev.json`을 적용합니다. 브랜치 이름이 다르면 룰셋 대상도 맞춰 변경합니다.
5. PR 템플릿을 필요에 맞게 조정합니다.

## 공통 지침 동기화

프로젝트의 AGENTS.md에 공통 지침을 복사해 쓸 때는 공통 블록의 경계와 기준 커밋을 주석으로 표시합니다.

```markdown
<!-- ai-native:begin <ai-native 커밋 SHA> -->

(ai-native AGENTS.md에서 가져온 내용)

<!-- ai-native:end -->
```

- 경계 안은 ai-native의 내용을 그대로 유지하고, 프로젝트 고유 지침은 경계 밖에 둡니다. 공통 지침과 다르게 운영하는 항목은 경계 밖에 이유와 함께 적습니다.
- 갱신할 때는 기준 커밋 이후의 ai-native 커밋과 PR을 확인해 필요한 변경만 반영하고 기준 커밋을 바꿉니다.
- 공통 지침을 복사하지 않고 링크로 참조하는 프로젝트도 참조하는 커밋 SHA를 같은 방식으로 기록합니다.

## AI 개발 자동화 도입

ai-native는 자동화 요구사항과 검증 기준을 관리합니다. [ai-dev-workflows](https://github.com/han41858/ai-dev-workflows)에서는 여러 프로젝트가 함께 사용하는 GitHub Action과 호출 워크플로 템플릿을 관리합니다. 도입 전 [공통 라벨 규격](docs/ai-automation.md#공통-라벨-규격)과 사용하려는 엔진 버전의 동작을 대조합니다.

자동화를 도입하거나 개선할 때는 위 지침과 체크리스트로 필요한 기능을 파악하고, 공통 구현을 사용하려면 검토한 엔진의 전체 커밋 SHA와 호출 워크플로를 함께 확인합니다. [갱신과 복귀](https://github.com/han41858/ai-dev-workflows/blob/main/docs/updates.md) 절차는 엔진에서 관리합니다. 자동화 도입과 공통 구현 사용은 선택 사항입니다.

**자동 머지를 쓰는 경우** 기본 Ruleset만으로는 공통 엔진의 자동 머지 조건을 충족하지 못합니다. 대상 브랜치에 PR과 최신 기준 반영을 강제하고 실제 필수 CI Job 이름을 등록하세요. [엔진 도입 절차](https://github.com/han41858/ai-dev-workflows/blob/main/docs/adoption.md#연동-목록)에서 권한과 보호 조건을 확인합니다.

## Prettier 설정 사용

기존 포매터가 없고 Prettier를 선택한 프로젝트에서 사용합니다.

1. `templates/prettier/prettier.config.mjs`를 프로젝트 루트로 복사합니다.
2. 프로젝트의 패키지 매니저로 Prettier를 개발 의존성에 추가합니다.
3. 포맷 적용·검사 스크립트를 추가하고, 변경한 파일에 실행합니다.

설정 파일만으로 자동 실행되지는 않습니다. 템플릿 경로에서는 자동 탐색되지 않으며,
기존 포매터가 있다면 해당 설정과 실행 방식을 유지합니다.

### 공통 지침 전파 알림

`공통 지침 검증`은 PR과 push에서 제목, 관리 경계 혼입, 상대 문서 링크를 확인합니다.
main 검증 후 `SYNC_NOTIFY=true`인 경우에만 `sync-notify` 환경의
`SYNC_DISPATCH_TOKEN`으로 ai-dev-workflows에 `guidelines-updated` 이벤트를 보냅니다.
환경은 main으로 제한하고 GitHub의 repository_dispatch에 필요한 대상 저장소 한 곳의
Contents 쓰기만 부여합니다. 제품에 접근하는 전파용 App 키는 공유하지 않습니다.
알림에는 제품 목록과 적용할 커밋을 넣지 않습니다. 수신 측에서 검증한 main과
제품의 실제 버전을 대조하며, 관련 없는 변경은 생략합니다.
알림 실패 시 main 수동 실행으로 재통지할 수 있으며 일일 대조도 독립적으로 동작합니다.
중지하려면 변수를 해제합니다. 이미 전파된 지침의 복귀는 원본 수정 PR을 통해 진행합니다.
