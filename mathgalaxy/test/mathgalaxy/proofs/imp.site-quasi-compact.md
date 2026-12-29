# 把层覆盖细化为来自景的覆盖，再抽取有限子族
`imp.site-quasi-compact` · 推出 · strong 边 · 根 `../`

`prop.covering-sieve-epi` 覆盖筛与关联层余积满态射 + `thm.sheafification` 层化 + `def.precanonical-topology` 预标准拓扑 + `prop.precanonical-preserves` 余积与商在层范畴中不变 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 + `prop.sheaf-colimits-universal` 层范畴的余极限万有 + `prop.sheaf-epi-universal-regular` 层范畴的满态射是万有正则满态射 + `def.quasi-compact` 拟紧对象 → `prop.quasi-compact-properties` 拟紧的性质

在小景上记 $a$ 为层化。由覆盖筛的层化判据，族 $(X_i\to X)$ 覆盖当且仅当 $(a h_{X_i}\to a h_X)$ 联合满。因此若 $a h_X$ 拟紧，任意此种族都能抽出有限子覆盖。

> 续见 proofs/imp.site-quasi-compact.2.md
