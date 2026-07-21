# 测试与发布

> Language: [English](/en/development/testing-and-publishing.md)

扩展验证必须与声明范围一致：一个 fixture、单元测试或绿色 Workflow 不能证明真实客户端、全部模组或生产部署。先做 Provider/Adapter 单元负例，再按影响选择 GameTest、专用服务端、真实客户端、multi-client、外部模组、升级/扩容和 soak 层。

最低 Adapter 证据：精确目标版本、命中与拒绝、native Polymer 不被覆盖、稳定决策顺序、持久 carrier、不足容量/畸形输入、报告解释、资源确定性、断开/关闭/卸载清理。GUI 证明库存守恒和 resync；实体证明距离/生命周期；资源证明路径边界、冲突与 hash。

产品仓库常用入口（Windows 改用 `gradlew.bat`）：

```text
java -version
./gradlew clean build
./gradlew test
./gradlew checkApiSignature
./gradlew runGameTest
./gradlew runDedicatedServerSmoke
./gradlew runProductionClientPlaytest
./gradlew runProductionMultiClientPlaytest
./gradlew runExternalModMatrix
git diff --check
```

这些不是每个第三方 Adapter 都能直接运行的固定清单；按影响遵循产品 `CONTRIBUTING.md`/`docs/testing.md`，准确报告 PASSED、FAILED、BLOCKED、NOT_RUN。不要把被跳过、超时或未检查证据写成通过。

发布第三方 Adapter 时使用独立 server-only Fabric Mod、精确 API/Minecraft 依赖、`polymc-reborn` entrypoint、许可证/源码、版本化 changelog 和兼容范围表。声明 exact Mod/version/registry IDs、载体/投影、degradation、资源要求、交互覆盖、已知不支持与测试层。不要打包 Reborn/Polymer/API 重复类、客户端 driver、世界、报告、私有路径或下载器。

> **API 稳定性：** Experimental API 可能迁移；锁定候选坐标并在每次 Reborn 更新后重新编译/测试。Stable 破坏仍需迁移说明，但 pre-release 软件不等于无风险。
