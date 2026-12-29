# 最小归纳集与递推图的最小封闭关系
`dep.omega-induction` · 推出 · strong 边 · 根 `../`

`thm.omega` 自然数集存在 + `def.function` 映射 + `thm.product` 笛卡尔积存在 + `prop.ordered-pair-equality` 有序对相等判据 + `ax.sep` 分离公理模式 + `ax.union` 并集公理 → `thm.induction` 归纳原理与递推定义

写 $0=\emptyset$、$s(x)=x\cup\{x\}$。若 $S\subseteq\omega$ 含 $0$ 且对 $s$ 封闭，则它是归纳集，由最小性 $\omega\subseteq S$，故 $S=\omega$。这就证明了归纳原理。

**后继的单射性。** 归纳可知每个 $x\in\omega$ 都是传递集，即 $y\in x$ 蕴含 $y\subseteq x$。这对空集显然，且 $s(x)$ 的元素或为 $x$ 或属于 $x$，两种情形都给出 $s(x)$ 的子集。因此 $\bigcup s(x)=x$，所以 $s$ 在 $\omega$ 上为单射。又 $x\in s(x)$，故 $0$ 不是后继。

> 续见 proofs/dep.omega-induction.2.md
