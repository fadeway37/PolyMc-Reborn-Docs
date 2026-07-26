# Bilingual terminology

The table keeps recurring words consistent; it does not replace the plain-language explanation required where a reader first meets a term. Commands, code identifiers, enum values, paths, mod IDs, and registry IDs are not translated.

| English | 简体中文 | Plain meaning |
|---|---|---|
| Fabric Loader | Fabric Loader | The component that loads Fabric mods into Minecraft. |
| Fabric API | Fabric API | Shared libraries used by many Fabric mods. |
| Polymer | Polymer | The server-side toolkit PolyMc Reborn uses to present modded content to an unmodded client. |
| registry / registry ID | 注册表 / Registry ID | Minecraft's catalogue of content and the unique name of one entry, such as `farmersdelight:tomato`. |
| resource pack | 资源包 | Files sent to the client to provide names, textures, and models. |
| Mapping Store | 映射存储 | The persistent record of which vanilla-looking representation was assigned to modded content. |
| MappingPlan | `MappingPlan` / 映射计划 | The frozen set of representation decisions used for a server run. |
| mapping decision | 映射决定 | One selected representation and the reason it was selected. |
| CompatibilityProvider | `CompatibilityProvider` / 兼容性提供器 | Code that proposes a safe representation for content it understands. |
| compatibility profile | 兼容性配置档案 | Declarative JSON rules for known content; it cannot run code. |
| carrier item | 客户端载体物品 | A vanilla item used only as the client's visible form. |
| carrier block state | 客户端载体方块状态 | A vanilla block state used only as the client's visible form. |
| projection | 投影 | The client-facing form of a real server object, GUI, or entity. |
| authoritative server object | 权威服务端对象 | The real modded object whose state and mechanics remain on the server. |
| client profile | 客户端档案 | The capabilities PolyMc Reborn has safely established for one connection. |
| decision chain | 决策链 | The ordered explanation of how a representation was selected. |
| fail closed | 安全关闭 | Refuse or quarantine unsafe content instead of guessing. |
| fallback | 回退表示 | A conservative last-resort visible form; it may be less accurate without losing server identity. |
| native Polymer | 原生 Polymer 支持 | A mod's own Polymer representation, which PolyMc Reborn protects by default. |
| support bundle | 支持包 | A local, sanitized archive of configuration and diagnostic reports for troubleshooting. |
| release candidate | 发布候选版 | A pre-release intended for evaluation, not a stable release promise. |
| `FULL_FOR_TESTED_SCOPE` | 已完整覆盖测试范围 | Every scenario explicitly listed in that test scope passed; nothing outside it is implied. |

The table is for consistency behind the scenes. Reader-facing pages should not
lead with internal labels when a common phrase works. Say "client" rather than
"clean test client", and explain "shown in a simpler form" before introducing
`DEGRADED` or `FALLBACK`.
