window.ACADEMY_LESSONS_PART1 = [
  {
    "id": "dockerfile-basics",
    "num": 1,
    "track": "containers",
    "tier": "free",
    "title": {
      "hu": "Első Dockerfile és OCI rétegek",
      "en": "First Dockerfile & OCI Layers",
      "zh": "首个 Dockerfile 与 OCI 分层"
    },
    "summary": {
      "hu": "Értsd meg a `FROM`, `WORKDIR`, `COPY` és `CMD` utasítások rétegződését és cache-elését.",
      "en": "Understand how `FROM`, `WORKDIR`, `COPY`, and `CMD` build cached OCI image layers.",
      "zh": "理解 `FROM`、`WORKDIR`、`COPY` 与 `CMD` 如何构建可缓存的 OCI 镜像层。"
    },
    "agenticNote": {
      "hu": "Minden reprodukálható ágens-futtató egy rögzített alap-image-ből (`FROM`) indul, kiküszöbölve a 'nálam működik' hibákat.",
      "en": "Every reproducible agent runtime starts from a pinned `FROM` base image, eliminating host drift.",
      "zh": "每个可复现智能体运行环境都从固定 `FROM` 基础镜像起步，彻底消除宿主机漂移。"
    },
    "code": "FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nCMD [\"node\", \"server.js\"]",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "base",
            "v": "node:22-alpine"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `FROM` kiválasztja a minimalista Alpine alap-image-et.",
          "en": "`FROM` selects a minimal Alpine base image.",
          "zh": "`FROM` 选定轻量化 Alpine 基础镜像。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "cache",
            "v": "package.json first"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `package*.json` külön másolása miatt a forráskód-váltás nem dobja el az `npm ci` réteg-cache-t!",
          "en": "Copying `package*.json` before source code preserves the `npm ci` layer cache!",
          "zh": "先复制 `package*.json` 再装依赖，修改源码时不会击穿 `npm ci` 缓存层！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "pid1",
            "v": "exec form"
          }
        ],
        "out": [
          "[docker] image sha256:9f2a... built (58MB)"
        ],
        "explain": {
          "hu": "A JSON exec-forma (`[\"node\", ...]`) közvetlenül PID 1-ként fut, megkapja a `SIGTERM`-et.",
          "en": "Exec-form `CMD` runs directly as PID 1 and receives `SIGTERM` cleanly.",
          "zh": "exec 数组形式让进程直接成为 PID 1，可正确接收 `SIGTERM`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `COPY package*.json ./` és `RUN npm ci` lépést tenni a `COPY . .` elé?",
        "en": "Why put `COPY package*.json ./` and `RUN npm ci` before `COPY . .`?",
        "zh": "为何要在 `COPY . .` 之前先执行 `COPY package*.json ./` 与 `RUN npm ci`？"
      },
      "opts": [
        {
          "hu": "Hogy forráskód-módosításnál a Docker újrahasznosítsa a telepített függőségek réteg-cache-ét",
          "en": "So source edits reuse the cached dependency installation layer",
          "zh": "修改业务代码时可复用已缓存的依赖安装层"
        },
        {
          "hu": "Mert a `COPY . .` törli a `package.json`-t",
          "en": "Because `COPY . .` deletes `package.json`",
          "zh": "因为 `COPY . .` 会删掉 `package.json`"
        },
        {
          "hu": "Csak Windows alatt kötelező",
          "en": "Only required on Windows",
          "zh": "仅 Windows 需要"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A réteg-cache a leggyakrabban változó fájlok végére sorolásával spórol perceket minden builden.",
        "en": "Ordering least-frequently changing layers first cuts rebuild times from minutes to seconds.",
        "zh": "将低频变更层置前可把构建时间从分钟级缩短到秒级。"
      }
    }
  },
  {
    "id": "dockerignore-context",
    "num": 2,
    "track": "containers",
    "tier": "free",
    "title": {
      "hu": "Build kontextus és `.dockerignore`",
      "en": "Build Context & `.dockerignore`",
      "zh": "构建上下文与 `.dockerignore`"
    },
    "summary": {
      "hu": "Tiltsd ki a `.git`, `node_modules` és `.env` fájlokat a build kontextusból.",
      "en": "Exclude `.git`, `node_modules`, and `.env` secrets from the Docker build context.",
      "zh": "将 `.git`、`node_modules` 与 `.env` 密钥排除在构建上下文之外。"
    },
    "agenticNote": {
      "hu": "`.dockerignore` nélkül egy véletlen `COPY . .` beleégetheti a `.env` API kulcsokat a publikus OCI image-be!",
      "en": "Without `.dockerignore`, `COPY . .` can bake `.env` secrets permanently into image layers!",
      "zh": "没有 `.dockerignore` 时，`COPY . .` 可能把 `.env` 密钥永久烘烤进镜像层！"
    },
    "code": "# .dockerignore\n.git\nnode_modules\n.env\n.env.*\n*.log\ndist",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "excluded",
            "v": ".git + node_modules"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Gyorsítja a build-kontextus feltöltését a Docker daemon felé.",
          "en": "Shrinks build context upload size dramatically.",
          "zh": "大幅缩减发送给构建守护进程的上下文体积。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "secrets",
            "v": ".env blocked"
          }
        ],
        "out": [
          "Build context: 142KB (was 480MB)"
        ],
        "explain": {
          "hu": "A `.env` és `.env.*` sosem kerülhet bele a konténer fájlrendszerébe.",
          "en": "`.env` and `.env.*` are strictly blocked from entering the image.",
          "zh": "`.env` 与 `.env.*` 被彻底阻挡在镜像之外。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik, ha egy `.env` fájlt `COPY . .`-szel bemásolsz, majd egy későbbi `RUN rm .env` sorral törölsz?",
        "en": "What happens if you `COPY . .` a `.env` file and delete it in a later `RUN rm .env` layer?",
        "zh": "若先 `COPY . .` 复制了 `.env`，又在后面的 `RUN rm .env` 删除，会发生什么？"
      },
      "opts": [
        {
          "hu": "A titok továbbra is kiolvasható az alsó OCI rétegből!",
          "en": "The secret remains recoverable from the earlier OCI image layer!",
          "zh": "密钥依然存在于前一层 OCI 镜像中，可被还原！"
        },
        {
          "hu": "Teljesen és végleg eltűnik",
          "en": "It is completely erased",
          "zh": "会彻底消失"
        },
        {
          "hu": "A Docker titkosítja",
          "en": "Docker encrypts it",
          "zh": "Docker 会自动加密"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az OCI rétegek additívak — a titkokat `.dockerignore`-ral vagy `--mount=type=secret`-tel kell távol tartani.",
        "en": "OCI layers are append-only; use `.dockerignore` or BuildKit `--mount=type=secret`.",
        "zh": "OCI 镜像层是追加式的，必须用 `.dockerignore` 或 BuildKit `--mount=type=secret`。"
      }
    }
  },
  {
    "id": "multistage-builds",
    "num": 3,
    "track": "containers",
    "tier": "free",
    "title": {
      "hu": "Multi-stage buildek és `distroless` image-ek",
      "en": "Multi-Stage Builds & `distroless` Images",
      "zh": "多阶段构建与 `distroless` 镜像"
    },
    "summary": {
      "hu": "Fordíts teljes SDK-val az 1. fázisban, de csak a binárist másold át a minimális `distroless` futtatóba.",
      "en": "Compile in a builder stage and copy only the artifact into a minimal `distroless` runtime.",
      "zh": "在构建阶段完成编译，仅将产物拷贝至极简 `distroless` 运行镜像。"
    },
    "agenticNote": {
      "hu": "A shell nélküli `distroless` image 90%-kal csökkenti a CVE támadási felületet ágens-konténerekben.",
      "en": "Shell-less `distroless` images slash CVE attack surface by ~90% for production agent services.",
      "zh": "无 Shell 的 `distroless` 镜像可将生产智能体容器的 CVE 攻击面削减 90%。"
    },
    "code": "FROM golang:1.23-alpine AS builder\nWORKDIR /src\nCOPY . .\nRUN CGO_ENABLED=0 go build -o /out/weather ./cmd/weather\n\nFROM gcr.io/distroless/static-debian12:nonroot\nCOPY --from=builder /out/weather /weather\nENTRYPOINT [\"/weather\"]",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "stage1",
            "v": "builder (350MB)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A fordítóeszközök csak a `builder` fázisban léteznek.",
          "en": "Compilers and headers stay strictly inside `builder`.",
          "zh": "编译器与头文件仅存在于 `builder` 阶段。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "stage2",
            "v": "distroless:nonroot"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Nincs `bash`, nincs `curl`, nincs csomagkezelő és nem root a felhasználó.",
          "en": "No shell, no package manager, and non-root by default.",
          "zh": "无 Shell、无包管理器且默认非 root。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "size",
            "v": "11MB"
          }
        ],
        "out": [
          "[docker] final image: 11.4MB, 0 critical CVEs"
        ],
        "explain": {
          "hu": "A végső image 350 MB helyett mindössze 11 MB!",
          "en": "Final image drops from 350MB down to 11MB!",
          "zh": "最终镜像从 350MB 缩减至 11MB！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a fő biztonsági előnye a `distroless` futtató image-nek?",
        "en": "What is the key security benefit of a `distroless` runtime image?",
        "zh": "`distroless` 运行镜像的核心安全优势是什么？"
      },
      "opts": [
        {
          "hu": "Nem tartalmaz shellt (`sh`/`bash`) vagy csomagkezelőt, így sokkal kisebb a CVE és RCE felület",
          "en": "No shell (`sh`/`bash`) or package manager, drastically reducing CVEs and post-exploit tools",
          "zh": "不含 Shell 与包管理器，显著降低漏洞数并阻断入侵后横向工具"
        },
        {
          "hu": "Gyorsabb a DNS",
          "en": "Faster DNS",
          "zh": "DNS 更快"
        },
        {
          "hu": "Rootként fut",
          "en": "Runs as root",
          "zh": "以 root 运行"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A multi-stage + distroless a modern konténerbiztonság aranystandardja.",
        "en": "Multi-stage + distroless is the gold standard for hardened containers.",
        "zh": "多阶段构建搭配 distroless 是容器加固的黄金标准。"
      }
    }
  },
  {
    "id": "nonroot-user",
    "num": 4,
    "track": "containers",
    "tier": "free",
    "title": {
      "hu": "Nem-root `USER` és fájl-jogosultságok",
      "en": "Non-Root `USER` & Least Privilege",
      "zh": "非 root `USER` 与最小权限"
    },
    "summary": {
      "hu": "Készíts dedikált alkalmazás-felhasználót és válts át `USER 10001:10001`-re a konténerben.",
      "en": "Create a dedicated app user and drop privileges with numeric `USER 10001:10001`.",
      "zh": "创建专用应用用户并以数字 UID `USER 10001:10001` 降权运行。"
    },
    "agenticNote": {
      "hu": "A Kubernetes `runAsNonRoot: true` admission policy elutasítja a névvel megadott `USER app`-ot — a numerikus UID mindig működik!",
      "en": "Kubernetes `runAsNonRoot: true` requires a numeric UID like `10001` so kubelet can verify non-root statically.",
      "zh": "Kubernetes `runAsNonRoot: true` 要求数字 UID（如 `10001`），以便 kubelet 静态校验非 root。"
    },
    "code": "FROM python:3.12-slim\nRUN useradd -u 10001 -m appuser\nWORKDIR /app\nCOPY --chown=10001:10001 app.py .\nUSER 10001:10001\nCMD [\"python\", \"app.py\"]",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "uid",
            "v": "10001"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Fix numerikus UID 10001 létrehozása.",
          "en": "Creates deterministic numeric UID 10001.",
          "zh": "创建固定数字 UID 10001。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "owner",
            "v": "10001:10001"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `--chown` elkerüli a felesleges duplikált réteget adó `RUN chown -R`-t.",
          "en": "`--chown` avoids duplicating the whole file tree in a separate `RUN chown` layer.",
          "zh": "`--chown` 避免额外 `RUN chown` 导致整棵目录树在镜像层中翻倍。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "user",
            "v": "non-root"
          }
        ],
        "out": [
          "uid=10001(appuser) gid=10001(appuser)"
        ],
        "explain": {
          "hu": "A konténer nem-root folyamatként indul.",
          "en": "Container process starts strictly non-root.",
          "zh": "容器进程严格以非 root 身份启动。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb a numerikus `USER 10001:10001`, mint a `USER appuser` Kubernetes alatt?",
        "en": "Why is numeric `USER 10001:10001` preferred over `USER appuser` in Kubernetes?",
        "zh": "为什么在 Kubernetes 下推荐数字 `USER 10001:10001` 而非 `USER appuser`？"
      },
      "opts": [
        {
          "hu": "A kubelet `runAsNonRoot: true` ellenőrzése numerikus UID nélkül nem tudja igazolni, hogy nem UID 0",
          "en": "Kubelet `runAsNonRoot: true` cannot verify a username isn't UID 0 without a numeric UID",
          "zh": "kubelet 的 `runAsNonRoot: true` 需要数字 UID 才能确认不是 UID 0"
        },
        {
          "hu": "A Docker nem ismeri a neveket",
          "en": "Docker does not support usernames",
          "zh": "Docker 不支持用户名"
        },
        {
          "hu": "Kisebb a RAM használat",
          "en": "Uses less RAM",
          "zh": "节省内存"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A numerikus UID megelőzi a `CreateContainerConfigError` hibát K8s-ben.",
        "en": "Numeric UIDs prevent `CreateContainerConfigError` under Pod Security Standards.",
        "zh": "数字 UID 可防止 Pod 安全标准触发 `CreateContainerConfigError`。"
      }
    }
  },
  {
    "id": "buildkit-mounts",
    "num": 5,
    "track": "containers",
    "tier": "free",
    "title": {
      "hu": "BuildKit cache és titok mountok",
      "en": "BuildKit Cache & Secret Mounts",
      "zh": "BuildKit 缓存挂载与密钥挂载"
    },
    "summary": {
      "hu": "Gyorsítsd a csomagtelepítést `--mount=type=cache`-szel és adj át build-titkokat `--mount=type=secret`-tel.",
      "en": "Accelerate builds with `--mount=type=cache` and inject private tokens safely via `--mount=type=secret`.",
      "zh": "用 `--mount=type=cache` 加速依赖构建，用 `--mount=type=secret` 安全注入构建密钥。"
    },
    "agenticNote": {
      "hu": "A `--mount=type=secret` sosem hagy nyomot a réteg-történetben (`docker history`).",
      "en": "`--mount=type=secret` never persists credentials in OCI layers or `docker history`.",
      "zh": "`--mount=type=secret` 绝不会在 OCI 镜像层或 `docker history` 中留下凭据痕迹。"
    },
    "code": "# syntax=docker/dockerfile:1\nFROM python:3.12-slim\nRUN --mount=type=cache,target=/root/.cache/pip \\\n    --mount=type=secret,id=pip_netrc,target=/root/.netrc \\\n    pip install -r requirements.txt",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "syntax",
            "v": "dockerfile:1"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Engedélyezi a legújabb BuildKit szintaxist.",
          "en": "Enables modern BuildKit frontend features.",
          "zh": "启用现代 BuildKit 前端特性。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "cache",
            "v": "/root/.cache/pip"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A pip cache megmarad a buildek között, de nem növeli a kész image méretét.",
          "en": "Pip cache persists across builds without bloating the final image.",
          "zh": "pip 缓存跨构建复用，同时不增加最终镜像体积。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "secret",
            "v": "ephemeral tmpfs"
          }
        ],
        "out": [
          "Successfully installed 24 packages (0 secrets in image)"
        ],
        "explain": {
          "hu": "A titok csak a `RUN` parancs idejére csatolódik tmpfs-ként, majd eltűnik.",
          "en": "Secret mounts ephemerally on tmpfs only during that `RUN` step.",
          "zh": "密钥仅在该 `RUN` 期间临时挂载于 tmpfs，结束后即消失。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért tilos `ARG NPM_TOKEN` segítségével privát registry tokent átadni?",
        "en": "Why should you avoid passing private tokens via `ARG NPM_TOKEN`?",
        "zh": "为什么应避免用 `ARG NPM_TOKEN` 传递私有仓库令牌？"
      },
      "opts": [
        {
          "hu": "Az `ARG` értékek kiolvashatóak a `docker history` metaadataiból",
          "en": "`ARG` values can be exposed in `docker history` image metadata",
          "zh": "`ARG` 值会暴露在 `docker history` 镜像元数据中"
        },
        {
          "hu": "Az `ARG` nem működik Linuxon",
          "en": "`ARG` doesn't work on Linux",
          "zh": "`ARG` 在 Linux 无效"
        },
        {
          "hu": "Túl rövid a max hossza",
          "en": "Max length is too short",
          "zh": "长度限制太短"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Build-idejű titkokhoz mindig `--mount=type=secret` szükséges.",
        "en": "Always use BuildKit `--mount=type=secret` for build-time credentials.",
        "zh": "构建期凭据必须使用 BuildKit `--mount=type=secret`。"
      }
    }
  },
  {
    "id": "entrypoint-cmd",
    "num": 6,
    "track": "containers",
    "tier": "free",
    "title": {
      "hu": "`ENTRYPOINT` vs `CMD` és szignál-kezelés",
      "en": "`ENTRYPOINT` vs `CMD` & Signal Handling",
      "zh": "`ENTRYPOINT`、`CMD` 与优雅信号处理"
    },
    "summary": {
      "hu": "Kombináld a fix `ENTRYPOINT` binárist az alapértelmezett `CMD` kapcsolókkal és `exec`-kel.",
      "en": "Combine fixed `ENTRYPOINT` with overridable `CMD` defaults and proper `exec` handoff.",
      "zh": "结合固定 `ENTRYPOINT` 与可覆盖 `CMD` 默认参数，并用 `exec` 交接 PID 1。"
    },
    "agenticNote": {
      "hu": "Így a konténer 30 másodperces `SIGKILL` várakozás helyett 50 ms alatt tisztán leáll gördülő frissítésnél.",
      "en": "Ensures pods drain in 50ms on `SIGTERM` instead of hanging 30s until `SIGKILL` during rollouts.",
      "zh": "确保滚动更新时 Pod 收到 `SIGTERM` 后 50ms 优雅退出，而非卡满 30 秒被 `SIGKILL`。"
    },
    "code": "ENTRYPOINT [\"/usr/local/bin/weather\"]\nCMD [\"--port=8080\", \"--format=json\"]\n# In shell wrappers always end with:\n# exec \"$@\"",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "entrypoint",
            "v": "/usr/local/bin/weather"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A fő bináris fix marad minden futtatásnál.",
          "en": "Locks the primary binary invoked by the container.",
          "zh": "锁定容器启动的主二进制程序。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "cmd",
            "v": "default flags"
          }
        ],
        "out": [
          "weather --port=8080 --format=json"
        ],
        "explain": {
          "hu": "A `docker run img --port=9090` csak a `CMD` argumentumokat írja felül.",
          "en": "`docker run img --port=9090` overrides only `CMD` while keeping `ENTRYPOINT`.",
          "zh": "`docker run img --port=9090` 仅覆盖 `CMD` 参数而保留 `ENTRYPOINT`。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "exec",
            "v": "replaces PID 1"
          }
        ],
        "out": [
          "SIGTERM received -> graceful shutdown OK"
        ],
        "explain": {
          "hu": "Az `exec \"$@\"` átadja a PID 1-et az alkalmazásnak.",
          "en": "`exec \"$@\"` replaces the wrapper shell so the app owns PID 1.",
          "zh": "`exec \"$@\"` 用主进程替换包装脚本，使应用直接成为 PID 1。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos az `exec \"$@\"` egy konténer `entrypoint.sh` végén?",
        "en": "Why end a container `entrypoint.sh` with `exec \"$@\"`?",
        "zh": "为什么容器的 `entrypoint.sh` 末尾要写 `exec \"$@\"`？"
      },
      "opts": [
        {
          "hu": "Átadja a PID 1-et a fő alkalmazásnak, így közvetlenül megkapja a Kubernetes `SIGTERM` jelét",
          "en": "Hands PID 1 to the main app so it directly receives Kubernetes `SIGTERM` signals",
          "zh": "将 PID 1 交给主应用，使其直接接收 Kubernetes `SIGTERM` 信号"
        },
        {
          "hu": "Megduplázza a CPU magokat",
          "en": "Doubles CPU cores",
          "zh": "使 CPU 核数翻倍"
        },
        {
          "hu": "Törli a logokat",
          "en": "Deletes logs",
          "zh": "清空日志"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`exec` nélkül a shell marad PID 1 és nem továbbítja a `SIGTERM`-et.",
        "en": "Without `exec`, the shell stays PID 1 and drops `SIGTERM`.",
        "zh": "不加 `exec` 时 Shell 占着 PID 1，不会把 `SIGTERM` 转发给子进程。"
      }
    }
  },
  {
    "id": "healthcheck-oci",
    "num": 7,
    "track": "containers",
    "tier": "free",
    "title": {
      "hu": "Konténer `HEALTHCHECK` és állapotok",
      "en": "Container `HEALTHCHECK` & Readiness",
      "zh": "容器 `HEALTHCHECK` 与健康状态"
    },
    "summary": {
      "hu": "Ellenőrizd a valódi alkalmazás-válaszkészséget, ne csak azt, hogy fut-e a folyamat.",
      "en": "Probe real application readiness rather than assuming a running PID is healthy.",
      "zh": "探测真实业务可用性，而非仅凭进程存活判断健康。"
    },
    "agenticNote": {
      "hu": "Compose-ban a `condition: service_healthy` megakadályozza, hogy az ágens a még induló DB-re küldjön lekérdezést.",
      "en": "Compose `condition: service_healthy` stops agents from querying databases before initialization completes.",
      "zh": "Compose 的 `condition: service_healthy` 防止智能体在数据库就绪前发起请求。"
    },
    "code": "HEALTHCHECK --interval=10s --timeout=3s --retries=3 \\\n  CMD wget -qO- http://127.0.0.1:8080/health || exit 1",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "interval",
            "v": "10s"
          },
          {
            "k": "retries",
            "v": "3"
          }
        ],
        "out": [],
        "explain": {
          "hu": "10 másodpercenként próbázik, 3 hiba után `unhealthy` státuszba vált.",
          "en": "Probes every 10s and marks `unhealthy` after 3 consecutive failures.",
          "zh": "每 10 秒探测一次，连续失败 3 次标记为 `unhealthy`。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "status",
            "v": "healthy"
          }
        ],
        "out": [
          "CONTAINER weather-api: Up 2m (healthy)"
        ],
        "explain": {
          "hu": "0-s kód = `healthy`, 1-es kód = `unhealthy`.",
          "en": "Exit 0 reports `healthy`; exit 1 flags `unhealthy`.",
          "zh": "退出码 0 为 `healthy`，1 为 `unhealthy`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen kilépési kóddal jelzi a Docker `HEALTHCHECK` parancsa, hogy a konténer egészséges?",
        "en": "Which exit code signals healthy status in Docker `HEALTHCHECK`?",
        "zh": "Docker `HEALTHCHECK` 返回哪个退出码表示健康？"
      },
      "opts": [
        {
          "hu": "0",
          "en": "0",
          "zh": "0"
        },
        {
          "hu": "1",
          "en": "1",
          "zh": "1"
        },
        {
          "hu": "200",
          "en": "200",
          "zh": "200"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "0 = egészséges, 1 = egészségtelen.",
        "en": "0 means healthy; 1 means unhealthy.",
        "zh": "0 表示健康，1 表示不健康。"
      }
    }
  },
  {
    "id": "docker-volumes",
    "num": 8,
    "track": "containers",
    "tier": "free",
    "title": {
      "hu": "Kötetek (Volumes), Bind Mountok és `tmpfs`",
      "en": "Volumes, Bind Mounts & `tmpfs`",
      "zh": "数据卷、绑定挂载与 `tmpfs`"
    },
    "summary": {
      "hu": "Válassz a perzisztens named volume, fejlesztői bind mount (`:ro`) és RAM-alapú `tmpfs` között.",
      "en": "Choose correctly between persistent named volumes, read-only bind mounts (`:ro`), and RAM `tmpfs`.",
      "zh": "在持久化命名卷、只读绑定挂载（`:ro`）与内存 `tmpfs` 间做出正确选型。"
    },
    "agenticNote": {
      "hu": "Kód-auditáló ágens konténereknél mindig `:ro` (csak olvasható) módban csatold a forrásrepót!",
      "en": "Always mount target repositories read-only (`:ro`) into auditing agent containers!",
      "zh": "审计型智能体容器挂载目标代码库时，务必使用只读模式（`:ro`）！"
    },
    "code": "docker run --rm --read-only \\\n  --tmpfs /tmp:rw,noexec,nosuid,size=64m \\\n  -v \"$PWD:/workspace:ro\" \\\n  weather-auditor:1.0",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "rootfs",
            "v": "read-only"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `--read-only` megakadályozza, hogy a konténer módosítsa saját rendszerfájljait.",
          "en": "`--read-only` makes the container root filesystem immutable.",
          "zh": "`--read-only` 使容器根文件系统不可变。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "/tmp",
            "v": "tmpfs noexec 64m"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Csak a `/tmp` írható RAM-ban, és `noexec` tiltja a bináris futtatást belőle.",
          "en": "Only `/tmp` is writable in RAM with `noexec` blocking binary execution.",
          "zh": "仅 `/tmp` 在内存中可写，且 `noexec` 禁止在其中执行二进制。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "/workspace",
            "v": "ro"
          }
        ],
        "out": [
          "[auditor] scanned /workspace (read-only) -> 0 issues"
        ],
        "explain": {
          "hu": "A host fájlok teljesen védettek a véletlen írástól.",
          "en": "Host source files are strictly protected from writes.",
          "zh": "宿主机源码文件完全免受意外写入。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ér el a `--tmpfs /tmp:rw,noexec,nosuid` opció?",
        "en": "What does `--tmpfs /tmp:rw,noexec,nosuid` enforce?",
        "zh": "`--tmpfs /tmp:rw,noexec,nosuid` 强制实施什么策略？"
      },
      "opts": [
        {
          "hu": "Írható RAM-alapú `/tmp`, ahonnan nem futtatható letöltött bináris (`noexec`)",
          "en": "Writable in-memory `/tmp` that blocks executing dropped binaries (`noexec`)",
          "zh": "可写的内存 `/tmp`，且禁止执行写入其中的恶意二进制（`noexec`）"
        },
        {
          "hu": "Megosztja a `/tmp`-t az internettel",
          "en": "Shares `/tmp` publicly",
          "zh": "公开共享 `/tmp`"
        },
        {
          "hu": "Mentést készít S3-ba",
          "en": "Backs up to S3",
          "zh": "备份到 S3"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A read-only rootfs + `noexec` tmpfs drámaian nehezíti a támadók dolgát.",
        "en": "Read-only rootfs plus `noexec` tmpfs neutralizes drop-and-execute exploits.",
        "zh": "只读根文件系统加 `noexec` tmpfs 可有效阻止落地执行攻击。"
      }
    }
  },
  {
    "id": "docker-networking",
    "num": 9,
    "track": "containers",
    "tier": "free",
    "title": {
      "hu": "Konténer hálózatok, DNS és `--network=none`",
      "en": "Container Networks, DNS & `--network=none`",
      "zh": "容器网络、内置 DNS 与 `--network=none`"
    },
    "summary": {
      "hu": "Használj egyedi bridge hálózatot beépített DNS-sel, vagy `--network=none`-t teljesen zárt futtatáshoz.",
      "en": "Use user-defined bridge networks for automatic DNS discovery, or `--network=none` for air-gapped sandboxes.",
      "zh": "用自定义桥接网络获得自动 DNS 服务发现，或用 `--network=none` 实现完全断网沙箱。"
    },
    "agenticNote": {
      "hu": "Kód-értékelő ágenseknek `--network=none` garantálja, hogy egyetlen bájt sem szivároghat ki az internetre.",
      "en": "`--network=none` guarantees zero data exfiltration when running untrusted code evals.",
      "zh": "`--network=none` 确保执行不可信代码评测时零数据外泄。"
    },
    "code": "docker network create --internal isolated-net\ndocker run --rm --network=none \\\n  --memory=256m --cpus=0.5 \\\n  python:3.12-alpine python -c \"print('offline safe')\"",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "network",
            "v": "internal (no egress)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `--internal` bridge engedi a konténerek közti forgalmat, de tiltja a külső internetet.",
          "en": "`--internal` allows container-to-container traffic while blocking internet egress.",
          "zh": "`--internal` 允许容器互通但禁止访问公网。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "net",
            "v": "none"
          },
          {
            "k": "limits",
            "v": "256m / 0.5cpu"
          }
        ],
        "out": [
          "offline safe"
        ],
        "explain": {
          "hu": "A `--network=none` csak loopback (`lo`) interfészt ad a konténernek.",
          "en": "`--network=none` exposes only loopback (`lo`) inside the container.",
          "zh": "`--network=none` 在容器内仅保留本地回环接口。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen hálózati interfész érhető el `--network=none` konténerben?",
        "en": "Which network interface exists inside a `--network=none` container?",
        "zh": "在 `--network=none` 容器内部有哪些网络接口？"
      },
      "opts": [
        {
          "hu": "Kizárólag a loopback (`lo` / `127.0.0.1`)",
          "en": "Only the loopback interface (`lo` / `127.0.0.1`)",
          "zh": "仅本地回环接口（`lo` / `127.0.0.1`）"
        },
        {
          "hu": "Teljes publikus internet",
          "en": "Full public internet",
          "zh": "完整公网访问"
        },
        {
          "hu": "A host összes Wi-Fi kártyája",
          "en": "All host Wi-Fi adapters",
          "zh": "宿主机所有网卡"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ideális determinisztikus tesztekhez és homokozott kód-futtatáshoz.",
        "en": "Ideal for deterministic tests and sandboxed untrusted execution.",
        "zh": "非常适合确定性测试与不可信代码沙箱。"
      }
    }
  },
  {
    "id": "docker-digest-check",
    "num": 10,
    "track": "containers",
    "tier": "free",
    "title": {
      "hu": "Image digest rögzítés és `docker build --check`",
      "en": "Image Digest Pinning & `docker build --check`",
      "zh": "镜像摘要固定与 `docker build --check`"
    },
    "summary": {
      "hu": "Rögzítsd az alap-image-eket `@sha256:...` digesttel és ellenőrizd a Dockerfile-t `docker build --check`-kel.",
      "en": "Pin base images by `@sha256:...` digest and lint Dockerfiles statically with `docker build --check`.",
      "zh": "用 `@sha256:...` 摘要锁定基础镜像，并用 `docker build --check` 静态检查 Dockerfile。"
    },
    "agenticNote": {
      "hu": "A `:latest` tag bármikor elromolhat éjszaka — a digest-pinning biztosítja a 100%-os reprodukálhatóságot.",
      "en": "Mutable tags like `:latest` drift silently; digest pinning guarantees bit-identical rebuilds.",
      "zh": "`:latest` 可变标签会静默漂移；固定摘要可保障比特级可复现构建。"
    },
    "code": "FROM gcr.io/distroless/static-debian12@sha256:627d8b5a0c4a12e8f\nLABEL org.opencontainers.image.source=\"https://github.com/ngdgabi/docker-k8s-academy\"\n# Verify statically:\n# docker build --check .",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "pin",
            "v": "immutable sha256"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `@sha256:` kivonat kriptográfiailag rögzíti a pontos alapréteget.",
          "en": "`@sha256:` cryptographically pins the exact immutable base image.",
          "zh": "`@sha256:` 以密码学摘要锁定不可变基础镜像。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "lint",
            "v": "build --check"
          }
        ],
        "out": [
          "Check complete, 0 warnings found."
        ],
        "explain": {
          "hu": "A `docker build --check .` futtatás nélkül jelzi a Dockerfile hibákat és best-practice sértéseket.",
          "en": "`docker build --check .` validates Dockerfile rules statically without building.",
          "zh": "`docker build --check .` 无需实际构建即可静态校验 Dockerfile 规范。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kockázatos `FROM node:latest` éles Dockerfile-ban?",
        "en": "Why is `FROM node:latest` risky in production Dockerfiles?",
        "zh": "生产 Dockerfile 中使用 `FROM node:latest` 有何风险？"
      },
      "opts": [
        {
          "hu": "A `:latest` tag megváltozhat, nem reprodukálható buildeket és váratlan töréseket okozva",
          "en": "`:latest` mutates over time, breaking reproducibility and introducing unexpected regressions",
          "zh": "`:latest` 会随时间变更，破坏可复现性并引入意外回归"
        },
        {
          "hu": "A Docker letiltja a hálózatot",
          "en": "Docker disables networking",
          "zh": "Docker 会禁用网络"
        },
        {
          "hu": "Nem működik Linuxon",
          "en": "Does not work on Linux",
          "zh": "不支持 Linux"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Rögzítsd a pontos verziót és lehetőleg a `@sha256` digestet is.",
        "en": "Pin explicit versions and `@sha256` digests for supply-chain integrity.",
        "zh": "锁定明确版本与 `@sha256` 摘要以保障供应链完整性。"
      }
    }
  },
  {
    "id": "compose-services",
    "num": 11,
    "track": "compose",
    "tier": "free",
    "title": {
      "hu": "`compose.yaml` több-konténeres architektúra",
      "en": "`compose.yaml` Multi-Service Stacks",
      "zh": "`compose.yaml` 多容器服务编排"
    },
    "summary": {
      "hu": "Indíts együtt API-t, Postgres-t és Redis-t egyetlen deklaratív `compose.yaml` fájllal.",
      "en": "Orchestrate API, Postgres, and Redis together declaratively in `compose.yaml`.",
      "zh": "用声明式 `compose.yaml` 一键编排 API、Postgres 与 Redis 服务栈。"
    },
    "agenticNote": {
      "hu": "Az ágens lokális integrációs tesztjei egyetlen `docker compose up --wait` paranccsal tiszta környezetet kapnak.",
      "en": "One `docker compose up --wait` spins up a clean integration environment for agent test suites.",
      "zh": "一条 `docker compose up --wait` 即可为智能体集成测试拉起洁净环境。"
    },
    "code": "services:\n  api:\n    build: .\n    ports: [\"127.0.0.1:8080:8080\"]\n    depends_on:\n      db:\n        condition: service_healthy\n  db:\n    image: postgres:16-alpine\n    healthcheck:\n      test: [\"CMD-SHELL\", \"pg_isready -U postgres\"]",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "bind",
            "v": "127.0.0.1 only"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `127.0.0.1:8080:8080` csak lokálisan nyitja meg a portot, nem a teljes LAN-ra!",
          "en": "Binding `127.0.0.1:8080:8080` prevents accidental LAN exposure.",
          "zh": "绑定 `127.0.0.1:8080:8080` 避免意外向局域网暴露端口。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "startup",
            "v": "service_healthy"
          }
        ],
        "out": [
          "[+] Running 2/2: db (Healthy) -> api (Started)"
        ],
        "explain": {
          "hu": "Az `api` csak akkor indul, miután a `pg_isready` zöldet jelzett.",
          "en": "`api` starts only after `db` passes its `pg_isready` healthcheck.",
          "zh": "`api` 仅在 `db` 通过 `pg_isready` 健康检查后启动。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a különbség a sima `depends_on: [db]` és a `condition: service_healthy` között?",
        "en": "What is the difference between plain `depends_on: [db]` and `condition: service_healthy`?",
        "zh": "普通 `depends_on: [db]` 与 `condition: service_healthy` 有何区别？"
      },
      "opts": [
        {
          "hu": "A sima `depends_on` csak a konténer indítását várja meg; a `service_healthy` megvárja, míg a DB ténylegesen kész",
          "en": "Plain `depends_on` waits only for container start; `service_healthy` waits until the DB is actually ready",
          "zh": "普通 `depends_on` 只等容器启动；`service_healthy` 等数据库真正就绪"
        },
        {
          "hu": "Nincs különbség",
          "en": "No difference",
          "zh": "没有区别"
        },
        {
          "hu": "A `service_healthy` törli a kötetet",
          "en": "`service_healthy` wipes volumes",
          "zh": "`service_healthy` 会清空数据卷"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez szünteti meg a klasszikus 'connection refused' startup race conditiont.",
        "en": "Eliminates classic startup connection-refused race conditions.",
        "zh": "彻底消除经典的启动阶段连接拒绝竞态问题。"
      }
    }
  },
  {
    "id": "compose-profiles",
    "num": 12,
    "track": "compose",
    "tier": "free",
    "title": {
      "hu": "Compose profilok és `watch` fejlesztés",
      "en": "Compose Profiles & Live Watch",
      "zh": "Compose Profiles 与热同步"
    },
    "summary": {
      "hu": "Válaszd le az opcionális debug/eval eszközöket `profiles:` segítségével az alap stackről.",
      "en": "Gate optional observability or agent eval services behind `profiles:`.",
      "zh": "用 `profiles:` 按需启停可选监控或智能体评测服务。"
    },
    "agenticNote": {
      "hu": "Így a CI csak a szükséges konténereket indítja el (`--profile test`), spórolva a RAM-mal.",
      "en": "CI starts only `--profile test` containers, keeping memory footprints minimal.",
      "zh": "CI 只需启动 `--profile test` 服务，大幅节省内存。"
    },
    "code": "services:\n  weather:\n    build: .\n  prometheus:\n    image: prom/prometheus:v2.54.0\n    profiles: [\"observability\"]",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "default",
            "v": "weather only"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Alap `docker compose up` csak a `weather` szolgáltatást indítja.",
          "en": "Default `docker compose up` launches only `weather`.",
          "zh": "默认 `docker compose up` 仅启动 `weather`。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "profile",
            "v": "observability"
          }
        ],
        "out": [
          "docker compose --profile observability up -d"
        ],
        "explain": {
          "hu": "A `--profile observability` bekapcsolja a Prometheus metrikagyűjtőt is.",
          "en": "`--profile observability` opts into Prometheus when needed.",
          "zh": "按需传入 `--profile observability` 即可拉起 Prometheus。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan indítod el a `profiles: [\"observability\"]` szolgáltatást?",
        "en": "How do you launch a service tagged with `profiles: [\"observability\"]`?",
        "zh": "如何启动标记了 `profiles: [\"observability\"]` 的服务？"
      },
      "opts": [
        {
          "hu": "`docker compose --profile observability up`",
          "en": "`docker compose --profile observability up`",
          "zh": "`docker compose --profile observability up`"
        },
        {
          "hu": "`docker compose up --all`",
          "en": "`docker compose up --all`",
          "zh": "`docker compose up --all`"
        },
        {
          "hu": "`docker run observability`",
          "en": "`docker run observability`",
          "zh": "`docker run observability`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Több profilt egymás után is megadhatsz (`--profile a --profile b`).",
        "en": "Multiple `--profile` flags can be combined cleanly.",
        "zh": "可同时组合多个 `--profile` 标志。"
      }
    }
  },
  {
    "id": "compose-secrets",
    "num": 13,
    "track": "compose",
    "tier": "free",
    "title": {
      "hu": "Compose titkok és `/run/secrets`",
      "en": "Compose Secrets & `/run/secrets`",
      "zh": "Compose 密钥管理与 `/run/secrets`"
    },
    "summary": {
      "hu": "Adj át érzékeny kulcsokat `/run/secrets/<name>` fájlként környezeti változók helyett.",
      "en": "Mount sensitive credentials at `/run/secrets/<name>` rather than plain environment variables.",
      "zh": "通过 `/run/secrets/<name>` 文件挂载敏感凭据，替代明文环境变量。"
    },
    "agenticNote": {
      "hu": "Az alkalmazás `/run/secrets`-ből olvassa a kulcsot, így a crash dump env-listákban nem jelenik meg.",
      "en": "Reading from `/run/secrets` keeps tokens out of `docker inspect` and crash env dumps.",
      "zh": "从 `/run/secrets` 读取密钥可避免凭据暴露在 `docker inspect` 与崩溃环境转储中。"
    },
    "code": "services:\n  agent:\n    image: weather-agent:1.0\n    secrets: [api_key]\nsecrets:\n  api_key:\n    file: ./secrets/api_key.txt",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "mount",
            "v": "/run/secrets/api_key"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Csak olvasásra csatolódik a konténerbe.",
          "en": "Mounted read-only inside the container.",
          "zh": "以只读方式挂载进容器。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "env_leak",
            "v": "none"
          }
        ],
        "out": [
          "Secret mounted at /run/secrets/api_key (0400)"
        ],
        "explain": {
          "hu": "A `docker inspect` nem tartalmazza a titok értékét.",
          "en": "`docker inspect` never leaks the secret contents.",
          "zh": "`docker inspect` 不会泄露密钥内容。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hová csatolja a Docker Compose az `api_key` nevű secretet a konténerben?",
        "en": "Where does Docker Compose mount a secret named `api_key` inside the container?",
        "zh": "Docker Compose 会将名为 `api_key` 的密钥挂载到容器内何处？"
      },
      "opts": [
        {
          "hu": "`/run/secrets/api_key`",
          "en": "`/run/secrets/api_key`",
          "zh": "`/run/secrets/api_key`"
        },
        {
          "hu": "`/etc/passwd`",
          "en": "`/etc/passwd`",
          "zh": "`/etc/passwd`"
        },
        {
          "hu": "`/var/log/api_key`",
          "en": "`/var/log/api_key`",
          "zh": "`/var/log/api_key`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez egyezik a Kubernetes Secret volume-mount mintájával is.",
        "en": "This mirrors Kubernetes Secret volume mounts seamlessly.",
        "zh": "这与 Kubernetes Secret 卷挂载模式完全一致。"
      }
    }
  },
  {
    "id": "compose-resources",
    "num": 14,
    "track": "compose",
    "tier": "free",
    "title": {
      "hu": "Erőforrás-korlátok és napló-rotáció",
      "en": "Resource Caps & Log Rotation",
      "zh": "资源配额与日志轮转"
    },
    "summary": {
      "hu": "Korlátozd a CPU/RAM fogyasztást és állíts be `max-size`/`max-file` log-rotációt, hogy ne teljen meg a lemez.",
      "en": "Bound CPU/RAM usage and set `max-size`/`max-file` json-file log rotation to prevent disk-full outages.",
      "zh": "限制 CPU/内存配额并配置 `max-size`/`max-file` 日志轮转，防止磁盘打满。"
    },
    "agenticNote": {
      "hu": "Egy bőbeszédű ágens-konténer log-rotáció nélkül órák alatt kitöltheti a teljes VPS merevlemezt.",
      "en": "A chatty agent container without log rotation can fill an entire host disk in hours.",
      "zh": "缺少日志轮转的高频日志容器可在数小时内写满整块宿主机磁盘。"
    },
    "code": "services:\n  worker:\n    image: weather-worker:1.0\n    mem_limit: 256m\n    cpus: 0.5\n    logging:\n      driver: json-file\n      options:\n        max-size: \"10m\"\n        max-file: \"3\"",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "limits",
            "v": "256m / 0.5 CPU"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Hard memória- és CPU-plafon védi a többi szolgáltatást.",
          "en": "Hard RAM/CPU ceilings prevent noisy-neighbor starvation.",
          "zh": "硬性内存与 CPU 上限防止邻居干扰。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "logs",
            "v": "max 30MB"
          }
        ],
        "out": [
          "worker capped: 256MB RAM, 30MB max log footprint"
        ],
        "explain": {
          "hu": "Legfeljebb 3×10 MB log tárolódik a lemezen.",
          "en": "Disk usage for container logs is strictly bounded to 3×10MB.",
          "zh": "容器日志磁盘占用严格封顶在 3×10MB。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik alapértelmezett Docker `json-file` driverrel `max-size` nélkül?",
        "en": "What happens with default Docker `json-file` logging if `max-size` is omitted?",
        "zh": "默认 `json-file` 日志驱动未配置 `max-size` 会怎样？"
      },
      "opts": [
        {
          "hu": "A logfájl korlátlanul nőhet, míg el nem fogy a host lemezterülete",
          "en": "Logs grow without bound until the host disk fills up",
          "zh": "日志无限增长直至打满宿主机磁盘"
        },
        {
          "hu": "1 MB után automatikusan törli",
          "en": "Auto-deletes at 1MB",
          "zh": "1MB 后自动删除"
        },
        {
          "hu": "Nem ír logot",
          "en": "Writes no logs",
          "zh": "不写任何日志"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Éles környezetben mindig konfigurálj `max-size` és `max-file` rotációt.",
        "en": "Always configure `max-size` and `max-file` in production.",
        "zh": "生产环境务必配置 `max-size` 与 `max-file`。"
      }
    }
  },
  {
    "id": "oci-sbom-trivy",
    "num": 15,
    "track": "compose",
    "tier": "free",
    "title": {
      "hu": "Konténer sebezhetőség-szkennelés (`trivy`) & SBOM",
      "en": "Vulnerability Scanning (`trivy`) & SBOM",
      "zh": "容器漏洞扫描（`trivy`）与 SBOM"
    },
    "summary": {
      "hu": "Blokkold a CRITICAL CVE-ket CI-ben `trivy image --exit-code 1 --severity CRITICAL` paranccsal.",
      "en": "Gate CI releases with `trivy image --exit-code 1 --severity CRITICAL` and CycloneDX SBOMs.",
      "zh": "在 CI 中用 `trivy image --exit-code 1 --severity CRITICAL` 与 SBOM 拦截高危漏洞。"
    },
    "agenticNote": {
      "hu": "A biztonsági ágens `trivy` JSON kimenetéből automatikusan frissíti a sebezhető alap-image-eket.",
      "en": "Security agents parse `trivy --format json` to open automated base-image bump PRs.",
      "zh": "安全智能体解析 `trivy --format json`，自动发起基础镜像升级 PR。"
    },
    "code": "trivy image --severity CRITICAL,HIGH --exit-code 1 weather-api:1.0\ndocker sbom weather-api:1.0 --format cyclonedx-json > sbom.json",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "trivy",
            "v": "CRITICAL,HIGH"
          }
        ],
        "out": [
          "weather-api:1.0 (distroless): Total: 0 (HIGH: 0, CRITICAL: 0)"
        ],
        "explain": {
          "hu": "Ha van CRITICAL/HIGH CVE, az `--exit-code 1` megállítja a deployt.",
          "en": "`--exit-code 1` fails the pipeline immediately on HIGH or CRITICAL CVEs.",
          "zh": "`--exit-code 1` 在检出高危或严重漏洞时立即阻断发布。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "sbom",
            "v": "CycloneDX"
          }
        ],
        "out": [
          "sbom.json generated (18 components)"
        ],
        "explain": {
          "hu": "Az SBOM felsorolja az összes csomagot audit és megfelelőség céljából.",
          "en": "Generates a machine-readable CycloneDX software bill of materials.",
          "zh": "生成机器可读的 CycloneDX 软件物料清单。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit okoz a `--exit-code 1` kapcsoló a `trivy image` futtatásánál?",
        "en": "What does `--exit-code 1` do in `trivy image`?",
        "zh": "`trivy image` 中的 `--exit-code 1` 有何作用？"
      },
      "opts": [
        {
          "hu": "Hibával szakítja meg a CI pipeline-t, ha a megadott súlyosságú sebezhetőséget talál",
          "en": "Fails the CI pipeline when vulnerabilities at the chosen severity are detected",
          "zh": "检出指定级别漏洞时以非零码终止 CI 流水线"
        },
        {
          "hu": "Figyelmen kívül hagyja a CVE-ket",
          "en": "Ignores CVEs",
          "zh": "忽略漏洞"
        },
        {
          "hu": "Törli az image-t",
          "en": "Deletes the image",
          "zh": "删除镜像"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`--exit-code 1` nélkül a Trivy csak kiírná a táblázatot és 0-val kilépne.",
        "en": "Without `--exit-code 1`, Trivy prints findings and still exits 0.",
        "zh": "不加 `--exit-code 1` 时 Trivy 仅打印报告并仍返回 0。"
      }
    }
  },
  {
    "id": "multiarch-buildx",
    "num": 16,
    "track": "compose",
    "tier": "free",
    "title": {
      "hu": "Multi-Arch `buildx` (amd64 + arm64)",
      "en": "Multi-Arch `buildx` (amd64 + arm64)",
      "zh": "多架构 `buildx` 构建（amd64 + arm64）"
    },
    "summary": {
      "hu": "Fordíts egyetlen manifest listába Apple Silicon (`arm64`) és x86 felhő szerverekhez (`amd64`).",
      "en": "Publish a unified multi-arch manifest for Apple Silicon (`arm64`) and cloud `amd64` nodes.",
      "zh": "为 Apple Silicon（`arm64`）与云端 `amd64` 节点发布统一多架构镜像清单。"
    },
    "agenticNote": {
      "hu": "Az ARM64 Graviton/Ampere node-ok 20–40%-kal olcsóbbak K8s ágens-flottáknál.",
      "en": "ARM64 cloud nodes cut Kubernetes agent fleet compute bills by 20–40%.",
      "zh": "ARM64 节点可将 Kubernetes 智能体集群算力成本降低 20%–40%。"
    },
    "code": "docker buildx build \\\n  --platform linux/amd64,linux/arm64 \\\n  -t ghcr.io/ngdgabi/weather:1.0 --push .",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "platforms",
            "v": "amd64 + arm64"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Mindkét CPU architektúrára párhuzamosan elkészül a bináris.",
          "en": "Builds native images for both CPU architectures simultaneously.",
          "zh": "同时为两种 CPU 架构编译原生镜像。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "manifest",
            "v": "OCI index"
          }
        ],
        "out": [
          "pushed multi-arch manifest ghcr.io/ngdgabi/weather:1.0"
        ],
        "explain": {
          "hu": "A K8s node automatikusan a saját architektúrájának megfelelő réteget húzza le.",
          "en": "Each Kubernetes node automatically pulls the image matching its CPU.",
          "zh": "各 K8s 节点自动拉取匹配自身架构的镜像。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jelenik meg `exec format error` K8s Pod indításkor?",
        "en": "What usually causes `exec format error` when a Pod starts?",
        "zh": "Pod 启动时报 `exec format error` 通常是什么原因？"
      },
      "opts": [
        {
          "hu": "Architektúra-eltérés (pl. Mac `arm64` image futtatása `amd64` Linux node-on)",
          "en": "CPU architecture mismatch (e.g. an `arm64` Mac build running on an `amd64` node)",
          "zh": "CPU 架构不匹配（例如把 `arm64` 镜像部署到了 `amd64` 节点）"
        },
        {
          "hu": "Hiányzó ConfigMap",
          "en": "Missing ConfigMap",
          "zh": "缺少 ConfigMap"
        },
        {
          "hu": "Rossz portszám",
          "en": "Wrong port number",
          "zh": "端口号错误"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`docker buildx --platform linux/amd64,linux/arm64` végleg megoldja.",
        "en": "Multi-arch `buildx` manifests prevent architecture mismatches permanently.",
        "zh": "多架构 `buildx` 构建可彻底根除架构不匹配问题。"
      }
    }
  },
  {
    "id": "compose-override",
    "num": 17,
    "track": "compose",
    "tier": "free",
    "title": {
      "hu": "Környezet-specifikus Compose rétegezés",
      "en": "Layered Compose Configs (Dev vs CI)",
      "zh": "Compose 分层配置（开发与 CI）"
    },
    "summary": {
      "hu": "Tartsd tisztán az alap `compose.yaml`-t és csak az eltéréseket tedd `compose.ci.yaml`-be.",
      "en": "Keep base `compose.yaml` clean and layer environment overrides via `-f compose.ci.yaml`.",
      "zh": "保持基础 `compose.yaml` 简洁，通过 `-f compose.ci.yaml` 叠加环境差异。"
    },
    "agenticNote": {
      "hu": "A `docker compose config` kiírja a végleges összefésült YAML-t az ágens-validációhoz.",
      "en": "`docker compose config` prints the resolved merged YAML for automated validation.",
      "zh": "`docker compose config` 可渲染合并后的最终 YAML 供自动化校验。"
    },
    "code": "docker compose -f compose.yaml -f compose.ci.yaml config --quiet\ndocker compose -f compose.yaml -f compose.ci.yaml up --wait --build",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "validate",
            "v": "config --quiet"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Szintaktikai és séma-ellenőrzés konténerindítás nélkül.",
          "en": "Validates merged Compose YAML syntax before starting anything.",
          "zh": "在启动任何容器前校验合并后的 Compose 语法。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "wait",
            "v": "healthy"
          }
        ],
        "out": [
          "Stack merged & all services healthy"
        ],
        "explain": {
          "hu": "A `--wait` blokkol, amíg minden healthcheck zöld nem lesz.",
          "en": "`--wait` blocks until every service reports healthy.",
          "zh": "`--wait` 阻塞等待全部服务健康就绪。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit csinál a `docker compose up --wait`?",
        "en": "What does `docker compose up --wait` do?",
        "zh": "`docker compose up --wait` 的作用是什么？"
      },
      "opts": [
        {
          "hu": "Háttérben elindítja a szolgáltatásokat és megvárja, míg mindegyik `running`/`healthy` lesz",
          "en": "Starts services detached and waits until all are `running`/`healthy`",
          "zh": "后台启动服务并等待所有服务进入 `running`/`healthy` 状态"
        },
        {
          "hu": "Végtelenül vár billentyűleütésre",
          "en": "Waits forever for keypress",
          "zh": "无限等待按键"
        },
        {
          "hu": "Leállítja a Docker daemont",
          "en": "Stops Docker daemon",
          "zh": "停止 Docker 守护进程"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Tökéletes CI-ben `sleep 10` hackek kiváltására.",
        "en": "Replaces flaky `sleep 10` hacks in CI scripts.",
        "zh": "彻底替代 CI 中脆弱的 `sleep 10`。"
      }
    }
  },
  {
    "id": "oci-debugging",
    "num": 18,
    "track": "compose",
    "tier": "free",
    "title": {
      "hu": "Konténer hibakeresés (`logs`, `inspect`, `events`)",
      "en": "Container Debugging (`logs`, `inspect`, `events`)",
      "zh": "容器排障（`logs`、`inspect`、`events`）"
    },
    "summary": {
      "hu": "Derítsd ki másodpercek alatt az OOMKilled (137) és crash okokat `docker inspect`-tel.",
      "en": "Diagnose OOMKilled (exit 137) and restart loops rapidly with `docker inspect`.",
      "zh": "用 `docker inspect` 秒级定位 OOMKilled（退出码 137）与重启循环。"
    },
    "agenticNote": {
      "hu": "Az incidens-ágens `docker inspect --format '{{json .State}}'` kimenetből azonnal felismeri az OOM eseményt.",
      "en": "Incident agents inspect `{{json .State}}` to distinguish OOMKilled from app crashes.",
      "zh": "故障智能体通过 `{{json .State}}` 瞬间区分 OOM 杀进程与应用崩溃。"
    },
    "code": "docker inspect --format '{{json .State}}' weather-api \\\n  | jq '{Status, ExitCode, OOMKilled}'",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "format",
            "v": "Go template JSON"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `docker inspect` JSON formátumban exportálja a teljes konténer-állapotot.",
          "en": "`docker inspect` exports the container `.State` object as clean JSON.",
          "zh": "`docker inspect` 将容器 `.State` 导出为纯净 JSON。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "ExitCode",
            "v": "137 (OOM)"
          }
        ],
        "out": [
          "{\"Status\":\"exited\",\"ExitCode\":137,\"OOMKilled\":true}"
        ],
        "explain": {
          "hu": "A `137` (128 + 9 SIGKILL) + `OOMKilled: true` egyértelműen memóriakorlát-túllépést jelez.",
          "en": "Exit 137 (128+9 SIGKILL) with `OOMKilled: true` pinpoints a memory limit breach.",
          "zh": "退出码 137（128+9）加 `OOMKilled: true` 明确指向内存超限。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit jelez tipikusan a `137`-es kilépési kód + `OOMKilled: true`?",
        "en": "What does exit code `137` with `OOMKilled: true` signify?",
        "zh": "退出码 `137` 且 `OOMKilled: true` 代表什么？"
      },
      "opts": [
        {
          "hu": "A konténer túllépte a memóriakorlátját és a Linux kernel `SIGKILL`-lel leállította",
          "en": "The container exceeded its memory limit and the kernel killed it with `SIGKILL`",
          "zh": "容器超出内存上限被 Linux 内核以 `SIGKILL` 终止"
        },
        {
          "hu": "Sikeres leállás",
          "en": "Clean shutdown",
          "zh": "正常退出"
        },
        {
          "hu": "DNS hiba",
          "en": "DNS failure",
          "zh": "DNS 故障"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "128 + 9 (SIGKILL) = 137. Növeld a memóriakorlátot vagy javítsd a memória-szivárgást.",
        "en": "128 + 9 (SIGKILL) = 137; inspect leaks or raise memory limits.",
        "zh": "128 + 9 = 137，应排查内存泄漏或调整配额。"
      }
    }
  },
  {
    "id": "k8s-pod-deployment",
    "num": 19,
    "track": "kubernetes",
    "tier": "free",
    "title": {
      "hu": "Kubernetes Pod és Deployment",
      "en": "Kubernetes Pods & Deployments",
      "zh": "Kubernetes Pod 与 Deployment"
    },
    "summary": {
      "hu": "Kezelj önjavító replikákat és nulla leállású gördülő frissítéseket (`RollingUpdate`) Deploymenttel.",
      "en": "Run self-healing replicas and zero-downtime `RollingUpdate` rollouts via Deployments.",
      "zh": "用 Deployment 管理自愈副本与零停机滚动升级（`RollingUpdate`）。"
    },
    "agenticNote": {
      "hu": "Soha ne telepíts csupasz Podot élesben — a Deployment biztosítja az automatikus újraütemezést node-hiba esetén.",
      "en": "Never deploy bare Pods in production — Deployments reschedule automatically on node loss.",
      "zh": "生产环境切勿部署裸 Pod，Deployment 可在节点故障时自动重建。"
    },
    "code": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: weather-api\nspec:\n  replicas: 3\n  strategy:\n    type: RollingUpdate\n    rollingUpdate: { maxUnavailable: 0, maxSurge: 1 }\n  selector:\n    matchLabels: { app: weather-api }",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "replicas",
            "v": "3"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A vezérlőhurok (reconciler) folyamatosan 3 egészséges Podot tart fenn.",
          "en": "The control loop continuously reconciles desired vs actual 3 Pods.",
          "zh": "控制循环持续维持 3 个健康副本。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "maxUnavailable",
            "v": "0"
          },
          {
            "k": "maxSurge",
            "v": "1"
          }
        ],
        "out": [
          "deployment.apps/weather-api rolled out (0 downtime)"
        ],
        "explain": {
          "hu": "Előbb indít +1 új Podot, és csak miután az `Ready`, állít le egy régit.",
          "en": "Spins up 1 extra Pod first and drains an old Pod only after the new one is Ready.",
          "zh": "先拉起 1 个新副本就绪后再下线旧副本，实现零容量缩水。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit garantál a `maxUnavailable: 0, maxSurge: 1` gördülő frissítési stratégia?",
        "en": "What does `maxUnavailable: 0, maxSurge: 1` guarantee during a rollout?",
        "zh": "`maxUnavailable: 0, maxSurge: 1` 在滚动更新时保证什么？"
      },
      "opts": [
        {
          "hu": "Nem csökken a kész replikák száma a cél alá: előbb új Pod indul, csak utána áll le régi",
          "en": "Ready capacity never drops below desired replicas: new Pod becomes Ready before an old one stops",
          "zh": "可用副本数永不低于目标值：新 Pod 就绪后才终止旧 Pod"
        },
        {
          "hu": "Egyszerre leállítja az összes Podot",
          "en": "Stops all Pods at once",
          "zh": "同时停止所有 Pod"
        },
        {
          "hu": "Letiltja a frissítéseket",
          "en": "Disables updates",
          "zh": "禁用更新"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így csúcsforgalomban is biztonságos a telepítés.",
        "en": "Keeps full serving capacity even during peak traffic.",
        "zh": "高峰期发版也能维持 100% 服务容量。"
      }
    }
  },
  {
    "id": "k8s-services-ingress",
    "num": 20,
    "track": "kubernetes",
    "tier": "free",
    "title": {
      "hu": "Service (ClusterIP) és Ingress / Gateway",
      "en": "Services (ClusterIP) & Ingress / Gateway",
      "zh": "Service（ClusterIP）与 Ingress / Gateway"
    },
    "summary": {
      "hu": "Adj stabil belső DNS nevet a változó Pod IP-k elé `Service`-szel, és külső HTTPS útvonalat `Ingress`-szel.",
      "en": "Place a stable DNS `Service` in front of ephemeral Pod IPs and terminate HTTPS via `Ingress`.",
      "zh": "用 `Service` 为易变 Pod IP 提供稳定 DNS，用 `Ingress` 处理外部 HTTPS 路由。"
    },
    "agenticNote": {
      "hu": "A `weather-api.default.svc.cluster.local` DNS név függetleníti az ágens-hívásokat a Pod újraindulásoktól.",
      "en": "Cluster DNS decouples agent HTTP calls from dynamic Pod IP churn.",
      "zh": "集群内部 DNS 让智能体调用与动态 Pod IP 变化彻底解耦。"
    },
    "code": "apiVersion: v1\nkind: Service\nmetadata:\n  name: weather-api\nspec:\n  type: ClusterIP\n  selector:\n    app: weather-api\n  ports:\n    - port: 80\n      targetPort: 8080",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "type",
            "v": "ClusterIP"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Belső virtuális IP, nem látszik közvetlenül az internetről.",
          "en": "Internal virtual IP reachable only inside the cluster.",
          "zh": "仅集群内部可达的虚拟 IP。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "selector",
            "v": "app=weather-api"
          }
        ],
        "out": [
          "Endpoints: 10.244.0.11:8080, 10.244.0.12:8080"
        ],
        "explain": {
          "hu": "Automatikusan csak a `Ready` állapotú Podok felé terheléseloszt.",
          "en": "Load-balances strictly across Pods passing their readiness probe.",
          "zh": "自动仅将流量分发至通过就绪探针的 Pod。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mely Podok kapnak forgalmat egy Kubernetes `Service`-től?",
        "en": "Which Pods receive traffic from a Kubernetes `Service`?",
        "zh": "哪些 Pod 会收到 Kubernetes `Service` 转发的流量？"
      },
      "opts": [
        {
          "hu": "A `selector`-ra illeszkedő ÉS `readinessProbe`-on sikeresen átmenő Podok",
          "en": "Pods matching the `selector` AND passing their `readinessProbe`",
          "zh": "匹配 `selector` 且通过 `readinessProbe` 的 Pod"
        },
        {
          "hu": "Minden Pod a klaszterben",
          "en": "Every Pod in the cluster",
          "zh": "集群中所有 Pod"
        },
        {
          "hu": "Csak a leállt Podok",
          "en": "Only stopped Pods",
          "zh": "已停止的 Pod"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ha a readiness probe elbukik, a Pod kikerül az Endpoints listából újraindítás nélkül.",
        "en": "Failing readiness pulls the Pod out of rotation gracefully.",
        "zh": "就绪探针失败会将 Pod 移出后端端点而不重启它。"
      }
    }
  },
  {
    "id": "k8s-probes",
    "num": 21,
    "track": "kubernetes",
    "tier": "free",
    "title": {
      "hu": "Liveness, Readiness és Startup Probe-ok",
      "en": "Liveness, Readiness & Startup Probes",
      "zh": "存活、就绪与启动探针"
    },
    "summary": {
      "hu": "Különítsd el az élőséget (`livenessProbe`) a forgalomképességtől (`readinessProbe`).",
      "en": "Separate crash recovery (`livenessProbe`) from traffic gating (`readinessProbe`).",
      "zh": "将崩溃恢复（`livenessProbe`）与流量接入（`readinessProbe`）清晰分离。"
    },
    "agenticNote": {
      "hu": "Sose tedd a külső DB-ellenőrzést `livenessProbe`-ba: átmeneti DB-hiba esetén lavinaszerű Pod-újraindítást okozna!",
      "en": "Never check external DBs in `livenessProbe` — a transient DB blip would restart-loop every Pod!",
      "zh": "切勿在 `livenessProbe` 检查外部数据库，否则数据库短暂抖动会引发全集群 Pod 雪崩重启！"
    },
    "code": "readinessProbe:\n  httpGet: { path: /ready, port: 8080 }\n  periodSeconds: 5\nlivenessProbe:\n  httpGet: { path: /live, port: 8080 }\n  initialDelaySeconds: 10\n  failureThreshold: 3",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "readiness",
            "v": "gates traffic"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha `/ready` sikertelen, a Service leveszi róla a forgalmat, de nem öli meg a Podot.",
          "en": "Failed `/ready` pauses traffic without killing the Pod.",
          "zh": "`/ready` 失败时摘除流量但保留 Pod 以便恢复。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "liveness",
            "v": "restarts deadlocks"
          }
        ],
        "out": [
          "Pod weather-api-7f9b: Ready=True, Restarts=0"
        ],
        "explain": {
          "hu": "A `/live` csak a saját folyamat deadlock-mentességét vizsgálja.",
          "en": "`/live` checks only internal process health to recover deadlocks.",
          "zh": "`/live` 仅检测进程自身是否死锁。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik, ha egy Pod `readinessProbe`-ja elbukik, de a `livenessProbe` sikeres?",
        "en": "What happens when a Pod fails `readinessProbe` while `livenessProbe` succeeds?",
        "zh": "若 Pod 的 `readinessProbe` 失败而 `livenessProbe` 成功，会发生什么？"
      },
      "opts": [
        {
          "hu": "Kikerül a Service forgalmából, de NEM indul újra a konténer",
          "en": "Removed from Service endpoints, but the container is NOT restarted",
          "zh": "从 Service 后端摘除不再接流量，但容器不会重启"
        },
        {
          "hu": "Azonnal törlődik a Deployment",
          "en": "The Deployment is deleted",
          "zh": "Deployment 会被删除"
        },
        {
          "hu": "Újraindul a teljes node",
          "en": "The entire node reboots",
          "zh": "整个节点重启"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez teszi lehetővé a túlterhelt vagy melegedő Podok kíméletes tehermentesítését.",
        "en": "Allows overloaded or warming Pods to recover without thrashing restarts.",
        "zh": "让过载或预热中的 Pod 平滑恢复而不反复重启。"
      }
    }
  },
  {
    "id": "k8s-config-secrets",
    "num": 22,
    "track": "kubernetes",
    "tier": "free",
    "title": {
      "hu": "ConfigMap és Secret kezelés",
      "en": "ConfigMaps & Secrets",
      "zh": "ConfigMap 与 Secret 配置管理"
    },
    "summary": {
      "hu": "Válaszd el a konfigurációt (`ConfigMap`) a titkoktól (`Secret`) és a konténer image-től.",
      "en": "Decouple non-sensitive config (`ConfigMap`) and credentials (`Secret`) from immutable images.",
      "zh": "将普通配置（`ConfigMap`）、凭据（`Secret`）与不可变镜像彻底解耦。"
    },
    "agenticNote": {
      "hu": "Ne feledd: a Kubernetes `Secret` csak base64 kódolt! Élesben használj KMS titkosítást vagy External Secrets Operatort.",
      "en": "Remember: K8s `Secret` is base64-encoded, not encrypted — pair with KMS at rest or External Secrets.",
      "zh": "注意：K8s `Secret` 仅做 base64 编码，生产必须配合 KMS 静态加密或 External Secrets。"
    },
    "code": "envFrom:\n  - configMapRef:\n      name: weather-config\nvolumeMounts:\n  - name: api-secret\n    mountPath: /run/secrets\n    readOnly: true",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "config",
            "v": "ConfigMap"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Nem érzékeny beállítások (pl. `LOG_LEVEL=info`) `ConfigMap`-ből érkeznek.",
          "en": "Non-sensitive flags like `LOG_LEVEL` load from `ConfigMap`.",
          "zh": "非敏感参数如 `LOG_LEVEL` 从 `ConfigMap` 注入。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "secret",
            "v": "readOnly volume"
          }
        ],
        "out": [
          "Mounted /run/secrets (readOnly: true)"
        ],
        "explain": {
          "hu": "A `Secret` fájlkötetként (`readOnly: true`) frissülhet újraindítás nélkül is.",
          "en": "Volume-mounted secrets stay out of env dumps and can rotate cleanly.",
          "zh": "卷挂载密钥不进入环境变量转储，并支持动态轮换。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Titkosított-e önmagában egy Gitbe commitolt Kubernetes `Secret` YAML?",
        "en": "Is a raw Kubernetes `Secret` YAML committed to Git encrypted?",
        "zh": "直接提交到 Git 的原始 Kubernetes `Secret` YAML 是加密的吗？"
      },
      "opts": [
        {
          "hu": "NEM — csak base64 kódolt, bárki 1 másodperc alatt visszafejti!",
          "en": "NO — it is only base64-encoded and trivially decoded!",
          "zh": "不是——仅经过 base64 编码，任何人一秒就能解码！"
        },
        {
          "hu": "Igen, AES-256-tal",
          "en": "Yes, AES-256 encrypted",
          "zh": "是的，AES-256 加密"
        },
        {
          "hu": "Csak a master node látja",
          "en": "Only master node can decode it",
          "zh": "只有主节点能解"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Használj SOPS, SealedSecrets vagy External Secrets Operatort GitOps repókban!",
        "en": "Use SOPS, SealedSecrets, or External Secrets Operator in GitOps repos!",
        "zh": "GitOps 仓库中务必使用 SOPS、SealedSecrets 或 External Secrets！"
      }
    }
  },
  {
    "id": "k8s-resources-hpa",
    "num": 23,
    "track": "kubernetes",
    "tier": "free",
    "title": {
      "hu": "Resource `requests`/`limits` és HPA",
      "en": "Resource `requests`/`limits` & HPA",
      "zh": "资源 `requests`/`limits` 与 HPA 自动扩缩容"
    },
    "summary": {
      "hu": "Állíts be pontos CPU/RAM kéréseket a Schedulernek és skálázz automatikusan terhelés alapján HPA-val.",
      "en": "Set accurate CPU/RAM requests for scheduling and autoscale replicas with HorizontalPodAutoscaler.",
      "zh": "为调度器设置准确 CPU/内存请求，并用 HPA 按负载自动扩缩容。"
    },
    "agenticNote": {
      "hu": "A HPA csak akkor tud százalékos CPU-cél alapján skálázni, ha a Podon meg van adva `resources.requests.cpu`!",
      "en": "HPA cannot compute CPU utilization percentages unless `resources.requests.cpu` is defined!",
      "zh": "若 Pod 未定义 `resources.requests.cpu`，HPA 将无法计算 CPU 利用率百分比！"
    },
    "code": "resources:\n  requests:\n    cpu: \"100m\"\n    memory: \"128Mi\"\n  limits:\n    memory: \"256Mi\"\n# HPA scales 2..10 replicas at 70% CPU",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "requests",
            "v": "100m / 128Mi"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `requests` garantálja a helyet a node-on és a HPA alapját képezi.",
          "en": "`requests` reserves node capacity and anchors HPA scaling.",
          "zh": "`requests` 预留节点容量并作为 HPA 计算基准。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "limits",
            "v": "256Mi RAM (no CPU throttle)"
          }
        ],
        "out": [
          "HPA weather-api: 3/10 replicas (42% / 70% CPU)"
        ],
        "explain": {
          "hu": "A memória-limit kötelező, míg CPU limit elhagyása sok terhelésnél megelőzi a felesleges CFS throttlingot.",
          "en": "Always cap memory; omitting CPU limits often avoids needless CFS throttling.",
          "zh": "内存上限必填，适当放开 CPU limit 常可避免不必要的 CFS 限流。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi szükséges ahhoz, hogy egy CPU-alapú HPA működjön a Deploymenten?",
        "en": "What is mandatory on Pods for a CPU-utilization HPA to function?",
        "zh": "基于 CPU 利用率的 HPA 正常工作的前提是什么？"
      },
      "opts": [
        {
          "hu": "Legalább `resources.requests.cpu` definiálása (plusz Metrics Server)",
          "en": "Defining `resources.requests.cpu` on containers (plus Metrics Server)",
          "zh": "在容器上配置 `resources.requests.cpu`（并安装 Metrics Server）"
        },
        {
          "hu": "HostNetwork engedélyezése",
          "en": "Enabling hostNetwork",
          "zh": "开启 hostNetwork"
        },
        {
          "hu": "Root jogosultság",
          "en": "Root privileges",
          "zh": "root 权限"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Nélküle a HPA `<unknown>/70%` állapotban ragad.",
        "en": "Without requests, HPA stays stuck at `<unknown>/70%`.",
        "zh": "缺少 requests 时 HPA 会一直停留在 `<unknown>/70%`。"
      }
    }
  },
  {
    "id": "k8s-rbac",
    "num": 24,
    "track": "kubernetes",
    "tier": "free",
    "title": {
      "hu": "RBAC, ServiceAccount és legkisebb jogosultság",
      "en": "RBAC, ServiceAccounts & Least Privilege",
      "zh": "RBAC、ServiceAccount 与最小权限原则"
    },
    "summary": {
      "hu": "Tiltsd le az alapértelmezett token csatolást (`automountServiceAccountToken: false`), és adj szűk Role-t.",
      "en": "Disable default token mounting (`automountServiceAccountToken: false`) and scope narrow Roles.",
      "zh": "默认关闭令牌自动挂载，并仅授予最小范围的 Role 权限。"
    },
    "agenticNote": {
      "hu": "Egy megfigyelő ágens csak `get/list/watch` jogot kaphat `pods`-ra — soha `cluster-admin` vagy `secrets` olvasást!",
      "en": "An observer agent gets only `get/list/watch` on `pods` — never `cluster-admin` or `secrets`!",
      "zh": "观测智能体仅授予 `pods` 的 `get/list/watch`，绝不给 `cluster-admin` 或 `secrets`！"
    },
    "code": "apiVersion: rbac.authorization.k8s.io/v1\nkind: Role\nmetadata:\n  name: pod-reader\nrules:\n  - apiGroups: [\"\"]\n    resources: [\"pods\", \"pods/log\"]\n    verbs: [\"get\", \"list\", \"watch\"]",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "scope",
            "v": "Namespace Role"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Role` egyetlen névtérre korlátozódik, szemben a klaszter-szintű `ClusterRole`-lal.",
          "en": "`Role` stays scoped to one namespace instead of the entire cluster.",
          "zh": "`Role` 作用域严格限制在单个命名空间内。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "verbs",
            "v": "read-only"
          }
        ],
        "out": [
          "kubectl auth can-i delete pods --as=system:serviceaccount:default:agent -> no"
        ],
        "explain": {
          "hu": "Csak olvasási műveletek engedélyezettek; minden írás/törlés tiltott.",
          "en": "Strictly read-only; any mutate or delete call is denied by the API server.",
          "zh": "严格只读，任何修改或删除请求都会被 API Server 拒绝。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik paranccsal tesztelheted gyorsan egy ServiceAccount RBAC jogosultságát?",
        "en": "Which command tests whether a ServiceAccount has a specific Kubernetes permission?",
        "zh": "用哪条命令可以快速验证 ServiceAccount 的 RBAC 权限？"
      },
      "opts": [
        {
          "hu": "`kubectl auth can-i <verb> <resource> --as=system:serviceaccount:<ns>:<sa>`",
          "en": "`kubectl auth can-i <verb> <resource> --as=system:serviceaccount:<ns>:<sa>`",
          "zh": "`kubectl auth can-i <verb> <resource> --as=system:serviceaccount:<ns>:<sa>`"
        },
        {
          "hu": "`kubectl get password`",
          "en": "`kubectl get password`",
          "zh": "`kubectl get password`"
        },
        {
          "hu": "`docker login`",
          "en": "`docker login`",
          "zh": "`docker login`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`kubectl auth can-i` ideális CI-ben futó RBAC regressziós ellenőrzésekhez.",
        "en": "`kubectl auth can-i` is great for automated RBAC policy assertions in CI.",
        "zh": "`kubectl auth can-i` 非常适合在 CI 中自动断言 RBAC 权限。"
      }
    }
  },
  {
    "id": "k8s-netpol",
    "num": 25,
    "track": "kubernetes",
    "tier": "free",
    "title": {
      "hu": "Zero-Trust `NetworkPolicy` (Default Deny)",
      "en": "Zero-Trust `NetworkPolicy` (Default Deny)",
      "zh": "零信任 `NetworkPolicy`（默认拒绝）"
    },
    "summary": {
      "hu": "Alapból minden Pod beszélhet mindennel — zárd le a névteret Default Deny szabállyal, majd csak a szükséges utakat nyisd meg!",
      "en": "By default all Pods can talk — apply a default-deny `NetworkPolicy`, then allow only explicit paths.",
      "zh": "K8s 默认允许 Pod 全互通——先下发默认拒绝策略，再仅放行必要路径。"
    },
    "agenticNote": {
      "hu": "Megállítja a kompromittált ágens-konténer oldalirányú mozgását és az IMDS (`169.254.169.254`) lopást!",
      "en": "Blocks lateral movement and cloud metadata (`169.254.169.254`) theft from agent sandboxes!",
      "zh": "阻断失陷智能体沙箱的横向移动与云元数据（`169.254.169.254`）窃取！"
    },
    "code": "apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: default-deny-all\nspec:\n  podSelector: {}\n  policyTypes: [\"Ingress\", \"Egress\"]",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "podSelector",
            "v": "{} (all pods)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az üres `podSelector: {}` a névtér minden Podjára vonatkozik.",
          "en": "Empty `podSelector: {}` matches every Pod in the namespace.",
          "zh": "空的 `podSelector: {}` 匹配命名空间内全部 Pod。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "policy",
            "v": "deny Ingress + Egress"
          }
        ],
        "out": [
          "NetworkPolicy applied: 0 unauthorized egress flows"
        ],
        "explain": {
          "hu": "Üres `ingress:`/`egress:` listával minden nem engedélyezett forgalom blokkolva van.",
          "en": "With no allow rules listed, both inbound and outbound traffic are denied.",
          "zh": "未声明放行规则时，入站与出站流量全部拒绝。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit blokkol a `podSelector: {}` és `policyTypes: [\"Ingress\", \"Egress\"]` szabály?",
        "en": "What does `podSelector: {}` with `policyTypes: [\"Ingress\", \"Egress\"]` block?",
        "zh": "`podSelector: {}` 配合 `policyTypes: [\"Ingress\", \"Egress\"]` 会阻断什么？"
      },
      "opts": [
        {
          "hu": "Minden bejövő és kimenő hálózati forgalmat a névtérben (amíg explicit allow szabály nem nyitja meg)",
          "en": "All inbound and outbound Pod traffic in the namespace until explicitly allowed",
          "zh": "阻断命名空间内所有入站与出站流量，直至显式放行"
        },
        {
          "hu": "Csak a DNS-t engedélyezi",
          "en": "Allows only DNS",
          "zh": "只允许 DNS"
        },
        {
          "hu": "Semmit nem csinál",
          "en": "Does nothing",
          "zh": "没有任何效果"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Zero-trust hálózat alapja (Cilium vagy Calico CNI szükséges a kikényszerítéshez).",
        "en": "Foundation of zero-trust networking (requires a NetworkPolicy-capable CNI like Cilium/Calico).",
        "zh": "零信任网络的基石（需配合 Cilium 或 Calico 等 CNI 执行）。"
      }
    }
  },
  {
    "id": "k8s-security-context",
    "num": 26,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Pod `securityContext` és Restricted PSS",
      "en": "Pod `securityContext` & Restricted PSS",
      "zh": "Pod `securityContext` 与受限安全标准"
    },
    "summary": {
      "hu": "Teljesítsd a Kubernetes Restricted Pod Security Standardot: `drop: [ALL]`, `readOnlyRootFilesystem: true`, `seccompProfile`.",
      "en": "Meet Kubernetes Restricted Pod Security Standard with `drop: [ALL]`, `readOnlyRootFilesystem`, and `RuntimeDefault` seccomp.",
      "zh": "满足 K8s Restricted 安全标准：丢弃全部能力、只读根文件系统与 seccomp。"
    },
    "agenticNote": {
      "hu": "A `kubeconform` és Kyverno/OPA gate azonnal elutasítja a hiányos `securityContext`-tel érkező ágens YAML-t.",
      "en": "Policy engines reject any agent-authored Deployment missing hardened `securityContext`.",
      "zh": "策略引擎会直接拦截缺少加固 `securityContext` 的智能体 YAML。"
    },
    "code": "securityContext:\n  runAsNonRoot: true\n  runAsUser: 10001\n  allowPrivilegeEscalation: false\n  readOnlyRootFilesystem: true\n  capabilities:\n    drop: [\"ALL\"]\n  seccompProfile:\n    type: RuntimeDefault",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "user",
            "v": "non-root 10001"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Tiltja a root futást és a jogosultság-emelést (`setuid`).",
          "en": "Blocks root execution and `setuid` privilege escalation.",
          "zh": "禁止 root 运行与提权操作。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "caps",
            "v": "ALL dropped"
          },
          {
            "k": "seccomp",
            "v": "RuntimeDefault"
          }
        ],
        "out": [
          "PSS Restricted: PASS"
        ],
        "explain": {
          "hu": "Minden Linux kernel capability eltávolítva, seccomp aktív.",
          "en": "Drops every Linux capability and enforces default seccomp syscall filter.",
          "zh": "丢弃全部 Linux Capability 并启用默认 seccomp 系统调用过滤。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kötelező a `capabilities: { drop: [\"ALL\"] }` a Restricted PSS-ben?",
        "en": "Why is `capabilities: { drop: [\"ALL\"] }` required under Restricted PSS?",
        "zh": "为什么 Restricted PSS 强制要求 `capabilities: { drop: [\"ALL\"] }`？"
      },
      "opts": [
        {
          "hu": "Eltávolít minden alapértelmezett Linux kernel jogosultságot (pl. `NET_RAW`), csökkentve a kitörési kockázatot",
          "en": "Strips default Linux capabilities like `NET_RAW`, minimizing container breakout risk",
          "zh": "移除 `NET_RAW` 等默认内核能力，最大限度降低容器逃逸风险"
        },
        {
          "hu": "Megnöveli a hálózati sebességet",
          "en": "Increases network speed",
          "zh": "提升网速"
        },
        {
          "hu": "Kikapcsolja a logolást",
          "en": "Disables logging",
          "zh": "关闭日志"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ha szükség van pl. `NET_BIND_SERVICE`-re, csak azt szabad célzottan visszaadni.",
        "en": "Drop everything first; add back only a single capability if truly required.",
        "zh": "先全部丢弃，仅在确有必要时单独添加某项能力。"
      }
    }
  },
  {
    "id": "k8s-statefulset-pvc",
    "num": 27,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "StatefulSet és PersistentVolumeClaim",
      "en": "StatefulSets & PersistentVolumeClaims",
      "zh": "StatefulSet 与持久化卷声明"
    },
    "summary": {
      "hu": "Futtass állapottartó adatbázisokat és vektor-indexeket stabil hálózati névvel (`db-0`) és dedikált PVC-vel.",
      "en": "Run stateful databases and vector stores with stable ordinal identities (`db-0`) and dedicated PVCs.",
      "zh": "以稳定序号标识（`db-0`）与独立 PVC 运行数据库和向量索引。"
    },
    "agenticNote": {
      "hu": "A `volumeClaimTemplates` minden replikának saját perzisztens lemezt biztosít újraindítások között is.",
      "en": "`volumeClaimTemplates` gives each replica its own durable disk across Pod restarts.",
      "zh": "`volumeClaimTemplates` 确保每个副本在重启后依然挂载自己的持久卷。"
    },
    "code": "apiVersion: apps/v1\nkind: StatefulSet\nmetadata:\n  name: sensor-store\nspec:\n  serviceName: sensor-store\n  replicas: 2\n  volumeClaimTemplates:\n    - metadata: { name: data }\n      spec:\n        accessModes: [\"ReadWriteOnce\"]\n        resources: { requests: { storage: 10Gi } }",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "dns",
            "v": "sensor-store-0..1"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A headless Service stabil DNS nevet ad minden egyes replikának.",
          "en": "Headless Service assigns deterministic DNS `sensor-store-0`, `sensor-store-1`.",
          "zh": "无头 Service 为每个副本分配固定 DNS 名称。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "storage",
            "v": "10Gi RWO each"
          }
        ],
        "out": [
          "StatefulSet sensor-store ready (2/2 PVCs bound)"
        ],
        "explain": {
          "hu": "Pod törléskor a PVC megmarad, így az adat sosem vész el.",
          "en": "PVCs persist independently of Pod lifecycle, preserving data.",
          "zh": "Pod 重建时 PVC 保留，数据永不丢失。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a fő különbség a `Deployment` és a `StatefulSet` között?",
        "en": "What is the key difference between a `Deployment` and a `StatefulSet`?",
        "zh": "`Deployment` 与 `StatefulSet` 的核心区别是什么？"
      },
      "opts": [
        {
          "hu": "A `StatefulSet` stabil sorszámozott nevet (`-0`, `-1`) és külön dedikált PVC-t ad minden replikának",
          "en": "`StatefulSet` provides stable ordinal names (`-0`, `-1`) and per-replica persistent volumes",
          "zh": "`StatefulSet` 提供稳定的序号命名（`-0`、`-1`）及每副本独立持久卷"
        },
        {
          "hu": "A `StatefulSet` nem tud futni Linuxon",
          "en": "`StatefulSet` cannot run on Linux",
          "zh": "`StatefulSet` 不能在 Linux 运行"
        },
        {
          "hu": "A `Deployment` nem támogat replikákat",
          "en": "`Deployment` has no replicas",
          "zh": "`Deployment` 不支持多副本"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Állapotmentes API-khoz Deployment, adatbázisokhoz/kvórumhoz StatefulSet való.",
        "en": "Use Deployment for stateless APIs and StatefulSet for stateful data nodes.",
        "zh": "无状态服务用 Deployment，有状态数据节点用 StatefulSet。"
      }
    }
  }
];
