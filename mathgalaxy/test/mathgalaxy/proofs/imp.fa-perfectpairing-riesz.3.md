# 分离等距像外的点，用自反性把分离泛函写成求值
`imp.fa-perfectpairing-riesz` · 推出 · strong 边 · 根 `../`

`def.perfect-pairing` 完美配对 + `def.reflexive-space` 自反空间 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `thm.hahn-banach` Hahn–Banach 定理 + `prop.dual-complete` 连续对偶空间完备 → `thm.riesz-perfect-pairing` Riesz 表示定理（完美配对）

由自反性，有 $y\in Y$ 使 $F(\psi)=\psi(y)$ 对每个 $\psi\in Y^*$ 成立。特别地，$B(x,y)=F(Tx)=0$ 对所有 $x$ 成立。配对非退化给出 $y=0$，与 $F(\varphi)=1$ 矛盾。故 $T$ 满射。将配对改写为 $(y,x)\mapsto B(x,y)$ 就得到对称的结论。

> 续见 proofs/imp.fa-perfectpairing-riesz.4.md
