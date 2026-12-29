# 正规算子　`def.normal-operator`　·　说明
根 `../`

有限维内积空间的线性算子都存在伴随，见 `prop.finite-adjoint`；Hilbert 空间上的有界线性算子也存在有界伴随，见 `thm.adjoint-hilbert`。任意不完备内积空间的线性算子未必具有全域伴随，故定义须保留该条件。

自伴算子满足 $T^{\ast}=T$，酉算子满足 $T^{\ast}T=TT^{\ast}=I$，因此二者都是正规算子。

有限维复内积空间上的正规算子有标准正交特征基，见 `cor.spectral-normal`。实自伴算子也可正交对角化，见 `thm.spectral-theorem`。实正规算子未必如此，例如平面旋转 $90^\circ$ 没有实特征值。
