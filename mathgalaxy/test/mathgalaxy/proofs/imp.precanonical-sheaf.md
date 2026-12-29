# 层条件化为余积与商条件
`imp.precanonical-sheaf` · 推出 · strong 边 · 根 `../`

`def.pretopos` 预拓扑斯 + `def.precanonical-topology` 预标准拓扑 + `prop.precanonical-site` 预标准覆盖的三条公理 + `thm.sheaf-descent` 层的下降条件 + `prop.regular-epi-kernel-pair` 正则满态射的核对刻画 → `prop.precanonical-sheaf` 预标准拓扑下的层

按 `def.precanonical-topology`，设覆盖族 $(X_{i} \to X)_{i \in I}$（有限、$\coprod_{i}X_{i} \to X$ 满）。由 `prop.precanonical-site` 和 `thm.sheaf-descent`，层条件是对每个这样的族
$$F(X) \to \prod_{i}F(X_{i}) \rightrightarrows \prod_{i,j}F(X_{i}\times_{X}X_{j})$$
为等化子。用到 `def.pretopos` 的性质：有限余积不交且万有、满态射正则且万有、等价关系有效。

> 续见 proofs/imp.precanonical-sheaf.2.md
