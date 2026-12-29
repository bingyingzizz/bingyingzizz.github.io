# 把层覆盖细化为来自景的覆盖，再抽取有限子族
`imp.site-quasi-compact` · 推出 · strong 边 · 根 `../`

`prop.covering-sieve-epi` 覆盖筛与关联层余积满态射 + `thm.sheafification` 层化 + `def.precanonical-topology` 预标准拓扑 + `prop.precanonical-preserves` 余积与商在层范畴中不变 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 + `prop.sheaf-colimits-universal` 层范畴的余极限万有 + `prop.sheaf-epi-universal-regular` 层范畴的满态射是万有正则满态射 + `def.quasi-compact` 拟紧对象 → `prop.quasi-compact-properties` 拟紧的性质

反之，给定层范畴的联合满族 $(F_i\to a h_X)$。每个层 $F_i$ 由所有来自 $a h_U$ 的箭头联合覆盖，因为这些箭头对应全部截面。复合映射 $a h_U\to a h_X$ 对应 $a h_X(U)$ 的截面，由第二次 Čech 构造，每个这样的截面在某个覆盖筛的各支上都来自第一次构造的截面。再对各支按第一次构造取覆盖，限制后便来自原预层 $h_X$。由覆盖传递性，复合箭头生成覆盖筛。取

> 续见 proofs/imp.site-quasi-compact.3.md
