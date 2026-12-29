# 对已选好的有限初段应用依赖选择
`imp.dependent-choice-implies-countable-choice` · 推出 · strong 边 · 根 `../`

`def.dependent-choice` 依赖选择原理 + `thm.induction` 归纳原理与递推定义 + `thm.product` 笛卡尔积存在 + `ax.union` 并集公理 + `ax.power` 幂集公理 + `ax.sep` 分离公理模式 → `prop.dependent-choice-implies-countable-choice` 依赖选择推出可数选择

设 $(A_n)_{n\in\mathbb N}$ 是一列非空集合。对自然数 $n$，把定义域为 $n=\{0,\ldots,n-1\}$ 且对每个 $k<n$ 都满足 $s(k)\in A_k$ 的函数 $s$ 称为长为 $n$ 的初段。每个初段都是 $\mathbb N\times\bigcup_{k\in\mathbb N}A_k$ 的子集。由 `ax.union` 和 `thm.product` 得到这个积，再用 `ax.power` 和 `ax.sep` 分离出全体初段组成的集合 $E$。空函数是长为 $0$ 的初段，故 $E\ne\emptyset$。

> 续见 proofs/imp.dependent-choice-implies-countable-choice.2.md
