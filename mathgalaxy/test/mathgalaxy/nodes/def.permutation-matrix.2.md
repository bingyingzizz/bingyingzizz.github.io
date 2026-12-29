# 置换矩阵　`def.permutation-matrix`　·　续页（第 2 页）
[在星图里打开](../#n=def.permutation-matrix)　·　第 1 页 [nodes/def.permutation-matrix.md](./def.permutation-matrix.md)

## 陈述（续）
设 $K$ 为域，$n\ge1$，$(e_1,\ldots,e_n)$ 为 $K^n$ 的标准基。对 $\sigma\in S_n$，定义**置换矩阵**
$$P_\sigma=(e_{\sigma(1)},\ldots,e_{\sigma(n)})\in M_n(K),\qquad P_\sigma e_j=e_{\sigma(j)}.$$
即第 $j$ 列在第 $\sigma(j)$ 行取 $1$，其余取 $0$；故每行、每列恰一个 $1$，其他元素为 $0$。对行数为 $n$ 的矩阵 $A$，左乘 $P_\sigma$ 把旧第 $i$ 行搬到新第 $\sigma(i)$ 行；对列数为 $n$ 的矩阵 $B$，右乘 $P_\sigma$ 的新第 $j$ 列是旧第 $\sigma(j)$ 列。

> 续见 [nodes/def.permutation-matrix.3.md](./def.permutation-matrix.3.md)
