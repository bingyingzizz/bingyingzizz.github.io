# 融合自由积的泛性质　`prop.amalgamated-free-product-universal`
在公共来源上相容的两条同态唯一延拓到融合自由积
layer 22 · 命题 · 代数结构 · 抽象代数+范畴论
[在星图里打开](../#n=prop.amalgamated-free-product-universal)　·　[节点索引](../index.md)

所属主题 · [融合自由积](./def.amalgamated-free-product.md)

给定群同态 $A\xleftarrow{f}C\xrightarrow{g}B$，融合自由积的自然同态满足 $j_A\circ f=j_B\circ g$。若 $u:A\to H$ 和 $v:B\to H$ 是到同一群的同态且 $u\circ f=v\circ g$，则存在唯一同态 $h:A*_C B\to H$ 满足
$$h\circ j_A=u,\qquad h\circ j_B=v.$$
因此 $A*_C B$ 连同 $j_A,j_B$ 是该图在群范畴中的推出。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.amalgamated-free-product-universal.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.amalgamated-free-product-universal.5.md)

refs: A. Hatcher, Algebraic Topology, §1.2, pp. 42–43 (free product and quotient relations)

引用：`prop.amalgamated-free-product-universal`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
