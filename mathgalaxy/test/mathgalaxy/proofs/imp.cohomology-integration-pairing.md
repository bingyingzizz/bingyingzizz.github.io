# 分别更换形式代表和链代表
`imp.cohomology-integration-pairing` · 推出 · strong 边 · 根 `../`

`def.cohomology-class` 上同调类 + `def.de-rham-complex` de Rham 上同调 + `prop.boundary-squared-zero` 边界算子平方为零 + `prop.integral-chain-linear` 链上积分的双线性 + `thm.stokes-chain` 链上的 Stokes 定理 → `prop.cohomology-integration-pairing` 闭形式的积分配对

由 `prop.boundary-squared-zero`，光滑奇异方块生成链复形，故可谈它的闭链与同调类。按 `def.cohomology-class`，只需检查把代表换成同类的另一个代表时积分不变。

**更换形式。** 按 `def.de-rham-complex`，若 $k>0$，同类的闭形式为 $\omega+\mathrm d\eta$，其中 $\eta$ 是 $k-1$ 次形式。由 `prop.integral-chain-linear` 与 `thm.stokes-chain`，积分增量为 $\int_c\mathrm d\eta=\int_{\partial c}\eta=0$，因为 $\partial c=0$。零次没有非零恰当形式，无须更换。

> 续见 proofs/imp.cohomology-integration-pairing.2.md
