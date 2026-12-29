# 从加法映射取出投影，再由投影选取陪集代表
`imp.fa-openmap-complemented` · 推出 · strong 边 · 根 `../`

`thm.bounded-inverse` 逆算子定理 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `prop.quotient-vs-construction` 商空间运算与自然投影 + `def.complemented-subspace` 可补子空间 + `prop.operator-norm` 算子范数与最小有界常数 + `prop.operator-algebra` 算子乘法的范数不等式 + `prop.direct-sum-criterion` 直和的唯一分解判据 → `thm.complemented-subspace-criterion` 可补子空间的判别

若有上述投影 $P$，令 $s(qe)=(I-P)e$。由于 $I-P$ 消去 $X$，该式良定义且线性，并有 $qs(qe)=qe$。由算子范数的最小常数性质，对每个 $x\in X$，
$$\|s(qe)\|=\|(I-P)(e-x)\|\le\|I-P\|\,\|e-x\|.$$
取下确界得 $s$ 有界。反之，若 $qs=I_{E/X}$，则由有界算子的复合与加法仍有界，$P=I_E-sq$ 有界，$qP=0$ 且 $P$

> 续见 proofs/imp.fa-openmap-complemented.7.md
