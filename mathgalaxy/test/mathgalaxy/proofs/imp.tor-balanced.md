# 用两个增广映射比较张量全复形
`imp.tor-balanced` · 推出 · strong 边 · 根 `../`

`prop.tor-welldefined` 挠积的良定义性 + `prop.free-flat` 自由模平坦 + `thm.comparison-theorem` 比较定理 + `thm.long-exact` 长正合列 + `def.bicomplex` 双复形 + `def.total-complex` 总复形 + `prop.tensor-right-exact` 张量函子右正合 + `prop.balanced-tensor-universal` 平衡映射的万有性质 → `prop.tor-balanced` 挠积的双边算法

将 `def.bicomplex` 中的链次数取相反数，按 `def.total-complex` 的直和总复形符号约定（奇偶性不变）取 $T_n=\bigoplus_{p+q=n}P_p\otimes Q_q$，微分为 $d_P+(-1)^p d_Q$。由`prop.free-flat`，每个 $P_p$ 都平坦，故沿 $Q$ 的增广 $T\to P\otimes N$ 逐次满，且核的每一竖列都正合。

> 续见 proofs/imp.tor-balanced.2.md
