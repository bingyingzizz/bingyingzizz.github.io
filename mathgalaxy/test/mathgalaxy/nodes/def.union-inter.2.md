# 并集与交集　`def.union-inter`　·　续页（第 2 页）
[在星图里打开](../#n=def.union-inter)　·　第 1 页 [nodes/def.union-inter.md](./def.union-inter.md)

## 陈述（续）
对集合族 $\mathcal A$，**并集**由至少属于一个成员的元素组成。对非空族 $\mathcal A$，**交集**由属于每个成员的元素组成。
$$x\in\bigcup\mathcal A\iff\exists A\in\mathcal A,\ x\in A,$$
$$x\in\bigcap\mathcal A\iff\forall A\in\mathcal A,\ x\in A.$$
二元情形记作 $A\cup B=\bigcup\{A,B\}$ 和 $A\cap B=\bigcap\{A,B\}$。

对以集合 $I$ 为指标的族 $(A_i)_{i\in I}$，同样规定
$$x\in\bigcup_{i\in I}A_i\iff\exists i\in I,\ x\in A_i,$$
$$x\in\bigcap_{i\in I}A_i\iff\forall i\in I,\ x\in A_i\qquad(I\ne\emptyset).$$

若事先固定全集 $X$，并且只考虑由 $X$ 的子集组成的族，则约定空族的交为 $X$。

> 续见 [nodes/def.union-inter.3.md](./def.union-inter.3.md)
