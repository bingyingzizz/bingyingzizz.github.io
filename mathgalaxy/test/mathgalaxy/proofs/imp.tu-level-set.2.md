# 隐函数定理 $\implies$ 正则水平集是流形
`imp.tu-level-set` · 推出 · strong 边 · 根 `../`

`thm.implicit-function` 隐函数定理 + `def.smooth-manifold` 光滑流形 + `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画 + `thm.chain-rule-multi` 多元链式法则 + `thm.rank-nullity` 秩-零化度定理 → `thm.regular-level-set` 正则水平集定理

**相容性。** 作为欧氏空间的子空间，$M$ 是 Hausdorff 且第二可数的。对每个包含在某个卡域内的基开集选一张这样的卡，就有可数多张卡覆盖 $M$。

两张卡重叠处的转移映射是 $x\mapsto \psi\bigl(x,g_{\alpha}(x)\bigr)$，它是光滑映射 $x\mapsto (x,g_{\alpha}(x))$ 与另一张卡的环境坐标投影 $\psi$ 的复合，故 $C^{\infty}$。

于是这些卡构成图册，$M$ 是 $n-m$ 维光滑流形。

**切空间。** 若 $\gamma$ 是 $M$ 中满足 $\gamma(0)=p$ 的光滑曲线，则 $F\circ\gamma\equiv c$，求导得 $\mathrm{d}F_{p}\bigl(\gamma'(0)\bigr) = 0$，故 $T_{p}M\subseteq\ker\mathrm{d}F_{p}$。

> 续见 proofs/imp.tu-level-set.3.md
