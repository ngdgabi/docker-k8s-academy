window.ACADEMY_LESSONS_PART2 = [
  {
    "id": "k8s-jobs-cronjobs",
    "num": 28,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "`Job` és `CronJob` ütemezett feladatok",
      "en": "`Job` & `CronJob` Batch Workloads",
      "zh": "`Job` 与 `CronJob` 批处理调度"
    },
    "summary": {
      "hu": "Futtass időzített riportokat `concurrencyPolicy: Forbid` és `backoffLimit` védelemmel.",
      "en": "Schedule batch jobs safely with `concurrencyPolicy: Forbid` and bounded `backoffLimit`.",
      "zh": "用 `concurrencyPolicy: Forbid` 与有限 `backoffLimit` 安全调度定时任务。"
    },
    "agenticNote": {
      "hu": "A `concurrencyPolicy: Forbid` megakadályozza, hogy elhúzódó időjárás- vagy audit-futtatások egymásra csússzanak.",
      "en": "`concurrencyPolicy: Forbid` stops overlapping batch runs when a previous job is slow.",
      "zh": "`concurrencyPolicy: Forbid` 在前次任务耗时较长时防止定时任务重叠堆积。"
    },
    "code": "apiVersion: batch/v1\nkind: CronJob\nmetadata:\n  name: weather-digest\nspec:\n  schedule: \"*/5 * * * *\"\n  concurrencyPolicy: Forbid\n  jobTemplate:\n    spec:\n      backoffLimit: 2\n      activeDeadlineSeconds: 60",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "schedule",
            "v": "every 5m"
          },
          {
            "k": "overlap",
            "v": "Forbid"
          }
        ],
        "out": [],
        "explain": {
          "hu": "5 percenként indul, de átfedést sosem engedélyez.",
          "en": "Runs every 5 minutes without allowing concurrent overlaps.",
          "zh": "每 5 分钟运行一次且严禁并发重叠。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "bounds",
            "v": "2 retries / 60s"
          }
        ],
        "out": [
          "cronjob.batch/weather-digest scheduled cleanly"
        ],
        "explain": {
          "hu": "`activeDeadlineSeconds: 60` leállítja a beragadt Jobot 1 perc után.",
          "en": "`activeDeadlineSeconds: 60` kills runaway jobs after 1 minute.",
          "zh": "`activeDeadlineSeconds: 60` 在 1 分钟后终止失控任务。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit akadályoz meg a `concurrencyPolicy: Forbid` egy CronJob-ban?",
        "en": "What does `concurrencyPolicy: Forbid` prevent in a CronJob?",
        "zh": "CronJob 中的 `concurrencyPolicy: Forbid` 能防止什么？"
      },
      "opts": [
        {
          "hu": "Új Job indítását, amíg az előző futás még nem fejeződött be",
          "en": "Starting a new Job while the previous run is still active",
          "zh": "在上一次任务尚未完成时启动重叠的新任务"
        },
        {
          "hu": "Minden futást",
          "en": "All executions",
          "zh": "禁止一切运行"
        },
        {
          "hu": "A logok mentését",
          "en": "Saving logs",
          "zh": "禁止保存日志"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Emellett mindig állíts be `activeDeadlineSeconds` és `ttlSecondsAfterFinished` értékeket is.",
        "en": "Pair with `activeDeadlineSeconds` and `ttlSecondsAfterFinished` to avoid Pod clutter.",
        "zh": "搭配 `activeDeadlineSeconds` 与 `ttlSecondsAfterFinished` 防止残留 Pod 堆积。"
      }
    }
  },
  {
    "id": "k8s-pdb-disruption",
    "num": 29,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "`PodDisruptionBudget` és magas rendelkezésre állás",
      "en": "`PodDisruptionBudget` & High Availability",
      "zh": "`PodDisruptionBudget` 与高可用保障"
    },
    "summary": {
      "hu": "Védd meg a szolgáltatást node-frissítés (`kubectl drain`) közben `minAvailable` PDB-vel.",
      "en": "Protect live services during node upgrades (`kubectl drain`) with a `PodDisruptionBudget`.",
      "zh": "用 `PodDisruptionBudget` 在节点升级维护（`kubectl drain`）期间守住最低可用副本数。"
    },
    "agenticNote": {
      "hu": "Klaszter-karbantartó ágens sosem béníthatja meg az éles forgalmat, ha PDB védi a kritikus Deploymenteket.",
      "en": "Cluster maintenance agents respect PDBs automatically during automated node drains.",
      "zh": "集群运维智能体在自动排空节点时会自动遵守 PDB 约束。"
    },
    "code": "apiVersion: policy/v1\nkind: PodDisruptionBudget\nmetadata:\n  name: weather-api-pdb\nspec:\n  minAvailable: 2\n  selector:\n    matchLabels:\n      app: weather-api",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "minAvailable",
            "v": "2 of 3"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Legalább 2 Podnak mindig elérhetőnek kell maradnia önkéntes kiürítéskor.",
          "en": "Guarantees at least 2 Pods stay up during voluntary evictions.",
          "zh": "保证自愿驱逐期间至少 2 个副本持续在线。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "drain",
            "v": "safe 1-by-1"
          }
        ],
        "out": [
          "PDB weather-api-pdb: AllowedDisruptions=1"
        ],
        "explain": {
          "hu": "A `kubectl drain` egyszerre csak 1 Podot mozgat át másik node-ra.",
          "en": "`kubectl drain` evicts at most 1 Pod at a time safely.",
          "zh": "`kubectl drain` 每次最多安全迁移 1 个 Pod。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen hiba történik, ha 1 replikás Deploymentre `minAvailable: 1` PDB-t teszel?",
        "en": "What goes wrong if you set `minAvailable: 1` on a 1-replica Deployment?",
        "zh": "在只有 1 个副本的 Deployment 上设置 `minAvailable: 1` 会导致什么问题？"
      },
      "opts": [
        {
          "hu": "Blokkolja a `kubectl drain`-t és a node-frissítéseket (`AllowedDisruptions=0`)",
          "en": "It blocks `kubectl drain` and node upgrades forever (`AllowedDisruptions=0`)",
          "zh": "导致 `AllowedDisruptions=0`，永久卡死 `kubectl drain` 与节点升级"
        },
        {
          "hu": "Automatikusan 10 replikára skáláz",
          "en": "Scales to 10 replicas",
          "zh": "自动扩容到 10 个副本"
        },
        {
          "hu": "Semmi gond nincs vele",
          "en": "No issue at all",
          "zh": "完全没问题"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "PDB-hez legalább 2–3 replika szükséges (`minAvailable` < `replicas`).",
        "en": "Ensure `replicas > minAvailable` so node maintenance can proceed.",
        "zh": "务必保证 `replicas > minAvailable` 以允许正常节点维护。"
      }
    }
  },
  {
    "id": "helm-charts",
    "num": 30,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Helm Chartok és `values.yaml` sablonozás",
      "en": "Helm Charts & `values.yaml` Templating",
      "zh": "Helm Chart 与 `values.yaml` 模板化"
    },
    "summary": {
      "hu": "Csomagolj újrafelhasználható K8s kiadásokat Helm chartba, és ellenőrizd `helm lint` + `helm template`-tel.",
      "en": "Package parameterized Kubernetes releases with Helm and validate via `helm lint` + `helm template`.",
      "zh": "用 Helm 封装参数化发布包，并以 `helm lint` 与 `helm template` 校验渲染结果。"
    },
    "agenticNote": {
      "hu": "A `helm template | kubeconform` kombináció egyetlen élő klaszter nélkül is validálja a kiadást.",
      "en": "`helm template | kubeconform` validates every release manifest offline with zero cluster cost.",
      "zh": "`helm template | kubeconform` 无需真实集群即可离线校验所有发布清单。"
    },
    "code": "# templates/deployment.yaml\nreplicas: {{ .Values.replicaCount | default 2 }}\nimage: \"{{ .Values.image.repository }}:{{ .Values.image.tag }}\"\n# Verify offline:\n# helm lint ./chart && helm template ./chart | kubeconform -strict",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "template",
            "v": "default 2"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `default 2` megvédi a chartot hiányzó `values.yaml` mezőnél.",
          "en": "`default 2` guards against omitted values.",
          "zh": "`default 2` 在配置省略时提供安全回退。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "verify",
            "v": "helm + kubeconform"
          }
        ],
        "out": [
          "1 chart(s) linted, 0 failed; kubeconform: 5/5 valid"
        ],
        "explain": {
          "hu": "A renderelt YAML-t azonnal ellenőrzi a `kubeconform -strict`.",
          "en": "Rendered manifests are schema-checked strictly via `kubeconform`.",
          "zh": "渲染出的 YAML 立即交由 `kubeconform -strict` 严格校验。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik parancs rendereli ki lokálisan a Helm sablonokat klaszter nélkül?",
        "en": "Which command renders Helm templates locally without talking to a cluster?",
        "zh": "哪条命令可在不连集群的情况下本地渲染 Helm 模板？"
      },
      "opts": [
        {
          "hu": "`helm template ./chart`",
          "en": "`helm template ./chart`",
          "zh": "`helm template ./chart`"
        },
        {
          "hu": "`helm delete ./chart`",
          "en": "`helm delete ./chart`",
          "zh": "`helm delete ./chart`"
        },
        {
          "hu": "`kubectl exec helm`",
          "en": "`kubectl exec helm`",
          "zh": "`kubectl exec helm`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`helm template` kimenete közvetlenül csövezhető `kubeconform`-ba vagy `trivy config`-ba.",
        "en": "Pipe `helm template` directly into `kubeconform` or `trivy config`.",
        "zh": "`helm template` 输出可直接管道输入 `kubeconform` 或 `trivy config`。"
      }
    }
  },
  {
    "id": "kustomize-overlays",
    "num": 31,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Kustomize Base és Overlay rétegek",
      "en": "Kustomize Base & Environment Overlays",
      "zh": "Kustomize 基础层与环境叠加层"
    },
    "summary": {
      "hu": "Kezelj `dev`/`staging`/`prod` eltéréseket sablon-zűrzavar nélkül, tiszta Kustomize patch-ekkel.",
      "en": "Manage `dev`, `staging`, and `prod` diffs cleanly with template-free Kustomize overlays.",
      "zh": "用无模板污染的 Kustomize 叠加层清晰管理 `dev`/`staging`/`prod` 差异。"
    },
    "agenticNote": {
      "hu": "A tiszta YAML patch-ek sokkal könnyebben és hibamentesebben szerkeszthetőek AI ágensek számára, mint a bonyolult Go-sablonok.",
      "en": "Plain YAML patches are far less error-prone for AI coding agents than nested Go templates.",
      "zh": "纯 YAML 补丁比嵌套 Go 模板更不容易让 AI 编程智能体出错。"
    },
    "code": "# overlays/prod/kustomization.yaml\napiVersion: kustomize.config.k8s.io/v1beta1\nkind: Kustomization\nresources: [../../base]\nimages:\n  - name: weather-api\n    newTag: \"1.4.2\"\nreplicas:\n  - name: weather-api\n    count: 4",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "base",
            "v": "../../base"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Örökli a közös alap erőforrásokat másolás nélkül.",
          "en": "Inherits shared base manifests without copy-pasting.",
          "zh": "直接复用基础清单，避免复制粘贴。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "prod",
            "v": "v1.4.2 x4"
          }
        ],
        "out": [
          "kubectl kustomize overlays/prod | kubeconform -> OK"
        ],
        "explain": {
          "hu": "Csak a verzió és a replikaszám tér el élesben.",
          "en": "Overrides only image tag and replica count cleanly.",
          "zh": "仅精准覆盖镜像版本与副本数。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a Kustomize legnagyobb erőssége a Helm-mel összevetve?",
        "en": "What is Kustomize's key strength alongside Helm?",
        "zh": "与 Helm 相比，Kustomize 的核心优势是什么？"
      },
      "opts": [
        {
          "hu": "Tiszta, sablonmentes YAML rétegeket (base + overlay) használ, beépítve a `kubectl -k`-ba",
          "en": "Uses pure template-free YAML base/overlays built directly into `kubectl -k`",
          "zh": "使用纯 YAML 无模板叠加机制，且内置于 `kubectl -k`"
        },
        {
          "hu": "Nem igényel YAML-t",
          "en": "Requires no YAML",
          "zh": "不需要 YAML"
        },
        {
          "hu": "Beépített adatbázisa van",
          "en": "Includes a database",
          "zh": "内置数据库"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Sokan együtt használják: harmadik feles chartok Helm-mel, saját appok Kustomize-zal.",
        "en": "Many teams pair Helm for vendor charts with Kustomize for in-house overlays.",
        "zh": "常见实践是用 Helm 管第三方组件，用 Kustomize 管自研服务环境叠加。"
      }
    }
  },
  {
    "id": "kubeconform-ci",
    "num": 32,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "`kubeconform` & Policy-as-Code validáció",
      "en": "`kubeconform` & Policy-as-Code Gates",
      "zh": "`kubeconform` 与策略即代码门禁"
    },
    "summary": {
      "hu": "Ellenőrizd a K8s manifesteket szigorú OpenAPI sémával (`-strict`) még a klaszter elérése előtt.",
      "en": "Validate Kubernetes manifests against strict OpenAPI schemas (`-strict`) before touching any cluster.",
      "zh": "在触碰任何集群之前，用 `-strict` 严格 OpenAPI Schema 校验 K8s 清单。"
    },
    "agenticNote": {
      "hu": "A `kubeconform -strict` azonnal kiszűri az elgépelt mezőneveket (pl. `replica:` `replicas:` helyett), amelyeket az LLM gyakran generál.",
      "en": "`kubeconform -strict` instantly catches misspelled YAML keys (like `replica:` instead of `replicas:`).",
      "zh": "`kubeconform -strict` 可秒抓 LLM 常见的拼写错误字段（如把 `replicas` 写成 `replica`）。"
    },
    "code": "kubeconform -strict -summary \\\n  -kubernetes-version 1.31.0 \\\n  k8s/",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "strict",
            "v": "reject unknown keys"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`-strict` elutasít minden nem létező YAML mezőt.",
          "en": "`-strict` rejects unknown/misspelled fields immediately.",
          "zh": "`-strict` 立即拒绝未知或拼错字段。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "k8s",
            "v": "v1.31.0 schema"
          }
        ],
        "out": [
          "Summary: 8 resources found in 4 files - Valid: 8, Invalid: 0, Errors: 0"
        ],
        "explain": {
          "hu": "Célzott K8s verzióhoz ellenőrzi a már elavult API-kat is.",
          "en": "Checks against the exact target cluster Kubernetes version.",
          "zh": "按目标集群精确版本号校验废弃 API。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit fog el a `kubeconform -strict`, amit a laza YAML parser átengedne?",
        "en": "What does `kubeconform -strict` catch that a basic YAML parser misses?",
        "zh": "`kubeconform -strict` 能抓到普通 YAML 解析器漏掉的什么错误？"
      },
      "opts": [
        {
          "hu": "Elgépelt vagy ismeretlen Kubernetes mezőneveket és rossz típusokat",
          "en": "Misspelled or unknown Kubernetes schema fields and wrong value types",
          "zh": "拼写错误或未知的 K8s Schema 字段与错误值类型"
        },
        {
          "hu": "Csak üres sorokat",
          "en": "Only blank lines",
          "zh": "仅空行"
        },
        {
          "hu": "A fájl tulajdonosát",
          "en": "File ownership",
          "zh": "文件所有者"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig futtasd a `kubeconform -strict`-et PR-ekben és ágens-kapukban.",
        "en": "Run `kubeconform -strict` in every PR and agent verification hook.",
        "zh": "在每次 PR 与智能体校验钩子中必跑 `kubeconform -strict`。"
      }
    }
  },
  {
    "id": "gitops-argocd",
    "num": 33,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Deklaratív GitOps és Drift-detektálás",
      "en": "Declarative GitOps & Drift Detection",
      "zh": "声明式 GitOps 与配置漂移检测"
    },
    "summary": {
      "hu": "A Git repó az egyetlen igazságforrás: az ArgoCD/Flux automatikusan szinkronizálja és jelzi a kézi eltéréseket.",
      "en": "Treat Git as the single source of truth so ArgoCD/Flux detects and heals manual cluster drift.",
      "zh": "以 Git 为唯一事实来源，由 ArgoCD/Flux 自动同步并修复手动漂移。"
    },
    "agenticNote": {
      "hu": "Az autonóm ágensek SOHA nem futtatnak vakon `kubectl edit`-et élesben — Git PR-t nyitnak, amit GitOps szinkronizál!",
      "en": "Autonomous agents never run raw `kubectl edit` in prod — they open audited GitOps PRs!",
      "zh": "自主智能体绝不在生产直接 `kubectl edit`，而是提交经审计的 GitOps PR！"
    },
    "code": "apiVersion: argoproj.io/v1alpha1\nkind: Application\nmetadata:\n  name: weather-prod\nspec:\n  source:\n    repoURL: https://github.com/ngdgabi/weather-gitops\n    path: overlays/prod\n  syncPolicy:\n    automated: { prune: true, selfHeal: true }",
    "steps": [
      {
        "line": 7,
        "state": [
          {
            "k": "source",
            "v": "Git overlays/prod"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A kívánt állapot verziózott és auditálható Gitben.",
          "en": "Desired cluster state lives in versioned, reviewed Git.",
          "zh": "期望集群状态保存在可审计的 Git 版本库中。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "selfHeal",
            "v": "true"
          }
        ],
        "out": [
          "ArgoCD: weather-prod Synced & Healthy (0 drift)"
        ],
        "explain": {
          "hu": "A `selfHeal: true` automatikusan visszaállítja a kézi `kubectl` módosításokat.",
          "en": "`selfHeal: true` reverts unauthorized manual cluster edits automatically.",
          "zh": "`selfHeal: true` 自动回滚未经授权的手动线上改动。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb a GitOps PR munkafolyamat az ágens által futtatott közvetlen `kubectl apply`-nál élesben?",
        "en": "Why is a GitOps PR workflow safer than letting an agent run `kubectl apply` directly in prod?",
        "zh": "为什么 GitOps PR 流程比允许智能体在生产直接执行 `kubectl apply` 更安全？"
      },
      "opts": [
        {
          "hu": "Minden változás auditálható, CI-ellenőrzött, jóváhagyható és egyetlen `git revert`-tel visszavonható",
          "en": "Every change is audited, CI-validated, reviewable, and reversible via a single `git revert`",
          "zh": "每次变更均可审计、经 CI 校验、可审批且可用一次 `git revert` 秒级回滚"
        },
        {
          "hu": "A `kubectl` nem támogatja a YAML-t",
          "en": "`kubectl` does not support YAML",
          "zh": "`kubectl` 不支持 YAML"
        },
        {
          "hu": "Nem igényel hálózatot",
          "en": "Needs no network",
          "zh": "不需要网络"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "GitOps + Policy-as-Code a biztonságos autonóm infrastruktúra alappillére.",
        "en": "GitOps plus Policy-as-Code is the backbone of safe autonomous ops.",
        "zh": "GitOps 加策略即代码是安全自主运维的核心基石。"
      }
    }
  },
  {
    "id": "k8s-otel-logging",
    "num": 34,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Megfigyelhetőség: OpenTelemetry & Strukturált Pod Logok",
      "en": "Observability: OpenTelemetry & Pod Logs",
      "zh": "可观测性：OpenTelemetry 与 Pod 日志"
    },
    "summary": {
      "hu": "Írj JSON logokat stdout-ra és exportálj OTLP trace-eket a konténer mellől.",
      "en": "Stream structured JSON logs to stdout and export OTLP traces/metrics to a collector.",
      "zh": "将结构化 JSON 日志写至 stdout，并向采集器导出 OTLP 链路追踪与指标。"
    },
    "agenticNote": {
      "hu": "A `trace_id` összeköti az AI ágens kérését az összes alatta futó K8s mikroszolgáltatással.",
      "en": "`trace_id` correlates every AI agent tool call across downstream Kubernetes microservices.",
      "zh": "`trace_id` 将每次 AI 智能体工具调用与下游 K8s 微服务串联起来。"
    },
    "code": "env:\n  - name: OTEL_EXPORTER_OTLP_ENDPOINT\n    value: \"http://otel-collector.observability:4317\"\n  - name: OTEL_SERVICE_NAME\n    value: \"weather-api\"\n  - name: LOG_FORMAT\n    value: \"json\"",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "otlp",
            "v": "gRPC :4317"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Szabványos OTLP végpontra küldi a span-eket és metrikákat.",
          "en": "Exports vendor-neutral spans and metrics over OTLP.",
          "zh": "通过厂商中立的 OTLP 协议上报追踪与指标。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "logs",
            "v": "stdout JSON"
          }
        ],
        "out": [
          "{\"svc\":\"weather-api\",\"trace_id\":\"4bf92f\",\"online\":2}"
        ],
        "explain": {
          "hu": "A konténer nem ír helyi logfájlt: a node agent gyűjti a stdout JSON-t.",
          "en": "Containers write JSON to stdout for node-level log collectors.",
          "zh": "容器直接输出 JSON 到 stdout，由节点采集器统一收集。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hová írja egy 12-factor Kubernetes konténer a naplóit?",
        "en": "Where should a 12-factor Kubernetes container write its logs?",
        "zh": "遵循 12-Factor 的 Kubernetes 容器应将日志写到哪里？"
      },
      "opts": [
        {
          "hu": "Strukturált formában stdout/stderr-re (nem helyi lemezfájlba)",
          "en": "Structured logs to stdout/stderr (not local container files)",
          "zh": "以结构化格式输出到 stdout/stderr（而非容器本地文件）"
        },
        {
          "hu": "A `/var/log/app.txt` fájlba rotáció nélkül",
          "en": "To `/var/log/app.txt` without rotation",
          "zh": "无轮转写入 `/var/log/app.txt`"
        },
        {
          "hu": "Az SQL adatbázisba",
          "en": "Into the SQL database",
          "zh": "写入 SQL 数据库"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így a `kubectl logs` és a Fluent Bit/Vector gyűjtők zökkenőmentesen működnek.",
        "en": "Enables seamless `kubectl logs` and DaemonSet log collection.",
        "zh": "便于 `kubectl logs` 与 DaemonSet 采集器无缝对接。"
      }
    }
  },
  {
    "id": "k8s-debugging",
    "num": 35,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "K8s hibaelhárítás (`describe`, `logs --previous`, `debug`)",
      "en": "K8s Triage (`describe`, `logs --previous`, `debug`)",
      "zh": "K8s 排障（`describe`、`logs --previous`、`debug`）"
    },
    "summary": {
      "hu": "Vizsgálj `CrashLoopBackOff` Podokat `--previous` loggal és `kubectl debug` efemer konténerrel `distroless` esetén.",
      "en": "Diagnose `CrashLoopBackOff` with `logs --previous` and inspect `distroless` Pods using ephemeral `kubectl debug`.",
      "zh": "用 `logs --previous` 排查 `CrashLoopBackOff`，并用临时调试容器 `kubectl debug` 诊断 `distroless` Pod。"
    },
    "agenticNote": {
      "hu": "Így a `distroless` konténer élesben shell-mentes marad, de incidensnél 1 paranccsal vizsgálható.",
      "en": "Keeps production `distroless` containers shell-free while enabling instant incident inspection.",
      "zh": "让生产 `distroless` 保持无 Shell 加固，同时故障时一条命令即可介入诊断。"
    },
    "code": "kubectl describe pod weather-api-0 | tail -n 15\nkubectl logs weather-api-0 --previous\nkubectl debug -it weather-api-0 --image=busybox:1.36 --target=weather",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "events",
            "v": "describe"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `describe` alján láthatók a Scheduler, ImagePull és Probe események.",
          "en": "`describe` Events reveal image pull, scheduling, or probe failures.",
          "zh": "`describe` 底部事件会显示镜像拉取、调度或探针失败原因。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "crash",
            "v": "--previous"
          }
        ],
        "out": [
          "panic: missing SENSOR_ENDPOINT"
        ],
        "explain": {
          "hu": "`--previous` az előző összeomlott példány logját mutatja meg.",
          "en": "`--previous` fetches logs from the last crashed container instance.",
          "zh": "`--previous` 获取上一次崩溃容器的遗留日志。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "ephemeral",
            "v": "shared PID ns"
          }
        ],
        "out": [
          "Targeting container \"weather\" with ephemeral debug container"
        ],
        "explain": {
          "hu": "Efemer konténer csatlakozik a futó `distroless` Pod PID-névteréhez módosítás nélkül.",
          "en": "Attaches an ephemeral debugger to the `distroless` Pod's PID namespace.",
          "zh": "向 `distroless` Pod 附加临时调试容器共享进程命名空间。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan tudsz egy shell nélküli `distroless` Podot hibakeresni Kubernetes-ben?",
        "en": "How can you debug a shell-less `distroless` Pod in Kubernetes?",
        "zh": "如何在 Kubernetes 中调试不含 Shell 的 `distroless` Pod？"
      },
      "opts": [
        {
          "hu": "`kubectl debug` efemer konténer csatolásával (`--target=...`)",
          "en": "Attach an ephemeral container with `kubectl debug --target=...`",
          "zh": "使用 `kubectl debug --target=...` 挂载临时调试容器"
        },
        {
          "hu": "Át kell írni az image-t Ubuntu-ra",
          "en": "Rebuild the image on Ubuntu",
          "zh": "必须改用 Ubuntu 基础镜像"
        },
        {
          "hu": "Lehetetlen",
          "en": "It is impossible",
          "zh": "完全无法调试"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az efemer konténerek összeegyeztetik a szigorú biztonságot a gyors diagnosztikával.",
        "en": "Ephemeral containers combine distroless hardening with fast live triage.",
        "zh": "临时容器兼顾了极简安全与极速线上排障。"
      }
    }
  },
  {
    "id": "k8s-graceful-drain",
    "num": 36,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Elegáns leállás (`preStop` és `terminationGracePeriodSeconds`)",
      "en": "Graceful Shutdown (`preStop` & Drain)",
      "zh": "优雅停机（`preStop` 与流量摘除）"
    },
    "summary": {
      "hu": "Kerüld el az 502-es hibákat frissítéskor 5 másodperces `preStop` késleltetéssel, míg a kube-proxy frissül.",
      "en": "Eliminate rollout 502s with a short `preStop` sleep while kube-proxy/Ingress drains endpoints.",
      "zh": "通过短暂 `preStop` 钩子等待 kube-proxy/Ingress 摘除端点，彻底消除发版 502。"
    },
    "agenticNote": {
      "hu": "Az aszinkron EndpointSlice terjedés miatt a `preStop` az egyik legfontosabb éles K8s fogás.",
      "en": "Because EndpointSlice updates propagate asynchronously, `preStop` is essential for zero-502 deploys.",
      "zh": "由于 EndpointSlice 异步传播，`preStop` 是零 502 滚动发版的关键技巧。"
    },
    "code": "terminationGracePeriodSeconds: 30\ncontainers:\n  - name: weather-api\n    lifecycle:\n      preStop:\n        exec:\n          command: [\"sh\", \"-c\", \"sleep 5\"]",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "hook",
            "v": "preStop 5s"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Pod kikerül az Endpoints-ból, és 5 másodpercig még kiszolgálja a beeső kéréseket.",
          "en": "Pod leaves Endpoints while draining in-flight requests for 5 seconds.",
          "zh": "Pod 摘除端点期间继续处理在途请求 5 秒。"
        }
      },
      {
        "line": 0,
        "state": [
          {
            "k": "grace",
            "v": "30s SIGTERM"
          }
        ],
        "out": [
          "Zero 502 errors across 10,000 rollout requests"
        ],
        "explain": {
          "hu": "Ezután kap `SIGTERM`-et az alkalmazás, és 25 másodperce marad a tiszta zárásra.",
          "en": "Then `SIGTERM` arrives with 25s remaining to close connections cleanly.",
          "zh": "随后发送 `SIGTERM`，留足 25 秒优雅关闭连接。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért csökkenti nullára a 502-es hibákat a `preStop: sleep 5` hook frissítéskor?",
        "en": "Why does a `preStop: sleep 5` hook eliminate rollout 502 errors?",
        "zh": "为什么 `preStop: sleep 5` 能消除滚动发布中的 502 错误？"
      },
      "opts": [
        {
          "hu": "Időt ad a kube-proxy-nak és az Ingress-nek, hogy eltávolítsa a Pod IP-jét, mielőtt a szerver leállna",
          "en": "Gives kube-proxy and Ingress time to stop routing to the Pod before the process exits",
          "zh": "为 kube-proxy 和 Ingress 留出摘除 Pod IP 的传播时间，再关闭进程"
        },
        {
          "hu": "Gyorsítja a Docker buildet",
          "en": "Speeds up Docker builds",
          "zh": "加快 Docker 构建"
        },
        {
          "hu": "Növeli a RAM-ot",
          "en": "Increases RAM",
          "zh": "增加内存"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Enélkül a `SIGTERM` és az Endpoints eltávolítás párhuzamosan fut, versenyt (race) okozva.",
        "en": "Without it, `SIGTERM` races against asynchronous endpoint removal.",
        "zh": "否则 `SIGTERM` 与端点摘除并发竞争，导致在途请求 502。"
      }
    }
  },
  {
    "id": "llm-local-container",
    "num": 37,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Helyi LLM futtató konténerizálása (Ollama / vLLM)",
      "en": "Containerizing Local LLMs (Ollama / vLLM)",
      "zh": "本地大模型容器化（Ollama / vLLM）"
    },
    "summary": {
      "hu": "Futtass reprodukálható OpenAI-kompatibilis modell-szervert dedikált model-cache kötettel.",
      "en": "Serve reproducible OpenAI-compatible models with a persistent model-weights volume.",
      "zh": "用持久化模型权重卷运行可复现的 OpenAI 兼容推理服务。"
    },
    "agenticNote": {
      "hu": "A külön model-volume megakadályozza a több GB-os súlyok újraletöltését konténer-újraindításkor.",
      "en": "A dedicated weights volume avoids redownloading multi-GB checkpoints on every restart.",
      "zh": "独立权重卷避免容器每次重启都重新下载数 GB 模型文件。"
    },
    "code": "services:\n  vllm:\n    image: vllm/vllm-openai:v0.6.3\n    volumes: [\"model_cache:/root/.cache/huggingface\"]\n    ports: [\"127.0.0.1:8000:8000\"]\n    command: [\"--model\", \"Qwen/Qwen2.5-7B-Instruct\", \"--max-model-len\", \"8192\"]",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "cache",
            "v": "persistent volume"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A modell súlyai perzisztens kötetben maradnak.",
          "en": "Model weights persist across container upgrades.",
          "zh": "模型权重在容器升级间持久化保留。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "api",
            "v": "OpenAI /v1"
          }
        ],
        "out": [
          "vLLM serving OpenAI API at http://127.0.0.1:8000/v1"
        ],
        "explain": {
          "hu": "A `--max-model-len` kiszámítható KV-cache VRAM keretet ad.",
          "en": "`--max-model-len` bounds KV-cache GPU memory deterministically.",
          "zh": "`--max-model-len` 确定性约束 KV-Cache 显存占用。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `model_cache` kötetet csatolni egy LLM inferencia konténerhez?",
        "en": "Why mount a persistent `model_cache` volume on an LLM inference container?",
        "zh": "为什么应为 LLM 推理容器挂载持久化 `model_cache` 卷？"
      },
      "opts": [
        {
          "hu": "Elkerüli a több GB-os modell-súlyok újraletöltését minden konténer-indításkor",
          "en": "Avoids re-downloading multi-GB model weights on every container start",
          "zh": "避免每次启动容器都重复下载数 GB 模型权重"
        },
        {
          "hu": "Kétszer gyorsabb a JSON",
          "en": "Makes JSON twice as fast",
          "zh": "让 JSON 快两倍"
        },
        {
          "hu": "Törli a GPU drivert",
          "en": "Removes GPU drivers",
          "zh": "卸载 GPU 驱动"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Gyors cold-start és kiszámítható sávszélesség alapfeltétele.",
        "en": "Essential for fast cold-starts and offline/air-gapped deployments.",
        "zh": "快速冷启动与离线部署的必要条件。"
      }
    }
  },
  {
    "id": "llm-gpu-scheduling",
    "num": 38,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "GPU ütemezés és Node Affinity K8s-ben",
      "en": "GPU Scheduling & Node Affinity in K8s",
      "zh": "K8s 中的 GPU 调度与节点亲和性"
    },
    "summary": {
      "hu": "Kérj dedikált `nvidia.com/gpu: 1` erőforrást és `tolerations`-t, hogy csak AI workload kerüljön drága GPU node-okra.",
      "en": "Request `nvidia.com/gpu: 1` with matching `tolerations` so web Pods never squat on expensive GPU nodes.",
      "zh": "通过 `nvidia.com/gpu: 1` 与容忍度配置，避免普通服务挤占昂贵 GPU 节点。"
    },
    "agenticNote": {
      "hu": "A GPU node taint + toleration páros több ezer dollár havi felhő-költséget spórol meg.",
      "en": "Tainting GPU pools prevents idle web pods from blocking GPU autoscaling down to zero.",
      "zh": "给 GPU 节点池打污点可防止普通 Pod 阻塞 GPU 缩容至零，节省巨额云成本。"
    },
    "code": "resources:\n  limits:\n    nvidia.com/gpu: \"1\"\ntolerations:\n  - key: \"nvidia.com/gpu\"\n    operator: \"Exists\"\n    effect: \"NoSchedule\"",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "gpu",
            "v": "1 exclusive"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A GPU csak egész számként adható meg `limits`-ben.",
          "en": "GPUs are requested as whole integers in `limits`.",
          "zh": "GPU 须在 `limits` 中按整数申请。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "taint",
            "v": "NoSchedule tolerated"
          }
        ],
        "out": [
          "Scheduled on gpu-node-l4-01 (1/1 GPU allocated)"
        ],
        "explain": {
          "hu": "Csak a toleration-nel rendelkező inferencia Podok ütemeződnek GPU node-ra.",
          "en": "Only inference Pods with matching tolerations land on GPU nodes.",
          "zh": "只有携带匹配容忍度的推理 Pod 才能调度至 GPU 节点。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért tesznek `NoSchedule` taint-et a Kubernetes GPU node-okra?",
        "en": "Why apply a `NoSchedule` taint to Kubernetes GPU nodes?",
        "zh": "为什么通常给 Kubernetes GPU 节点添加 `NoSchedule` 污点？"
      },
      "opts": [
        {
          "hu": "Hogy a sima CPU-s web Podok ne foglalják el a drága GPU gépeket és ne blokkolják a lekapcsolásukat",
          "en": "So ordinary CPU web Pods don't land on expensive GPU nodes and block scale-to-zero",
          "zh": "防止普通 CPU 服务落到昂贵 GPU 节点上并阻碍其缩容关机"
        },
        {
          "hu": "Hogy letiltsák a GPU-t",
          "en": "To disable the GPU",
          "zh": "为了禁用 GPU"
        },
        {
          "hu": "Hogy töröljék a Podokat",
          "en": "To delete Pods",
          "zh": "为了删除 Pod"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "FinOps alapelv GPU klasztereken.",
        "en": "Core FinOps rule for Kubernetes GPU clusters.",
        "zh": "GPU 集群 FinOps 成本治理核心原则。"
      }
    }
  },
  {
    "id": "llm-gateway-sidecar",
    "num": 39,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "LLM Rate-Limit Gateway & Token Kvóta K8s-ben",
      "en": "LLM Rate-Limit Gateway & Token Quotas",
      "zh": "K8s 中的 LLM 限流网关与 Token 配额"
    },
    "summary": {
      "hu": "Vezesd minden ágens modell-hívását belső AI Gateway Service-en át központi kulcskezeléssel és költségkorláttal.",
      "en": "Route every agent LLM call through an internal AI Gateway Service for centralized keys and budget caps.",
      "zh": "让所有智能体模型调用经由内部 AI 网关，实现密钥集中托管与预算熔断。"
    },
    "agenticNote": {
      "hu": "Így maguk az ágens Podok sosem látják a nyers OpenAI/Anthropic főkulcsot!",
      "en": "Agent Pods never even hold raw upstream provider API keys!",
      "zh": "智能体 Pod 甚至无需持有上游模型提供商的原始 API 主密钥！"
    },
    "code": "apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: ai-gateway-policy\ndata:\n  MAX_TOKENS_PER_MIN: \"60000\"\n  ALLOWED_MODELS: \"gemini-2.5-flash,claude-sonnet\"\n  UPSTREAM_TIMEOUT_MS: \"15000\"",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "quota",
            "v": "60k tok/min"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Központi token-korlát védi a számlát elszabadult ágensektől.",
          "en": "Centralized token cap protects budgets from runaway loops.",
          "zh": "集中式 Token 限额防止失控循环刷爆账单。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "models",
            "v": "allowlist"
          }
        ],
        "out": [
          "AI Gateway: model allowlist & 60k TPM budget active"
        ],
        "explain": {
          "hu": "Csak jóváhagyott modellek hívhatók a klaszteren belülről.",
          "en": "Restricts internal Pods strictly to approved models.",
          "zh": "仅允许集群内部调用经批准的模型列表。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a fő biztonsági előnye egy belső AI Gateway Service-nek K8s-ben?",
        "en": "What is the main security benefit of an internal K8s AI Gateway Service?",
        "zh": "在 K8s 中部署内部 AI 网关的主要安全收益是什么？"
      },
      "opts": [
        {
          "hu": "A külső LLM főkulcsok egyetlen helyen maradnak, és központi token/modell-korlát érvényesül",
          "en": "Upstream API keys stay centralized and token/model budgets are enforced uniformly",
          "zh": "上游 API 主密钥集中保管，并统一执行 Token 与模型白名单限流"
        },
        {
          "hu": "Nincs szükség hálózatra",
          "en": "Eliminates networking",
          "zh": "无需网络"
        },
        {
          "hu": "Ingyenessé teszi a GPU-t",
          "en": "Makes GPUs free",
          "zh": "让 GPU 免费"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kompromittált ágens Pod esetén azonnal visszavonható a belső tokenje.",
        "en": "Compromised agent Pods can be revoked without rotating global vendor keys.",
        "zh": "即使单个智能体 Pod 失陷，也可直接吊销其内部凭证而无需轮换全局主密钥。"
      }
    }
  },
  {
    "id": "weather-1-container",
    "num": 40,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 1: Konténerizált Weather Aggregator",
      "en": "Weather 1: Containerized Weather Aggregator",
      "zh": "气象站 1：容器化气象聚合服务"
    },
    "summary": {
      "hu": "Csomagold a Weather telemetria-szolgáltatást nem-root, kis méretű konténerbe, ahol a kikapcsolt szenzor `null`.",
      "en": "Package the Weather telemetry service in a hardened non-root image treating offline sensors as `null`.",
      "zh": "将气象遥测服务打包为加固非 root 镜像，以 `null` 表示离线站点。"
    },
    "agenticNote": {
      "hu": "Ugyanez a konténer fut helyben Compose-ban és élesben Kubernetes Deploymentben.",
      "en": "The exact same immutable image runs locally in Compose and in production K8s.",
      "zh": "同一不可变镜像无缝运行于本地 Compose 与生产 K8s。"
    },
    "code": "FROM python:3.12-alpine\nRUN adduser -D -u 10001 weather\nWORKDIR /app\nCOPY --chown=10001:10001 weather_srv.py .\nUSER 10001:10001\nEXPOSE 8080\nCMD [\"python\", \"weather_srv.py\"]",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "user",
            "v": "10001"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minimális Alpine image dedikált 10001-es felhasználóval.",
          "en": "Minimal Alpine image with numeric non-root UID 10001.",
          "zh": "轻量化 Alpine 镜像搭配数字非 root UID 10001。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "port",
            "v": "8080"
          }
        ],
        "out": [
          "weather-srv listening on :8080 (uid=10001)"
        ],
        "explain": {
          "hu": "Nem-privilegizált 8080-as porton hallgat (root nélkül).",
          "en": "Listens on unprivileged port 8080 without needing root.",
          "zh": "在非特权端口 8080 监听，无需 root。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért a 8080-as portot használja a konténer a 80-as helyett?",
        "en": "Why does the non-root container listen on port 8080 instead of 80?",
        "zh": "为什么非 root 容器监听 8080 端口而不是 80？"
      },
      "opts": [
        {
          "hu": "1024 alatti portokhoz `NET_BIND_SERVICE`/root kellene; a K8s Service átfordítja 80 -> 8080-ra",
          "en": "Ports <1024 need extra capabilities; Kubernetes Service cleanly maps 80 -> 8080",
          "zh": "低于 1024 的端口需要额外权限；K8s Service 可直接将 80 映射至 8080"
        },
        {
          "hu": "A 80-as port nem létezik HTTP-ben",
          "en": "Port 80 doesn't exist",
          "zh": "HTTP 没有 80 端口"
        },
        {
          "hu": "A 8080 kétszer gyorsabb",
          "en": "8080 is twice as fast",
          "zh": "8080 快一倍"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így `capabilities.drop: [ALL]` mellett gond nélkül fut a Pod.",
        "en": "Allows running cleanly with `capabilities.drop: [ALL]`.",
        "zh": "从而可在 `capabilities.drop: [ALL]` 条件下平稳运行。"
      }
    }
  },
  {
    "id": "weather-2-configmap",
    "num": 41,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 2: Szenzor JSON ConfigMap (`null` vs `0`)",
      "en": "Weather 2: Sensor ConfigMap (`null` vs `0`)",
      "zh": "气象站 2：传感器 ConfigMap（`null` 对比 `0`）"
    },
    "summary": {
      "hu": "Tárolj három állomás-mérést JSON-ben, ahol a hiányzó szenzor `null`, a fagyáspont pedig pontos `0`.",
      "en": "Store station readings in a ConfigMap where offline is JSON `null` and freezing is exact `0`.",
      "zh": "在 ConfigMap 中以 JSON `null` 表示离线，以精确 `0` 表示冰点。"
    },
    "agenticNote": {
      "hu": "A YAML `null` és `0` különbsége kulcsfontosságú: sose írj alapértelmezett `0`-t offline szenzorra!",
      "en": "Distinguishing YAML/JSON `null` from `0` prevents false warm-station alerts in winter.",
      "zh": "严格区分 YAML/JSON `null` 与 `0`，防止冬季误报离线站为最暖站点。"
    },
    "code": "apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: weather-readings\ndata:\n  stations.json: |\n    [{\"name\":\"Hill\",\"tempC\":0},{\"name\":\"Park\",\"tempC\":-4},{\"name\":\"Lake\",\"tempC\":null}]",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "Hill",
            "v": "0"
          },
          {
            "k": "Park",
            "v": "-4"
          },
          {
            "k": "Lake",
            "v": "null"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `|` blokk-skalár pontosan megőrzi a JSON tartalmat.",
          "en": "The `|` block scalar preserves raw JSON cleanly inside YAML.",
          "zh": "`|` 块标量完整保留内部 JSON 格式。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "online",
            "v": "2/3"
          }
        ],
        "out": [
          "ConfigMap weather-readings validated (Hill=0, Park=-4, Lake=null)"
        ],
        "explain": {
          "hu": "`Hill` valós `0°C`, `Lake` egyértelműen `null` (offline).",
          "en": "`Hill` is real `0°C`, while `Lake` is explicitly `null` (offline).",
          "zh": "`Hill` 是真实 `0°C`，`Lake` 明确为 `null`（离线）。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan viselkedik a `stations.json` feldolgozója `tempC: 0` vs `tempC: null` esetén?",
        "en": "How must the aggregator treat `tempC: 0` vs `tempC: null`?",
        "zh": "聚合器应如何区分 `tempC: 0` 与 `tempC: null`？"
      },
      "opts": [
        {
          "hu": "`0` érvényes online mérés; `null` offline és kimarad a rangsorból",
          "en": "`0` is a valid online reading; `null` is offline and excluded from ranking",
          "zh": "`0` 是有效在线读数；`null` 表示离线并排除在排序外"
        },
        {
          "hu": "Mindkettőt törli",
          "en": "Drops both",
          "zh": "两者都丢弃"
        },
        {
          "hu": "Mindkettőt 0-nak veszi",
          "en": "Treats both as 0",
          "zh": "两者都当成 0"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez a Weather Desk alapszabálya minden nyelven és platformon.",
        "en": "This invariant holds across every language and deployment layer.",
        "zh": "这是跨语言与跨平台的核心数据不变量。"
      }
    }
  },
  {
    "id": "weather-3-compose-stack",
    "num": 42,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 3: Helyi Compose Telemetria Stack",
      "en": "Weather 3: Local Compose Telemetry Stack",
      "zh": "气象站 3：本地 Compose 遥测栈"
    },
    "summary": {
      "hu": "Köss össze `weather-api` és `sensor-sim` konténereket belső hálózaton healthcheck-kel.",
      "en": "Connect `weather-api` and `sensor-sim` on an internal Compose network with healthchecks.",
      "zh": "在内部 Compose 网络中串联 `weather-api` 与 `sensor-sim` 并配置健康检查。"
    },
    "agenticNote": {
      "hu": "Így az ágens lokálisan képes fagyhullámot és teljes áramszünetet szimulálni éles deploy előtt.",
      "en": "Lets agents simulate cold snaps and total outages locally before pushing images.",
      "zh": "让智能体在推送镜像前即可本地模拟寒潮与全站断电。"
    },
    "code": "services:\n  weather-api:\n    build: .\n    read_only: true\n    tmpfs: [\"/tmp\"]\n    networks: [telemetry]\n    healthcheck:\n      test: [\"CMD\", \"wget\", \"-qO-\", \"http://127.0.0.1:8080/health\"]\nnetworks:\n  telemetry:\n    internal: true",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "rootfs",
            "v": "read_only"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Már lokálisan is ugyanazt a read-only biztonságot teszteljük, mint K8s-ben.",
          "en": "Tests the exact same `read_only` security posture locally as in K8s.",
          "zh": "在本地即验证与 K8s 相同的只读安全基线。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "net",
            "v": "internal"
          }
        ],
        "out": [
          "weather-api (healthy) on isolated telemetry network"
        ],
        "explain": {
          "hu": "Belső hálózat külső egress nélkül.",
          "en": "Isolated internal network with zero external egress.",
          "zh": "零公网出口的内部隔离网络。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes már Compose-ban bekapcsolni a `read_only: true`-t?",
        "en": "Why enable `read_only: true` already in local `compose.yaml`?",
        "zh": "为什么在本地 `compose.yaml` 就应开启 `read_only: true`？"
      },
      "opts": [
        {
          "hu": "Így már fejlesztéskor kiderül, ha a kód a root fájlrendszerre próbál írni, nem csak K8s élesítésnél",
          "en": "Catches unintended rootfs writes during local dev instead of failing in K8s prod",
          "zh": "在本地开发阶段就暴露意外写根盘行为，避免等到生产 K8s 才崩溃"
        },
        {
          "hu": "Gyorsítja a Wi-Fi-t",
          "en": "Speeds up Wi-Fi",
          "zh": "加速 Wi-Fi"
        },
        {
          "hu": "Kikapcsolja a CPU-t",
          "en": "Disables CPU",
          "zh": "关闭 CPU"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A dev/prod paritás megspórolja a késői infrastruktúra-meglepetéseket.",
        "en": "Dev/prod security parity eliminates late deployment surprises.",
        "zh": "开发与生产安全一致可消除上线前夕的意外故障。"
      }
    }
  },
  {
    "id": "weather-4-k8s-deploy",
    "num": 43,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 4: Hardened K8s Deployment + Probes",
      "en": "Weather 4: Hardened K8s Deployment + Probes",
      "zh": "气象站 4：加固 K8s Deployment 与探针"
    },
    "summary": {
      "hu": "Telepítsd a Weather szolgáltatást 2 replikával, `securityContext`-tel és readiness/liveness probe-okkal.",
      "en": "Deploy Weather API with 2 replicas, hardened `securityContext`, and readiness/liveness probes.",
      "zh": "以 2 副本、加固 `securityContext` 及就绪/存活探针部署气象 API。"
    },
    "agenticNote": {
      "hu": "Minden Pod megfelel a Restricted PSS-nek és `kubeconform -strict`-tel ellenőrzött.",
      "en": "Every Pod satisfies Restricted PSS and passes `kubeconform -strict`.",
      "zh": "所有 Pod 满足 Restricted 安全标准并通过 `kubeconform -strict`。"
    },
    "code": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: weather-report\nspec:\n  replicas: 2\n  selector:\n    matchLabels: { app: weather-report }\n  template:\n    metadata:\n      labels: { app: weather-report }\n    spec:\n      automountServiceAccountToken: false\n      containers:\n        - name: api\n          image: ghcr.io/ngdgabi/weather:1.0\n          securityContext: { runAsNonRoot: true, runAsUser: 10001, readOnlyRootFilesystem: true, allowPrivilegeEscalation: false }",
    "steps": [
      {
        "line": 12,
        "state": [
          {
            "k": "SA token",
            "v": "not mounted"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az API nem hívja a K8s vezérlősíkot, ezért letiltjuk a token csatolást.",
          "en": "Disables K8s API token mounting since the weather API needs none.",
          "zh": "该服务无需访问 K8s 控制面，故关闭令牌自动挂载。"
        }
      },
      {
        "line": 16,
        "state": [
          {
            "k": "hardening",
            "v": "Restricted PSS"
          }
        ],
        "out": [
          "deployment.apps/weather-report created (2/2 Ready)"
        ],
        "explain": {
          "hu": "Teljesen zárt, nem-root, read-only konténer fut élesben.",
          "en": "Fully hardened non-root, read-only container running cleanly.",
          "zh": "完全加固的非 root 只读容器稳定运行。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `automountServiceAccountToken: false`-t beállítani a legtöbb alkalmazás-Podon?",
        "en": "Why set `automountServiceAccountToken: false` on ordinary application Pods?",
        "zh": "为什么普通业务 Pod 应设置 `automountServiceAccountToken: false`？"
      },
      "opts": [
        {
          "hu": "Ha a Pod nem hívja a K8s API-t, felesleges tokent ne lehessen ellopni belőle",
          "en": "Pods that never call the Kubernetes API shouldn't hold a stealable API token",
          "zh": "无需调用 K8s API 的 Pod 不应挂载可被窃取的集群令牌"
        },
        {
          "hu": "Gyorsítja a JSON feldolgozást",
          "en": "Speeds up JSON parsing",
          "zh": "加速 JSON 解析"
        },
        {
          "hu": "Kötelező minden Ingress-hez",
          "en": "Required for Ingress",
          "zh": "Ingress 强制要求"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Minimális támadási felület minden workloadnál.",
        "en": "Minimize credentials present inside every running Pod.",
        "zh": "在每个运行中的 Pod 内都将凭据暴露面降至最低。"
      }
    }
  },
  {
    "id": "weather-5-outage-probe",
    "num": 44,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 5: Teljes szenzor-kimaradás & Degraded állapot",
      "en": "Weather 5: Total Outage & Degraded Telemetry",
      "zh": "气象站 5：全站离线与降级遥测"
    },
    "summary": {
      "hu": "Teljes szenzor-kimaradásnál a Pod maradjon élő (`/live` 200), és adjon tiszta `{\"status\":\"outage\",\"warmest\":null}` választ.",
      "en": "During a total sensor outage, keep `/live` 200 (don't crash-loop!) and return clean `{\"status\":\"outage\",\"warmest\":null}`.",
      "zh": "全站离线时保持 `/live` 200（避免崩溃循环），并返回规范的 `{\"status\":\"outage\",\"warmest\":null}`。"
    },
    "agenticNote": {
      "hu": "A Pod újraindítása nem javít meg egy kikapcsolt külső hőmérőt — a helyes válasz az explicit `null` telemetria!",
      "en": "Restarting the Pod won't fix dead external sensors — explicit `null` telemetry is the right contract!",
      "zh": "重启 Pod 修不好断电的外部温度计——显式 `null` 遥测才是正确契约！"
    },
    "code": "# GET /report when Hill=null, Park=null, Lake=null\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{\"status\":\"outage\",\"online\":0,\"warmest\":null}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "liveness",
            "v": "200 OK (no crashloop)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A szolgáltatás egészségesen közli, hogy 0 szenzor aktív — nem dob 500-at vagy `CrashLoopBackOff`-ot.",
          "en": "Service stays healthy and reports 0 active sensors instead of crash-looping.",
          "zh": "服务稳定汇报 0 个在线站，不触发崩溃循环。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "warmest",
            "v": "null"
          }
        ],
        "out": [
          "{\"status\":\"outage\",\"online\":0,\"warmest\":null}"
        ],
        "explain": {
          "hu": "A Prometheus riasztás a `weather_online_sensors == 0` metrikára figyel.",
          "en": "Prometheus alerts cleanly on `weather_online_sensors == 0`.",
          "zh": "Prometheus 基于 `weather_online_sensors == 0` 指标精准告警。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért NEM szabad elbuktatni a `livenessProbe`-ot, ha minden külső szenzor offline?",
        "en": "Why should `livenessProbe` NOT fail when all external sensors go offline?",
        "zh": "所有外部传感器离线时，为什么不应让 `livenessProbe` 失败？"
      },
      "opts": [
        {
          "hu": "A Pod újraindítása nem hozza vissza a külső szenzorokat, csak `CrashLoopBackOff` vihart okozna",
          "en": "Restarting the Pod cannot fix external sensors and would cause a `CrashLoopBackOff` storm",
          "zh": "重启 Pod 无法修复外部传感器，只会引发 `CrashLoopBackOff` 风暴"
        },
        {
          "hu": "A Kubernetes törölné a ConfigMap-et",
          "en": "Kubernetes would delete the ConfigMap",
          "zh": "K8s 会删除 ConfigMap"
        },
        {
          "hu": "A `null` érvénytelen JSON",
          "en": "`null` is invalid JSON",
          "zh": "`null` 不是合法 JSON"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Külső függőségi hibát metrikával és explicit `null` válasszal kezelj, ne öngyilkos liveness probe-bal.",
        "en": "Report external outages via metrics and explicit `null`, never suicidal liveness probes.",
        "zh": "外部故障通过指标与显式 `null` 上报，切勿触发自杀式存活探针。"
      }
    }
  },
  {
    "id": "weather-6-capstone",
    "num": 45,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 6: Teljes Docker + K8s Weather Stack (Capstone)",
      "en": "Weather 6: Production Docker + K8s Weather Stack (Capstone)",
      "zh": "气象站 6：生产级 Docker + K8s 气象栈（综合实战）"
    },
    "summary": {
      "hu": "Fűzd össze a multi-stage Dockerfile-t, a K8s CronJob riportolót és a `null` vs `0°C` garanciát.",
      "en": "Unite the multi-stage distroless Dockerfile, hardened K8s Deployment, and `null` vs `0°C` telemetry contract.",
      "zh": "整合多阶段 distroless Dockerfile、加固 K8s Deployment 与 `null` 对比 `0°C` 契约。"
    },
    "agenticNote": {
      "hu": "Minden változtatást `docker build --check . && kubeconform -strict k8s/` kapu ellenőriz.",
      "en": "Every edit is gated by `docker build --check . && kubeconform -strict k8s/`.",
      "zh": "每次变更均由 `docker build --check . && kubeconform -strict k8s/` 门禁守护。"
    },
    "code": "# syntax=docker/dockerfile:1\nFROM python:3.12-alpine AS runtime\nRUN adduser -D -u 10001 weather\nWORKDIR /app\nCOPY --chown=10001:10001 weather.py .\nUSER 10001:10001\n# K8s ConfigMap feeds: Hill=-7, Park=-2, Lake=null -> Park (-2C)\n# Zero test: Hill=0, Park=-4, Lake=null -> Hill (0C)\nCMD [\"python\", \"weather.py\", \"--null-safe\"]",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "image",
            "v": "non-root 10001"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Determinisztikus, nem-root image `docker build --check .` garanciával.",
          "en": "Deterministic non-root image passing `docker build --check .`.",
          "zh": "通过 `docker build --check .` 的确定性非 root 镜像。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "cold_snap",
            "v": "Park (-2C)"
          }
        ],
        "out": [
          "cold_snap: {\"status\":\"ok\",\"warmest\":{\"name\":\"Park\",\"tempC\":-2}}"
        ],
        "explain": {
          "hu": "Fagyhullámban a `Lake=null` kimarad, így `Park (-2°C)` nyer!",
          "en": "In a cold snap `Lake=null` is excluded, so `Park (-2°C)` wins!",
          "zh": "寒潮下排除 `Lake=null`，`Park (-2°C)` 胜出！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "zero_vs_null",
            "v": "Hill (0C)"
          }
        ],
        "out": [
          "cold_snap: {\"status\":\"ok\",\"warmest\":{\"name\":\"Park\",\"tempC\":-2}}",
          "zero_test: {\"status\":\"ok\",\"warmest\":{\"name\":\"Hill\",\"tempC\":0}}"
        ],
        "explain": {
          "hu": "`0°C` valós mérésként legyőzi `-4°C`-ot, miközben `null` offline marad.",
          "en": "`0°C` legitimately beats `-4°C` while `null` stays offline.",
          "zh": "`0°C` 作为真实读数胜过 `-4°C`，同时 `null` 保持离线。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik két parancs ellenőrzi statikusan a Weather konténer- és K8s-definícióit?",
        "en": "Which two commands statically verify the Weather container and K8s manifests?",
        "zh": "哪两条命令可静态校验气象服务的容器与 K8s 清单？"
      },
      "opts": [
        {
          "hu": "`docker build --check . && kubeconform k8s/`",
          "en": "`docker build --check . && kubeconform k8s/`",
          "zh": "`docker build --check . && kubeconform k8s/`"
        },
        {
          "hu": "`rm -rf k8s/`",
          "en": "`rm -rf k8s/`",
          "zh": "`rm -rf k8s/`"
        },
        {
          "hu": "`kubectl delete all --all`",
          "en": "`kubectl delete all --all`",
          "zh": "`kubectl delete all --all`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Nulla klaszterköltséggel megállítja a Dockerfile és YAML hibákat már a gépeden.",
        "en": "Catches Dockerfile and YAML schema mistakes locally before pushing.",
        "zh": "零集群成本在本地提前拦截 Dockerfile 与 YAML Schema 缺陷。"
      }
    }
  },
  {
    "id": "agent-react-k8s",
    "num": 46,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "ReAct K8s Incidens-Diagnosztika Hurok",
      "en": "ReAct K8s Incident Triage Loop",
      "zh": "ReAct K8s 故障诊断循环"
    },
    "summary": {
      "hu": "Állíts össze csak-olvasható ReAct hurkot (`get pods` -> `describe` -> `logs --previous`) szigorú lépéskorláttal.",
      "en": "Build a read-only ReAct loop (`get pods` -> `describe` -> `logs --previous`) with strict step caps.",
      "zh": "构建带步数上限的只读 ReAct 排障循环（`get pods` -> `describe` -> `logs --previous`）。"
    },
    "agenticNote": {
      "hu": "A csak-olvasható RBAC + ReAct hurok biztonságosan azonosítja a gyökérokot, majd javítási PR-t javasol.",
      "en": "Read-only RBAC plus bounded ReAct pinpoints root causes safely before proposing a GitOps PR.",
      "zh": "只读 RBAC 配合有界 ReAct 安全定位根因，再生成 GitOps 修复 PR。"
    },
    "code": "# ReAct Step 1: Observe CrashLoopBackOff\nkubectl get pods -n prod -o json | jq '.items[] | select(.status.phase!=\"Running\") | .metadata.name'\n# Step 2: Inspect last crash reason\nkubectl logs weather-api-0 -n prod --previous --tail=20",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "step",
            "v": "1/5 Observe"
          }
        ],
        "out": [
          "\"weather-api-0\""
        ],
        "explain": {
          "hu": "Strukturált JSON-ből azonosítja a hibás Podot.",
          "en": "Identifies unhealthy Pods cleanly from structured JSON.",
          "zh": "从结构化 JSON 精准定位异常 Pod。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "step",
            "v": "2/5 Diagnose"
          }
        ],
        "out": [
          "ERR: missing ConfigMap key stations.json"
        ],
        "explain": {
          "hu": "A `--tail=20` védi az LLM kontextusablakát a megabájtos logoktól.",
          "en": "`--tail=20` protects the LLM context window from megabyte log dumps.",
          "zh": "`--tail=20` 防止兆级日志撑爆 LLM 上下文窗口。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos a `--tail=20` (vagy `--limit-bytes`) ágens `kubectl logs` hívásoknál?",
        "en": "Why pass `--tail=20` (or `--limit-bytes`) when an agent calls `kubectl logs`?",
        "zh": "智能体调用 `kubectl logs` 时为何必须加 `--tail=20` 或 `--limit-bytes`？"
      },
      "opts": [
        {
          "hu": "Megakadályozza a kontextusablak túlcsordulását és a felesleges token-költséget",
          "en": "Prevents context-window overflow and runaway token costs",
          "zh": "防止上下文溢出与无谓的 Token 消耗"
        },
        {
          "hu": "Törli a régi logokat",
          "en": "Deletes old logs",
          "zh": "删除旧日志"
        },
        {
          "hu": "Újraindítja a Podot",
          "en": "Restarts the Pod",
          "zh": "重启 Pod"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig korlátozd az eszköz-kimenet méretét ágensek számára.",
        "en": "Always bound tool output sizes in agent loops.",
        "zh": "智能体循环中所有工具输出都必须设上限。"
      }
    }
  },
  {
    "id": "agent-mcp-k8s",
    "num": 47,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Kubernetes & Docker MCP Bridge",
      "en": "Kubernetes & Docker MCP Bridge",
      "zh": "Kubernetes 与 Docker MCP 桥接"
    },
    "summary": {
      "hu": "Tegyél elérhetővé biztonságos `k8s_pod_health` és `docker_build_check` eszközöket JSON sémával MCP-n át.",
      "en": "Expose typed, allowlisted `k8s_pod_health` and `docker_build_check` tools over MCP.",
      "zh": "通过 MCP 暴露带类型白名单的 `k8s_pod_health` 与 `docker_build_check` 工具。"
    },
    "agenticNote": {
      "hu": "A bridge csak névtér-korlátozott olvasást enged, elutasítva a `secrets` és `delete` hívásokat.",
      "en": "The bridge enforces namespace-scoped read access and hard-blocks `secrets` and `delete`.",
      "zh": "桥接层强制命名空间级只读权限，硬拦截 `secrets` 与 `delete`。"
    },
    "code": "# MCP tool schema (k8s/mcp-tools.yaml)\ntools:\n  - name: k8s_pod_health\n    readonly: true\n    allowedNamespaces: [\"staging\", \"weather\"]\n    deniedResources: [\"secrets\", \"clusterroles\"]",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "tool",
            "v": "k8s_pod_health"
          },
          {
            "k": "readonly",
            "v": "true"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minden MCP eszköz explicit `readonly` jelöléssel rendelkezik.",
          "en": "Every MCP tool declares explicit read-only metadata.",
          "zh": "每个 MCP 工具显式声明只读元数据。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "guard",
            "v": "namespace + denylist"
          }
        ],
        "out": [
          "MCP bridge ready: 2 read-only tools exposed"
        ],
        "explain": {
          "hu": "A `secrets` és `clusterroles` még félrekonfigurált RBAC mellett sem érhető el.",
          "en": "Defense-in-depth blocks `secrets` even if cluster RBAC were overly broad.",
          "zh": "纵深防御：即使集群 RBAC 过宽也禁止访问 `secrets`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes az MCP bridge-ben IS tiltani a `secrets` erőforrást az RBAC mellett?",
        "en": "Why block `secrets` in the MCP bridge in addition to Kubernetes RBAC?",
        "zh": "除了 Kubernetes RBAC 之外，为什么还要在 MCP 桥接层禁止 `secrets`？"
      },
      "opts": [
        {
          "hu": "Mélységi védelem (defense-in-depth): ha az egyik réteg hibás, a másik megfogja",
          "en": "Defense-in-depth: if one layer is misconfigured, the second layer still blocks leaks",
          "zh": "纵深防御：任意一层误配时另一层仍能阻断泄露"
        },
        {
          "hu": "A K8s nem támogatja az RBAC-ot",
          "en": "K8s has no RBAC",
          "zh": "K8s 没有 RBAC"
        },
        {
          "hu": "Gyorsítja a képletöltést",
          "en": "Speeds up image pulls",
          "zh": "加快镜像拉取"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kettős védvonal kötelező infrastruktúra-ágenseknél.",
        "en": "Dual guardrails are mandatory for infrastructure agents.",
        "zh": "基础设施智能体必须具备双重护栏。"
      }
    }
  },
  {
    "id": "agent-multi-quota",
    "num": 48,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Több-ágens Pod kvóták (`ResourceQuota` & `LimitRange`)",
      "en": "Multi-Agent Pod Quotas (`ResourceQuota` & `LimitRange`)",
      "zh": "多智能体命名空间配额（`ResourceQuota` 与 `LimitRange`）"
    },
    "summary": {
      "hu": "Korlátozd az ágensek által indítható efemer teszt-Podok darabszámát és össz-CPU/RAM fogyasztását.",
      "en": "Cap total Pod count, CPU, and memory for ephemeral multi-agent worker namespaces.",
      "zh": "限制多智能体临时工作命名空间的总 Pod 数、CPU 与内存消耗。"
    },
    "agenticNote": {
      "hu": "Egy megvadult fan-out ágens sem tudja kimeríteni a klasztert, mert az API szerver 403-mal megállítja a kvótahatárnál.",
      "en": "Even a runaway fan-out agent cannot exhaust the cluster because the API server rejects Pods over quota.",
      "zh": "即使扇出智能体失控，API Server 也会在配额边界直接拒绝新建 Pod。"
    },
    "code": "apiVersion: v1\nkind: ResourceQuota\nmetadata:\n  name: agent-sandbox-quota\n  namespace: agent-workers\nspec:\n  hard:\n    pods: \"10\"\n    requests.cpu: \"4\"\n    limits.memory: \"8Gi\"",
    "steps": [
      {
        "line": 7,
        "state": [
          {
            "k": "max_pods",
            "v": "10"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Legfeljebb 10 egyidejű ágens-munkás Pod futhat a névtérben.",
          "en": "Hard cap of 10 concurrent agent worker Pods.",
          "zh": "并发智能体工作 Pod 硬封顶 10 个。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "budget",
            "v": "4 CPU / 8Gi"
          }
        ],
        "out": [
          "ResourceQuota enforced: 3/10 pods, 1.2/4 CPU used"
        ],
        "explain": {
          "hu": "Az összevont CPU/RAM keret kiszámítható felhőszámlát garantál.",
          "en": "Aggregate CPU/RAM ceilings keep cloud spend strictly predictable.",
          "zh": "总 CPU/内存封顶确保云费用绝对可控。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik, ha egy több-ágens rendszer a `pods: \"10\"` kvóta mellett a 11. Podot próbálja létrehozni?",
        "en": "What happens when a multi-agent controller requests an 11th Pod under `pods: \"10\"`?",
        "zh": "在 `pods: \"10\"` 配额下请求第 11 个 Pod 时会怎样？"
      },
      "opts": [
        {
          "hu": "A Kubernetes API szerver azonnal elutasítja a kérést (Forbidden / exceeded quota)",
          "en": "The Kubernetes API server immediately rejects the request (`exceeded quota`)",
          "zh": "Kubernetes API Server 立即拒绝请求（`exceeded quota`）"
        },
        {
          "hu": "Törli az 1. Podot",
          "en": "Deletes Pod #1",
          "zh": "删掉第 1 个 Pod"
        },
        {
          "hu": "Automatikusan duplázza a kvótát",
          "en": "Doubles quota automatically",
          "zh": "自动翻倍配额"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A névtér-kvóta megbízható hard-cap minden több-ágens futtatóhoz.",
        "en": "Namespace quotas act as a hard infrastructure circuit breaker.",
        "zh": "命名空间配额是可靠的底层基础设施熔断器。"
      }
    }
  },
  {
    "id": "agent-self-heal-k8s",
    "num": 49,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "`kubeconform` & `trivy` Önjavító Manifest Hurok",
      "en": "`kubeconform` & `trivy` Self-Healing Loop",
      "zh": "`kubeconform` 与 `trivy` 自愈清单闭环"
    },
    "summary": {
      "hu": "Csatold vissza a `docker build --check`, `kubeconform` és `trivy config` hibákat az ágens javító ciklusába.",
      "en": "Feed `docker build --check`, `kubeconform`, and `trivy config` JSON diagnostics into a bounded repair loop.",
      "zh": "将 `docker build --check`、`kubeconform` 与 `trivy config` 诊断回传至有界自愈循环。"
    },
    "agenticNote": {
      "hu": "Minden YAML-javítás csak akkor nyithat PR-t, ha mindhárom kapu hibátlanul zöld.",
      "en": "An agent may open a PR only after all three static/security gates pass with zero findings.",
      "zh": "仅当全部三道静态与安全门禁零告警通过后，智能体才允许发起 PR。"
    },
    "code": "docker build --check . \\\n  && kubeconform -strict -output json k8s/ \\\n  && trivy config --severity HIGH,CRITICAL --exit-code 1 k8s/",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "gate1",
            "v": "Dockerfile lint"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ellenőrzi a Dockerfile szintaxist és best practice szabályokat.",
          "en": "Checks Dockerfile lint and BuildKit best practices.",
          "zh": "校验 Dockerfile 规范与 BuildKit 最佳实践。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "gate2",
            "v": "K8s OpenAPI schema"
          }
        ],
        "out": [],
        "explain": {
          "hu": "JSON diagnosztikát ad vissza minden hibás K8s mezőről.",
          "en": "Emits machine-readable JSON diagnostics on invalid K8s fields.",
          "zh": "对非法 K8s 字段输出机器可读 JSON 诊断。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "gate3",
            "v": "Trivy misconfig"
          }
        ],
        "out": [
          "ALL 3 GATES PASSED: Dockerfile + K8s Schema + Trivy Security"
        ],
        "explain": {
          "hu": "Elfogja a `runAsRoot`, hiányzó `limits` vagy privilégizált konténer hibákat is!",
          "en": "Catches `runAsRoot`, missing limits, and privileged flags automatically!",
          "zh": "自动捕获 root 运行、缺失配额或特权容器等误配置！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen hibákat talál meg a `trivy config k8s/`, amelyeket a `kubeconform` nem jelez?",
        "en": "What issues does `trivy config k8s/` catch that `kubeconform` alone does not?",
        "zh": "`trivy config k8s/` 能发现哪些 `kubeconform` 不会报错的问题？"
      },
      "opts": [
        {
          "hu": "Biztonsági téves konfigurációkat (pl. `privileged: true`, root futás, hiányzó read-only rootfs)",
          "en": "Security misconfigurations (e.g. `privileged: true`, running as root, writable rootfs)",
          "zh": "安全误配置（如 `privileged: true`、root 运行、可写根文件系统）"
        },
        {
          "hu": "YAML behúzási hibát",
          "en": "YAML indentation syntax",
          "zh": "YAML 缩进语法"
        },
        {
          "hu": "Git merge konfliktust",
          "en": "Git merge conflicts",
          "zh": "Git 合并冲突"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `kubeconform` a sémát, a `trivy config` a biztonsági tartalmat ellenőrzi — együtt tökéletesek.",
        "en": "`kubeconform` validates schema; `trivy config` validates security posture.",
        "zh": "`kubeconform` 管 Schema 合法性，`trivy config` 管安全基线，二者互补。"
      }
    }
  },
  {
    "id": "agent-rag-telemetry",
    "num": 50,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Klaszter Telemetria & Helyi Vector RAG Memória",
      "en": "[PRO] Cluster Telemetry & Local Vector RAG Memory",
      "zh": "[PRO] 集群遥测与本地向量 RAG 故障记忆"
    },
    "summary": {
      "hu": "Tárolj korábbi incidens-posztmortemeket és OTel trace-eket klaszteren belüli vektor-indexben gyors gyökérok-kereséshez.",
      "en": "Index past postmortems and OTel anomalies in an in-cluster vector store for instant root-cause recall.",
      "zh": "在集群内向量库索引历史故障复盘与 OTel 异常，实现秒级根因召回。"
    },
    "agenticNote": {
      "hu": "Az érzékeny klaszter-naplók sosem hagyják el a VPC-t: a RAG teljesen lokálisan fut a K8s névtérben.",
      "en": "Sensitive cluster logs never leave your VPC — retrieval runs entirely inside the cluster.",
      "zh": "敏感集群日志绝不出 VPC，检索完全在集群内部完成。"
    },
    "code": "apiVersion: apps/v1\nkind: StatefulSet\nmetadata:\n  name: incident-rag-qdrant\nspec:\n  serviceName: incident-rag\n  replicas: 1\n  template:\n    spec:\n      containers:\n        - name: qdrant\n          image: qdrant/qdrant:v1.12.0\n          ports: [{ containerPort: 6333 }]",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "store",
            "v": "Qdrant StatefulSet"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Állapottartó vektor-adatbázis csak belső ClusterIP-vel.",
          "en": "Stateful in-cluster vector store exposed strictly via ClusterIP.",
          "zh": "仅通过内部 ClusterIP 暴露的有状态向量数据库。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "recall",
            "v": "top-3 postmortems"
          }
        ],
        "out": [
          "RAG match (0.94): CrashLoopBackOff -> check preStop + ConfigMap key"
        ],
        "explain": {
          "hu": "A diagnosztikai ágens 15 ms alatt megtalálja a korábbi hasonló incidens megoldását.",
          "en": "Triage agent retrieves matching past incident playbooks in 15ms.",
          "zh": "排障智能体 15ms 内召回历史同类故障处置方案。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért futtatják a cégek a Vector RAG adatbázist belső `ClusterIP` StatefulSet-ként?",
        "en": "Why deploy an incident Vector RAG store as an internal `ClusterIP` StatefulSet?",
        "zh": "企业为何将故障 Vector RAG 数据库部署为内部 `ClusterIP` StatefulSet？"
      },
      "opts": [
        {
          "hu": "Az adatok és posztmortem logok a VPC-n belül maradnak, és a PVC megőrzi az indexet újraindításkor",
          "en": "Keeps sensitive logs inside the VPC while PVCs preserve the vector index across restarts",
          "zh": "确保敏感日志留在 VPC 内，且 PVC 在重启后持久保留向量索引"
        },
        {
          "hu": "Hogy bárki elérje az internetről",
          "en": "To expose it publicly",
          "zh": "为了公网访问"
        },
        {
          "hu": "Mert a Deployment gyorsabban törli az adatot",
          "en": "Because Deployment deletes data faster",
          "zh": "因为 Deployment 删数据更快"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Adatszuverenitás + perzisztencia egyben.",
        "en": "Combines strict data residency with durable vector storage.",
        "zh": "兼顾数据主权与持久化向量索引。"
      }
    }
  },
  {
    "id": "agent-zero-trust-sandbox",
    "num": 51,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Zero-Trust `gVisor` / `Kata` Ágens Homokozó Pod",
      "en": "[PRO] Zero-Trust `gVisor` / `Kata` Agent Sandbox Pod",
      "zh": "[PRO] 零信任 `gVisor` / `Kata` 智能体沙箱 Pod"
    },
    "summary": {
      "hu": "Izoláld a kódfuttató ágenseket külön user-space kernellel (`runtimeClassName: gvisor`), `NetworkPolicy`-val és `readOnlyRootFilesystem`-mel.",
      "en": "Isolate code-executing agents with a dedicated `runtimeClassName: gvisor` kernel, default-deny network, and read-only rootfs.",
      "zh": "用独立内核隔离（`runtimeClassName: gvisor`）、默认拒网与只读根盘构建零信任智能体执行沙箱。"
    },
    "agenticNote": {
      "hu": "A normál konténer osztozik a Linux host kernellel — a `gVisor` vagy `Kata` mikro-VM megállítja a kernel-exploitokat is!",
      "en": "Standard containers share the host Linux kernel — `gVisor` or `Kata` microVMs stop kernel escapes!",
      "zh": "普通容器共享宿主机内核——`gVisor` 或 `Kata` 微虚拟机可彻底阻断内核逃逸！"
    },
    "code": "apiVersion: v1\nkind: Pod\nmetadata:\n  name: agent-code-sandbox\n  labels: { role: untrusted-sandbox }\nspec:\n  runtimeClassName: gvisor\n  automountServiceAccountToken: false\n  restartPolicy: Never\n  containers:\n    - name: runner\n      image: ghcr.io/ngdgabi/sandbox-runner:1.0\n      resources: { limits: { cpu: \"500m\", memory: \"256Mi\", ephemeral-storage: \"128Mi\" } }\n      securityContext: { runAsNonRoot: true, runAsUser: 65534, readOnlyRootFilesystem: true, allowPrivilegeEscalation: false, capabilities: { drop: [\"ALL\"] } }",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "runtime",
            "v": "gVisor sandbox"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`runtimeClassName: gvisor` elválasztja a rendszerhívásokat a host kerneltől.",
          "en": "`runtimeClassName: gvisor` intercepts syscalls in a user-space kernel.",
          "zh": "`runtimeClassName: gvisor` 在用户态内核拦截系统调用。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "limits",
            "v": "500m / 256Mi / 128Mi disk"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `ephemeral-storage: 128Mi` a lemez-bombák ellen is véd!",
          "en": "`ephemeral-storage: 128Mi` stops disk-fill bombs inside `/tmp`!",
          "zh": "`ephemeral-storage: 128Mi` 还能防范写满临时磁盘攻击！"
        }
      },
      {
        "line": 12,
        "state": [
          {
            "k": "uid",
            "v": "65534 (nobody)"
          }
        ],
        "out": [
          "Sandbox Pod completed safely (gVisor + 0 egress + 0 escapes)"
        ],
        "explain": {
          "hu": "Teljes védelmi lánc: gVisor + NetworkPolicy + nobody UID + read-only + SA token tiltva.",
          "en": "Complete zero-trust stack: gVisor + NetworkPolicy + UID 65534 + read-only + no SA token.",
          "zh": "完整零信任防线：gVisor + 网络策略 + 65534 用户 + 只读 + 禁令牌。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `runtimeClassName: gvisor` vagy `kata` futtatót használni nem megbízható ágens kódhoz?",
        "en": "Why assign `runtimeClassName: gvisor` or `kata` for untrusted agent code execution?",
        "zh": "运行不可信智能体代码时为何要指定 `runtimeClassName: gvisor` 或 `kata`？"
      },
      "opts": [
        {
          "hu": "Külön izolált kernelt/mikro-VM-et ad, megvédve a host Linux kernelt a kitörésektől",
          "en": "Provides an isolated user-space kernel or microVM, protecting the host kernel from escapes",
          "zh": "提供独立用户态内核或微虚拟机，防止容器逃逸危害宿主机内核"
        },
        {
          "hu": "Gyorsabb a hálózat",
          "en": "Faster networking",
          "zh": "加快网络"
        },
        {
          "hu": "Root hozzáférést ad a hosthoz",
          "en": "Grants host root access",
          "zh": "授予宿主机 root"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Minden multi-tenant AI kód-futtató platform (Modal, E2B, GKE Sandbox) ezt az elvet használja.",
        "en": "Every production AI sandbox platform uses gVisor or microVM isolation.",
        "zh": "所有主流多租户 AI 代码沙箱平台均采用 gVisor 或微虚拟机隔离。"
      }
    }
  },
  {
    "id": "ext-cilium-ebpf",
    "num": 52,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Cilium eBPF L7 Hálózat és Hubble Megfigyelés",
      "en": "[PRO] Cilium eBPF L7 Policies & Hubble",
      "zh": "[PRO] Cilium eBPF 七层策略与 Hubble 观测"
    },
    "summary": {
      "hu": "Szűrj DNS név és HTTP metódus szintjén (`GET /weather`) eBPF-fel, sidecar proxy overhead nélkül.",
      "en": "Enforce DNS and HTTP method (`GET /weather`) policies in-kernel with Cilium eBPF and zero sidecar overhead.",
      "zh": "利用 Cilium eBPF 在内核层实施域名与 HTTP 方法（`GET /weather`）细粒度策略，零 Sidecar 开销。"
    },
    "agenticNote": {
      "hu": "Megakadályozza, hogy egy ágens csak olvasásra szánt API-n `DELETE` vagy `POST` kérést küldjön.",
      "en": "Prevents a read-only agent from issuing `POST` or `DELETE` calls even to an allowed service.",
      "zh": "即使目标服务在白名单内，也禁止只读智能体发起 `POST` 或 `DELETE` 请求。"
    },
    "code": "apiVersion: cilium.io/v2\nkind: CiliumNetworkPolicy\nmetadata:\n  name: agent-http-readonly\nspec:\n  endpointSelector:\n    matchLabels: { role: triage-agent }\n  egress:\n    - toEndpoints: [{ matchLabels: { app: weather-api } }]\n      toPorts:\n        - ports: [{ port: \"8080\", protocol: TCP }]\n          rules:\n            http: [{ method: \"GET\", path: \"/report\" }]",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "engine",
            "v": "eBPF in-kernel"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az eBPF program közvetlenül a Linux hálózati stackben szűr.",
          "en": "eBPF enforces rules right inside the Linux network stack.",
          "zh": "eBPF 直接在 Linux 网络协议栈内执行策略。"
        }
      },
      {
        "line": 12,
        "state": [
          {
            "k": "L7",
            "v": "GET /report only"
          }
        ],
        "out": [
          "Hubble: GET /report -> FORWARDED; DELETE /report -> DROPPED"
        ],
        "explain": {
          "hu": "A `DELETE /report` kérést már a hálózati réteg eldobja!",
          "en": "Any `DELETE` or write path is dropped at the L7 eBPF layer!",
          "zh": "任意 `DELETE` 或写入请求在七层 eBPF 处即被直接丢弃！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit tud a `CiliumNetworkPolicy` a hagyományos K8s `NetworkPolicy`-n felül?",
        "en": "What can `CiliumNetworkPolicy` enforce beyond standard K8s `NetworkPolicy`?",
        "zh": "`CiliumNetworkPolicy` 相比标准 K8s `NetworkPolicy` 多了什么能力？"
      },
      "opts": [
        {
          "hu": "L7 protokoll-szűrést (DNS nevek, HTTP metódusok és útvonalak) eBPF-fel",
          "en": "L7-aware filtering (DNS FQDNs, HTTP methods, and URL paths) via eBPF",
          "zh": "基于 eBPF 的七层感知过滤（DNS 域名、HTTP 方法与路径）"
        },
        {
          "hu": "SQL adatbázis replikációt",
          "en": "SQL database replication",
          "zh": "SQL 数据库复制"
        },
        {
          "hu": "Docker image fordítást",
          "en": "Docker image building",
          "zh": "Docker 镜像构建"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A hagyományos `NetworkPolicy` csak L3/L4 (IP/port) szinten működik.",
        "en": "Standard `NetworkPolicy` operates only at L3/L4 (IP and port).",
        "zh": "标准 `NetworkPolicy` 仅作用于三/四层（IP 与端口）。"
      }
    }
  },
  {
    "id": "ext-multi-region-dr",
    "num": 53,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Multi-Region Helm Kiadás & Katasztrófa-helyreállítás",
      "en": "[PRO] Multi-Region Helm Releases & Disaster Recovery",
      "zh": "[PRO] 多区域 Helm 发布与灾备演练"
    },
    "summary": {
      "hu": "Készíts determinisztikus multi-region kiadásokat `helm upgrade --atomic` rollback-kel és Velero backup ellenőrzéssel.",
      "en": "Ship multi-region releases with `helm upgrade --atomic` automatic rollback and verified backups.",
      "zh": "通过 `helm upgrade --atomic` 自动回滚与可验证备份保障多区域高可用发布。"
    },
    "agenticNote": {
      "hu": "Ha bármelyik régióban elbukik a canary probe, az `--atomic` azonnal visszaállítja az előző működő kiadást.",
      "en": "`--atomic` automatically rolls back to the last healthy release if readiness probes fail.",
      "zh": "一旦就绪探针失败，`--atomic` 自动回滚至上一个健康版本。"
    },
    "code": "helm upgrade --install weather-prod ./chart \\\n  -f values-eu-central.yaml \\\n  --namespace prod --create-namespace \\\n  --atomic --timeout 3m",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "idempotent",
            "v": "upgrade --install"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Idempotens: első telepítéskor és frissítéskor is ugyanaz a parancs.",
          "en": "Idempotent command works for both initial install and upgrades.",
          "zh": "幂等命令，首次安装与后续升级完全一致。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "safety",
            "v": "--atomic 3m"
          }
        ],
        "out": [
          "Release \"weather-prod\" upgraded & verified healthy in 18s"
        ],
        "explain": {
          "hu": "`--atomic` automatikusan magában foglalja a `--wait`-et és hiba esetén visszagörget!",
          "en": "`--atomic` implies `--wait` and auto-rolls back on any failure!",
          "zh": "`--atomic` 自动包含 `--wait`，失败即自动回滚！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit garantál a `--atomic` kapcsoló a `helm upgrade` parancsban?",
        "en": "What does `--atomic` guarantee during `helm upgrade`?",
        "zh": "`helm upgrade` 的 `--atomic` 标志保证什么？"
      },
      "opts": [
        {
          "hu": "Megvárja a Podok készenlétét, és hiba/timeout esetén automatikusan visszaállítja az előző verziót",
          "en": "Waits for readiness and automatically rolls back to the previous release on failure or timeout",
          "zh": "等待 Pod 就绪，若失败或超时自动回滚至上一版本"
        },
        {
          "hu": "Kihagyja az ellenőrzéseket",
          "en": "Skips all checks",
          "zh": "跳过所有检查"
        },
        {
          "hu": "Törli a névteret",
          "en": "Deletes the namespace",
          "zh": "删除命名空间"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Minden autonóm kiadó pipeline-ban kötelező az `--atomic --timeout`.",
        "en": "Every automated deploy pipeline should pass `--atomic --timeout`.",
        "zh": "所有自动化发布流水线都应加上 `--atomic --timeout`。"
      }
    }
  },
  {
    "id": "ext-capstone-auditor",
    "num": 54,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Capstone: Autonóm K8s Biztonsági & FinOps Auditor",
      "en": "[PRO] Capstone: Autonomous K8s Security & FinOps Auditor",
      "zh": "[PRO] 综合毕业实战：自主 K8s 安全与 FinOps 审计智能体"
    },
    "summary": {
      "hu": "Auditáld egy menetben a Dockerfile-okat, K8s sémákat, Restricted PSS megfelelést, NetworkPolicy-t és túlméretezett erőforrásokat.",
      "en": "Audit Dockerfiles, K8s schemas, Restricted PSS, NetworkPolicies, and right-sizing in one autonomous gate.",
      "zh": "一站式自动审计 Dockerfile、K8s Schema、安全基线、网络策略与资源配额浪费。"
    },
    "agenticNote": {
      "hu": "Strukturált JSON ítéletet generál GitHub PR-ekhez és automatikus FinOps megtakarítási javaslatokat ad.",
      "en": "Produces structured JSON PR verdicts plus actionable FinOps right-sizing recommendations.",
      "zh": "输出结构化 JSON PR 裁决并生成可落地的 FinOps 降本建议。"
    },
    "code": "# Unified Cluster & Repo Audit Gate\ndocker build --check .\nkubeconform -strict k8s/\ntrivy config --severity HIGH,CRITICAL --exit-code 1 k8s/\nkubectl get pods -A -o json | jq '[.items[] | select(.spec.containers[].securityContext.runAsNonRoot != true) | .metadata.name]'",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "check1",
            "v": "Dockerfile + K8s Schema"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Statikus szintaxis- és séma-ellenőrzés.",
          "en": "Static Dockerfile and Kubernetes schema verification.",
          "zh": "静态 Dockerfile 与 Kubernetes Schema 校验。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "check2",
            "v": "Trivy Security"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Zero HIGH/CRITICAL téves konfiguráció a manifestekben.",
          "en": "Enforces zero HIGH/CRITICAL manifest misconfigurations.",
          "zh": "确保清单零高危/严重安全误配置。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "audit",
            "v": "0 root pods"
          }
        ],
        "out": [
          "[]  # Audit PASS: 0 non-compliant pods, 100% PSS Restricted"
        ],
        "explain": {
          "hu": "Üres lista `[]` = 100% nem-root megfelelés a teljes klaszterben!",
          "en": "Empty array `[]` confirms 100% non-root compliance cluster-wide!",
          "zh": "空数组 `[]` 证明全集群 100% 符合非 root 合规要求！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kombinálja a Capstone auditor a statikus (`kubeconform`/`trivy`) és a futásidejű (`kubectl get -o json`) vizsgálatot?",
        "en": "Why does the Capstone auditor combine static (`kubeconform`/`trivy`) with live (`kubectl get -o json`) checks?",
        "zh": "为什么毕业实战审计器要结合静态校验（`kubeconform`/`trivy`）与集群实时巡检？"
      },
      "opts": [
        {
          "hu": "A statikus kapu megelőzi a rossz PR-eket, a futásidejű audit pedig elkapja a kézi klaszter-driftet",
          "en": "Static gates block bad PRs pre-merge while live audits catch out-of-band cluster drift",
          "zh": "静态门禁在合并前拦截缺陷 PR，实时巡检捕获绕过流程的线上漂移"
        },
        {
          "hu": "Hogy kétszer annyi YAML legyen",
          "en": "To double YAML size",
          "zh": "为了增加 YAML 长度"
        },
        {
          "hu": "Mert a `trivy` csak futó Podon megy",
          "en": "Because Trivy only runs on live Pods",
          "zh": "因为 Trivy 只支持运行中 Pod"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Pre-merge megelőzés + folyamatos drift-audit = teljes életciklusú K8s biztonság.",
        "en": "Shift-left prevention plus continuous drift detection covers the full lifecycle.",
        "zh": "左移预防加持续漂移审计覆盖全生命周期安全。"
      }
    }
  }
];
window.ACADEMY_LESSONS = [...window.ACADEMY_LESSONS_PART1, ...window.ACADEMY_LESSONS_PART2];
