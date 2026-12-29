# 给基的指标取良序，按最大支撑指标选取基元
`imp.pid-free-submodule` · 推出 · strong 边 · 根 `../`

`def.pid` 主理想整环 + `def.free-module` 自由模 + `prop.module-kernel-image` 核与像的子模性质 + `thm.wellordering` 良序定理 + `ax.choice` 选择公理 → `thm.pid-free-submodule` 主理想整环上自由模的子模自由

**选取元素。** 由模同态的核与像的性质，像 $\pi_i(K_i)$ 是 $R$ 的子模，也就是 $R$ 的理想。记 $J$ 为使这个理想非零的指标 $i$ 组成的集合。对 $i\in J$，由于 $R$ 是主理想整环，这个理想有生成元。生成元在像中，所以集合
$$S_i=\{x\in K_i:R\pi_i(x)=\pi_i(K_i)\}$$
非空。由选择公理，对所有 $i\in J$ 同时取定 

> 续见 proofs/imp.pid-free-submodule.3.md
