# 两条张量后的正合列比较核与像
`imp.universal-coefficients` · 推出 · strong 边 · 根 `../`

`def.cochain-complex` 上链复形 + `def.cohomology` 同调 + `def.pid` 主理想整环 + `def.tor` 挠积 + `thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `ax.choice` 选择公理 + `prop.tensor-right-exact` 张量函子右正合 + `prop.tor-welldefined` 挠积的良定义性 + `prop.tensor-preserves-direct-sums` 张量积保持直和 → `thm.universal-coefficients` 万有系数定理

**第四步：自然性。** 上式里的两个映射不依赖截面 $s_{n}$ 的选取：$H_{n}(C)\otimes A\to H_{n}(C\otimes A)$ 由 $Z_{n}\otimes A\to C_{n}\otimes A$ 诱导，$H_{n}(C\otimes A)\to\operatorname{Tor}_{1}^{R}(H_{n-1}(C),A) = \ker(i_{n-1}\otimes1)$ 由 $d_{n}\otimes1 : C_{n}\otimes A\to B_{n-1}\otimes A$ 诱导。链映射在闭链和边界上给出上述自由消解之间的映射，提升相应的同调映射。由 `prop.tor-welldefined`，后一个核上的映射正是挠积诱导的映射。两端的构造也与系数模同态交换，所以得到

> 续见 proofs/imp.universal-coefficients.7.md
