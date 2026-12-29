# 在各点上取值得到伴随，再识别底空间的终拓扑
`imp.top-cond-adjoint` · 推出 · strong 边 · 根 `../`

`def.underlying-topological-space` 底拓扑空间 + `prop.condensation-sheaf` 凝聚态化的层条件与极限 + `def.kappa-compactly-generated` 界内紧生成空间 + `prop.kappa-cg-basic` 界内紧生成空间的性质与判据 → `thm.top-cond-adjoint` Top 与 Cond 的伴随

**伴随。** 给定 $\varphi:Z\to\underline X$，取 $f=\varphi_*$。由对点态射 $s:*\to S$ 的自然性，对 $z\in Z(S)$ 有 $\varphi_S(z)(s)=f(s^*z)$，即 $\varphi_S(z)=f\circ\widehat z$。故 $\varphi$ 由 $f$ 唯一决定。各 $f\circ\widehat z$ 连续，由终拓扑，$f:Z(*)_{\mathrm{top}}\to X$ 连续。反向由连续映射 $f$ 定义 $\varphi_S(z)=f\circ\widehat z$，它是连续映射的复合，因而属于 $C(S,X)$。对 $g:T\to S$ 有 $\widehat{g^*z}=\widehat z\circ g$，故这些映射与限制相容，给出态射 $Z\to\underline X$。两种构造互逆，

> 续见 proofs/imp.top-cond-adjoint.3.md
