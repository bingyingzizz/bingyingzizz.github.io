# 用指标给各集合加上互不相同的标记
`imp.choice-forms` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `def.choicefn` 选择函数 + `thm.arbitrary-product` 任意族笛卡尔积存在 + `thm.product` 笛卡尔积存在 + `prop.ordered-pair-equality` 有序对相等判据 + `ax.repl` 替换公理模式 → `prop.choice-forms` 选择公理的积与横截集形式

**一推二。** 由 `ax.repl`，值域 $\{A_i:i\in I\}$ 是集合。由 `ax.choice` 对它取选择函数 $c$，则 $i\mapsto c(A_i)$ 按 `thm.arbitrary-product` 属于所求积。重复出现的集合允许取同一值。

**二推三。** 用 $F$ 自身作指标集，令 $A_X=X$。积中的元素 $f$ 满足 $f(X)\in X$。取 $C$ 为它的值域。若 $f(Y)\in X$，则 $Y\cap X\ne\emptyset$，故 $X=Y$，因此 $C\cap X=\{f(X)\}$。

> 续见 proofs/imp.choice-forms.2.md
