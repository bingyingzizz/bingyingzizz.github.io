# 把层覆盖细化为来自景的覆盖，再抽取有限子族
`imp.site-quasi-compact` · 推出 · strong 边 · 根 `../`

`prop.covering-sieve-epi` 覆盖筛与关联层余积满态射 + `thm.sheafification` 层化 + `def.precanonical-topology` 预标准拓扑 + `prop.precanonical-preserves` 余积与商在层范畴中不变 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 + `prop.sheaf-colimits-universal` 层范畴的余极限万有 + `prop.sheaf-epi-universal-regular` 层范畴的满态射是万有正则满态射 + `def.quasi-compact` 拟紧对象 → `prop.quasi-compact-properties` 拟紧的性质

对第二条，设有限覆盖为 $(u_k:X_k\to X)$，任取覆盖族生成的筛 $S$。每个 $u_k^*S$ 覆盖 $X_k$。由拟紧取其中有限支覆盖，每支与 $u_k$ 复合后分解过原覆盖族的某个成员。汇集各 $k$ 得到原族有限个成员，由覆盖传递性它们仍覆盖。

> 续见 proofs/imp.site-quasi-compact.5.md
