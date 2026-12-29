# 对集合列的值域取选择函数
`imp.choice-implies-countable-choice` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `ax.repl` 替换公理模式 → `prop.choice-implies-countable-choice` 选择公理推出可数选择

设 $(A_n)_{n\in\mathbb N}$ 是一列非空集合。由 `ax.repl`，$F=\{A_n:n\in\mathbb N\}$ 是集合，它的每个元素都非空。由 `ax.choice` 取 $F$ 的选择函数 $c$，令 $f(n)=c(A_n)$。则每个 $n$ 都满足 $f(n)\in A_n$。若 $A_m=A_n$，两处选出同一个元素，这不影响结论。∎
