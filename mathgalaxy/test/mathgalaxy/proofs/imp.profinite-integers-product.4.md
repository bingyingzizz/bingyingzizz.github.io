# 从素数幂坐标恢复相容族，再用二进分量检验拓扑
`imp.profinite-integers-product` · 推出 · strong 边 · 根 `../`

`def.profinite-integers` 投射有限整数 ℤ̂ + `thm.crt` 中国剩余定理（整数） + `thm.fundamental-arithmetic` 算术基本定理 + `thm.p-adic-integers-inverse-limit` p 进整数环是逆极限 + `def.product-topology` 积拓扑 + `prop.product-continuity` 积拓扑的坐标判据 + `def.extremally-disconnected` 极不连通空间 + `thm.cantor` Cantor 定理 → `prop.profinite-integers-product` 投射有限整数的稠密子环与素数分解

**不可数。** 对二进序列 $(\varepsilon_s)_{s\ge0}$，令 $2^r$ 处的坐标为 $\sum_{s<r}\varepsilon_s2^s$ 的剩余类，其余素数的分量取零，就把全体二进序列映入 $\widehat{\mathbb Z}$。首个相异位可区分两条序列，故映射单。二进序列对应自然数集的子集，由 Cantor 定理，这个空间不可数。

> 续见 proofs/imp.profinite-integers-product.5.md
