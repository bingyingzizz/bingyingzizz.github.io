# 拼接投射消解，同时计算 Ext 与 Tor 的维数转移
`imp-link.dimshift-extrhom` · 推出 · strong 边 · 根 `../`

`thm.ext-balanced` 扩展群的双边算法 + `def.tor` 挠积 + `thm.mod-enough-projectives` 足够多投射对象 + `def.syzygy` 合冲 → `prop.dimension-shift` 维数转移

由 `thm.mod-enough-projectives` 对反环取 $K$ 的投射消解 $Q_\bullet\to K$，将增广复合 $K\hookrightarrow P$，得到
$$\cdots\to Q_1\to Q_0\to P\to M\to0.$$
在 $Q_0$ 处正合由 $K\to P$ 单得出，在 $P$ 处正合由 $Q_0\to K$ 满及 $K=\ker(P\to M)$ 得出。因此这是 $M$ 的投射消解。删除增广后记为 $L$，则 $L_0=P$，$L_{i+1}=Q_i$。由 `thm.ext-balanced`，Ext 可用这些消解向 $N$ 取 Hom 后求上同调。对 $n\ge1$，第 $n+1$ 次及其前后两项恰等于原 Hom 复形第 $n$ 次及相邻项，故核与边界分别相同。对 Tor 用同一条投射消解 $L$：按 `def.tor`，$\operatorname{Tor}_i^R(M,A)=H_i(L\otimes_RA)$，而 $L_{i+1}=Q_i$。故 $n\ge1$ 时 $H_{n+1}(L\otimes A)$ 与 $H_n(Q\otimes A)$ 由完全相同的三项 

> 续见 proofs/imp-link.dimshift-extrhom.2.md
