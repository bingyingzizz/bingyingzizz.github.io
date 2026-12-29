# 把层覆盖细化为来自景的覆盖，再抽取有限子族
`imp.site-quasi-compact` · 推出 · strong 边 · 根 `../`

`prop.covering-sieve-epi` 覆盖筛与关联层余积满态射 + `thm.sheafification` 层化 + `def.precanonical-topology` 预标准拓扑 + `prop.precanonical-preserves` 余积与商在层范畴中不变 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 + `prop.sheaf-colimits-universal` 层范畴的余极限万有 + `prop.sheaf-epi-universal-regular` 层范畴的满态射是万有正则满态射 + `def.quasi-compact` 拟紧对象 → `prop.quasi-compact-properties` 拟紧的性质

该筛的全部箭头作为细化，它们层化后联合满。故得到来自原景的族 $(V_j\to X)$，其层化像联合满，每支通过某个 $F_i$。由覆盖筛判据它覆盖 $X$。若 $X$ 拟紧，取有限子覆盖，所对应的有限个 $F_i$ 即联合满。

> 续见 proofs/imp.site-quasi-compact.4.md
