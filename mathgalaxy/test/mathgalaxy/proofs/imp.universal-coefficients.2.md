# 两条张量后的正合列比较核与像
`imp.universal-coefficients` · 推出 · strong 边 · 根 `../`

`def.cochain-complex` 上链复形 + `def.cohomology` 同调 + `def.pid` 主理想整环 + `def.tor` 挠积 + `thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `ax.choice` 选择公理 + `prop.tensor-right-exact` 张量函子右正合 + `prop.tor-welldefined` 挠积的良定义性 + `prop.tensor-preserves-direct-sums` 张量积保持直和 → `thm.universal-coefficients` 万有系数定理

**第一步：把复形拆开。** $B_{n-1}$ 自由。由 `ax.choice`，为各次数的每个基元同时选取在 $d_n$ 下的原像，再线性延拓，就把第一条分裂：得到 $s_{n} : B_{n-1}\to C_{n}$ 使 $d_{n}s_{n} = \mathrm{id}$，令 $B_{n-1}' := s_{n}(B_{n-1})\cong B_{n-1}$。则 $C_{n} = Z_{n}\oplus B_{n-1}'$，且 $d_{n}$ 在 $Z_{n}$ 上为零、把 $B_{n-1}'$ 同构地送到 $B_{n-1}\subseteq Z_{n-1}$。因此 $C$ 作为复形是直和 $C = \bigoplus_{m} K^{(m)}$，其中 $K^{(m)}$ 是两项复形


> 续见 proofs/imp.universal-coefficients.3.md
