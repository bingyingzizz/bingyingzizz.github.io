# 逐个减去成员，再把并写成不交并
`imp.fundamental-class-ring` · 推出 · strong 边 · 根 `../`

`def.fundamental-class` 基本类 + `def.set-ring` 集合环与集合代数 → `prop.fundamental-class-ring` 基本类生成的集合环

取 $n=0$ 得 $\emptyset\in\mathfrak A$，取 $n=1$ 得 $\mathfrak E\subseteq\mathfrak A$。

**减去有限个成员。** 对 $C,B_1,\ldots,B_n\in\mathfrak{E}$，先证 $C\setminus(B_1\cup\cdots\cup B_n)\in\mathfrak{A}$。对 $n$ 归纳，$n=0$ 时它就是 $C$。设 $C\setminus(B_1\cup\cdots\cup B_n)=\bigsqcup_kD_k$ 是有限不交并，$D_k\in\mathfrak{E}$，则
$$C\setminus(B_1\cup\cdots\cup B_{n+1})=\bigsqcup_k\,(D_k\setminus B_{n+1}).$$
由基本类的定义，每个 $D_k\setminus B_{n+1}$ 是 $\mathfrak{E}$ 中有限个两两不交集合之并。不同 $k$ 的部分落在不同的 $D_k$ 里，彼此不交，故右端属于 $\mathfrak A$。

> 续见 proofs/imp.fundamental-class-ring.2.md
