# 用选择函数递归构造链，以 Hartogs 序数限制链长
`imp.hartogs-zorn` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `thm.hartogs` Hartogs 定理 + `thm.recursion-wellorder` 超限递归 → `lem.zorn` Zorn 引理

**④ 严格增长必停止。** 若所有 $\alpha<\kappa$ 都满足 $S(p[\alpha])\ne\emptyset$，则 $p$ 严格递增，从而给出 $\kappa$ 到 $P$ 的单射，违反 `thm.hartogs`。因此有最小的 $\alpha_0<\kappa$ 使 $S(p[\alpha_0])=\emptyset$。

**⑤ 停下来就给极大元**：令 $C = \{ p(\beta ) : \beta < \alpha _{0} \}$，它是 $P$ 的一个链（而且是严格递增的），由题设存在上界 $u \in P$。

**⑥ $u$ 是极大元**：若存在 $v \in P$ 使 $u \prec v$，则由 $u \succeq c$（$\forall c \in C$）与传递性得 $v \succ c$（$\forall c \in C$），即 $v \in S(C)$ —— 与 $S(C) = \emptyset$ 矛盾。

故 $u$ 是 $P$ 的极大元。

∎

> 只需一次选定选择函数。Hartogs 定理保证严格增长不能贯穿整个递归区间。
