# 有限域的子域判据
`imp.mg4h1-finite-field-subfield` · 推出 · strong 边 · 根 `../`

`thm.finite-field-existence` 有限域的存在与唯一性 + `thm.finite-field-cardinality` 有限域的元素个数 + `thm.multiple-root-gcd` 重根的最大公因式判据 + `thm.lagrange` Lagrange 定理 → `thm.finite-field-subfield` 有限域的子域判据

若存在嵌入，$\mathbb F_{p^n}$ 作为像域上的有限维向量空间给出 $p^n=(p^m)^d$，故 $m\mid n$。反之若 $m\mid n$，则 $p^m-1\mid p^n-1$，由 $T^a-1\mid T^b-1$（$a\mid b$）得 $X^{p^m}-X\mid X^{p^n}-X$。前者在 $\mathbb F_{p^n}$ 中分裂且导数为 $-1$，故有恰 $p^m$ 个互异根。根集是 $x\mapsto x^{p^m}$ 的固定点，包含0、1并对四则封闭（除数非零），因而为子域。有限域唯一性给它与 $\mathbb F_{p^m}$ 的同构，从而给出嵌入。任何 $p^m$ 元子域的元素由 Lagrange 定理都属于该根集，故像唯一。
