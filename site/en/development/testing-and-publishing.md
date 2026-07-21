# Testing and Publishing

> Language: [简体中文](/zh-cn/development/testing-and-publishing.md)

Extension evidence must match the claim. A fixture, unit test, or green Workflow does not prove a real client, every mod, or production deployment. Start with positive/negative Provider/Adapter units, then select GameTest, dedicated server, real client, multi-client, external-mod, upgrade/expansion, and soak layers by impact.

Minimum Adapter evidence includes exact target versions, acceptance/rejection, native Polymer preservation, stable decision order, persistent carriers, capacity/malformed input, report explanation, resource determinism, and disconnect/close/unload cleanup. GUIs prove inventory conservation/resync; entities prove distance/lifecycle; resources prove path bounds, conflict, and hash.

Common product repository entry points (use `gradlew.bat` on Windows):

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

This is not a fixed list every third-party Adapter can run. Follow product `CONTRIBUTING.md`/`docs/testing.md` by impact and report PASSED, FAILED, BLOCKED, or NOT_RUN exactly. A skipped, timed-out, or uninspected evidence layer is not passed.

Publish a third-party Adapter as an independent server-only Fabric Mod with exact API/Minecraft dependencies, the `polymc-reborn` entrypoint, license/source, versioned changelog, and compatibility-scope table. State exact mod/version/registry IDs, carrier/projection, degradation, resource requirement, interaction coverage, unsupported cases, and test layer. Do not package duplicate Reborn/Polymer/API classes, client drivers, worlds, reports, private paths, or downloaders.

> **API stability:** Experimental APIs may migrate; pin the candidate coordinate and rebuild/retest after every Reborn update. Stable breaks still require migration notes, but pre-release software is not risk-free.
