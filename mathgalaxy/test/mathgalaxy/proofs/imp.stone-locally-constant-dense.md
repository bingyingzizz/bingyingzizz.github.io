# 开球原像的有限闭开加细
`imp.stone-locally-constant-dense` · 推出 · strong 边 · 根 `../`

`prop.stone-clopen-refinement` Stone 空间的闭开加细 + `def.continuous-map` 连续映射 + `def.open-cover` 覆盖与子覆盖 + `def.clopen` 闭开集 → `prop.stone-locally-constant-dense` Stone 空间上局部常值映射的稠密性

若 $S$ 为空，取唯一空映射即可。否则，对 $\varepsilon>0$，由连续性，开球原像 $f^{-1}(B(m,\varepsilon/2))$ 随 $m\in M$ 变化给出 $S$ 的开覆盖。由 `prop.stone-clopen-refinement`，取有限两两不交的非空闭开加细 $(C_i)$。对每个 $i$ 选 $m_i\in M$ 使 $C_i\subseteq f^{-1}(B(m_i,\varepsilon/2))$，在 $C_i$ 上令 $g(x)=m_i$。任一子集在 $g$ 下的原像都是若干闭开块的并，故 $g$ 到离散拓扑连续。对每个 $x\in C_i$，有 $d(f(x),g(x))<\varepsilon/2$，从而

$$\sup_{x\in S}d(f(x),g(x))\le\varepsilon/2<\varepsilon.$$

这直接给出一致伪度量拓扑中的稠密性。这里只使用伪度量的开球及有限闭开加细，不使用点分离或完备性。
