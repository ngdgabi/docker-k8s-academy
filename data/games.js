window.ACADEMY_GAMES = {
  "predict": [
    {
      "title": {
        "hu": "Kilépési kód 137",
        "en": "Exit Code 137",
        "zh": "退出码 137"
      },
      "prompt": {
        "hu": "Mit jelent egy Podnál az `ExitCode: 137` + `OOMKilled: true`?",
        "en": "What caused a Pod to exit with `ExitCode: 137` and `OOMKilled: true`?",
        "zh": "Pod 以 `ExitCode: 137` 且 `OOMKilled: true` 退出的原因是什么？"
      },
      "code": "status: Terminated\nexitCode: 137\nreason: OOMKilled",
      "options": [
        {
          "hu": "Túllépte a `limits.memory` korlátot és a kernel `SIGKILL`-lel leállította",
          "en": "Exceeded `limits.memory` and was killed by kernel `SIGKILL`",
          "zh": "超出 `limits.memory` 上限被内核 `SIGKILL` 终止"
        },
        {
          "hu": "Sikeres leállás",
          "en": "Clean exit",
          "zh": "正常退出"
        },
        {
          "hu": "Hiányzó image tag",
          "en": "Missing image tag",
          "zh": "镜像标签缺失"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "128 + 9 (SIGKILL) = 137, klasszikus memóriakorlát-túllépés.",
        "en": "128 + 9 (SIGKILL) = 137 — memory ceiling exceeded.",
        "zh": "128 + 9 = 137，典型的内存超限。"
      }
    },
    {
      "title": {
        "hu": "Réteg-cache sorrend",
        "en": "Layer Cache Invalidation",
        "zh": "镜像层缓存失效"
      },
      "prompt": {
        "hu": "Ha `server.js` változik, melyik lépéstől fut újra a Docker build?",
        "en": "When `server.js` changes, which line invalidates cache first?",
        "zh": "当 `server.js` 修改时，从哪一行开始缓存失效？"
      },
      "code": "COPY package*.json ./\nRUN npm ci\nCOPY server.js ./",
      "options": [
        {
          "hu": "Csak a 3. sortól (`COPY server.js ./`) — az `npm ci` cache-ből jön!",
          "en": "Line 3 (`COPY server.js ./`) only — `npm ci` stays cached!",
          "zh": "仅从第 3 行（`COPY server.js ./`）开始，`npm ci` 命中缓存！"
        },
        {
          "hu": "Az 1. sortól minden újra lefut",
          "en": "Rebuilds from line 1",
          "zh": "从第 1 行全部重跑"
        },
        {
          "hu": "Semmi nem fut újra",
          "en": "Nothing rebuilds",
          "zh": "什么都不重新构建"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Ezért másoljuk a `package*.json`-t külön rétegben a kód elé.",
        "en": "Separating manifest copy from source copy saves huge CI build time.",
        "zh": "先拷清单后拷源码可大幅节省 CI 构建时间。"
      }
    },
    {
      "title": {
        "hu": "Readiness vs Liveness",
        "en": "Readiness Probe Failure",
        "zh": "就绪探针失败"
      },
      "prompt": {
        "hu": "Mi történik, ha `/ready` 503-at ad, miközben `/live` 200 OK?",
        "en": "What happens if `/ready` returns 503 while `/live` returns 200 OK?",
        "zh": "若 `/ready` 返回 503 而 `/live` 返回 200 OK，会发生什么？"
      },
      "code": "readinessProbe: /ready -> 503\nlivenessProbe:  /live  -> 200",
      "options": [
        {
          "hu": "A Pod kikerül a Service forgalomból, de futva marad újraindítás nélkül",
          "en": "Pod is removed from Service traffic but keeps running without restart",
          "zh": "Pod 被移出 Service 流量池，但继续运行不重启"
        },
        {
          "hu": "A Pod azonnal újraindul",
          "en": "Pod immediately restarts",
          "zh": "Pod 立即重启"
        },
        {
          "hu": "A node leáll",
          "en": "Node shuts down",
          "zh": "节点关机"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Csak a `livenessProbe` indítja újra a konténert.",
        "en": "Only `livenessProbe` triggers container restarts.",
        "zh": "只有 `livenessProbe` 失败才会触发容器重启。"
      }
    },
    {
      "title": {
        "hu": "Weather `null` vs `0` ConfigMap",
        "en": "Weather `null` vs `0`",
        "zh": "气象 `null` 对比 `0`"
      },
      "prompt": {
        "hu": "Melyik állomás a legmelegebb aktív a fenti adatoknál?",
        "en": "Which station is warmest active here?",
        "zh": "下列数据中哪座在线站点最暖？"
      },
      "code": "[{\"name\":\"Hill\",\"tempC\":0},{\"name\":\"Park\",\"tempC\":-5},{\"name\":\"Lake\",\"tempC\":null}]",
      "options": [
        {
          "hu": "`Hill (0°C)`",
          "en": "`Hill (0°C)`",
          "zh": "`Hill (0°C)`"
        },
        {
          "hu": "`Lake (null)`",
          "en": "`Lake (null)`",
          "zh": "`Lake (null)`"
        },
        {
          "hu": "`Park (-5°C)`",
          "en": "`Park (-5°C)`",
          "zh": "`Park (-5°C)`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "`0°C` valódi mérés és melegebb `-5°C`-nál; `Lake` offline (`null`).",
        "en": "`0°C` is real and warmer than `-5°C`; `Lake` is offline (`null`).",
        "zh": "`0°C` 是真实读数且高于 `-5°C`；`Lake` 离线（`null`）。"
      }
    },
    {
      "title": {
        "hu": "K8s Secret kódolás",
        "en": "K8s Secret Encoding",
        "zh": "K8s Secret 编码"
      },
      "prompt": {
        "hu": "Mivel van kódolva a `data.token` érték egy alap K8s Secret YAML-ben?",
        "en": "How is `data.token` encoded in a standard K8s Secret YAML?",
        "zh": "标准 K8s Secret YAML 中 `data.token` 使用什么编码？"
      },
      "code": "kind: Secret\ndata:\n  token: c2VjcmV0",
      "options": [
        {
          "hu": "Base64 (NEM titkosítás!)",
          "en": "Base64 (NOT encryption!)",
          "zh": "Base64（并非加密！）"
        },
        {
          "hu": "SHA-256 hash",
          "en": "SHA-256 hash",
          "zh": "SHA-256 哈希"
        },
        {
          "hu": "RSA-4096",
          "en": "RSA-4096",
          "zh": "RSA-4096"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Soha ne commitolj nyers K8s Secret YAML-t Gitbe!",
        "en": "Never commit raw K8s Secret YAMLs to Git!",
        "zh": "绝不要将明文/Base64 Secret YAML 直接提交到 Git！"
      }
    }
  ],
  "builder": [
    {
      "title": {
        "hu": "Multi-stage Distroless Dockerfile",
        "en": "Multi-Stage Distroless Dockerfile",
        "zh": "多阶段 Distroless Dockerfile"
      },
      "hint": {
        "hu": "Előbb a `builder` fázis, utána a `distroless` futtató, végül `COPY --from=builder` és `ENTRYPOINT`.",
        "en": "Builder stage first, then `distroless` runtime, `COPY --from=builder`, and `ENTRYPOINT`.",
        "zh": "先 builder 构建阶段，再 `distroless` 运行阶段、`COPY --from=builder` 与 `ENTRYPOINT`。"
      },
      "correctLines": [
        "FROM golang:1.23-alpine AS builder",
        "RUN CGO_ENABLED=0 go build -o /out/app .",
        "FROM gcr.io/distroless/static-debian12:nonroot",
        "COPY --from=builder /out/app /app",
        "ENTRYPOINT [\"/app\"]"
      ],
      "scrambledOrder": [
        2,
        0,
        4,
        1,
        3
      ]
    },
    {
      "title": {
        "hu": "Default-Deny NetworkPolicy",
        "en": "Default-Deny NetworkPolicy",
        "zh": "默认拒绝 NetworkPolicy"
      },
      "hint": {
        "hu": "`apiVersion` -> `kind` -> `metadata` -> `spec` -> `podSelector` -> `policyTypes`.",
        "en": "`apiVersion` -> `kind` -> `metadata` -> `spec` -> `podSelector` -> `policyTypes`.",
        "zh": "按 `apiVersion` -> `kind` -> `metadata` -> `spec` -> `podSelector` -> `policyTypes` 排列。"
      },
      "correctLines": [
        "apiVersion: networking.k8s.io/v1",
        "kind: NetworkPolicy",
        "metadata: { name: default-deny }",
        "spec:",
        "  podSelector: {}",
        "  policyTypes: [\"Ingress\", \"Egress\"]"
      ],
      "scrambledOrder": [
        1,
        0,
        3,
        2,
        5,
        4
      ]
    },
    {
      "title": {
        "hu": "Hardened SecurityContext",
        "en": "Hardened SecurityContext",
        "zh": "加固 SecurityContext"
      },
      "hint": {
        "hu": "Kezdd a `securityContext:` kulccsal, utána non-root és read-only mezők, végül capabilities drop.",
        "en": "Start with `securityContext:`, then non-root/read-only flags, then drop capabilities.",
        "zh": "以 `securityContext:` 开头，接着非 root 与只读字段，最后丢弃权限。"
      },
      "correctLines": [
        "securityContext:",
        "  runAsNonRoot: true",
        "  runAsUser: 10001",
        "  readOnlyRootFilesystem: true",
        "  capabilities: { drop: [\"ALL\"] }"
      ],
      "scrambledOrder": [
        2,
        0,
        4,
        1,
        3
      ]
    }
  ],
  "arena": [
    {
      "title": {
        "hu": "K8s Hardening Aréna #1: Root konténer",
        "en": "K8s Hardening Arena #1: Root Container",
        "zh": "K8s 加固竞技场 #1：Root 容器"
      },
      "scenario": {
        "hu": "Miért bukik el ez a Pod Restricted PSS névtérben?",
        "en": "Why does this Pod get rejected in a Restricted PSS namespace?",
        "zh": "为什么该 Pod 在 Restricted 安全命名空间被拒绝？"
      },
      "code": "containers:\n  - name: api\n    image: node:22-alpine\n    securityContext:\n      privileged: true",
      "options": [
        {
          "hu": "`privileged: true` tiltott; cseréld `runAsNonRoot: true`, `allowPrivilegeEscalation: false`, `drop: [ALL]`-ra",
          "en": "`privileged: true` is forbidden; enforce `runAsNonRoot`, `allowPrivilegeEscalation: false`, and `drop: [ALL]`",
          "zh": "严禁 `privileged: true`；须改为非 root、禁提权与 `drop: [ALL]`"
        },
        {
          "hu": "A `node:22-alpine` túl kicsi",
          "en": "`node:22-alpine` is too small",
          "zh": "`node:22-alpine` 太小"
        },
        {
          "hu": "Hiányzik a `privileged: false` sor",
          "en": "Just add another tag",
          "zh": "换个标签就行"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `privileged: true` szinte teljes host root jogot ad a konténernek.",
        "en": "`privileged: true` grants near-root host access and violates PSS.",
        "zh": "`privileged: true` 几乎等同宿主机 root，严重违反安全标准。"
      }
    },
    {
      "title": {
        "hu": "K8s Hardening Aréna #2: Titok rétegben",
        "en": "K8s Hardening Arena #2: Secret Baked in Layer",
        "zh": "K8s 加固竞技场 #2：镜像层残留密钥"
      },
      "scenario": {
        "hu": "Mi a biztonságos megoldás privát npm tokenhez build közben?",
        "en": "How should you pass a private registry token during `docker build`?",
        "zh": "构建时传递私有仓库令牌的安全方式是什么？"
      },
      "code": "# BAD: ARG NPM_TOKEN",
      "options": [
        {
          "hu": "BuildKit `RUN --mount=type=secret,id=npmrc,target=/root/.npmrc npm ci`",
          "en": "BuildKit `RUN --mount=type=secret,id=npmrc,target=/root/.npmrc npm ci`",
          "zh": "使用 BuildKit `RUN --mount=type=secret,id=npmrc,target=/root/.npmrc npm ci`"
        },
        {
          "hu": "`ENV NPM_TOKEN=...`",
          "en": "`ENV NPM_TOKEN=...`",
          "zh": "`ENV NPM_TOKEN=...`"
        },
        {
          "hu": "`COPY .npmrc . && RUN rm .npmrc`",
          "en": "`COPY .npmrc . && RUN rm .npmrc`",
          "zh": "`COPY .npmrc . && RUN rm .npmrc`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Csak a `--mount=type=secret` nem hagy nyomot sem az OCI rétegekben, sem a metaadatban.",
        "en": "Only `--mount=type=secret` leaves zero trace in layers or metadata.",
        "zh": "只有 `--mount=type=secret` 在镜像层与元数据中零残留。"
      }
    },
    {
      "title": {
        "hu": "K8s Hardening Aréna #3: 502 Frissítés közben",
        "en": "K8s Hardening Arena #3: Rollout 502 Errors",
        "zh": "K8s 加固竞技场 #3：滚动发布 502"
      },
      "scenario": {
        "hu": "Minden deploymentkor néhány tucat 502 hiba látszik. Mi hiányzik a Pod spec-ből?",
        "en": "Every rollout causes a brief burst of 502 errors. What is missing from the Pod spec?",
        "zh": "每次发版都出现少量 502 错误，Pod 配置缺少什么？"
      },
      "code": "strategy: { type: RollingUpdate }",
      "options": [
        {
          "hu": "`readinessProbe` + `lifecycle.preStop` késleltetés + `SIGTERM` kezelés",
          "en": "`readinessProbe` + short `lifecycle.preStop` drain + graceful `SIGTERM` handling",
          "zh": "`readinessProbe` + 短暂 `lifecycle.preStop` 摘流 + 优雅 `SIGTERM` 处理"
        },
        {
          "hu": "`replicas: 1`",
          "en": "`replicas: 1`",
          "zh": "`replicas: 1`"
        },
        {
          "hu": "`restartPolicy: Never`",
          "en": "`restartPolicy: Never`",
          "zh": "`restartPolicy: Never`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `preStop` megvárja az EndpointSlice frissülését a folyamat leállása előtt.",
        "en": "`preStop` bridges the asynchronous EndpointSlice propagation gap.",
        "zh": "`preStop` 桥接了 EndpointSlice 异步摘除的时间窗口。"
      }
    },
    {
      "title": {
        "hu": "K8s Hardening Aréna #4: HPA `<unknown>`",
        "en": "K8s Hardening Arena #4: Stuck HPA",
        "zh": "K8s 加固竞技场 #4：HPA 卡在 `<unknown>`"
      },
      "scenario": {
        "hu": "A CPU-alapú HPA `<unknown>/70%` állapotban áll. Miért?",
        "en": "Your CPU-based HPA reports `<unknown>/70%`. What is missing?",
        "zh": "CPU HPA 一直显示 `<unknown>/70%`，缺少了什么？"
      },
      "code": "containers:\n  - name: weather-api\n    image: weather:1.0",
      "options": [
        {
          "hu": "Hiányzik a `resources.requests.cpu` a konténerből (vagy nincs Metrics Server)",
          "en": "Missing `resources.requests.cpu` on the container (or missing Metrics Server)",
          "zh": "容器未配置 `resources.requests.cpu`（或缺少 Metrics Server）"
        },
        {
          "hu": "Hiányzik a `privileged: true`",
          "en": "Missing `privileged: true`",
          "zh": "缺少 `privileged: true`"
        },
        {
          "hu": "Túl magas a port",
          "en": "Port number is too high",
          "zh": "端口号过高"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A HPA a tényleges CPU használatot a `requests.cpu`-hoz viszonyítva számolja.",
        "en": "HPA divides live CPU usage by `requests.cpu`.",
        "zh": "HPA 用实时 CPU 使用量除以 `requests.cpu` 计算占比。"
      }
    }
  ],
  "agentRouter": [
    {
      "title": {
        "hu": "Ágens Router #1: Elszabadult fan-out",
        "en": "Agent Router #1: Runaway Pod Fan-Out",
        "zh": "智能体路由 #1：Pod 扇出失控"
      },
      "scenario": {
        "hu": "Egy több-ágens tesztfuttató végtelen számú Job Podot indított el. Melyik K8s objektum állította volna meg?",
        "en": "A multi-agent runner spawned hundreds of Job Pods. Which K8s object enforces a hard cap?",
        "zh": "多智能体失控拉起数百个 Job Pod，哪个 K8s 对象可硬性兜底？"
      },
      "options": [
        {
          "hu": "Namespace-szintű `ResourceQuota` (`pods: \"10\"`, CPU/RAM plafon)",
          "en": "Namespace `ResourceQuota` (`pods: \"10\"` plus CPU/RAM ceilings)",
          "zh": "命名空间 `ResourceQuota`（限制 `pods: \"10\"` 及 CPU/内存上限）"
        },
        {
          "hu": "Egy új ConfigMap",
          "en": "A new ConfigMap",
          "zh": "新建 ConfigMap"
        },
        {
          "hu": "Több Ingress",
          "en": "More Ingress rules",
          "zh": "增加 Ingress"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `ResourceQuota` a vezérlősíkon utasítja el a kereten felüli Podokat.",
        "en": "`ResourceQuota` hard-rejects excess Pods at admission time.",
        "zh": "`ResourceQuota` 在准入阶段直接拒绝超额 Pod。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #2: Nem megbízható kód futtatása",
        "en": "Agent Router #2: Untrusted Code Execution",
        "zh": "智能体路由 #2：执行不可信代码"
      },
      "scenario": {
        "hu": "Az ágens felhasználók által feltöltött Python kódot futtat K8s-ben. Mi a kötelező izoláció?",
        "en": "Your agent runs untrusted user Python scripts in K8s. What isolation is required?",
        "zh": "智能体需在 K8s 中运行不可信 Python 脚本，必须采用什么隔离？"
      },
      "options": [
        {
          "hu": "`runtimeClassName: gvisor` (vagy Kata) + default-deny `NetworkPolicy` + `readOnlyRootFilesystem` + no SA token",
          "en": "`runtimeClassName: gvisor` (or Kata) + default-deny `NetworkPolicy` + `readOnlyRootFilesystem` + no SA token",
          "zh": "`runtimeClassName: gvisor`（或 Kata）+ 默认拒网 + 只读根盘 + 禁用 SA 令牌"
        },
        {
          "hu": "Alap Pod `hostNetwork: true`-val",
          "en": "Default Pod with `hostNetwork: true`",
          "zh": "开启 `hostNetwork: true` 的普通 Pod"
        },
        {
          "hu": "Root konténer `/var/run/docker.sock` mounttal",
          "en": "Root container mounting `/var/run/docker.sock`",
          "zh": "挂载 `/var/run/docker.sock` 的 root 容器"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `docker.sock` mount egyenértékű a teljes host root átadásával!",
        "en": "Mounting `docker.sock` hands over full host root; always use gVisor/microVM sandboxes.",
        "zh": "挂载 `docker.sock` 等同交出宿主机 root；务必使用 gVisor/微虚拟机沙箱。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #3: Éles változtatás",
        "en": "Agent Router #3: Production Change Workflow",
        "zh": "智能体路由 #3：生产变更流程"
      },
      "scenario": {
        "hu": "A diagnosztikai ágens megtalálta, hogy növelni kell `limits.memory`-t élesben. Hogyan vigye át?",
        "en": "A triage agent determines prod `limits.memory` needs bumping. How should it apply the change?",
        "zh": "排障智能体发现生产需调大 `limits.memory`，应如何执行变更？"
      },
      "options": [
        {
          "hu": "Nyisson GitOps PR-t (`kubeconform` + `trivy` ellenőrzéssel), amit ArgoCD szinkronizál jóváhagyás után",
          "en": "Open a GitOps PR validated by `kubeconform` + `trivy`, synced by ArgoCD after approval",
          "zh": "提交经 `kubeconform` + `trivy` 校验的 GitOps PR，审批后由 ArgoCD 同步"
        },
        {
          "hu": "Futtasson `kubectl edit` parancsot élesben",
          "en": "Run live `kubectl edit` directly",
          "zh": "直接在生产运行 `kubectl edit`"
        },
        {
          "hu": "Indítsa újra a node-ot",
          "en": "Reboot the node",
          "zh": "重启节点"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A GitOps megőrzi a teljes auditálhatóságot és egy-kattintásos visszavonást.",
        "en": "GitOps guarantees audit trails, policy checks, and clean rollbacks.",
        "zh": "GitOps 保障全链路审计、策略检查与秒级回滚。"
      }
    }
  ],
  "mcpLab": [
    {
      "title": {
        "hu": "MCP Lab #1: RBAC elszigetelés",
        "en": "MCP Lab #1: RBAC Scoping",
        "zh": "MCP 实验 #1：RBAC 权限收敛"
      },
      "question": {
        "hu": "Melyik `Role` biztonságos egy K8s megfigyelő MCP szerverhez?",
        "en": "Which `Role` rule is safe for an observability MCP server?",
        "zh": "哪条 `Role` 规则适合只读观测 MCP 服务器？"
      },
      "code": "resources: [\"pods\", \"pods/log\"]",
      "options": [
        {
          "hu": "`verbs: [\"get\", \"list\", \"watch\"]` egyetlen kijelölt névtérben",
          "en": "`verbs: [\"get\", \"list\", \"watch\"]` scoped to a single namespace",
          "zh": "单命名空间内仅允许 `verbs: [\"get\", \"list\", \"watch\"]`"
        },
        {
          "hu": "`verbs: [\"*\"]` és `resources: [\"*\"]`",
          "en": "`verbs: [\"*\"]` and `resources: [\"*\"]`",
          "zh": "`verbs: [\"*\"]` 与 `resources: [\"*\"]`"
        },
        {
          "hu": "`resources: [\"secrets\"]` és `verbs: [\"get\"]`",
          "en": "`resources: [\"secrets\"]` with `verbs: [\"get\"]`",
          "zh": "`resources: [\"secrets\"]` 配合 `get`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Soha ne adj wildcard (`*`) vagy `secrets` olvasási jogot megfigyelő MCP szervernek.",
        "en": "Never grant wildcard `*` or `secrets` access to observability MCP bridges.",
        "zh": "绝不向观测型 MCP 桥接授予通配符 `*` 或 `secrets` 读取权。"
      }
    },
    {
      "title": {
        "hu": "MCP Lab #2: Egress szűrés",
        "en": "MCP Lab #2: Egress Filtering",
        "zh": "MCP 实验 #2：出站过滤"
      },
      "question": {
        "hu": "Mit blokkol az IMDS (`169.254.169.254/32`) tiltása a sandbox `NetworkPolicy`-ban?",
        "en": "What attack does blocking `169.254.169.254/32` in a sandbox `NetworkPolicy` stop?",
        "zh": "在沙箱 `NetworkPolicy` 中封锁 `169.254.169.254/32` 可阻断何种攻击？"
      },
      "code": "except: [\"169.254.169.254/32\"]",
      "options": [
        {
          "hu": "A felhő-szolgáltató IAM szerepkör tokenjeinek ellopását a node metaadat-végpontjáról",
          "en": "Stealing cloud IAM role credentials from the instance metadata service (IMDS)",
          "zh": "防止从云主机元数据服务（IMDS）窃取云 IAM 凭据"
        },
        {
          "hu": "A Docker build cache-t",
          "en": "Docker build cache",
          "zh": "Docker 构建缓存"
        },
        {
          "hu": "A YAML formázást",
          "en": "YAML formatting",
          "zh": "YAML 格式化"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Az SSRF -> IMDS támadás az egyik legkritikusabb felhő-ágens kockázat.",
        "en": "SSRF-to-IMDS credential theft is a top cloud agent security risk.",
        "zh": "SSRF 攻击 IMDS 窃取云凭据是云端智能体的头号风险之一。"
      }
    },
    {
      "title": {
        "hu": "MCP Lab #3: Validációs kapu",
        "en": "MCP Lab #3: Static Verification Gate",
        "zh": "MCP 实验 #3：静态校验门禁"
      },
      "question": {
        "hu": "Melyik parancs ellenőrzi a Dockerfile-t és az összes K8s manifestet egyszerre?",
        "en": "Which command verifies both Dockerfile best practices and K8s schemas together?",
        "zh": "哪条命令同时校验 Dockerfile 规范与 K8s 清单 Schema？"
      },
      "code": "# AGENTS.md verify hook",
      "options": [
        {
          "hu": "`docker build --check . && kubeconform -strict k8s/`",
          "en": "`docker build --check . && kubeconform -strict k8s/`",
          "zh": "`docker build --check . && kubeconform -strict k8s/`"
        },
        {
          "hu": "`cat Dockerfile`",
          "en": "`cat Dockerfile`",
          "zh": "`cat Dockerfile`"
        },
        {
          "hu": "`docker ps`",
          "en": "`docker ps`",
          "zh": "`docker ps`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Gyors, offline és 100%-ban determinisztikus ágens-kapu.",
        "en": "Fast, offline, and 100% deterministic verification gate.",
        "zh": "极速、离线且 100% 确定性的智能体验证门禁。"
      }
    }
  ]
};
