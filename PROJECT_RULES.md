# PROJECT RULES - 1M YouTube v1

## 절대 준수 사항 (Absolute Compliance Rules)

### 1. 프롬프트 최적화 (Prompt Optimization)
- 사용자 프롬프트 입력 시 자동으로 최적화하여 적용
- 최적화된 프롬프트는 별도 파일에 기록
- 실행 결과와 함께 날짜/시간별 저장

### 2. SuperClaude & MCP 활용 (Framework Utilization)
- 가용한 모든 SuperClaude, SC MCP, MCP 적극 활용
- 최신 버전 중 안정화 및 최적화된 버전 사용
- 합리적이고 최적화된 코드 구성

### 3. 테스트 및 검증 (Testing & Verification)
- 자체적으로 테스트 검토 수행
- 불확실한 부분은 사용자에게 반드시 확인
- 수행 결과에 번호를 매겨 rollback 가능하도록 flagging

### 4. 버전 관리 및 재현성 (Version Control & Reproducibility)
- 바이브코딩 시 동일 결과값 보장
- 프롬프트 최적화 기록
- 실행 결과 날짜/시간별 별도 폴더 저장

## 프로젝트 구조

```
PROJECT_LOGS/
├── prompts/          # 최적화된 프롬프트 저장
├── results/          # 실행 결과 저장
└── flags/           # rollback용 flagging
```

## 실행 절차

1. 프롬프트 수신 → 최적화 → 기록
2. SuperClaude/MCP 활용하여 실행
3. 테스트 및 검증
4. 결과 번호 매김 및 저장
5. 사용자 확인 필요시 중단 후 문의

---
생성일: 2025-09-04
버전: 1.0