# 从加法映射取出投影，再由投影选取陪集代表
`imp.fa-openmap-complemented` · 推出 · strong 边 · 根 `../`

`thm.bounded-inverse` 逆算子定理 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `prop.quotient-vs-construction` 商空间运算与自然投影 + `def.complemented-subspace` 可补子空间 + `prop.operator-norm` 算子范数与最小有界常数 + `prop.operator-algebra` 算子乘法的范数不等式 + `prop.direct-sum-criterion` 直和的唯一分解判据 → `thm.complemented-subspace-criterion` 可补子空间的判别

**商映射的右逆。** 设 $X$ 闭。由 `prop.quotient-vs-construction`，$q$ 线性满射，核为 $X$。更换陪集代表只会平移取下确界的变量。距离为零恰好表示 $e\in\overline X=X$。非零标量乘法把陪集双射到相应的数倍陪集，故商范数绝对齐次。将两个陪集各取一个代表相加，应用三角不等式后分

> 续见 proofs/imp.fa-openmap-complemented.5.md
