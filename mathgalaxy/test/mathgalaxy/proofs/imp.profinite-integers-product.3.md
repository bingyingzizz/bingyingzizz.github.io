# 从素数幂坐标恢复相容族，再用二进分量检验拓扑
`imp.profinite-integers-product` · 推出 · strong 边 · 根 `../`

`def.profinite-integers` 投射有限整数 ℤ̂ + `thm.crt` 中国剩余定理（整数） + `thm.fundamental-arithmetic` 算术基本定理 + `thm.p-adic-integers-inverse-limit` p 进整数环是逆极限 + `def.product-topology` 积拓扑 + `prop.product-continuity` 积拓扑的坐标判据 + `def.extremally-disconnected` 极不连通空间 + `thm.cantor` Cantor 定理 → `prop.profinite-integers-product` 投射有限整数的稠密子环与素数分解

反过来，由算术基本定理写 $n=\prod p_i^{e_i}$，取各相应的素数幂坐标，由中国剩余定理唯一拼成 $x_n$。模 $1$ 的坐标唯一。若 $n\mid m$，$x_m$ 模 $n$ 后具有上述全部素数幂坐标，故由唯一性等于 $x_n$。这给出逆映射，每个输出坐标只需有限个离散输入坐标，因而连续。

> 续见 proofs/imp.profinite-integers-product.4.md
