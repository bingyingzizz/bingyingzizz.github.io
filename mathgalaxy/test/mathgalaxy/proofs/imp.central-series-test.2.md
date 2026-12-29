# 把每一步交换子条件移到上中心列
`imp.central-series-test` · 推出 · strong 边 · 根 `../`

`thm.subgroup-correspondence` 子群对应定理 + `prop.centralizer-subgroup` 中心化子是子群 + `prop.generated-subgroup` 生成子群的最小性与有限积刻画 + `def.nilpotent-group` 幂零群 + `prop.quotient-group-construction` 商群乘法与自然投影 → `prop.central-series-test` 上下中心列判据

从 $G=\gamma_0\le Z_c$ 出发，逐次将 $\gamma_i\le Z_{c-i}$ 改写为 $\gamma_{i+1}\le Z_{c-i-1}$，最后得到 $\gamma_c\le Z_0=\{e\}$。每一步都是等价变形，$c=0$ 时两端都说 $G$ 平凡。
