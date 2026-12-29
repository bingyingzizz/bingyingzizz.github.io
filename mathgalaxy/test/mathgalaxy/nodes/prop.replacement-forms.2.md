# 替换公理模式的几种形式　`prop.replacement-forms`　·　续页（第 2 页）
[在星图里打开](../#n=prop.replacement-forms)　·　第 1 页 [nodes/prop.replacement-forms.md](./prop.replacement-forms.md)

## 陈述（续）
考虑集合论语言中的下列公理模式。$\varphi(x,y,p)$ 取遍该语言的公式，$p$ 表示有限个参数，$A,B$ 取不出现于 $\varphi$ 中的新变元。

**部分函数形式** $\mathsf P$ 由 `ax.repl` 中的全部公理组成。

**全函数形式** $\mathsf T$ 要求每个 $x\in A$ 都恰有一个对应的 $y$：
$$\begin{aligned}
\forall p\forall A\,\bigl[\,&\forall x\in A\ \exists!y\ \varphi(x,y,p)\\
&\to\exists B\forall y\,(y\in B\leftrightarrow\exists x\in A\ \varphi(x,y,p))\,\bigr].
\end{aligned}$$

> 续见 [nodes/prop.replacement-forms.3.md](./prop.replacement-forms.3.md)
