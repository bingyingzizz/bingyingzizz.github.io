# 用两个增广映射比较张量全复形
`imp.tor-balanced` · 推出 · strong 边 · 根 `../`

`prop.tor-welldefined` 挠积的良定义性 + `prop.free-flat` 自由模平坦 + `thm.comparison-theorem` 比较定理 + `thm.long-exact` 长正合列 + `def.bicomplex` 双复形 + `def.total-complex` 总复形 + `prop.tensor-right-exact` 张量函子右正合 + `prop.balanced-tensor-universal` 平衡映射的万有性质 → `prop.tor-balanced` 挠积的双边算法

核中的任一闭链只含有限个分量。取最大非零列 $p$，此分量的竖直边界为零，因为右方没有分量贡献水平边界。在该列取竖直原像，计入符号 $(-1)^p$，减去其总边界后最大列严格下降。因此有限步后得到零，核零调。由`thm.long-exact`，此增广为拟同构。交换两个方向并用最大行消去，得另一增广 $T\to M\otimes Q$ 也是拟同构。

> 续见 proofs/imp.tor-balanced.3.md
