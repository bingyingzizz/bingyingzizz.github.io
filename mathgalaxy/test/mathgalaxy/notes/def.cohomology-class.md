# 上同调类　`def.cohomology-class`　·　说明
根 `../`

**类与代表。** 上闭链 $z$ 代表的类 $[z]$ 是陪集 $z+B^n(K)$，代表唯一当且仅当 $B^n(K)=0$。在链复形中，相应的同调类属于 $H_n$，由闭链模去边界得到（`def.cycle`、`def.boundary`）。

闭形式在光滑方块闭链上的积分见 `prop.cohomology-integration-pairing`。

上链映射 $f:K\to L$ 与微分交换，既保持上闭链也保持上边缘。由 `prop.cohomology-on-homotopy`，它诱导 $H^n(f):H^n(K)\to H^n(L)$，将 $[z]$ 送到 $[f^n(z)]$，与代表的选择无关。
