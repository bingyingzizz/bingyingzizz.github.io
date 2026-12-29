# 先选定每个点的后继，再作自然数递推
`imp.choice-implies-dc` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `ax.repl` 替换公理模式 + `thm.induction` 归纳原理与递推定义 → `prop.choice-implies-dc` 选择公理推出依赖选择

给定 $A,R,x_0$ 如 `def.dependent-choice`。对每个 $x\in A$，后继集 $S_x=\{y\in A:xRy\}$ 非空。由 `ax.repl`，这些后继集组成集合族 $\{S_x:x\in A\}$。由 `ax.choice` 对它取选择函数 $c$。令 $F(x)=c(S_x)$，便有 $xRF(x)$。即使不同的点有相同的后继集，选出同一个后继对两点都有效。

由 `thm.induction` 的递推部分，初值 $x_0$ 和规则 $x_{n+1}=F(x_n)$ 给出定义在全体自然数上的序列。于是每个 $n$ 都有 $x_n R x_{n+1}$。∎
