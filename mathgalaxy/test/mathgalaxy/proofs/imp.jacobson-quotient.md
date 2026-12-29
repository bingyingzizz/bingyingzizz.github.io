# 把商代数的极大左理想拉回原代数
`imp.jacobson-quotient` · 推出 · strong 边 · 根 `../`

`prop.quotient-ralgebra-universal` 商代数的良定义与泛性质 + `prop.jacobson-maximal` Jacobson 根的左右极大理想刻画 + `thm.jacobson-criterion` Jacobson 根判定半单 → `cor.jacobson-quotient` 除去 Jacobson 根得到半单代数

记 $J=J(A)$，$\pi:A\to A/J$ 为到商代数 $A/J$ 的投影。由商代数的构造，$\pi$ 是满同态，核为 $J$，商仍为结合代数。零左理想是真左理想。取维数最大的真左理想，它就是极大左理想，由根的极大左理想刻画可知 $J$ 含于其中，故商非零。在底环上，商环中的左理想与含 $J$ 的左理想由取原像及取像互相对应，因为对 $L\supseteq J$ 有 $\pi^{-1}(\pi(L))=L+J=L$。这个对应保持包含关系和极大性。

> 续见 proofs/imp.jacobson-quotient.2.md
