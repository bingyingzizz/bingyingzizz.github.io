# 从加法映射取出投影，再由投影选取陪集代表
`imp.fa-openmap-complemented` · 推出 · strong 边 · 根 `../`

`thm.bounded-inverse` 逆算子定理 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `prop.quotient-vs-construction` 商空间运算与自然投影 + `def.complemented-subspace` 可补子空间 + `prop.operator-norm` 算子范数与最小有界常数 + `prop.operator-algebra` 算子乘法的范数不等式 + `prop.direct-sum-criterion` 直和的唯一分解判据 → `thm.complemented-subspace-criterion` 可补子空间的判别

若拓扑互补，则 $X=\ker P_Y$、$Y=\ker P_X$ 是连续映射下零点的原像，都闭。反过来，若两子空间都闭，利用 $E$ 的完备性，由 `prop.complete-subspace`，它们都完备。乘积中 Cauchy 列逐坐标收敛，故在最大范数下也收敛。于是由 `thm.bounded-inverse`，$\Phi^{-1}$ 有界。

> 续见 proofs/imp.fa-openmap-complemented.3.md
