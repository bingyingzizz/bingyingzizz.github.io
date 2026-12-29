# 公式　`def.formula`　·　续页（第 2 页）
[在星图里打开](../#n=def.formula)　·　第 1 页 [nodes/def.formula.md](./def.formula.md)

## 陈述（续）
在带等号的一阶语言 $\mathcal L$ 中，**公式**是由以下规则有限生成的表达式。
$$\begin{aligned}
\varphi::={}&s=t\mid R(t_1,\ldots,t_n)\\
&\mid\neg\varphi\mid(\varphi\wedge\psi)\mid\forall x\,\varphi.
\end{aligned}$$
这里 $s,t,t_i$ 为项，$R$ 为 $n$ 元关系符号，$x$ 为变元。前两种是原子公式。当 $n=0$ 时，第二种写作 $R()$。

公式是符号串，仅约束变元名称不同的两个公式仍是不同的公式。

其余记号是缩写。$\varphi\vee\psi$ 表示 $\neg(\neg\varphi\wedge\neg\psi)$，$\varphi\to\psi$ 表示 $\neg(\varphi\wedge\neg\psi)$，$\varphi\leftrightarrow\psi$ 表示 $((\varphi\to\psi)\wedge(\psi\to\varphi))$，$\exists x\,\varphi$ 表示 $\neg\forall x\,\neg\varphi$。书写时也可省去不引起歧义的括号。讨论公式的构成时，先还原缩写和省去的括号。

> 续见 [nodes/def.formula.3.md](./def.formula.3.md)
