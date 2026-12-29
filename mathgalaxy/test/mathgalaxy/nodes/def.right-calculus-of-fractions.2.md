# 右分式演算　`def.right-calculus-of-fractions`　·　续页（第 2 页）
[在星图里打开](../#n=def.right-calculus-of-fractions)　·　第 1 页 [nodes/def.right-calculus-of-fractions.md](./def.right-calculus-of-fractions.md)

## 陈述（续）
设 $\mathcal{C}$ 是小范畴、$W$ 是其中一族态射。称 $W$ **容许右分式演算**，如果：

1. $W$ 对复合封闭，且包含所有恒等态射；
2. **（Ore 条件）** 对任何态射 $f : X' \to Y$ 与任何 $t : Y' \to Y$（$t\in W$），存在 $s' : Z \to X'$（$s'\in W$）与 $f' : Z \to Y'$ 使 $f\circ s' = t\circ f'$：

$$\begin{array}{ccc} Z & \xrightarrow{\;f'\;} & Y' \\[2pt] {\scriptstyle s'}\big\downarrow & & \big\downarrow{\scriptstyle t} \\[2pt] X' & \xrightarrow[\;f\;]{} & Y \end{array} \qquad t,\,s' \in W;$$
3. **（消去条件）** 若 $f,g:A\to B$、$t:B\to C$（$t\in W$）且 $t\circ f = t\circ g$，则存在 $s:D\to A$（$s\in W$）使 $f\circ s = g\circ s$。

> 续见 [nodes/def.right-calculus-of-fractions.3.md](./def.right-calculus-of-fractions.3.md)
