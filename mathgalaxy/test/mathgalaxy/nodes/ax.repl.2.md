# 替换公理模式　`ax.repl`　·　续页（第 2 页）
[在星图里打开](../#n=ax.repl)　·　第 1 页 [nodes/ax.repl.md](./ax.repl.md)

## 陈述（续）
若一个公式定义了「函数关系」，则任一集合的像仍是集合。对集合论语言的每个公式 $\varphi (x, y, p)$（其中 $p$ 表示任意有限个参数，$A,B,z$ 取新变元），下面是一条公理：

$$\begin{aligned}
\forall p\,\bigl[\,&\forall x\forall y\forall z\,( \varphi(x,y,p) \wedge  \varphi(x,z,p) \to y = z )\\
&\to \forall A \exists B \forall y\,( y \in B \leftrightarrow  \exists x \in A\ \varphi(x,y,p) )\,\bigr]
\end{aligned}$$

由外延公理，这样的 $B$ 唯一。它就是 $A$ 在这个函数关系下的像。

> 续见 [nodes/ax.repl.3.md](./ax.repl.3.md)
