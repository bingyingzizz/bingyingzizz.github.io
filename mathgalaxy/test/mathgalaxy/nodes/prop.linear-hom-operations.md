# 线性映射的运算　`prop.linear-hom-operations`
线性映射空间与复合的双线性
layer 11 · 命题 · 线性映射与秩 · 抽象代数
[在星图里打开](../#n=prop.linear-hom-operations)　·　[节点索引](../index.md)

所属主题 · [线性映射](./def.linear-map.md)

设 $U,V,W$ 是标量域 $K$ 上的向量空间。在线性映射的集合 $\operatorname{Hom}_K(V,W)$ 上逐点定义加法和数乘
$$(S+T)(v)=S(v)+T(v),\qquad (aT)(v)=aT(v).$$
这些运算使它成为 $K$-向量空间。复合
$$\operatorname{Hom}_K(V,W)\times\operatorname{Hom}_K(U,V)\longrightarrow\operatorname{Hom}_K(U,W),\qquad (T,F)\longmapsto T\circ F$$
是双线性的，即固定任一映射后，复合对另一映射是线性的。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.linear-hom-operations.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.linear-hom-operations.4.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., §3A, 3.5–3.8, p. 55（逐点运算与复合，双线性由此推得）

> 说明见 `notes/prop.linear-hom-operations.md`

引用：`prop.linear-hom-operations`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
