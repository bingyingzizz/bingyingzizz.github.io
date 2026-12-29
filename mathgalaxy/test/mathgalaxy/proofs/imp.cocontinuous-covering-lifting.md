# 沿预复合与右 Kan 延拓的伴随转移层条件
`imp.cocontinuous-covering-lifting` · 推出 · strong 边 · 根 `../`

`def.cocontinuous-functor` 余连续函子 + `thm.induced-topos-morphism` 任意函子诱导拓扑斯态射 + `lem.yoneda` 米田引理 + `def.sheaf` 层 + `thm.sheafification` 层化 + `prop.sieve-covering-equivalent` 覆盖筛的四条等价 + `def.topos-morphism` 拓扑斯的态射 → `prop.cocontinuous-covering-lifting` 余连续函子的覆盖提升判据

记 $g^*P=P\circ g^{\mathrm{op}}$，由 `thm.induced-topos-morphism`，$g^*\dashv\operatorname{Ran}_{g^{\mathrm{op}}}$，且 $g^*$ 保持有限极限。对 $\mathcal C$ 中的筛 $R\subseteq h_X$ 和 $\mathcal C'$ 上的层 $F$，由 `lem.yoneda` 与这个伴随，$\operatorname{Ran}_{g^{\mathrm{op}}}(i'F)$ 关于 $R$ 的层条件就是说限制映射
$$\operatorname{Hom}(g^*h_X,i'F)\longrightarrow\operatorname{Hom}(g^*R,i'F)\qquad(\ast)$$
为双射。

> 续见 proofs/imp.cocontinuous-covering-lifting.2.md
