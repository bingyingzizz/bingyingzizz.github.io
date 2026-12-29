# 分离等距像外的点，用自反性把分离泛函写成求值
`imp.fa-perfectpairing-riesz` · 推出 · strong 边 · 根 `../`

`def.perfect-pairing` 完美配对 + `def.reflexive-space` 自反空间 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `thm.hahn-banach` Hahn–Banach 定理 + `prop.dual-complete` 连续对偶空间完备 → `thm.riesz-perfect-pairing` Riesz 表示定理（完美配对）

**等距性。** 双线性和乘积范数界保证 $T,S$ 是良定义的线性映射。由两侧定范，
$$\|Tx\|=\sup_{\|y\|\le1}|B(x,y)|=\|x\|,\qquad \|Sy\|=\sup_{\|x\|\le1}|B(x,y)|=\|y\|.$$
所以表示一旦存在，代表元就唯一，且范数相等。

> 续见 proofs/imp.fa-perfectpairing-riesz.2.md
