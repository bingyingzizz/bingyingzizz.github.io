# 从加法映射取出投影，再由投影选取陪集代表
`imp.fa-openmap-complemented` · 推出 · strong 边 · 根 `../`

`thm.bounded-inverse` 逆算子定理 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `prop.quotient-vs-construction` 商空间运算与自然投影 + `def.complemented-subspace` 可补子空间 + `prop.operator-norm` 算子范数与最小有界常数 + `prop.operator-algebra` 算子乘法的范数不等式 + `prop.direct-sum-criterion` 直和的唯一分解判据 → `thm.complemented-subspace-criterion` 可补子空间的判别

**固定分解。** 给 $X\times Y$ 配最大范数。由直和的唯一分解判据，加法映射 $\Phi$ 是线性双射，且 $\|x+y\|\le 2\max\{\|x\|,\|y\|\}$。其逆是 $e\mapsto(P_Xe,P_Ye)$，有界当且仅当两个分量有界。由 `thm.linear-continuous-bounded`，这等价于 $\Phi$ 是同胚。又 $P_Y=I-P_X$，只需检验其中之一。

> 续见 proofs/imp.fa-openmap-complemented.2.md
