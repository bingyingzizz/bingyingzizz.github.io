# 沿预复合与右 Kan 延拓的伴随转移层条件
`imp.cocontinuous-covering-lifting` · 推出 · strong 边 · 根 `../`

`def.cocontinuous-functor` 余连续函子 + `thm.induced-topos-morphism` 任意函子诱导拓扑斯态射 + `lem.yoneda` 米田引理 + `def.sheaf` 层 + `thm.sheafification` 层化 + `prop.sieve-covering-equivalent` 覆盖筛的四条等价 + `def.topos-morphism` 拓扑斯的态射 → `prop.cocontinuous-covering-lifting` 余连续函子的覆盖提升判据

**拓扑斯态射。** 设 $g$ 余连续。对 $\mathcal C$ 上的层 $G$ 与 $\mathcal C'$ 上的层 $F$，
$$\operatorname{Hom}(a'g^*(iG),F)\cong\operatorname{Hom}(g^*(iG),i'F)\cong\operatorname{Hom}(iG,\operatorname{Ran}_{g^{\mathrm{op}}}(i'F)),$$
而右端的右 Kan 延拓已经是层，所以这就是所求的伴随。含入 $i$、预复合 $g^*$ 与层化 $a'$ 都保持有限极限，故逆像左正合，满足 `def.topos-morphism` 的条件。∎
