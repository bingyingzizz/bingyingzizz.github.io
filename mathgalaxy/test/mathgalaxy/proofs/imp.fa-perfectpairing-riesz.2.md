# 分离等距像外的点，用自反性把分离泛函写成求值
`imp.fa-perfectpairing-riesz` · 推出 · strong 边 · 根 `../`

`def.perfect-pairing` 完美配对 + `def.reflexive-space` 自反空间 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `thm.hahn-banach` Hahn–Banach 定理 + `prop.dual-complete` 连续对偶空间完备 → `thm.riesz-perfect-pairing` Riesz 表示定理（完美配对）

**存在性。** 假设 $X$ 完备、$Y$ 自反。等距像 $M=T(X)$ 完备，故由 `prop.complete-subspace`，它在 $Y^*$ 中闭。若有 $\varphi\in Y^*\setminus M$，则 $d=\inf_{m\in M}\|\varphi-m\|>0$。在 $M+\mathbb K\varphi$ 上定义
$$F_0(m+\lambda\varphi)=\lambda.$$
分解唯一，而且 $\|m+\lambda\varphi\|\ge|\lambda|d$，因为 $\lambda\ne0$ 时可把 $-m/\lambda$ 代入距离的定义。故 $F_0$ 有界，由 `thm.hahn-banach` 延拓为 $F\in Y^{**}$。

> 续见 proofs/imp.fa-perfectpairing-riesz.3.md
