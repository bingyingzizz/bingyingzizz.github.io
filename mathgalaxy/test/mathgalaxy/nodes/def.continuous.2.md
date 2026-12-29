# 连续（ε-δ 判据）　`def.continuous`　·　续页（第 2 页）
[在星图里打开](../#n=def.continuous)　·　第 1 页 [nodes/def.continuous.md](./def.continuous.md)

## 陈述（续）
设 $A\subseteq\mathbb R$，$f:A\to\mathbb R$，$A$ 取通常拓扑的子空间拓扑，值域取通常拓扑。以下两条等价。

1. 对每个开集 $V\subseteq\mathbb R$，原像 $f^{-1}(V)$ 在 $A$ 中是开集，即等于 $A\cap U$，其中 $U\subseteq\mathbb R$ 是开集。
2. 对每个 $x_0\in A$ 和每个 $\varepsilon>0$，存在 $\delta>0$，使对所有 $x\in A$ 都有
$$|x-x_0|<\delta\ \Longrightarrow\ |f(x)-f(x_0)|<\varepsilon.$$

第一条说 $f$ 是连续映射。第二条中若只考察一个固定的 $x_0\in A$，就得到 $f$ 在该点连续的判据。

> 续见 [nodes/def.continuous.3.md](./def.continuous.3.md)
