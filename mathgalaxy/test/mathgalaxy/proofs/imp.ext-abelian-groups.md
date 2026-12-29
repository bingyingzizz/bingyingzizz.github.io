# 利用自由阿贝尔群的子群自由构造一步自由消解
`imp.ext-abelian-groups` · 推出 · strong 边 · 根 `../`

`def.ext` 扩展群 Ext + `thm.ext-balanced` 扩展群的双边算法 + `def.pid` 主理想整环 + `thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `thm.mod-enough-projectives` 足够多投射对象 → `prop.ext-abelian-groups` 阿贝尔群的 Ext

如 `thm.mod-enough-projectives` 所示，取自由整数模到 $M$ 的满射 $F\to M$，记核为 $K$。整数环是主理想整环，由 `thm.pid-free-submodule`，$K$ 自由，故 $0\to K\to F\to M\to0$ 是长度一的自由消解。由 `thm.ext-balanced`，对消解应用 $\operatorname{Hom}(-,N)$ 计算 Ext，只在零次和一次可能非零，零次为普通 Hom。对 $k\ge1$，取 $\mathbb Z/k\mathbb Z$ 的自由消解 $\mathbb Z\xrightarrow{k}\mathbb Z$，所得 Hom 余链复形为 $N\xrightarrow{k}N$，核与余核分别为 $N[k]$ 和 $N/kN$。
