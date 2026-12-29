# 取部分恒等关系 $x=y\wedge\varphi(x,p)$ 的像
`imp.repl-to-sep` · 推出 · strong 边 · 根 `../`

`ax.repl` 替换公理模式 → `ax.sep` 分离公理模式

设 $\varphi (x, p)$ 是公式，$A,B,y,z$ 不在其中出现。取公式

$$\psi(x, y, p) :\equiv  ( x = y \wedge  \varphi(x, p) )$$

若 $\psi(x,y,p)$ 与 $\psi(x,z,p)$ 都成立，则 $y=x=z$，故单值条件满足。对任意集合 $A$，由 `ax.repl` 的部分函数形式得到集合 $B$，使对每个 $y$ 都有

$$\begin{aligned}
y\in B&\iff\exists x\in A\,( x=y\wedge\varphi(x,p) )\\
&\iff y\in A\wedge\varphi(y,p).
\end{aligned}$$

把 $y$ 改记为 $x$，这正是分离公理模式对 $\varphi$ 的要求。若 $A$ 中没有元素满足 $\varphi$，同一条公理给出的 $B$ 就没有元素，所以推导中不必预先知道空集存在。∎

> 分离公理模式本身是 ZFC 的公理，这里说明它也可由替换公理模式推出。推导只用到存在性。若替换公理模式只对在 $A$ 上处处有定义的关系陈述，还须另加空集存在，见 `prop.replacement-forms`。
