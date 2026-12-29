# 对已选好的有限初段应用依赖选择
`imp.dependent-choice-implies-countable-choice` · 推出 · strong 边 · 根 `../`

`def.dependent-choice` 依赖选择原理 + `thm.induction` 归纳原理与递推定义 + `thm.product` 笛卡尔积存在 + `ax.union` 并集公理 + `ax.power` 幂集公理 + `ax.sep` 分离公理模式 → `prop.dependent-choice-implies-countable-choice` 依赖选择推出可数选择

在 $E$ 上规定 $sRt$，当且仅当 $s\subseteq t$ 且 $t$ 的长度比 $s$ 恰多一。设 $s$ 长为 $n$。因 $A_n$ 非空，存在 $a\in A_n$，于是 $s\cup\{(n,a)\}\in E$ 是 $s$ 的一个后继。所以 `def.dependent-choice` 的条件成立，从空函数出发有序列 $(s_n)_{n\in\mathbb N}$ 满足 $s_nRs_{n+1}$。

由 `thm.induction` 中的归纳原理，$s_n$ 的长度为 $n$。因此 $n$ 属于 $s_{n+1}$ 的定义域，可以令 $f(n)=s_{n+1}(n)$，并且 $f(n)\in A_n$。这个 $f$ 就是所求的函数。∎
