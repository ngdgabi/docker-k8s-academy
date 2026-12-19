window.ACADEMY_BLUEPRINTS = [
  {
    "id": "bp-k8s-sandbox",
    "tag": "ZERO-TRUST POD",
    "tier": "free",
    "title": {
      "hu": "Hardened K8s Ágens Homokozó Manifest",
      "en": "Hardened K8s Agent Sandbox Manifest",
      "zh": "加固版 K8s 智能体沙箱清单"
    },
    "summary": {
      "hu": "Restricted PSS + `automountServiceAccountToken: false` + `readOnlyRootFilesystem` + kvóták.",
      "en": "Restricted PSS Pod with disabled SA token, read-only rootfs, and hard CPU/RAM/disk limits.",
      "zh": "满足 Restricted 安全标准、禁用令牌、只读根盘与硬配额的沙箱 Pod。"
    },
    "code": "apiVersion: v1\nkind: Pod\nmetadata:\n  name: agent-sandbox\n  labels: { role: agent-sandbox }\nspec:\n  automountServiceAccountToken: false\n  restartPolicy: Never\n  containers:\n    - name: runner\n      image: ghcr.io/ngdgabi/weather:1.0\n      resources:\n        requests: { cpu: \"100m\", memory: \"128Mi\" }\n        limits: { cpu: \"500m\", memory: \"256Mi\", ephemeral-storage: \"128Mi\" }\n      securityContext:\n        runAsNonRoot: true\n        runAsUser: 10001\n        readOnlyRootFilesystem: true\n        allowPrivilegeEscalation: false\n        capabilities: { drop: [\"ALL\"] }\n        seccompProfile: { type: RuntimeDefault }",
    "manifest": "services:\n  weather-api:\n    build: .\n    read_only: true\n    tmpfs: [\"/tmp:rw,noexec,nosuid,size=64m\"]\n    ports: [\"127.0.0.1:8080:8080\"]\n    mem_limit: 256m",
    "agentsMd": "# AGENTS.md — Docker & K8s Repo\n- Always verify edits with: `docker build --check . && kubeconform -strict k8s/`.\n- Enforce Restricted PSS (`runAsNonRoot`, `readOnlyRootFilesystem`, `drop: [ALL]`).\n- Never commit raw K8s Secrets or `:latest` tags.\n- Distinguish JSON `null` (offline) from `0°C` (freezing).",
    "flow": {
      "hu": [
        "1. `docker build --check .` Dockerfile lint",
        "2. `kubeconform -strict k8s/` OpenAPI séma",
        "3. `trivy config` biztonsági audit",
        "4. GitOps PR + ArgoCD szinkronizálás"
      ],
      "en": [
        "1. `docker build --check .` Dockerfile lint",
        "2. `kubeconform -strict k8s/` OpenAPI schema",
        "3. `trivy config` security scan",
        "4. GitOps PR + ArgoCD sync"
      ],
      "zh": [
        "1. `docker build --check .` Dockerfile 检查",
        "2. `kubeconform -strict k8s/` OpenAPI Schema 校验",
        "3. `trivy config` 安全扫描",
        "4. GitOps PR 提交并由 ArgoCD 同步"
      ]
    }
  },
  {
    "id": "bp-distroless-weather",
    "tag": "MULTI-STAGE",
    "tier": "free",
    "title": {
      "hu": "Multi-Stage Distroless Weather Stack",
      "en": "Multi-Stage Distroless Weather Stack",
      "zh": "多阶段 Distroless 气象服务栈"
    },
    "summary": {
      "hu": "11 MB-os nem-root konténer + Compose healthcheck + `null` vs `0°C` telemetria.",
      "en": "11MB non-root distroless image with Compose healthchecks and `null` vs `0°C` safety.",
      "zh": "11MB 非 root distroless 镜像搭配 Compose 健康检查与 `null` 对比 `0°C` 保障。"
    },
    "code": "# syntax=docker/dockerfile:1\nFROM golang:1.23-alpine AS builder\nWORKDIR /src\nCOPY go.* ./\nRUN go mod download\nCOPY . .\nRUN CGO_ENABLED=0 go build -o /out/weather ./cmd/weather\n\nFROM gcr.io/distroless/static-debian12:nonroot\nCOPY --from=builder /out/weather /weather\nEXPOSE 8080\nENTRYPOINT [\"/weather\"]",
    "manifest": "services:\n  weather:\n    build: .\n    ports: [\"127.0.0.1:8080:8080\"]\n    read_only: true\n    logging:\n      driver: json-file\n      options: { max-size: \"10m\", max-file: \"3\" }",
    "agentsMd": "# Multi-Stage Image Rules\n- Pin base image versions and prefer distroless:nonroot.\n- Keep source COPY after dependency downloads for cache hits.\n- Never bake .env files; enforce .dockerignore.",
    "flow": {
      "hu": [
        "1. Függőségek réteg-cache-elése",
        "2. Statikus bináris fordítása `builder`-ben",
        "3. Átmásolás `distroless:nonroot`-ba",
        "4. `trivy image --exit-code 1` CVE kapu"
      ],
      "en": [
        "1. Cache dependency downloads first",
        "2. Compile static binary in `builder`",
        "3. Copy artifact to `distroless:nonroot`",
        "4. Gate release with `trivy image --exit-code 1`"
      ],
      "zh": [
        "1. 优先缓存依赖下载层",
        "2. 在 `builder` 阶段编译静态二进制",
        "3. 仅拷贝产物至 `distroless:nonroot`",
        "4. 用 `trivy image --exit-code 1` 拦截高危漏洞"
      ]
    }
  },
  {
    "id": "bp-mcp-k8s-bridge",
    "tag": "MCP BRIDGE",
    "tier": "free",
    "title": {
      "hu": "Read-Only K8s MCP Megfigyelő Bridge",
      "en": "Read-Only K8s MCP Observability Bridge",
      "zh": "只读 K8s MCP 观测桥接"
    },
    "summary": {
      "hu": "Szűk RBAC Role + névtér-allowlist + `--tail` korlátos log-lekérdezés.",
      "en": "Least-privilege RBAC Role + namespace allowlist + bounded log tailing.",
      "zh": "最小权限 RBAC Role + 命名空间白名单 + 限长日志拉取。"
    },
    "code": "apiVersion: rbac.authorization.k8s.io/v1\nkind: Role\nmetadata:\n  name: mcp-observer\n  namespace: weather\nrules:\n  - apiGroups: [\"\"]\n    resources: [\"pods\", \"pods/log\", \"events\"]\n    verbs: [\"get\", \"list\", \"watch\"]",
    "manifest": "services:\n  mcp-k8s:\n    image: ghcr.io/ngdgabi/mcp-k8s:1.0\n    environment:\n      ALLOWED_NS: \"weather\"\n      MAX_LOG_LINES: \"50\"\n      DENY_SECRETS: \"true\"",
    "agentsMd": "# MCP Observability Contract\n- Never grant ClusterRole or secrets access.\n- Cap pod log reads to 50 lines max.\n- Propose fixes via GitOps PRs only.",
    "flow": {
      "hu": [
        "1. MCP kliens lekéri a Pod állapotot",
        "2. Bridge ellenőrzi a névtér-allowlistet",
        "3. K8s RBAC engedélyezi a csak-olvasható hívást",
        "4. Korlátozott JSON összefoglaló visszaküldése"
      ],
      "en": [
        "1. MCP client requests Pod health",
        "2. Bridge enforces namespace allowlist",
        "3. K8s RBAC validates read-only verb",
        "4. Bounded JSON summary returned"
      ],
      "zh": [
        "1. MCP 客户端查询 Pod 状态",
        "2. 桥接层校验命名空间白名单",
        "3. K8s RBAC 放行只读动作",
        "4. 返回限长结构化 JSON 摘要"
      ]
    }
  },
  {
    "id": "bp-gvisor-zero-trust",
    "tag": "PRO SANDBOX",
    "tier": "pro",
    "title": {
      "hu": "[PRO] gVisor + Cilium eBPF Zero-Trust Sandbox",
      "en": "[PRO] gVisor + Cilium eBPF Zero-Trust Sandbox",
      "zh": "[PRO] gVisor + Cilium eBPF 零信任沙箱"
    },
    "summary": {
      "hu": "Teljes kernel- és L7 hálózati izoláció nem megbízható AI kód-futtatáshoz.",
      "en": "User-space kernel + L7 eBPF egress policy for untrusted AI code execution.",
      "zh": "面向不可信 AI 代码执行的用户态内核与七层 eBPF 出站隔离。"
    },
    "code": "apiVersion: v1\nkind: Pod\nmetadata:\n  name: gvisor-agent-exec\n  labels: { role: untrusted-exec }\nspec:\n  runtimeClassName: gvisor\n  automountServiceAccountToken: false\n  containers:\n    - name: exec\n      image: ghcr.io/ngdgabi/sandbox:1.0\n      resources: { limits: { cpu: \"500m\", memory: \"256Mi\", ephemeral-storage: \"128Mi\" } }\n      securityContext: { runAsNonRoot: true, runAsUser: 65534, readOnlyRootFilesystem: true, capabilities: { drop: [\"ALL\"] } }",
    "manifest": "apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: deny-sandbox-egress\nspec:\n  podSelector: { matchLabels: { role: untrusted-exec } }\n  policyTypes: [\"Ingress\", \"Egress\"]",
    "agentsMd": "# Pro Sandbox Invariants\n- Require runtimeClassName: gvisor or kata.\n- Enforce default-deny Ingress + Egress NetworkPolicy.\n- Cap ephemeral-storage to prevent disk exhaustion.",
    "flow": {
      "hu": [
        "1. `runtimeClassName: gvisor` rendszerhívás-izoláció",
        "2. Default-deny `NetworkPolicy` (0 egress, 0 IMDS)",
        "3. `ResourceQuota` max 10 párhuzamos sandbox",
        "4. Automatikus törlés TTL után"
      ],
      "en": [
        "1. `runtimeClassName: gvisor` syscall isolation",
        "2. Default-deny `NetworkPolicy` (zero egress/IMDS)",
        "3. `ResourceQuota` caps max 10 concurrent sandboxes",
        "4. Automatic Pod cleanup via TTL"
      ],
      "zh": [
        "1. `runtimeClassName: gvisor` 系统调用隔离",
        "2. 默认拒绝 `NetworkPolicy`（零出站/禁 IMDS）",
        "3. `ResourceQuota` 封顶 10 个并发沙箱",
        "4. 到期 TTL 自动回收清理"
      ]
    }
  },
  {
    "id": "bp-cluster-auditor",
    "tag": "PRO AUDITOR",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Autonóm K8s Security & FinOps Auditor",
      "en": "[PRO] Autonomous K8s Security & FinOps Auditor",
      "zh": "[PRO] 自主 K8s 安全与 FinOps 审计器"
    },
    "summary": {
      "hu": "Teljes CI + klaszter megfelelőségi és erőforrás-optimalizáló auditor.",
      "en": "End-to-end CI + live cluster compliance and right-sizing auditor.",
      "zh": "端到端 CI 与线上集群安全合规及 FinOps 降本审计器。"
    },
    "code": "#!/usr/bin/env bash\nset -euo pipefail\ndocker build --check .\nkubeconform -strict -summary k8s/\ntrivy config --severity HIGH,CRITICAL --exit-code 1 k8s/\necho '{\"docker_ok\":true,\"k8s_schema_ok\":true,\"security_ok\":true}'",
    "manifest": "apiVersion: batch/v1\nkind: CronJob\nmetadata:\n  name: cluster-auditor\nspec:\n  schedule: \"0 2 * * *\"\n  concurrencyPolicy: Forbid\n  jobTemplate:\n    spec:\n      activeDeadlineSeconds: 120",
    "agentsMd": "# Cluster Auditor Policy\n- Run static checks on every PR and nightly live drift audit.\n- Flag any Pod missing runAsNonRoot or memory requests.\n- Never mutate prod directly — emit GitOps patch PRs.",
    "flow": {
      "hu": [
        "1. Dockerfile & K8s OpenAPI séma-ellenőrzés",
        "2. Trivy HIGH/CRITICAL misconfig szűrés",
        "3. Futásidejű root-Pod és kvóta-audit",
        "4. JSON riport + GitOps PR javaslat"
      ],
      "en": [
        "1. Dockerfile & K8s OpenAPI schema check",
        "2. Trivy HIGH/CRITICAL misconfig scan",
        "3. Live non-root & resource right-sizing audit",
        "4. JSON verdict + GitOps PR proposal"
      ],
      "zh": [
        "1. Dockerfile 与 K8s OpenAPI Schema 校验",
        "2. Trivy 高危/严重误配置扫描",
        "3. 线上非 root 合规与资源利用率巡检",
        "4. 输出 JSON 裁决并生成 GitOps PR"
      ]
    }
  }
];
