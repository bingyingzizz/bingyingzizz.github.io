# 固定中心点的 Moser 同伦
`imp.darboux` · 推出 · strong 边 · 根 `../`

`thm.symplectic-normal-form` 辛标准形定理 + `lem.poincare-lemma` Poincaré 引理 + `thm.maximal-flow` 极大流定理 + `thm.cartan-formula` Cartan 公式 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `prop.differential-chain-rule` 切映射的链式法则 → `thm.darboux` Darboux 定理

**线性化。** 由线性辛标准形，在 $T_pM$ 上取辛基。将以 $p$ 为原点的图卡复合一个可逆线性变换，使坐标基在原点就是该辛基。记这些坐标中的常系数标准形式为 $\omega_0$，则 $\eta=\omega-\omega_0$ 闭且 $\eta(0)=0$。对 $t\in[0,1]$ 令 $\omega_t=\omega_0+t\eta$。由非退化性的开性和时间区间的紧性，在一个公共小球上，所有 $\omega_t$ 均非退化，时间还可略微延长。

> 续见 proofs/imp.darboux.2.md
