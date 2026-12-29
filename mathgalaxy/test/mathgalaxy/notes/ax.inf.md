# 无穷公理　`ax.inf`　·　说明
根 `../`

式中的空集与后继都是缩写。展开后，对归纳集 $I$ 的两项要求是
$$\begin{aligned}
&\exists e\in I\ \forall z\,(z\notin e),\\
&\forall x\in I\ \exists s\in I\ \forall z\,(z\in s\leftrightarrow(z\in x\vee z=x)).
\end{aligned}$$
因此写下这条公理时，不必先用 `thm.empty` 证明空集存在。

这里要求从空集开始。例如正自然数组成的集合对后继封闭，却不含空集。公理没有要求所给的归纳集是最小的，最小归纳集由 `thm.omega` 得到。
