# 把层覆盖细化为来自景的覆盖，再抽取有限子族
`imp.site-quasi-compact` · 推出 · strong 边 · 根 `../`

`prop.covering-sieve-epi` 覆盖筛与关联层余积满态射 + `thm.sheafification` 层化 + `def.precanonical-topology` 预标准拓扑 + `prop.precanonical-preserves` 余积与商在层范畴中不变 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 + `prop.sheaf-colimits-universal` 层范畴的余极限万有 + `prop.sheaf-epi-universal-regular` 层范畴的满态射是万有正则满态射 + `def.quasi-compact` 拟紧对象 → `prop.quasi-compact-properties` 拟紧的性质

在预标准拓扑下，覆盖筛含有限覆盖族，故任一覆盖族有有限子覆盖：为这有限支各选一个它所分解经过的原族成员即可。因此表示层拟紧。若 $F$ 拟紧，由全部表示层截面给出的覆盖可抽为有限族；米田嵌入保有限余积，将这有限族合成一个表示层的满射。反之，若 $h_X\to F$ 满，把任意覆盖拉回 $h_X$，由 `prop.sheaf-colimits-universal` 和 

> 续见 proofs/imp.site-quasi-compact.6.md
