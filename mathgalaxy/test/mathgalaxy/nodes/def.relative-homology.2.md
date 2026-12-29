# 相对同调群　`def.relative-homology`　·　续页（第 2 页）
[在星图里打开](../#n=def.relative-homology)　·　第 1 页 [nodes/def.relative-homology.md](./def.relative-homology.md)

## 陈述（续）
设 $A$ 是 $X$ 的子空间，称 $(X,A)$ 为拓扑对。把像落在 $A$ 中的奇异单形视为零，得到**相对链群**及其边界算子
$$S_p(X,A)=S_p(X)/S_p(A),\qquad\bar\partial[c]=[\partial c].$$
像落在 $A$ 中的单形的每个面仍落在 $A$ 中，故 $S_*(A)$ 是子复形。这个商复形的同调叫**相对同调群**，即
$$H_p(X,A;\mathbb Z)=\ker\bar\partial_p/\operatorname{im}\bar\partial_{p+1}.$$
链 $c\in S_p(X)$ 代表相对闭链当且仅当 $\partial c\in S_{p-1}(A)$。两个这样的代表给出同一相对同调类，当且仅当它们之差形如 $\partial b+a$，其中 $b\in S_{p+1}(X)$，$a\in S_p(A)$。

> 续见 [nodes/def.relative-homology.3.md](./def.relative-homology.3.md)
