# 从加法映射取出投影，再由投影选取陪集代表
`imp.fa-openmap-complemented` · 推出 · strong 边 · 根 `../`

`thm.bounded-inverse` 逆算子定理 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `prop.quotient-vs-construction` 商空间运算与自然投影 + `def.complemented-subspace` 可补子空间 + `prop.operator-norm` 算子范数与最小有界常数 + `prop.operator-algebra` 算子乘法的范数不等式 + `prop.direct-sum-criterion` 直和的唯一分解判据 → `thm.complemented-subspace-criterion` 可补子空间的判别

**选择补空间。** 拓扑互补给出的 $P_X$ 是所需投影。反过来，若 $P^2=P$ 且像为 $X$，则每个向量可写成
$$e=Pe+(I-P)e,\qquad Pe\in X,\quad (I-P)e\in\ker P.$$
在 $X$ 上 $P$ 是恒等映射，故两子空间交为零。这就给出拓扑补空间 $\ker P$，且 $X=\ker(I-P)$ 闭。

> 续见 proofs/imp.fa-openmap-complemented.4.md
