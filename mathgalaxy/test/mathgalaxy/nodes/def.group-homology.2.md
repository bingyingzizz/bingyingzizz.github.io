# 群同调　`def.group-homology`　·　续页（第 2 页）
[在星图里打开](../#n=def.group-homology)　·　第 1 页 [nodes/def.group-homology.md](./def.group-homology.md)

## 陈述（续）
设 $R$ 是交换含幺环，$G$ 是群，$M$ 是左 $R[G]$-模。对整数 $n\ge0$，**群同调**定义为余不变量函子的左导出函子
$$H_n(G,M):=L_n(-)_G(M).$$
即取 $M$ 的投射消解 $P_\bullet\to M$，令 $H_n(G,M)=H_n((P_\bullet)_G)$（删去增广项）。由 `prop.coinvariants-tensor` 的自然同构和 `prop.tor-balanced` 的双边计算，也可用 $\operatorname{Tor}_n^{R[G]}(R,M)$ 表示，其中 $R$ 是平凡右模。

> 续见 [nodes/def.group-homology.3.md](./def.group-homology.3.md)
