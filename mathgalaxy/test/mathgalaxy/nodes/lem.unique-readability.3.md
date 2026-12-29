# 唯一可读性　`lem.unique-readability`　·　续页（第 3 页）
[在星图里打开](../#n=lem.unique-readability)　·　第 1 页 [nodes/lem.unique-readability.md](./lem.unique-readability.md)　·　上一页 [nodes/lem.unique-readability.2.md](./lem.unique-readability.2.md)

## 陈述（续）
**递归定义。** 设 $X$ 是集合。任意指定每个原子公式在 $X$ 中的值，并给定映射 $N:X\to X$、$C:X\times X\to X$，以及对每个变元 $x$ 的映射 $Q_x:X\to X$。则存在唯一映射 $F$，它把每个公式送到 $X$ 的元素，在原子公式上取指定的值，且
$$\begin{aligned}
F(\neg\varphi)&=N(F(\varphi)),\\
F((\varphi\wedge\psi))&=C(F(\varphi),F(\psi)),\\
F(\forall x\,\varphi)&=Q_x(F(\varphi)).
\end{aligned}$$
对项也有相应结论。任意指定变元和常元的值，并对每个 $n$ 元函数符号 $f$ 给定映射 $G_f:X^n\to X$，则存在唯一映射 $F$，它把每个项送到 $X$ 的元素，取这些指定的值，且 $F(f(t_1,\ldots,t_n))=G_f(F(t_1),\ldots,F(t_n))$。当 $n=0$ 时，$G_f$ 就是为 $f()$ 指定的一个值。

> 续见 [nodes/lem.unique-readability.4.md](./lem.unique-readability.4.md)
