# 按列指定基向量的像并展开复合
`imp.matrix-linear-map` · 推出 · strong 边 · 根 `../`

`prop.coordinate-isomorphism` 坐标同构 + `prop.linear-extension-basis` 由基上的值确定线性映射 + `prop.linear-hom-operations` 线性映射的运算 + `def.matrix-operations` 矩阵的加法与乘法 → `thm.matrix-linear-map` 线性映射 ⟷ 矩阵

**零维约定。** 零维向量空间的有序基为空基，坐标映射取唯一的空坐标列；当 $V$ 或 $W$ 为零空间时，$\operatorname{Hom}_K(V,W)$ 与相应空矩阵空间都只含一个元素，且唯一线性映射对应唯一空矩阵。以下逐列与有限和的论证包括空基；在复合中若中间空间 $W$ 为零，乘积的每个存在的分量都是空和 $0$。

线性映射在逐点运算下构成向量空间，两个线性映射的复合仍是线性映射。矩阵的加法和数乘逐项进行，向量空间公理逐项由标量的运算律得到。

> 续见 proofs/imp.matrix-linear-map.2.md
