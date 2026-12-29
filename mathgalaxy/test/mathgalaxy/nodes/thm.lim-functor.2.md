# 极限的函子性　`thm.lim-functor`　·　续页（第 2 页）
[在星图里打开](../#n=thm.lim-functor)　·　第 1 页 [nodes/thm.lim-functor.md](./thm.lim-functor.md)

## 陈述（续）
设 $\mathcal{C}$ 具有所有以 $I$ 为索引的极限，并为每个图 $F:I\to\mathcal C$ 选定一个极限锥 $(\varprojlim F,\pi^F_i)$。给定图 $F, G : I \to \mathcal{C}$ 与自然变换 $\alpha : F \implies G$，族

$$\{\, \alpha_i \circ \pi^{F}_{i} : \varprojlim F \to G(i) \,\}_{i \in I}$$

是 $\varprojlim F$ 到 $G$ 的一个锥，于是泛性给出**唯一**的态射

$$\varprojlim \alpha : \varprojlim F \longrightarrow \varprojlim G, \qquad \pi^{G}_{i} \circ \varprojlim \alpha = \alpha_i \circ \pi^{F}_{i}$$

这样得到的 $\varprojlim : \mathcal{C}^{I} \to \mathcal{C}$ 是一个函子。对偶地，若 $\mathcal C$ 具有所有以 $I$ 为索引的余极限，选定余极限余锥后，$\varinjlim:\mathcal C^I\to\mathcal C$ 也是函子。

> 续见 [nodes/thm.lim-functor.3.md](./thm.lim-functor.3.md)
