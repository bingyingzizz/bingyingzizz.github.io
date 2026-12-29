# 两条张量后的正合列比较核与像
`imp.universal-coefficients` · 推出 · strong 边 · 根 `../`

`def.cochain-complex` 上链复形 + `def.cohomology` 同调 + `def.pid` 主理想整环 + `def.tor` 挠积 + `thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `ax.choice` 选择公理 + `prop.tensor-right-exact` 张量函子右正合 + `prop.tor-welldefined` 挠积的良定义性 + `prop.tensor-preserves-direct-sums` 张量积保持直和 → `thm.universal-coefficients` 万有系数定理

**记号。** 记 $Z_{n} := \ker d_{n}$、$B_{n} := \operatorname{im} d_{n+1}\subseteq Z_{n}$，$i_{n} : B_{n}\hookrightarrow Z_{n}$ 为包含，于是 $H_{n}(C) = Z_{n}/B_{n}$。$R$ 是主理想整环、每个 $C_{n}$ 自由。由 `thm.pid-free-submodule`，$C_n$ 的子模 $Z_{n}$ 和 $C_{n-1}$ 的子模 $B_{n-1}$ 都自由，不论秩是否有限。有两个短正合列
$$0 \to Z_{n} \to C_{n} \xrightarrow{\ d_{n}\ } B_{n-1} \to 0 , \qquad 0 \to B_{n} \xrightarrow{\ i_{n}\ } Z_{n} \to H_{n}(C) \to 0 .$$

> 续见 proofs/imp.universal-coefficients.2.md
